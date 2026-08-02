/* @ds-bundle: {"format":4,"namespace":"PriyankaNandanDesignSystem_0149be","components":[{"name":"MetaRow","sourcePath":"components/content/MetaRow.jsx"},{"name":"Portrait","sourcePath":"components/content/Portrait.jsx"},{"name":"PullQuote","sourcePath":"components/content/PullQuote.jsx"},{"name":"SkillGroup","sourcePath":"components/content/SkillGroup.jsx"},{"name":"StatBlock","sourcePath":"components/content/StatBlock.jsx"},{"name":"TimelineEntry","sourcePath":"components/content/TimelineEntry.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"ThemeSwitch","sourcePath":"components/core/ThemeSwitch.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"}],"sourceHashes":{"components/content/MetaRow.jsx":"8b660d882be8","components/content/Portrait.jsx":"ebf52769042d","components/content/PullQuote.jsx":"691bbbaa3ac0","components/content/SkillGroup.jsx":"1c23a7dd3384","components/content/StatBlock.jsx":"45387c5963b7","components/content/TimelineEntry.jsx":"abdbe080bcc7","components/core/Button.jsx":"71324ae08d2e","components/core/Card.jsx":"db0cb1916aac","components/core/Icon.jsx":"f4f66e69aa42","components/core/SectionHeading.jsx":"bc7d037f9946","components/core/Tag.jsx":"a830e605676c","components/core/ThemeSwitch.jsx":"23f0c393bb7b","components/navigation/NavBar.jsx":"07e40828f8c2","ui_kits/personal-site/AboutScreen.jsx":"c9368a0a8f45","ui_kits/personal-site/CVScreen.jsx":"2ca6bfcd9d79","ui_kits/personal-site/ContactScreen.jsx":"01d7b5b7bbe7","ui_kits/personal-site/SkillsScreen.jsx":"24f4b0506092","ui_kits/personal-site/data.js":"95e4cb3f0c15"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PriyankaNandanDesignSystem_0149be = window.PriyankaNandanDesignSystem_0149be || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/MetaRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Definition-list row: mono label, plain value. Contact details, languages,
    visa status, education facts. */
function MetaRow({
  label,
  value,
  href,
  dense = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "grid",
      gridTemplateColumns: "148px 1fr",
      gap: "var(--space-5)",
      padding: dense ? "var(--space-3) 0" : "var(--space-4) 0",
      borderBottom: "1px solid var(--border-hairline)",
      alignItems: "baseline",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("dt", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, label), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      font: "var(--type-body)",
      color: "var(--text-primary)"
    }
  }, href ? /*#__PURE__*/React.createElement("a", {
    href: href
  }, value) : value));
}
Object.assign(__ds_scope, { MetaRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/MetaRow.jsx", error: String((e && e.message) || e) }); }

// components/content/Portrait.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Arched image frame — the one borrowed architectural motif (jaali window /
    scalloped niche). Renders a labelled plaster placeholder when src is absent,
    because no photography ships with this system. */
function Portrait({
  src,
  alt = "",
  caption,
  shape = "arch",
  ratio = "3 / 4",
  scrim = false,
  style,
  ...rest
}) {
  const radius = shape === "arch" ? "var(--radius-arch)" : shape === "square" ? "var(--radius-md)" : "var(--radius-pill)";
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: ratio,
      overflow: "hidden",
      borderRadius: radius,
      background: "var(--wash-warm)",
      border: "1px solid var(--border-hairline)"
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "grid",
      placeItems: "center",
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-faint)",
      textAlign: "center",
      padding: "var(--space-6)"
    }
  }, alt || "portrait"), scrim && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim-bottom)"
    }
  })), caption && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      font: "var(--type-small)",
      color: "var(--text-faint)"
    }
  }, caption));
}
Object.assign(__ds_scope, { Portrait });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Portrait.jsx", error: String((e && e.message) || e) }); }

// components/content/PullQuote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A first-person statement set large in the display serif, with a terracotta
    rule at the left. One per page at most. */
function PullQuote({
  children,
  attribution,
  size = "md",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("blockquote", _extends({
    style: {
      borderLeft: "2px solid var(--border-accent)",
      paddingLeft: "var(--space-7)",
      margin: 0,
      maxWidth: "var(--measure-prose)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("p", {
    style: {
      font: size === "lg" ? "var(--type-display-3)" : "var(--type-h1)",
      fontStyle: "italic",
      letterSpacing: "var(--tracking-heading)",
      color: "var(--text-primary)",
      margin: 0
    }
  }, children), attribution && /*#__PURE__*/React.createElement("footer", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginTop: "var(--space-5)"
    }
  }, attribution));
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/content/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Big serif figure + caption. For outcome numbers pulled out of the CV
    ("50% lower processing cost", "100+ regulatory feeds"). */
function StatBlock({
  value,
  unit,
  label,
  note,
  align = "left",
  size = "md",
  style,
  ...rest
}) {
  const font = size === "lg" ? "var(--type-display-2)" : "var(--type-display-3)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      font,
      letterSpacing: "var(--tracking-display)",
      color: "var(--text-primary)",
      display: "flex",
      alignItems: "baseline",
      gap: "var(--space-2)",
      justifyContent: align === "center" ? "center" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", null, value), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-h2)",
      color: "var(--text-accent)"
    }
  }, unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, label), note && /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-small)",
      color: "var(--text-faint)",
      maxWidth: "var(--measure-narrow)"
    }
  }, note));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const base = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--space-3)",
  fontFamily: "var(--font-sans)",
  fontWeight: "var(--weight-medium)",
  border: "1px solid transparent",
  borderRadius: "var(--radius-md)",
  cursor: "pointer",
  textDecoration: "none",
  whiteSpace: "nowrap",
  transition: "var(--transition-control)"
};
const sizes = {
  sm: {
    padding: "7px 14px",
    fontSize: "var(--size-small)",
    minHeight: 34
  },
  md: {
    padding: "11px 20px",
    fontSize: "var(--size-body)",
    minHeight: 44
  },
  lg: {
    padding: "15px 28px",
    fontSize: "var(--size-body-lg)",
    minHeight: 52
  }
};
function skin(variant, hovered, pressed) {
  if (variant === "secondary") return {
    background: pressed ? "var(--bg-inset)" : hovered ? "var(--bg-surface)" : "transparent",
    color: "var(--text-primary)",
    borderColor: hovered ? "var(--border-strong)" : "var(--border-default)"
  };
  if (variant === "ghost") return {
    background: hovered ? "var(--bg-accent-soft)" : "transparent",
    color: hovered ? "var(--accent-hover)" : "var(--text-accent)",
    borderColor: "transparent"
  };
  if (variant === "link") return {
    background: "transparent",
    color: hovered ? "var(--accent-hover)" : "var(--text-accent)",
    borderColor: "transparent",
    padding: 0,
    minHeight: 0,
    borderBottom: "1px solid " + (hovered ? "var(--accent-hover)" : "var(--border-accent)"),
    borderRadius: 0
  };
  return {
    background: pressed ? "var(--accent-press)" : hovered ? "var(--accent-hover)" : "var(--accent)",
    color: "var(--text-on-accent)",
    borderColor: "transparent",
    boxShadow: pressed ? "var(--shadow-press)" : "var(--shadow-1)"
  };
}
function Button({
  variant = "primary",
  size = "md",
  href,
  type = "button",
  disabled = false,
  iconLeft,
  iconRight,
  full = false,
  children,
  style,
  ...rest
}) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const Tag = href ? "a" : "button";
  const css = {
    ...base,
    ...sizes[size],
    ...skin(variant, hovered && !disabled, pressed && !disabled),
    width: full ? "100%" : undefined,
    justifyContent: full ? "center" : undefined,
    opacity: disabled ? 0.42 : 1,
    cursor: disabled ? "not-allowed" : "pointer",
    transform: pressed && !disabled && variant !== "link" ? "translateY(1px)" : "none",
    ...style
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    type: href ? undefined : type,
    disabled: href ? undefined : disabled,
    "aria-disabled": disabled || undefined,
    style: css,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => {
      setHovered(false);
      setPressed(false);
    },
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false)
  }, rest), iconLeft, /*#__PURE__*/React.createElement("span", null, children), iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Plaster panel. Square-ish corners, hairline border, shadow only on lift. */
function Card({
  variant = "plain",
  padding = "var(--space-7)",
  lift = false,
  as = "div",
  children,
  style,
  ...rest
}) {
  const [hovered, setHovered] = useState(false);
  const Tag = as;
  const skins = {
    plain: {
      background: "var(--bg-surface)",
      border: "1px solid var(--border-hairline)"
    },
    raised: {
      background: "var(--bg-raised)",
      border: "1px solid var(--border-hairline)",
      boxShadow: "var(--shadow-2)"
    },
    inset: {
      background: "var(--bg-inset)",
      border: "1px solid transparent"
    },
    outline: {
      background: "transparent",
      border: "1px solid var(--border-subtle)"
    },
    accent: {
      background: "var(--bg-accent-soft)",
      border: "1px solid color-mix(in oklab,var(--accent) 22%,transparent)"
    }
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      borderRadius: "var(--radius-md)",
      padding,
      position: "relative",
      transition: "box-shadow var(--duration-base) var(--ease-standard),transform var(--duration-base) var(--ease-standard),border-color var(--duration-base) var(--ease-standard)",
      ...skins[variant],
      ...(lift && hovered ? {
        boxShadow: "var(--shadow-3)",
        transform: "translateY(-2px)",
        borderColor: "var(--border-subtle)"
      } : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useEffect,
  useRef
} = React;
/** Thin wrapper over Lucide (loaded from CDN — see readme ICONOGRAPHY).
    Lucide's 1.5px stroke matches the hairline weight used everywhere else.
    Requires <script src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.js"> on the page. */
function Icon({
  name,
  size = 18,
  stroke = 1.5,
  color = "currentColor",
  style,
  ...rest
}) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.innerHTML = "";
    const lucide = typeof window !== "undefined" ? window.lucide : null;
    if (!lucide) return;
    const el = document.createElement("i");
    el.setAttribute("data-lucide", name);
    host.appendChild(el);
    if (lucide.createIcons) lucide.createIcons({
      root: host,
      attrs: {
        width: size,
        height: size,
        "stroke-width": stroke
      }
    });
  }, [name, size, stroke]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      width: size,
      height: size,
      color,
      flex: "0 0 auto",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Mono eyebrow + serif title, optionally with a hairline rule running out
    to the right. The standard opener for every section on the site. */
function SectionHeading({
  eyebrow,
  title,
  description,
  level = 2,
  rule = true,
  align = "left",
  numbered,
  style,
  ...rest
}) {
  const H = "h" + level;
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      alignItems: align === "center" ? "center" : "flex-start",
      textAlign: align === "center" ? "center" : "left",
      ...style
    }
  }, rest), (eyebrow || numbered) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      width: "100%",
      justifyContent: align === "center" ? "center" : "flex-start"
    }
  }, numbered && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      color: "var(--accent)"
    }
  }, numbered), eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, eyebrow), rule && align !== "center" && /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: "var(--border-subtle)"
    }
  })), /*#__PURE__*/React.createElement(H, {
    style: {
      font: level <= 2 ? "var(--type-display-3)" : "var(--type-h1)",
      letterSpacing: "var(--tracking-heading)",
      color: "var(--text-primary)",
      margin: 0
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-body-lg)",
      color: "var(--text-secondary)",
      maxWidth: "var(--measure-prose)",
      margin: 0
    }
  }, description));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const tones = {
  neutral: {
    bg: "var(--status-neutral-bg)",
    fg: "var(--text-secondary)",
    bd: "var(--border-subtle)"
  },
  accent: {
    bg: "var(--bg-accent-soft)",
    fg: "var(--text-accent)",
    bd: "color-mix(in oklab,var(--accent) 30%,transparent)"
  },
  positive: {
    bg: "var(--status-positive-bg)",
    fg: "var(--status-positive)",
    bd: "color-mix(in oklab,var(--status-positive) 26%,transparent)"
  },
  caution: {
    bg: "var(--status-caution-bg)",
    fg: "var(--status-caution)",
    bd: "color-mix(in oklab,var(--status-caution) 30%,transparent)"
  },
  outline: {
    bg: "transparent",
    fg: "var(--text-secondary)",
    bd: "var(--border-default)"
  }
};

/** Skill / technology chip. The CV's dominant repeating element. */
function Tag({
  tone = "neutral",
  size = "md",
  mono = true,
  interactive = false,
  active = false,
  children,
  style,
  ...rest
}) {
  const [hovered, setHovered] = useState(false);
  const t = tones[active ? "accent" : tone] || tones.neutral;
  const pad = size === "sm" ? "3px 8px" : "5px 11px";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: pad,
      borderRadius: "var(--radius-sm)",
      background: hovered && interactive ? "var(--bg-accent-soft)" : t.bg,
      color: hovered && interactive ? "var(--text-accent)" : t.fg,
      border: "1px solid " + t.bd,
      font: mono ? "var(--type-mono)" : "var(--type-small)",
      letterSpacing: mono ? "var(--tracking-mono)" : "0",
      fontSize: size === "sm" ? "var(--size-label)" : undefined,
      cursor: interactive ? "pointer" : "default",
      transition: "var(--transition-control)",
      ...style
    },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/SkillGroup.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A labelled cluster of skill chips. Used across the whole skills matrix. */
function SkillGroup({
  label,
  items = [],
  tone = "neutral",
  columns = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      display: "grid",
      gridTemplateColumns: columns ? "180px 1fr" : "1fr",
      gap: columns ? "var(--space-6)" : "var(--space-4)",
      alignItems: "start",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("h4", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      margin: 0,
      paddingTop: columns ? 5 : 0
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)"
    }
  }, items.map(it => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: it,
    tone: tone,
    size: "sm"
  }, it))));
}
Object.assign(__ds_scope, { SkillGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SkillGroup.jsx", error: String((e && e.message) || e) }); }

// components/content/TimelineEntry.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** One role or project on the CV rail: date column, node on the rail, body.
    Collapsible so a 15-year history stays readable at a glance. */
function TimelineEntry({
  period,
  role,
  org,
  location,
  summary,
  bullets = [],
  tech = [],
  kind = "role",
  current = false,
  defaultOpen = false,
  collapsible = true,
  style,
  ...rest
}) {
  const [open, setOpen] = useState(defaultOpen || !collapsible);
  const isProject = kind === "project";
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      display: "grid",
      gridTemplateColumns: "var(--timeline-gutter) 1fr",
      columnGap: "var(--space-6)",
      position: "relative",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-mono)",
      letterSpacing: "var(--tracking-mono)",
      color: "var(--text-muted)",
      paddingTop: 4,
      textAlign: "right"
    }
  }, period, current && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-2)",
      color: "var(--status-positive)",
      fontSize: "var(--size-label)"
    }
  }, "present")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderLeft: "var(--timeline-rail) solid var(--border-hairline)",
      paddingLeft: "var(--space-7)",
      paddingBottom: "var(--space-8)",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: "calc(var(--timeline-rail) * -1 - 5px)",
      top: 8,
      width: isProject ? 8 : 12,
      height: isProject ? 8 : 12,
      borderRadius: "var(--radius-pill)",
      background: isProject ? "var(--bg-page)" : "var(--accent)",
      border: isProject ? "2px solid var(--accent-quiet)" : "2px solid var(--bg-page)",
      boxSizing: "border-box"
    }
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: isProject ? "var(--type-h3)" : "var(--type-h1)",
      letterSpacing: "var(--tracking-heading)",
      color: "var(--text-primary)",
      margin: 0
    }
  }, role), (org || location) && /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-secondary)",
      marginTop: "var(--space-2)"
    }
  }, org, location && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-faint)"
    }
  }, "  ·  " + location)), summary && /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-muted)",
      marginTop: "var(--space-4)",
      maxWidth: "var(--measure-prose)"
    }
  }, summary), open && bullets.length > 0 && /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: "var(--space-5) 0 0",
      padding: 0,
      listStyle: "none",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      maxWidth: "var(--measure-prose)"
    }
  }, bullets.map((b, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "grid",
      gridTemplateColumns: "14px 1fr",
      gap: "var(--space-4)",
      font: "var(--type-body)",
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent-quiet)",
      marginTop: 9,
      height: 1,
      background: "var(--accent-quiet)"
    }
  }), /*#__PURE__*/React.createElement("span", null, b)))), open && tech.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)",
      marginTop: "var(--space-6)"
    }
  }, tech.map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: t,
    size: "sm",
    tone: "outline"
  }, t))), collapsible && bullets.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    style: {
      marginTop: "var(--space-5)",
      background: "none",
      border: 0,
      padding: 0,
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-accent)",
      cursor: "pointer",
      borderBottom: "1px solid var(--border-accent)"
    }
  }, open ? "Less" : "Detail")));
}
Object.assign(__ds_scope, { TimelineEntry });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TimelineEntry.jsx", error: String((e && e.message) || e) }); }

// components/core/ThemeSwitch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Segmented control that sets data-theme on a target element, letting one page
    demonstrate the three sanctioned moods: Warm earth / Quiet plaster / Walnut night. */
function ThemeSwitch({
  value = "earth",
  themes,
  onChange,
  target,
  style,
  ...rest
}) {
  const list = themes || [{
    id: "earth",
    label: "Earth"
  }, {
    id: "quiet",
    label: "Plaster"
  }, {
    id: "night",
    label: "Walnut"
  }];
  function pick(id) {
    const el = target || (typeof document !== "undefined" ? document.documentElement : null);
    if (el) {
      if (id === "earth") el.removeAttribute("data-theme");else el.setAttribute("data-theme", id);
    }
    if (onChange) onChange(id);
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "group",
    "aria-label": "Colour mood",
    style: {
      display: "inline-flex",
      padding: 2,
      gap: 2,
      borderRadius: "var(--radius-md)",
      border: "1px solid var(--border-subtle)",
      background: "var(--bg-inset)",
      ...style
    }
  }, rest), list.map(t => {
    const on = value === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => pick(t.id),
      "aria-pressed": on,
      style: {
        padding: "5px 11px",
        border: 0,
        cursor: "pointer",
        borderRadius: "var(--radius-sm)",
        font: "var(--type-label)",
        letterSpacing: "var(--tracking-label)",
        textTransform: "uppercase",
        background: on ? "var(--bg-raised)" : "transparent",
        color: on ? "var(--text-primary)" : "var(--text-muted)",
        boxShadow: on ? "var(--shadow-1)" : "none",
        transition: "var(--transition-control)"
      }
    }, t.label);
  }));
}
Object.assign(__ds_scope, { ThemeSwitch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ThemeSwitch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Fixed top bar: wordmark left (no logo mark exists for this brand — the name
    is set in type), section links right, hairline base, plaster blur on scroll. */
function NavBar({
  name = "Priyanka Nandan",
  tagline,
  items = [],
  active,
  onSelect,
  action,
  blurred = true,
  mark,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(null);
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      position: "sticky",
      top: 0,
      zIndex: 20,
      height: "var(--nav-height)",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-7)",
      padding: "0 var(--gutter)",
      background: blurred ? "color-mix(in oklab,var(--bg-page) 82%,transparent)" : "var(--bg-page)",
      backdropFilter: blurred ? "var(--glass)" : undefined,
      borderBottom: "1px solid var(--border-hairline)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--space-4)",
      marginRight: "auto"
    }
  }, mark && /*#__PURE__*/React.createElement("img", {
    src: mark,
    alt: "",
    style: {
      width: 28,
      height: 28,
      alignSelf: "center"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-h2)",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--weight-regular)",
      letterSpacing: "var(--tracking-heading)",
      color: "var(--text-primary)"
    }
  }, name), tagline && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, tagline)), /*#__PURE__*/React.createElement("ul", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-7)",
      listStyle: "none",
      margin: 0,
      padding: 0
    }
  }, items.map(it => {
    const id = it.id || it;
    const label = it.label || it;
    const on = active === id;
    return /*#__PURE__*/React.createElement("li", {
      key: id
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => onSelect && onSelect(id),
      onMouseEnter: () => setHover(id),
      onMouseLeave: () => setHover(null),
      style: {
        background: "none",
        border: 0,
        padding: "6px 0",
        cursor: "pointer",
        font: "var(--type-small)",
        fontWeight: on ? "var(--weight-medium)" : "var(--weight-regular)",
        color: on ? "var(--text-primary)" : hover === id ? "var(--text-secondary)" : "var(--text-muted)",
        borderBottom: "1px solid " + (on ? "var(--border-accent)" : "transparent"),
        transition: "var(--transition-control)"
      }
    }, label));
  })), action);
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/AboutScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  Card,
  SectionHeading,
  Icon,
  StatBlock,
  PullQuote,
  MetaRow,
  Portrait,
  Tag
} = window.PriyankaNandanDesignSystem_0149be;
function AboutScreen({
  cv,
  onGoTo
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.55fr 1fr",
      gap: "var(--space-11)",
      alignItems: "end",
      padding: "var(--space-11) 0 var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "ds-label",
    style: {
      color: "var(--text-accent)",
      marginBottom: "var(--space-6)"
    }
  }, "D\xFCsseldorf \xB7 available now"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: "var(--type-display-1)",
      letterSpacing: "var(--tracking-display)",
      margin: 0
    }
  }, "I make complicated", /*#__PURE__*/React.createElement("br", null), "systems obvious."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-body-lg)",
      color: "var(--text-secondary)",
      maxWidth: "var(--measure-prose)",
      marginTop: "var(--space-7)"
    }
  }, cv.title, " \u2014 ", cv.strapline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      marginTop: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    }),
    onClick: () => onGoTo("cv")
  }, "Read the CV"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    href: "mailto:" + cv.meta[1].value,
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 16
    })
  }, "Get in touch"))), /*#__PURE__*/React.createElement(Portrait, {
    alt: "Priyanka Nandan",
    ratio: "3 / 4",
    caption: "Photography to be supplied"
  })), /*#__PURE__*/React.createElement("section", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.55fr 1fr",
      gap: "var(--space-11)",
      paddingBottom: "var(--space-10)",
      borderTop: "1px solid var(--border-hairline)",
      paddingTop: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    numbered: "01",
    eyebrow: "About",
    title: "A short version"
  }), cv.intro.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      font: "var(--type-body-lg)",
      color: i === 0 ? "var(--text-primary)" : "var(--text-secondary)",
      maxWidth: "var(--measure-prose)",
      marginTop: "var(--space-6)"
    }
  }, p)), /*#__PURE__*/React.createElement(PullQuote, {
    attribution: cv.name,
    style: {
      marginTop: "var(--space-9)"
    }
  }, "I like the part where a tangled system becomes obvious to everyone.")), /*#__PURE__*/React.createElement(Card, {
    variant: "inset",
    padding: "var(--space-7)",
    style: {
      alignSelf: "start"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "ds-label",
    style: {
      marginBottom: "var(--space-5)"
    }
  }, "Details"), /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: 0
    }
  }, cv.meta.map(m => /*#__PURE__*/React.createElement(MetaRow, {
    key: m.label,
    dense: true,
    label: m.label,
    value: m.value,
    href: m.href
  }))), /*#__PURE__*/React.createElement("p", {
    className: "ds-label",
    style: {
      margin: "var(--space-7) 0 var(--space-4)"
    }
  }, "Away from the terminal"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)"
    }
  }, cv.hobbies.map(h => /*#__PURE__*/React.createElement(Tag, {
    key: h,
    size: "sm",
    mono: false,
    tone: "outline"
  }, h))))), /*#__PURE__*/React.createElement("section", {
    style: {
      borderTop: "1px solid var(--border-hairline)",
      paddingTop: "var(--space-9)",
      paddingBottom: "var(--space-11)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    numbered: "02",
    eyebrow: "Outcomes",
    title: "What that has added up to",
    style: {
      marginBottom: "var(--space-9)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "var(--space-8)"
    }
  }, cv.stats.map(s => /*#__PURE__*/React.createElement(StatBlock, _extends({
    key: s.label
  }, s))))));
}
Object.assign(window, {
  AboutScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/CVScreen.jsx
try { (() => {
const {
  SectionHeading,
  TimelineEntry,
  Tag,
  Button,
  Icon
} = window.PriyankaNandanDesignSystem_0149be;
function CVScreen({
  cv
}) {
  const filters = ["All", "Architecture", "Data", "Cloud", "Leadership"];
  const map = {
    Architecture: ["Microservices", "REST APIs", "API gateway design", "Spring Boot"],
    Data: ["Hadoop", "PySpark", "Kafka", "SQL", "Oracle"],
    Cloud: ["Kubernetes", "Docker", "Terraform", "OpenShift", "Jenkins"],
    Leadership: ["Agile", "CI/CD"]
  };
  const [filter, setFilter] = React.useState("All");
  const match = (tech = []) => filter === "All" || tech.some(t => (map[filter] || []).includes(t));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: "var(--space-10)",
      paddingBottom: "var(--space-11)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: "var(--space-8)",
      marginBottom: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    numbered: "03",
    eyebrow: "Experience",
    title: "Fifteen years, four employers",
    description: "Banking and financial services throughout \u2014 Kolkata, Pune, Bangalore, now D\xFCsseldorf."
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 16
    })
  }, "PDF version")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      marginBottom: "var(--space-9)",
      flexWrap: "wrap"
    }
  }, filters.map(f => /*#__PURE__*/React.createElement(Tag, {
    key: f,
    interactive: true,
    active: filter === f,
    size: "sm",
    onClick: () => setFilter(f)
  }, f))), cv.roles.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.role + r.period
  }, /*#__PURE__*/React.createElement(TimelineEntry, {
    period: r.period,
    role: r.role,
    org: r.org,
    location: r.location,
    current: r.current,
    summary: r.summary,
    bullets: r.bullets || [],
    tech: r.tech || [],
    defaultOpen: true
  }), (r.projects || []).filter(p => match(p.tech)).map(p => /*#__PURE__*/React.createElement(TimelineEntry, {
    key: p.role,
    kind: "project",
    period: p.period,
    role: p.role,
    summary: p.summary,
    bullets: p.bullets,
    tech: p.tech,
    style: {
      marginLeft: "var(--space-9)"
    },
    defaultOpen: filter !== "All"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border-hairline)",
      paddingTop: "var(--space-9)",
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    numbered: "04",
    eyebrow: "Education",
    title: "Where I started",
    style: {
      marginBottom: "var(--space-8)"
    }
  }), cv.education.map(e => /*#__PURE__*/React.createElement(TimelineEntry, {
    key: e.role,
    period: e.period,
    role: e.role,
    org: e.org,
    location: e.location,
    collapsible: false
  }))));
}
Object.assign(window, {
  CVScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/CVScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/ContactScreen.jsx
try { (() => {
const {
  SectionHeading,
  Card,
  Button,
  Icon,
  MetaRow,
  PullQuote
} = window.PriyankaNandanDesignSystem_0149be;
function ContactScreen({
  cv
}) {
  const [sent, setSent] = React.useState(false);
  const field = {
    width: "100%",
    padding: "11px 13px",
    font: "var(--type-body)",
    background: "var(--bg-surface)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-default)",
    borderRadius: "var(--radius-md)"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: "var(--space-10)",
      paddingBottom: "var(--space-11)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    numbered: "06",
    eyebrow: "Contact",
    title: "Say hello",
    description: "I read everything that arrives. If it is about a role, tell me what the system looks like today.",
    style: {
      marginBottom: "var(--space-9)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-10)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "var(--space-8)"
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 28,
    color: "var(--status-positive)"
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: "var(--type-h1)"
    }
  }, "Thank you \u2014 I will reply within a day or two."), /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    onClick: () => setSent(false)
  }, "Send another")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, [["Your name", "text"], ["Email", "email"]].map(([l, t]) => /*#__PURE__*/React.createElement("label", {
    key: l,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "ds-label"
  }, l), /*#__PURE__*/React.createElement("input", {
    required: true,
    type: t,
    style: field
  }))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "ds-label"
  }, "Message"), /*#__PURE__*/React.createElement("textarea", {
    required: true,
    rows: 5,
    style: {
      ...field,
      resize: "vertical"
    }
  })), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    full: true,
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    })
  }, "Send"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: 0
    }
  }, cv.meta.map(m => /*#__PURE__*/React.createElement(MetaRow, {
    key: m.label,
    label: m.label,
    value: m.value,
    href: m.href
  }))), /*#__PURE__*/React.createElement(PullQuote, {
    style: {
      marginTop: "var(--space-9)"
    }
  }, "Fifteen years in, I still want the same thing from work: a hard system and good people to build it with."))));
}
Object.assign(window, {
  ContactScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/ContactScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/SkillsScreen.jsx
try { (() => {
const {
  SectionHeading,
  SkillGroup,
  Card,
  StatBlock,
  Tag
} = window.PriyankaNandanDesignSystem_0149be;
function SkillsScreen({
  cv
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: "var(--space-10)",
      paddingBottom: "var(--space-11)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    numbered: "05",
    eyebrow: "Skills",
    title: "The working inventory",
    description: "Ordered by how much of my week each one actually takes.",
    style: {
      marginBottom: "var(--space-9)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.6fr 1fr",
      gap: "var(--space-10)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, cv.skills.map(g => /*#__PURE__*/React.createElement("div", {
    key: g.label,
    style: {
      borderBottom: "1px solid var(--border-hairline)",
      paddingBottom: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(SkillGroup, {
    columns: true,
    label: g.label,
    items: g.items
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "accent",
    padding: "var(--space-7)"
  }, /*#__PURE__*/React.createElement(StatBlock, {
    size: "lg",
    value: "10",
    unit: "+",
    label: "Microservices on DBCTI",
    note: "Built with BDD and TDD, at close to full test coverage."
  })), /*#__PURE__*/React.createElement(Card, {
    variant: "inset",
    padding: "var(--space-7)"
  }, /*#__PURE__*/React.createElement("p", {
    className: "ds-label",
    style: {
      marginBottom: "var(--space-4)"
    }
  }, "Currently learning"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "caution",
    size: "sm"
  }, "German A1"), /*#__PURE__*/React.createElement(Tag, {
    tone: "caution",
    size: "sm"
  }, "Agentic workflows")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-small)",
      color: "var(--text-muted)",
      marginTop: "var(--space-5)"
    }
  }, "I moved to D\xFCsseldorf in 2025 and I am learning German in the evenings.")))));
}
Object.assign(window, {
  SkillsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/SkillsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/data.js
try { (() => {
window.PN_CV = {
  name: "Priyanka Nandan",
  title: "Senior Solution Architect & Tech Lead",
  strapline: "Data platforms, microservices and enterprise architecture.",
  intro: ["I design the architecture behind banking platforms — the kind that has to be right on a regulatory deadline, in more than one country, on the day the law changes.", "Fifteen years on the JVM, most recently at Deutsche Bank, where I built a metadata-driven tax data ingestion platform and an AI co-pilot on top of it. I lead teams, I still read the code, and I care most about the moment a tangled system becomes obvious to everyone."],
  meta: [{
    label: "Based in",
    value: "Düsseldorf, Germany"
  }, {
    label: "Email",
    value: "priyankanandan1406@gmail.com",
    href: "mailto:priyankanandan1406@gmail.com"
  }, {
    label: "Phone",
    value: "+49 (0)152 37602352",
    href: "tel:+4915237602352"
  }, {
    label: "LinkedIn",
    value: "linkedin.com/in/priyankanandan",
    href: "#"
  }, {
    label: "Work status",
    value: "Dependent Blue Card — can join immediately"
  }, {
    label: "Languages",
    value: "English C2 · Hindi · Bengali · German A1"
  }],
  stats: [{
    value: "15",
    unit: "yrs",
    label: "On the JVM",
    note: "Java architect and technical lead since 2009."
  }, {
    value: "100",
    unit: "+",
    label: "Regulatory feeds",
    note: "Configured through one metadata-driven ingestion platform."
  }, {
    value: "50",
    unit: "%",
    label: "Lower processing cost",
    note: "Tax data ingestion, Deutsche Bank."
  }, {
    value: "6",
    unit: "hrs",
    label: "Release prep, from 2 days",
    note: "After CI/CD automation on DBCTI."
  }],
  skills: [{
    label: "Languages",
    items: ["Java", "Python", "SQL", "Shell", "Perl"]
  }, {
    label: "Backend & frameworks",
    items: ["Spring Boot", "Spring MVC", "Hibernate", "JPA", "EJB", "REST APIs", "Microservices", "Distributed systems", "DSL development", "Drools / JRules"]
  }, {
    label: "Messaging & data",
    items: ["Kafka", "JMS", "MDB", "Hadoop", "HDFS", "PySpark", "Batch processing", "Ingestion frameworks"]
  }, {
    label: "Frontend",
    items: ["Angular", "Adobe Flex 3"]
  }, {
    label: "Databases",
    items: ["Oracle", "Sybase", "PostgreSQL", "SQL"]
  }, {
    label: "Cloud & DevOps",
    items: ["OpenShift", "AWS", "Kubernetes", "Docker", "Terraform", "Jenkins", "TeamCity", "Git", "Prometheus", "Grafana"]
  }, {
    label: "Architecture & leadership",
    items: ["Solution architecture", "Technical leadership", "API gateway design", "Event-driven architecture", "Distributed transactions", "System modernization", "Release management", "Agile / Scrum", "Mentoring", "Stakeholder management"]
  }, {
    label: "Domain",
    items: ["Banking", "Financial services", "Tax reporting", "FATCA", "CRS", "Liquidity management", "Mortgage banking", "RegTech"]
  }, {
    label: "AI tooling",
    items: ["Azure OpenAI", "Claude", "GitHub Copilot", "Prompt engineering"]
  }],
  roles: [{
    period: "10/2017 – 09/2025",
    role: "Senior Solution Architect & Tech Lead",
    org: "Deutsche Bank",
    location: "Bangalore, India",
    current: true,
    projects: [{
      period: "01/2022 – 09/2025",
      role: "Tax Reporting Platform",
      summary: "Global banking platform supporting FATCA and CRS regulatory reporting across multiple countries.",
      bullets: ["Architected and delivered the bank's AI-powered Co-Pilot platform, designing a distributed microservices architecture from scratch with Java, Spring Boot and Azure OpenAI.", "Designed a metadata-driven tax data ingestion platform with YAML-configured workflows, supporting 100+ regulatory data feeds, eliminating 35+ manual support activities and halving processing cost.", "Built ETL pipelines on Hadoop and PySpark, integrating enterprise data with AI services through REST APIs and cloud-native Kubernetes, Docker and Terraform deployments.", "Built the Client Reference Data API platform as a central integration layer, modernised legacy services into reusable components, and mentored the development teams."],
      tech: ["Java", "Spring Boot", "Microservices", "REST APIs", "Hadoop", "PySpark", "Kubernetes", "Docker", "Terraform", "Python", "SQL", "OpenShift", "Jenkins", "Agile"]
    }, {
      period: "10/2017 – 12/2021",
      role: "DBCTI — Financial Transaction Tax & Withholding",
      summary: "Enterprise tax withholding and reporting platform used across Deutsche Bank's global financial operations.",
      bullets: ["Led the migration and modernisation of legacy tax platforms onto strategic enterprise solutions, improving maintainability and regulatory compliance.", "Built backend services and UI across 10+ microservices with BDD and TDD, reaching close to full test coverage.", "Defined and implemented a strategic API gateway layer across distributed systems, standardising service integration.", "Automated CI/CD and deployment, cutting release preparation from about two days to under six hours.", "Owned feature analysis, technical design, production releases and critical incident resolution while mentoring junior engineers."],
      tech: ["Java", "Spring Boot", "JPA", "Kafka", "JMS", "Angular", "Oracle", "Tomcat", "OpenShift", "Jenkins", "CI/CD", "Agile"]
    }]
  }, {
    period: "03/2016 – 09/2017",
    role: "Senior Software Engineer",
    org: "Citibank",
    location: "Pune, India",
    summary: "Global Concentration Engine — enterprise liquidity management for treasury and cash concentration operations.",
    bullets: ["Built liquidity management services in Java, Spring and Hibernate for high-volume financial processing.", "Translated business requirements into technical designs, managed releases, and acted as SME for the Drools / JRules business rules."],
    tech: ["Java", "Spring", "Hibernate", "JMS", "MDB", "Drools", "BPMN", "WebSphere", "Oracle"]
  }, {
    period: "08/2013 – 03/2016",
    role: "Software Engineer",
    org: "Capgemini",
    location: "Kolkata, India",
    summary: "GRID — Morgan Stanley's platform for global real estate investment and asset management.",
    bullets: ["Built enterprise applications and backend services in Java and Spring MVC for global real estate investment operations.", "Supported testing, deployment and production activities, coordinating across multiple releases."],
    tech: ["Java", "Spring MVC", "Sybase", "SQL", "Agile"]
  }, {
    period: "11/2009 – 07/2013",
    role: "Software Engineer",
    org: "Cognizant",
    location: "Kolkata, India",
    summary: "BNY Mellon treasury and payment systems.",
    bullets: ["Developed and maintained treasury and payment applications in Java and Spring, delivering EDI payment processing enhancements."],
    tech: ["Java", "Spring MVC", "Hibernate", "Oracle", "Shell"]
  }],
  education: [{
    period: "07/2005 – 06/2009",
    role: "B.Tech, Information Technology",
    org: "West Bengal University of Technology",
    location: "Kolkata, India"
  }],
  hobbies: ["Reading", "Traveling", "Painting", "Crafting"]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/data.js", error: String((e && e.message) || e) }); }

__ds_ns.MetaRow = __ds_scope.MetaRow;

__ds_ns.Portrait = __ds_scope.Portrait;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.SkillGroup = __ds_scope.SkillGroup;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.TimelineEntry = __ds_scope.TimelineEntry;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ThemeSwitch = __ds_scope.ThemeSwitch;

__ds_ns.NavBar = __ds_scope.NavBar;

})();
