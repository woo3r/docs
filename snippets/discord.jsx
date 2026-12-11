/*
 * Showcases: how cure's replies look in Discord, drawn in Discord's own dark theme so they
 * read the same in both docs themes. Use them for examples instead of screenshots. The member
 * in every example is "in the pool", so mention them as @in the pool. Mintlify only runs what's
 * inside each exported component, so nothing here is shared between them: keep it that way.
 *
 *   <Discord>
 *     <You>,membercount</You>
 *     <Cure>
 *       <Box>
 *         <Line bold>191 members</Line>
 *         <Facts items={[["Humans", "184"], ["Bots", "7"]]} />
 *         <Small>Up from +5 the day before</Small>
 *       </Box>
 *       <Buttons items={["Docs", "Website"]} />
 *     </Cure>
 *   </Discord>
 */

/** The chat window. */
export const Discord = ({ children }) => (
  <div className="cure-discord not-prose" role="figure" aria-label="Example in Discord">
    <div className="cure-discord-body">{children}</div>
  </div>
);

/** A message from a member: usually the command they typed. Pass `name` for someone else (they get a letter avatar). */
export const You = ({ name, children }) => (
  <div className="cure-msg">
    {name
      ? <div className="cure-avatar cure-avatar-you" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</div>
      : <img className="cure-avatar" src="/images/showcase-member.png" alt="" />}
    <div className="cure-msg-main">
      <div className="cure-msg-head"><span className="cure-name">{name || "in the pool"}</span><span className="cure-time">Today at 4:12 PM</span></div>
      <div className="cure-msg-text">{children}</div>
    </div>
  </div>
);

/**
 * cure's reply. Put a Box (a container) and any Buttons inside. `only` marks a reply only you can
 * see. For a webhook's message, pass its `name` (and an `avatar` image, or it gets a letter).
 * For a slash command, pass `used="/wrapped"` instead of a <You> message: Discord shows
 * "in the pool used /wrapped" above the reply, not a message from the member.
 */
export const Cure = ({ only, name = "cure", avatar, used, children }) => (
  <div className={`cure-msg${used ? " cure-msg-used" : ""}`}>
    {used ? (
      <div className="cure-used">
        <span className="cure-spine" aria-hidden="true" />
        <img className="cure-used-avatar" src="/images/showcase-member.png" alt="" />
        <span className="cure-used-name">in the pool</span>
        <span>used</span>
        <span className="cure-used-command">
          <svg className="cure-used-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 1.5 10 3.5 8 5.5 6 3.5ZM12.5 6 14.5 8 12.5 10 10.5 8ZM3.5 6 5.5 8 3.5 10 1.5 8ZM8 10.5 10 12.5 8 14.5 6 12.5Z" /></svg>
          {used.startsWith("/") ? used.slice(1) : used}
        </span>
      </div>
    ) : null}
    {name === "cure" || avatar
      ? <img className="cure-avatar" src={avatar ?? "/images/cure-avatar.jpg"} alt="" />
      : <div className="cure-avatar cure-avatar-you" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</div>}
    <div className="cure-msg-main">
      <div className="cure-msg-head"><span className="cure-name">{name}</span><span className="cure-app"><svg viewBox="0 0 16 16" aria-label="Verified" role="img"><path fill="currentColor" d="M7.4 11.17 4 8.62l1-1.36 2 1.53L10.64 4 12 5z" /></svg>APP</span><span className="cure-time">Today at 4:12 PM</span></div>
      {children}
      {only ? <div className="cure-only">Only you can see this</div> : null}
    </div>
  </div>
);

/** A container: cure's card. `thumb` is a small picture on the right, `image` a wide one on top. */
export const Box = ({ thumb, image, children }) => (
  <div className="cure-box">
    {image ? <img className="cure-box-image" src={image} alt="" /> : null}
    <div className="cure-box-row">
      <div className="cure-box-main">{children}</div>
      {thumb ? <img className="cure-box-thumb" src={thumb} alt="" /> : null}
    </div>
  </div>
);

/** One line of text. `bold` for a heading line, `big` for the card's title. */
export const Line = ({ bold, big, children }) => (
  <div className={`cure-line${bold ? " cure-bold" : ""}${big ? " cure-big" : ""}`}>{children}</div>
);

/** Facts as label and value rows, two to a line by default: how cure lays out cards. */
export const Facts = ({ items, per = 2 }) => {
  const rows = [];
  for (let index = 0; index < items.length; index += per) rows.push(items.slice(index, index + per));
  return (
    <div className="cure-facts">
      {rows.map((row, rowIndex) => (
        <div className="cure-facts-row" key={rowIndex}>
          {row.map(([label, value]) => <span key={label}><b>{label}</b> {value}</span>)}
        </div>
      ))}
    </div>
  );
};

/** Small grey text, like Discord's -# lines. */
export const Small = ({ children }) => <div className="cure-small">{children}</div>;

/** A thin line between parts of a card. */
export const Rule = () => <hr className="cure-rule" />;

/** A row of buttons under a reply. Strings are grey buttons; a label ending in ↗ is a link button, drawn with Discord's link icon. */
export const Buttons = ({ items }) => (
  <div className="cure-buttons">
    {items.map((label) => {
      const link = label.endsWith("↗");
      return (
        <span key={label} className={`cure-button${link ? " cure-link" : ""}`}>
          {link ? label.slice(0, -1).trim() : label}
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

/** Reactions under a message, like 🔥 1. */
export const Reactions = ({ items }) => (
  <div className="cure-reactions">{items.map((emoji) => <span key={emoji} className="cure-reaction">{emoji} 1</span>)}</div>
);

/** A highlighted mention, like @Ivan or #rules. */
export const Mention = ({ children }) => <span className="cure-mention">{children}</span>;

/** A quoted line, the way Discord draws a line starting with ">". */
export const Quote = ({ children }) => <div className="cure-quote">{children}</div>;
