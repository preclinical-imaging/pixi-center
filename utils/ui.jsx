// Shared UI primitives: tokens via CSS vars, simple, neat.
// Usage: load AFTER React via <script type="text/babel" src="ui.jsx"></script>.

const PixiMark = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    {/* Open C ring — navy */}
    <path d="M50 8a42 42 0 1 0 42 42h-12a30 30 0 1 1-30-30Z" fill="var(--pixi-navy)" />
    {/* Green crescent inside */}
    <circle cx="36" cy="50" r="14" fill="var(--pixi-green)" />
    <circle cx="40" cy="50" r="10" fill="var(--pixi-white)" />
    {/* Yellow half disc */}
    <path d="M58 38a12 12 0 0 1 0 24Z" fill="var(--pixi-yellow)" />
  </svg>
);

const Logo = ({ size = 28 }) => (
  <img
    src={(window.__resources && window.__resources.logoWide) || "/assets/pixi-logo-wide.png"}
    alt="PIXI Center"
    style={{ height: size, width: "auto", display: "block" }}
  />
);

// --- Lucide-style icons (1.5 stroke) ---
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: { flexShrink: 0 },
  };
  const paths = {
    search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <><path d="M5 12h14" /></>,
    flask: <><path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 1.7 3h12.6A2 2 0 0 0 20 19l-6-10V3" /><path d="M7 14h10" /></>,
    library: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    bell: <><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10 21a2 2 0 0 0 4 0" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
    folder: <><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    list: <><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></>,
    chevronDown: <><polyline points="6 9 12 15 18 9" /></>,
    chevronRight: <><polyline points="9 18 15 12 9 6" /></>,
    close: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
    home: <><path d="M3 9.5 12 3l9 6.5V20a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z" /></>,
    activity: <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></>,
    queue: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
    play: <><polygon points="5 3 19 12 5 21 5 3" /></>,
    zoomIn: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" /></>,
    zoomOut: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><line x1="8" y1="11" x2="14" y2="11" /></>,
    layers: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
    arrowRight: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
    moreHorizontal: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    sliders: <><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></>,
    check: <><polyline points="20 6 9 17 4 12" /></>,
    cart: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>,
  };
  return <svg {...props}>{paths[name] || null}</svg>;
};

const Button = ({ children, variant = "secondary", size = "md", icon, onClick, type = "button", disabled, title = "" }) => {
  const sizes = {
    xs: { h: 20, px: "var(--sp-2)", fs: "var(--fs-12)", gap: "var(--sp-1)", ic: 12 },
    sm: { h: 28, px: "var(--sp-3)", fs: "var(--fs-13)", gap: "var(--sp-2)", ic: 14 },
    md: { h: 36, px: "var(--sp-4)", fs: "var(--fs-14)", gap: "var(--sp-2)", ic: 16 },
    lg: { h: 44, px: "var(--sp-5)", fs: "var(--fs-16)", gap: "var(--sp-3)", ic: 18 },
  };
  const s = sizes[size];
  const variants = {
    primary: { bg: "var(--pixi-navy)", color: "var(--pixi-white)", border: "transparent", hover: "var(--pixi-navy-deep)" },
    secondary: { bg: "var(--pixi-white)", color: "var(--pixi-ink)", border: "var(--border-default)", hover: "var(--pixi-cloud)" },
    ghost: { bg: "transparent", color: "var(--pixi-ink)", border: "transparent", hover: "var(--pixi-cloud)" },
    danger: { bg: "var(--pixi-white)", color: "var(--danger)", border: "var(--pixi-danger-line)", hover: "var(--danger-bg)" },
    success: { bg: "var(--pixi-green-deep)", color: "var(--pixi-white)", border: "transparent", hover: "var(--pixi-green)" },
    inverse: { bg: "transparent", color: "var(--pixi-white)", border: "rgba(255,255,255,.22)", hover: "rgba(255,255,255,.10)" },
  };
  const v = variants[variant];
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      title = {title}
      style={{
        display: "inline-flex", alignItems: "center", gap: s.gap,
        height: s.h, padding: `0 ${s.px}`,
        fontFamily: "var(--font-sans)", fontSize: s.fs, fontWeight: 500,
        borderRadius: "var(--r-sm)", border: `1px solid ${v.border}`,
        background: hover && !disabled ? v.hover : v.bg,
        color: v.color,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background 120ms",
        whiteSpace: "nowrap",
      }}
    >
      {icon && <Icon name={icon} size={s.ic} />}
      {children}
    </button>
  );
};

const WorkingSetButton = ({ inSet, onToggle, size = "sm", labeled = false }) => (
  <Button variant={inSet ? "danger" : "success"} 
    size={size}
    icon={inSet ? "minus" : "plus"}
    title={inSet ? "Remove from Cohort Manager" : "Add to Cohort Manager"}
    onClick={(e) => { e.stopPropagation(); onToggle(); }}>
    {labeled && (inSet ? "Remove from Cohort Manager" : "Add to Cohort Manager")}
  </Button>
);

const IconButton = ({ icon, label, size = 14, color = "inherit", onClick }) => (
  <button
    type="button" aria-label={label} onClick={onClick}
    style={{
      display: "inline-flex", 
      border: "none", 
      background: "transparent",
      color, 
      cursor: "pointer", 
      padding: 1, 
      borderRadius: "var(--r-xs)",
    }}
  >
    <Icon name={icon} size={size} />
  </button>
);

// --- Badge / status pill ---
const Badge = ({ children, tone = "protected", dot }) => {
  const tones = {
    public: { bg: "var(--pixi-green-soft)", color: "var(--pixi-green-deep)", dot: "var(--pixi-green)" },
    protected: { bg: "var(--pixi-yellow-soft)", color: "var(--pixi-yellow-ink)", dot: "var(--pixi-yellow)" },
    draft: { bg: "var(--pixi-navy-soft)", color: "var(--pixi-navy)", dot: "var(--pixi-navy)" }
  };
  const t = tones[tone] || tones.protected;
  return (
    <span className ="pixi-badge-span" style={{
      background: t.bg, color: t.color
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.dot }} />}
      {children}
    </span>
  );
};

const Avatar = ({ initials, size = 28, color }) => {
  const colors = ["var(--pixi-navy)", "var(--pixi-graphite)", "var(--pixi-green-deep)", "var(--pixi-yellow-ink)"];
  const c = color || colors[(initials.charCodeAt(0) || 0) % colors.length];
  return (
    <span className = "pixi-avatar-span" style={{
      width: size, 
      height: size, 
      background: c, 
      fontSize: size * 0.38,
    }}>{initials}</span>
  );
};

const AvatarStack = ({ people, max = 4, size = 24 }) => {
  const shown = people.slice(0, max);
  const overflow = people.length - shown.length;
  return (
    <span style={{ display: "inline-flex" }}>
      {shown.map((p, i) => (
        <span key={i} style={{ marginLeft: i ? -8 : 0, border: "2px solid var(--pixi-white)", borderRadius: "50%", display: "inline-flex" }}>
          <Avatar initials={p} size={size} />
        </span>
      ))}
      {overflow > 0 && (
        <span style={{ marginLeft: -8, border: "2px solid var(--pixi-white)", borderRadius: "50%", display: "inline-flex" }}>
          <Avatar initials={`+${overflow}`} size={size} color="var(--pixi-steel)" />
        </span>
      )}
    </span>
  );
};

// --- FieldLabel (shared label row: text + required asterisk) ---
const FieldLabel = ({ children, required }) => (
  <span style={{ fontSize: "var(--fs-12)", fontWeight: 600, color: "var(--fg-2)" }}>
    {children}{required && <span style={{ color: "var(--danger)" }}> *</span>}
  </span>
);

// --- Field (text input + label) ---
const Field = ({ label, value, onChange, placeholder, error, type = "text", required, maxLength }) => {
  const len = (value || "").length;
  const atLimit = Boolean(maxLength && len >= maxLength);
  
  return (
    <label className = "pixi-flex-column--gap-2">
      <FieldLabel required={required}>{label}</FieldLabel>
      <input
        className={`pixi-field-input pixi-base-border ${error ? "pixi-border-error" : ""}`}
        type={type}
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
      />
      {error ? (
        <span style={{ fontSize: "var(--fs-12)", color: "var(--danger)" }}>{error}</span>
      ) : atLimit && (
        <span style={{ fontSize: "var(--fs-12)", color: "var(--pixi-yellow-ink)" }}>
          Character limit reached ({len}/{maxLength}).
        </span>
      )}
    </label>
  );
};

// --- TextArea (multi-line + label) ---
const TextArea = ({ label, value, onChange, placeholder, error, required, rows = 4, helper, maxLength }) => {
  const len = (value || "").length;
  const atLimit = Boolean(maxLength && len >= maxLength);
  
  return (
    <label className = "pixi-flex-column--gap-2">
      <FieldLabel required={required}>{label}</FieldLabel>
      <textarea
        className={`pixi-text-area pixi-base-border ${error ? "pixi-border-error" : ""}`}
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        required={required}
        maxLength={maxLength}
      />
      {error ? (
        <span style={{ fontSize: "var(--fs-12)", color: "var(--danger)" }}>{error}</span>
      ) : (
        <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--sp-3)", fontSize: "var(--fs-12)" }}>
          <span style={{ color: atLimit ? "var(--pixi-yellow-ink)" : "var(--fg-3)" }}>
            {atLimit ? `Character limit reached (${maxLength} max).` : helper}
          </span>
          {maxLength && (
            <span style={{
              fontFamily: "var(--font-mono)",
              fontVariantNumeric: "tabular-nums",
              color: atLimit ? "var(--pixi-yellow-ink)" : "var(--fg-3)",
              flexShrink: 0,
            }}>
              {len}/{maxLength}
            </span>
          )}
        </div>
      )}
    </label>
  );
};

// --- Select (native single-select + label) ---
const Select = ({ label, value, onChange, options, placeholder = "Select…", error, required }) => {
  return (
    <label className = "pixi-flex-column--gap-2">
      <FieldLabel required={required}>{label}</FieldLabel>
      <div style={{ position: "relative" }}>
        <select
          className={`pixi-select pixi-base-border ${error ? "pixi-border-error" : ""}`}
          value={value || ""}
          onChange={(e) => onChange?.(e.target.value)}
          required={required}
          style={{ color: value ? "var(--fg-1)" : "var(--fg-3)" }}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <div style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          <Icon name="chevronDown" size={14} color="var(--fg-3)" />
        </div>
      </div>
      {error && <span style={{ fontSize: "var(--fs-12)", color: "var(--danger)" }}>{error}</span>}
    </label>
  );
};

// --- MultiSelect (searchable, chip-based multi-select + label) ---
const MultiSelect = ({ label, value = [], onChange, options, placeholder = "Choose options", error, required, helper }) => {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const rootRef = React.useRef(null);
  const inputRef = React.useRef(null);

  React.useEffect(() => {
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const filtered = options.filter(o =>
    !value.includes(o) && o.toLowerCase().includes(query.toLowerCase())
  );

  const add = (o) => {
    onChange?.([...value, o]);
    setQuery("");
    inputRef.current?.focus();
  };
  const remove = (o) => onChange?.(value.filter(v => v !== o));

  return (
    <div ref={rootRef} className = "pixi-flex-column--gap-2" style={{ position: "relative" }}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <div
        className={`pixi-multi-select pixi-base-border ${error ? "pixi-border-error" : ""}`}
        onClick={() => { setOpen(true); inputRef.current?.focus(); }}
      >
        {value.map(v => (
          <span key={v} className="pixi-multi-select-span"> {v}
            <IconButton icon="close" size={11} color="var(--pixi-navy)" label={`Remove ${v}`}
              onClick={(e) => { e.stopPropagation(); remove(v); }} />
          </span>
        ))}
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder={value.length ? "" : placeholder}
          className="pixi-multi-select-input"
        />
      </div>
      {helper && !error && <span style={{ fontSize: "var(--fs-12)", color: "var(--fg-3)" }}>{helper}</span>}
      {error && <span style={{ fontSize: "var(--fs-12)", color: "var(--danger)" }}>{error}</span>}
      {open && (
        <div className = "pixi-card" style={{
          position: "absolute", 
          top: "100%", 
          left: 0, 
          right: 0, 
          marginTop: "var(--sp-1)", 
          zIndex: 20,
          boxShadow: "var(--shadow-sm)",
          maxHeight: 260, 
          overflowY: "auto", 
          padding: "var(--sp-1)",
        }}>
          {filtered.length === 0 && (
            <div style={{ padding: "var(--sp-2) var(--sp-3)", fontSize: "var(--fs-13)", color: "var(--fg-3)" }}>No matches</div>
          )}
          {filtered.map(o => (
            <div
              key={o}
              onClick={() => add(o)}
              style={{
                padding: "var(--sp-2) var(--sp-3)", borderRadius: "var(--r-sm)", cursor: "pointer",
                fontFamily: "var(--font-sans)", fontSize: "var(--fs-13)", color: "var(--fg-1)",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--pixi-cloud)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Toast = ({ message, tone = "info", onDismiss, actionLabel, onAction }) => {
  if (!message) return null;
  const dotColors = {
    success: "var(--pixi-green)",
    warning: "var(--pixi-yellow)",
    danger: "var(--danger)",
    info: "var(--pixi-navy)",
  };
  return (
    <div role="status" aria-live="polite" className="pixi-toast">
      <span
        className="pixi-toast__dot"
        style={{ background: dotColors[tone] || dotColors.info }}
      />
      <span className="pixi-toast__message">{message}</span>
      {actionLabel && onAction && (
        <button type="button" className="pixi-toast__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
      <IconButton icon="close" size={14} label="Dismiss notification" color="var(--fg-3)" onClick={onDismiss} />
    </div>
  );
};

// --- Eyebrow / label ---
const Eyebrow = ({ children }) => (
  <div className = "pixi-eyebrow" >{children}</div>
);

const FormSection = ({ title, children }) => (
  <div className = "pixi-card" style={{ padding: "var(--sp-6)" }}>
    {title && (
      <h2 style={{
        marginBottom: "var(--sp-4)", 
        fontFamily: "var(--font-display)", 
        fontSize: "var(--fs-18)", 
        fontWeight: 600,
        letterSpacing: "var(--tr-snug)", 
        color: "var(--fg-1)",
      }}>{title}</h2>
    )}
    <div className = "pixi-flex-column--gap-4">
      {children}
    </div>
  </div>
);

const StudyCard = ({ study, href, onOpen, inWorkingSet, onButtonPress }) => {
  const Tag = href ? "a" : "button";
  const tagProps = href ? { href } : { type: "button", onClick: () => onOpen(study) };
  const isLink = Boolean(href);

  return (
    <Tag
      {...tagProps}
      className="pixi-card pixi-card--interactive"
      style={{
        display: "flex", 
        flexDirection: "column", 
        gap: "var(--sp-4)",
        padding: "var(--sp-4)", 
        textAlign: "left",
        textDecoration: "none", 
        color: "inherit",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div className = "pixi-flex-column--gap-3">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--sp-3)" }}>
          <Eyebrow>{study.id}</Eyebrow>
          <div className = "pixi-row--gap-2" >
            <Badge tone={study.protectionLevel} dot>{study.protectionLevel}</Badge>
            {!isLink && (
              <WorkingSetButton inSet={inWorkingSet} onToggle={() => onButtonPress(study)}></WorkingSetButton>
            )}
          </div>
        </div>
        <div>
          <div title={study.title} style={{
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
            fontFamily: "var(--font-display)", fontSize: "var(--fs-16)", fontWeight: 600,
            letterSpacing: "var(--tr-snug)", lineHeight: "var(--lh-snug)", color: "var(--fg-1)",
          }}>{study.title}</div>
          <div style={{ fontSize: "var(--fs-12)", color: "var(--fg-3)", marginTop: "var(--sp-1)" }}>
            {study.areaOfStudy}
          </div>
        </div>
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--sp-3)",
        paddingTop: "var(--sp-3)", borderTop: "1px solid var(--border-subtle)",
      }}>
        {[["Subjects", study.subjects], ["Sessions", study.sessions]].map(([label, value]) => (
          <div key={label}>
            <div className="pixi-label--num">{label}</div>
            <div style={{
              fontFamily: "var(--font-display)", fontSize: "var(--fs-16)", fontWeight: 600,
              letterSpacing: "var(--tr-snug)", fontVariantNumeric: "tabular-nums", color: "var(--fg-1)",
            }}>{value}</div>
          </div>
        ))}
        <div>
          <div className="pixi-label--tags">Modalities</div>
          <Modalities modalities={study.modalities} size="small" />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--sp-3)" }}>
        {study.institution && <Institution institution={study.institution} />}
        <span style={{ fontSize: "var(--fs-12)", color: "var(--fg-3)" }}>updated {study.updated}</span>
      </div>
    </Tag>
  );
};

const ThanksSection = ({ headerValue, paragraphValue, linkValue }) => {
  return (
    (<section className = "pixi-page-section" style={{ padding: "var(--sp-10) var(--sp-10) var(--sp-24)" }}>
      <div className = "pixi-card" style={{
        maxWidth: 560, margin: "var(--sp-16) auto 0", textAlign: "center", padding: "var(--sp-12) var(--sp-10)",
      }}>
        <div className = "pixi-row" style={{
          width: 56, height: 56, borderRadius: "50%", background: "var(--pixi-green-soft)",
          justifyContent: "center", margin: "0 auto var(--sp-5)",
        }}>
          <Icon name="check" size={26} color="var(--pixi-green-deep)" />
        </div>
        <h1 style={{
          margin: "0 0 var(--sp-3)", fontFamily: "var(--font-display)",
          fontSize: "var(--fs-24)", fontWeight: 600, letterSpacing: "var(--tr-snug)",
        }}>{headerValue}</h1>
        <p style={{ marginBottom: "var(--sp-7)", fontSize: "var(--fs-14)", lineHeight: "var(--lh-normal)", color: "var(--fg-2)" }}>
        {paragraphValue}
        </p>
        <a href="../home/index.html"><Button variant="primary">{linkValue}</Button></a>
      </div>
    </section>
    )
  )
};

const Row = ({ children, cols = 2}) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: "var(--sp-4)" }}>{children}</div>
);

const Modalities = ({ modalities, size }) => {
  const MODALITY_SIZES = {
    small: { fontSize: "var(--fs-11)", padding: "2px 6px", radius: "var(--r-xs)"},
    large: { fontSize: "var(--fs-13)", padding: "3px 9px", radius: "var(--r-sm)"},
  };
  const modalitySize = MODALITY_SIZES[size];
  return (
    <div style={{ display: "flex", gap: "var(--sp-1)", flexWrap: "wrap" }}>
      {modalities.map(modality => (
        <span key={modality} className = "pixi-modality-span" 
          style={{ fontSize: modalitySize.fontSize, borderRadius: modalitySize.radius, padding: modalitySize.padding }}>
          {modality}
        </span>
      ))}
    </div>
  )
};

const Institution = ({ institution }) => {
  return (<span className="pixi-institution-span">{institution}</span>)
};

const RichText = ({ children }) => {
  const parts = String(children ?? "").split(/(<\/?(?:i|em|b|strong|sub|sup)>)/gi);
  const root = [];
  const stack = [{ tag: null, kids: root }];

  parts.forEach((part, i) => {
    const match = part.match(/^<(\/?)(i|em|b|strong|sub|sup)>$/i);
    const top = stack[stack.length - 1];
    if (!match) { if (part) top.kids.push(part); return; }
    const tag = match[2].toLowerCase();
    if (!match[1]) {
      stack.push({ tag, kids: [] });
    } else if (top.tag === tag) {
      stack.pop();
      stack[stack.length - 1].kids.push(React.createElement(tag, { key: i }, ...top.kids));
    } else {
      top.kids.push(part); 
    }
  });
  while (stack.length > 1) {
    const { tag, kids } = stack.pop();
    stack[stack.length - 1].kids.push(`<${tag}>`, ...kids);
  }
  return <>{root}</>;
};

const WORKING_SET_KEY = "pixi.datasetWorkingSet";
const WORKING_SET_EVENT = "pixi:workingset";

function loadWorkingSetDatasets() {
  try {
    const ids = JSON.parse(sessionStorage.getItem(WORKING_SET_KEY) || "[]");
    return new Set(Array.isArray(ids) ? ids : []);
  } catch { return new Set(); }
}

function saveWorkingSetDatasets(workingSets) {
  try { 
    sessionStorage.setItem(WORKING_SET_KEY, JSON.stringify([...workingSets]));
    window.dispatchEvent(new Event(WORKING_SET_EVENT));
  } catch {}
}

const useWorkingSet = () => {
  const [workingSet, setWorkingSet] = React.useState(loadWorkingSetDatasets);

  React.useEffect(() => {
    const sync = () => setWorkingSet(loadWorkingSetDatasets());
    window.addEventListener(WORKING_SET_EVENT, sync);
    return () => window.removeEventListener(WORKING_SET_EVENT, sync);
  }, []);

  const toggle = (id) => {
    const next = new Set(loadWorkingSetDatasets());
    next.has(id) ? next.delete(id) : next.add(id);
    saveWorkingSetDatasets(next);
  };

  const remove = (id) => {
    const next = new Set(loadWorkingSetDatasets());
    next.delete(id);
    saveWorkingSetDatasets(next);
  };

  return { workingSet, toggle, remove };
};

const useDismiss = (ref, open, onClose) => {
  React.useEffect(() => {
    if (!open) return;
    const onClick = (e) => { if (!ref.current?.contains(e.target)) onClose(); };
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
};

const TOAST_EVENT = "pixi:toast";

function showToast( toast ) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: toast }));
}

const ToastWrapper = () => {
  const [toast, setToast] = React.useState(null);
  const timerRef = React.useRef(null);

  React.useEffect(() => {
    const onToast = (e) => {
      const next = e.detail;
      setToast(next);
      clearTimeout(timerRef.current);
      if (next) {
        timerRef.current = setTimeout(() => setToast(null), next.duration ?? 4000);
      }
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      clearTimeout(timerRef.current);
    };
  }, []);

  const dismiss = () => {
    clearTimeout(timerRef.current);
    setToast(null);
  };

  return (
    <Toast
      message={toast?.message}
      tone={toast?.tone}
      actionLabel={toast?.actionLabel}
      onAction={toast?.onAction ? () => { dismiss(); toast.onAction(); } : undefined}
      onDismiss={dismiss}
    />
  );
};

Object.assign(window, { 
  PixiMark, Logo, Icon, Button, WorkingSetButton, IconButton, Badge, Avatar, AvatarStack, 
  Field, TextArea, Select, MultiSelect, Toast, Eyebrow, FormSection, StudyCard, ThanksSection, 
  Row, Modalities, Institution, RichText, loadWorkingSetDatasets, saveWorkingSetDatasets,
  useWorkingSet, useDismiss, showToast, ToastWrapper });