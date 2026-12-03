// Test the documented helpers directly. Rust dependencies build in a temporary project.
// Requires Node.js, Python 3.10+, Go and Cargo. Run from docs/: node scripts/test-webhook-examples.mjs
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile, writeFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const doc = await readFile(new URL("../studio/webhooks.mdx", import.meta.url), "utf8");
const section = doc.slice(doc.indexOf("### Check the signature"));
function snippet(language) {
  const match = section.match(new RegExp("```" + language + "\\r?\\n([\\s\\S]*?)```"));
  assert.ok(match, `Missing ${language} example`);
  return match[1];
}

const secret = "literal-base64url-secret_not-decoded";
const body = '{ "event": "test", "guildId": "123", "data": {"message": "caf\u00e9 \ud83c\udf19"} }\n';
const signature = "sha256=" + createHmac("sha256", secret).update(body).digest("hex");
const fixtures = [
  { name: "valid UTF-8 body", body, header: signature, secret, valid: true },
  { name: "changed body", body: body + " ", header: signature, secret, valid: false },
  { name: "JSON serialised again", body: JSON.stringify(JSON.parse(body)), header: signature, secret, valid: false },
  { name: "wrong secret", body, header: signature, secret: "another-secret", valid: false },
  ...["", "sha256=", "sha256=" + "g".repeat(64), "sha256=" + "\u00e9".repeat(64), signature + "\n", signature.toUpperCase(), "sha256=" + signature.slice(7).toUpperCase(), signature + ", " + signature]
    .map((header, index) => ({ name: `malformed header ${index + 1}`, body, header, secret, valid: false })),
];

const directory = await mkdtemp(join(tmpdir(), "cure-webhook-docs-"));
function run(command, args) {
  return execFileSync(command, args, { cwd: directory, encoding: "utf8", timeout: 120_000 });
}

try {
  await writeFile(join(directory, "fixtures.json"), JSON.stringify(fixtures));
  const js = snippet("js");
  await writeFile(join(directory, "webhooks.mjs"), js);
  run(process.execPath, ["--check", "webhooks.mjs"]);
  const jsFunction = js.match(/function fromCure\([\s\S]*?\n\}/)?.[0];
  assert.ok(jsFunction);
  await writeFile(join(directory, "verify.mjs"), 'import { createHmac, timingSafeEqual } from "node:crypto";\nexport ' + jsFunction);
  const { fromCure } = await import(pathToFileURL(join(directory, "verify.mjs")).href);
  for (const fixture of fixtures) assert.equal(fromCure(Buffer.from(fixture.body), fixture.header, fixture.secret), fixture.valid, fixture.name);
  for (const header of [undefined, null, [], 123]) assert.equal(fromCure(Buffer.from(body), header, secret), false);
  assert.equal(fromCure(JSON.parse(body), signature, secret), false, "A parsed body cannot be verified");
  console.log(`Node.js: ${fixtures.length} shared cases and invalid input types passed`);

  await writeFile(join(directory, "webhooks.py"), snippet("python"));
  await writeFile(join(directory, "verify.py"), `import ast, hashlib, hmac, json, pathlib, re
source = pathlib.Path("webhooks.py").read_text(encoding="utf-8")
compile(source, "webhooks.py", "exec")
tree = ast.parse(source)
helper = next(node for node in tree.body if isinstance(node, ast.FunctionDef) and node.name == "from_cure")
exec(compile(ast.Module(body=[helper], type_ignores=[]), "webhooks.py", "exec"))
fixtures = json.loads(pathlib.Path("fixtures.json").read_text(encoding="utf-8"))
for fixture in fixtures:
    assert from_cure(fixture["body"].encode("utf-8"), fixture["header"], fixture["secret"]) == fixture["valid"], fixture["name"]
for header in (None, [], 123):
    assert not from_cure(b"{}", header, "secret")
print(f"Python: {len(fixtures)} shared cases and invalid header types passed")
`);
  process.stdout.write(run("python", ["verify.py"]));

  await writeFile(join(directory, "go.mod"), "module cure-webhook-docs\n\ngo 1.20\n");
  await writeFile(join(directory, "webhooks.go"), snippet("go"));
  await writeFile(join(directory, "webhooks_test.go"), `package main
import ("encoding/json"; "os"; "testing")
func TestDocumentedVerifier(t *testing.T) {
    raw, err := os.ReadFile("fixtures.json"); if err != nil { t.Fatal(err) }
    var fixtures []struct { Name, Body, Header, Secret string; Valid bool }
    if err := json.Unmarshal(raw, &fixtures); err != nil { t.Fatal(err) }
    for _, fixture := range fixtures {
        t.Run(fixture.Name, func(t *testing.T) {
            if got := fromCure([]byte(fixture.Body), fixture.Header, []byte(fixture.Secret)); got != fixture.Valid {
                t.Errorf("verification = %v, expected %v", got, fixture.Valid)
            }
        })
    }
}
`);
  process.stdout.write(run("go", ["test", "./..."]));

  const dependencyCommand = section.match(/cargo add ([^`]+)/)?.[1];
  assert.ok(dependencyCommand, "Missing Rust dependency instructions");
  const dependencies = dependencyCommand.trim().split(/\s+/).map((spec) => {
    const [name, version] = spec.split("@");
    assert.ok(name && version);
    return `${name} = "${version}"`;
  }).join("\n");
  await writeFile(join(directory, "Cargo.toml"), `[package]
name = "cure-webhook-docs"
version = "0.0.0"
edition = "2021"

[lib]
path = "verify.rs"

[dependencies]
${dependencies}
`);
  // These fixture strings use JSON's quote/newline escapes, also valid in Rust literals.
  const cases = fixtures.map((fixture) => `(${JSON.stringify(fixture.name)}, ${JSON.stringify(fixture.body)}, ${JSON.stringify(fixture.header)}, ${JSON.stringify(fixture.secret)}, ${fixture.valid})`).join(",\n");
  await writeFile(join(directory, "verify.rs"), snippet("rust") + `
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn documented_verifier() {
        let cases = [${cases}];
        for (name, body, header, secret, valid) in cases {
            assert_eq!(from_cure(body.as_bytes(), Some(header), secret.as_bytes()), valid, "{name}");
        }
        assert!(!from_cure(b"{}", None, b"secret"));
    }
}
`);
  process.stdout.write(run("cargo", ["test", "--quiet"]));
} finally {
  await rm(directory, { recursive: true, force: true });
}
