/*
 * Showcases: how cure's messages look in Discord, drawn from Discord's own measurements with its
 * Sunset theme behind them, so they read as a screenshot in both docs themes. Copy what the bot
 * really sends (the builders in ../src), word for word. Things that catch people out:
 *   - Auto-replies, welcomes, level-ups, sticky messages and workflow messages are plain text
 *     unless their owner used a design: no <Box> around them.
 *   - cure replies to typed commands, so <Cure reply="@cure rank"> shows the message it answers.
 *   - A success starts with the person: "@em saved your birthday…", or "@em, …".
 *
 * Eleven members appear (see `people`), ditto by default. Mention them by the name shown, as <@𝒟itto⁵>,
 * <@sukii> or <@i miss you>. Mintlify only runs what's inside each exported component,
 * so nothing here is shared between them, not even the list of members: change every copy.
 *
 *   <Discord>
 *     <You><Mention>@cure</Mention> rank</You>
 *     <Cure reply="@cure rank">
 *       <Box>
 *         <Section thumb="/images/hakase.png"><Text>{`### 191 members
 *           -# my Ailment`}</Text></Section>
 *         <Rule />
 *         <Text>{`<:user:> **Humans** 184`}</Text>
 *       </Box>
 *       <Buttons items={[["Hang up", "red"], "Next server", "Docs ↗"]} />
 *     </Cure>
 *   </Discord>
 *
 * Emojis are in /images/emojis: cure's own, and a few of Twemoji's (CC BY 4.0, jdecked/twemoji),
 * which is what Discord draws for ordinary emojis.
 */

/** The chat window. */
export const Discord = ({ children }) => (
  <div className="cure-discord not-prose" role="figure" aria-label="Example in Discord">
    <div className="cure-discord-body">{children}</div>
  </div>
);

/** A message from a member: usually the command they typed. `who` is one of the names in `people`. Pass `name` for a stranger (they get a letter). */
export const You = ({ who = "ditto", name, children }) => {
  const people = {
    ditto: ["𝒟itto⁵", "/images/members/ditto.webp"],
    suki: ["sukii", "/images/members/suki.webp"],
    em: ["em", "/images/members/em.webp"],
    miss: ["i miss you", "/images/members/miss.webp"],
    leet: ["leet", "/images/members/leet.webp"],
    nishu: ["nishu", "/images/members/nishu.webp"],
    lulu: ["LuLu<3", "/images/members/lulu.webp"],
    reki: ["Reki my love..", "/images/members/reki.webp"],
    ender: ["ender", "/images/members/ender.webp"],
    kenn: ["kennicklmao", "/images/members/kenn.webp"],
    tae: ["𝙩𝙖𝙚", "/images/members/tae.webp"],
  };
  const [shown, picture] = people[who];
  return (
    <div className="cure-msg">
      {name
        ? <div className="cure-avatar cure-avatar-you" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</div>
        : <img className="cure-avatar" src={picture} alt="" />}
      <div className="cure-msg-main">
        <div className="cure-msg-head"><span className="cure-name">{name || shown}</span><span className="cure-time">4:12 PM</span></div>
        <div className="cure-msg-text">{children}</div>
      </div>
    </div>
  );
};

/**
 * A message from cure. `reply` is the message it answers, shown small above it; `used="/wrapped"`
 * is Discord's "𝒟itto⁵ used /wrapped" for a slash command, instead of a <You>. `who` picks whose
 * message or command that was. `only` marks a reply only you can see. For a webhook's message,
 * pass its `name` (and an `avatar` image, or it gets a letter).
 */
export const Cure = ({ only, name = "cure", avatar, reply, used, who = "ditto", children }) => {
  const people = {
    ditto: ["𝒟itto⁵", "/images/members/ditto.webp"],
    suki: ["sukii", "/images/members/suki.webp"],
    em: ["em", "/images/members/em.webp"],
    miss: ["i miss you", "/images/members/miss.webp"],
    leet: ["leet", "/images/members/leet.webp"],
    nishu: ["nishu", "/images/members/nishu.webp"],
    lulu: ["LuLu<3", "/images/members/lulu.webp"],
    reki: ["Reki my love..", "/images/members/reki.webp"],
    ender: ["ender", "/images/members/ender.webp"],
    kenn: ["kennicklmao", "/images/members/kenn.webp"],
    tae: ["𝙩𝙖𝙚", "/images/members/tae.webp"],
  };
  const [shown, picture] = people[who];
  return (
    <div className={`cure-msg${used || reply ? " cure-msg-used" : ""}${only ? " cure-msg-only" : ""}`}>
      {used || reply ? (
        <div className="cure-used">
          <span className="cure-spine" aria-hidden="true" />
          <img className="cure-used-avatar" src={picture} alt="" />
          <span className="cure-used-name">{shown}</span>
          {reply ? <span className="cure-used-text">{reply.startsWith("@cure ") ? <><span className="cure-mention">@cure</span>{reply.slice(5)}</> : reply}</span> : (
            <>
              <span>used</span>
              <span className="cure-used-command">
                <svg className="cure-used-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 1.5 10 3.5 8 5.5 6 3.5ZM12.5 6 14.5 8 12.5 10 10.5 8ZM3.5 6 5.5 8 3.5 10 1.5 8ZM8 10.5 10 12.5 8 14.5 6 12.5Z" /></svg>
                {used.startsWith("/") ? used.slice(1) : used}
              </span>
            </>
          )}
        </div>
      ) : null}
      {name === "cure" || avatar
        ? <img className="cure-avatar" src={avatar ?? "/images/cure-avatar.jpg"} alt="" />
        : <div className="cure-avatar cure-avatar-you" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</div>}
      <div className="cure-msg-main">
        <div className="cure-msg-head">
          <span className="cure-name">{name}</span>
          <span className="cure-app">{name === "cure" ? <svg viewBox="0 0 16 16" aria-label="Verified" role="img"><path fill="currentColor" d="M7.4 11.17 4 8.62l1-1.36 2 1.53L10.64 4 12 5z" /></svg> : null}APP</span>
          <span className="cure-time">4:12 PM</span>
        </div>
        <div className="cure-msg-parts">{children}</div>
        {only ? (
          <div className="cure-only">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5C6.5 5 2.7 9.4 1.6 11a1.8 1.8 0 0 0 0 2c1.1 1.6 4.9 6 10.4 6s9.3-4.4 10.4-6a1.8 1.8 0 0 0 0-2C21.300 9.400 17.500 5 12 5Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" /></svg>
            Only you can see this <span aria-hidden="true">•</span> <span className="cure-only-link">Dismiss message</span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** A container: cure's card. `accent` is its coloured edge (Twitch and Kick alerts). `embed` draws an old-style embed instead. */
export const Box = ({ accent, embed, children }) => (
  <div className={`cure-box${embed ? " cure-embed" : ""}${accent ? " cure-box-accent" : ""}`} style={accent ? { "--cure-box-accent": accent } : undefined}>{children}</div>
);

/** Text with something on its right: a picture (`thumb`) or a `button`. */
export const Section = ({ thumb, button, children }) => (
  <div className="cure-section">
    <div className="cure-section-main">{children}</div>
    {thumb ? <img className="cure-thumb" src={thumb} alt="" /> : null}
    {button ? (
      <span className="cure-button">
        {button.replace(" ↗", "")}
        {button.endsWith("↗") ? (
          <svg className="cure-link-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M15 2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0V4.41l-7.3 7.3a1 1 0 0 1-1.4-1.42L19.58 3H16a1 1 0 0 1-1-1Z" />
            <path fill="currentColor" d="M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-6a1 1 0 1 0-2 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6a1 1 0 1 0 0-2H5Z" />
          </svg>
        ) : null}
      </span>
    ) : null}
  </div>
);

/**
 * One block of text, written in Discord's Markdown just as the bot sends it: ###, -#, >, 1., **bold**,
 * *italic*, __underline__, `code`, [links](url) and code blocks. Mentions are <@em>, <@&Role> and
 * <#general>; a live timestamp is <t:2 hours ago>; an emoji is <:check:>, or 👋 🎧 ⭐ 👍 🔥 💜 💎 🎉.
 * Pass it as {`…`}: spaces at the start of a line are ignored, so it can be indented.
 */
export const Text = ({ children }) => {
  const drawn = { "👋": "wave", "🎧": "headphones", "⭐": "star", "👍": "thumbsup", "🔥": "fire", "💜": "purple_heart", "💎": "gem", "🎉": "tada" };
  const pattern = /<:(\w+):>|<(@&?|#)([^>]+)>|<t:([^>]+)>|`([^`]+)`|\[([^\]]+)\]\(([^)]*)\)|\*\*([\s\S]+?)\*\*|__([\s\S]+?)__|\*([^*]+)\*|(👋|🎧|⭐|👍|🔥|💜|💎|🎉)/gu;
  const inline = (source) => {
    const parts = [];
    let last = 0;
    for (const match of source.matchAll(pattern)) {
      if (match.index > last) parts.push(source.slice(last, match.index));
      const key = match.index;
      const [, emoji, sigil, mention, time, code, label, , bold, under, italic, unicode] = match;
      if (emoji) parts.push(<img key={key} className="cure-emoji" src={`/images/emojis/${emoji}.webp`} alt="" />);
      else if (unicode) parts.push(<img key={key} className="cure-emoji" src={`/images/emojis/${drawn[unicode]}.svg`} alt={unicode} />);
      else if (mention) parts.push(<span key={key} className="cure-mention">{sigil === "#" ? <svg className="cure-hash" viewBox="0 0 24 24" aria-label="#" role="img"><path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M10.990 3.160A1 1 0 1 0 9 2.840L8.150 8H4a1 1 0 0 0 0 2h3.820l-.670 4H3a1 1 0 1 0 0 2h3.820l-.800 4.840a1 1 0 0 0 1.970.320L8.850 16h4.970l-.800 4.840a1 1 0 0 0 1.970.320l.860-5.160H20a1 1 0 1 0 0-2h-3.820l.670-4H21a1 1 0 1 0 0-2h-3.820l.800-4.840a1 1 0 1 0-1.970-.320L15.150 8h-4.970l.800-4.840ZM14.150 14l.670-4H9.850l-.670 4h4.970Z" /></svg> : "@"}{mention}</span>);
      else if (time) parts.push(<span key={key} className="cure-stamp">{time}</span>);
      else if (code) parts.push(<code key={key} className={/^[█░]+$/.test(code) ? "cure-bar" : undefined}>{code}</code>);
      else if (label) parts.push(<span key={key} className="cure-text-link">{inline(label)}</span>);
      else if (bold) parts.push(<strong key={key}>{inline(bold)}</strong>);
      else if (under) parts.push(<u key={key}>{inline(under)}</u>);
      else if (italic) parts.push(<em key={key}>{inline(italic)}</em>);
      last = match.index + match[0].length;
    }
    if (last < source.length) parts.push(source.slice(last));
    return parts;
  };
  const lines = [children].flat().join("").split("\n").map((line) => line.replace(/^[ \t]+/, ""));
  const blocks = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.startsWith("```")) {
      const code = [];
      while (index + 1 < lines.length && !lines[index + 1].startsWith("```")) code.push(lines[index += 1]);
      index += 1;
      blocks.push(<pre key={index}>{code.join("\n")}</pre>);
    } else if (line.startsWith("> ")) {
      const quoted = [line.slice(2)];
      while (lines[index + 1]?.startsWith("> ")) quoted.push(lines[index += 1].slice(2));
      blocks.push(<div key={index} className="cure-quote">{quoted.map((item, at) => <div key={at}>{inline(item)}</div>)}</div>);
    } else if (/^#{1,3} /.test(line)) {
      const level = line.indexOf(" ");
      blocks.push(<div key={index} className={`cure-h cure-h${level}`}>{inline(line.slice(level + 1))}</div>);
    } else if (line.startsWith("-# ")) blocks.push(<div key={index} className="cure-small">{inline(line.slice(3))}</div>);
    else if (/^\d+\. /.test(line)) blocks.push(<div key={index} className="cure-item"><span>{line.slice(0, line.indexOf(" "))}</span><span>{inline(line.slice(line.indexOf(" ") + 1))}</span></div>);
    else blocks.push(<div key={index} className="cure-line">{line ? inline(line) : "\u00a0"}</div>);
  }
  return <div className="cure-text">{blocks}</div>;
};

/** A picture cure sends: a card it drew, or a file. `width` keeps tall ones small, in pixels. */
export const Picture = ({ src, alt, width }) => <img className="cure-picture" src={src} alt={alt} style={width ? { maxWidth: width } : undefined} />;

/** A thin line between parts of a card. `big` leaves more room around it; `blank` is only the room. */
export const Rule = ({ big, blank }) => <div className={`cure-rule${big ? " cure-rule-big" : ""}${blank ? " cure-rule-blank" : ""}`} />;

/**
 * A row of buttons, in a Box or under it. Each is a label (grey), or [label, style] with "blue",
 * "green", "red" or "off". A label ending in ↗ is a link; one starting with <:pause:>, 🎉 or 💬 has
 * that emoji, and can be the emoji alone.
 */
export const Buttons = ({ items }) => (
  <div className="cure-buttons">
    {items.map((item) => {
      const [text, style] = [item].flat();
      const link = text.endsWith("↗");
      const custom = /^<:(\w+):>\s*/.exec(text);
      const party = text.startsWith("🎉");
      const speech = text.startsWith("💬");
      const label = text.replace(/^<:\w+:>\s*|^🎉\s*|^💬\s*/u, "").replace(/\s*↗$/, "");
      return (
        <span key={text} className={`cure-button${style ? ` cure-button-${style}` : ""}`}>
          {custom ? <img className="cure-button-emoji" src={`/images/emojis/${custom[1]}.webp`} alt={label ? "" : custom[1]} /> : null}
          {party ? <img className="cure-button-emoji" src="/images/emojis/tada.svg" alt="" /> : null}
          {speech ? <img className="cure-button-emoji" src="/images/emojis/speech.svg" alt="" /> : null}
          {label ? <span>{label}</span> : null}
          {link ? (
            <svg className="cure-link-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M15 2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0V4.41l-7.3 7.3a1 1 0 0 1-1.4-1.42L19.58 3H16a1 1 0 0 1-1-1Z" />
              <path fill="currentColor" d="M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-6a1 1 0 1 0-2 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6a1 1 0 1 0 0-2H5Z" />
            </svg>
          ) : null}
        </span>
      );
    })}
  </div>
);

/** A select menu, closed. */
export const Menu = ({ children }) => (
  <div className="cure-select">
    <span>{children}</span>
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.3 9.300a1 1 0 0 1 1.4 0l5.300 5.290 5.300-5.300a1 1 0 1 1 1.400 1.420l-6 6a1 1 0 0 1-1.400 0l-6-6a1 1 0 0 1 0-1.420Z" /></svg>
  </div>
);

/** Reactions under a message: 🔥 💜 ⭐ 👍 🎉. */
export const Reactions = ({ items }) => {
  const drawn = { "⭐": "star", "👍": "thumbsup", "🔥": "fire", "💜": "purple_heart", "🎉": "tada" };
  return (
    <div className="cure-reactions">{items.map((emoji) => <span key={emoji} className="cure-reaction"><img className="cure-reaction-emoji" src={`/images/emojis/${drawn[emoji]}.svg`} alt={emoji} />1</span>)}</div>
  );
};

/** A highlighted mention inside a <You>, like @em. In a <Text>, write <@em> instead. */
export const Mention = ({ children }) => <span className="cure-mention">{children}</span>;
