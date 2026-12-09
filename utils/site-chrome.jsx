// Shared chrome for PIXI Center's public-facing pages (home, about, …) —
// top nav + footer, so every top-level page shares the same link set.
// Loaded before each page's own <Page>.jsx (see index.html files).

const NAV = [
  { label: "Dashboard", href: "/ui_kits/web_app/index.html#"},
  { label: "Browse Datasets", href: "/ui_kits/web_app/index.html#studies" },
  { label: "Submit A Dataset", href: "/submit-dataset/index.html"},
  { label: "About", href: "/about/index.html" },
];

const WorkingSetIndicator = () => {
  const { workingSet,toggle, remove } = useWorkingSet();
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef(null);

  useDismiss(rootRef, open, () => setOpen(false));

  if (workingSet.size === 0) return null;

  const count = workingSet.size;
  const label = `${count} dataset${count === 1 ? "" : "s"} in your working set`;

  const handleRemove = (id) => {
    remove(id);
    if (count <= 1) setOpen(false);
    showToast({
      tone: "info",
      message: `Removed ${id} from working set.`,
      actionLabel: "Undo",
      onAction: () => {
        toggle(id);
        showToast({
          tone: "info",
          message: `Undid removal of ${id} from working set.`,
        })
      },
    });
  };

  return (
    <div ref={rootRef} style={{ position: "relative", display: "inline-flex" }}>
      <button type="button" 
        className="pixi-working-set" 
        onClick={() => setOpen((prev) => !prev)}
        title={label} 
        aria-label={label}
        aria-expanded={open}>
        <Icon name="cart" size={24} />
        <span className="pixi-working-set_count">{count}</span>
      </button>

      {open && (
        <div
          className="pixi-card"
          role="dialog"
          aria-label="Working set datasets"
          style={{
            position: "absolute",
            top: "calc(100% + var(--sp-2))",
            left: 0,
            zIndex: 60,
            width: 320,
            borderRadius: "var(--r-lg)",
            border: "1px solid var(--border-default)",
            boxShadow: "var(--shadow-popover)",
            overflow: "hidden",
          }}
        >
          <div
            className="pixi-row"
            style={{
              justifyContent: "space-between",
              padding: "var(--sp-3) var(--sp-4)",
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            <span style={{ fontSize: "var(--fs-13)", fontWeight: 600, color: "var(--fg-1)" }}>
              Working set ({count})
            </span>
          </div>

          <div style={{ maxHeight: 240, overflowY: "auto", padding: "var(--sp-2)" }}>
            {[...workingSet].map((id) => (
              <div
                key={id}
                className="pixi-row"
                style={{
                  justifyContent: "space-between",
                  padding: "var(--sp-2)",
                  borderRadius: "var(--r-sm)",
                }}
              >
                <a
                  href={`/ui_kits/web_app/index.html#studies/${encodeURIComponent(id)}`}
                  onClick={() => setOpen(false)}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--fs-12)",
                    fontWeight: 500,
                    color: "var(--pixi-navy)",
                    textDecoration: "none",
                  }}
                >
                  {id}
                </a>
                <IconButton
                  icon="close"
                  size={13}
                  label={`Remove ${id} from working set`}
                  color="var(--fg-3)"
                  onClick={() => handleRemove(id)}
                />
              </div>
            ))}
          </div>

          <div
            style={{
              padding: "var(--sp-3) var(--sp-4)",
              background: "var(--pixi-paper)",
              borderTop: "1px solid var(--border-subtle)",
              fontSize: "var(--fs-12)",
              lineHeight: "var(--lh-normal)",
              color: "var(--fg-3)",
            }}
          >
            Batch download and storage for working sets is in development.
          </div>
        </div>
      )}
    </div>
  );
};

const TopNav = ({ workingSet }) => {
  const studies = workingSet ?? loadWorkingSetDatasets();
  return (
    <header className = "pixi-row--gap-8" style={{
      position: "sticky", 
      top: 0, 
      zIndex: 50,
      background: "rgba(255,255,255,0.92)",
      backdropFilter: "blur(8px)",
      borderBottom: "1px solid var(--border-subtle)",
      height: 64, 
      padding: "0 var(--sp-10)",
    }}>
      <a href="/home/index.html" style={{ textDecoration: "none", display: "inline-flex" }}><Logo size={26} /></a>
      <nav style={{ display: "flex", gap: "var(--sp-1)", marginLeft: "var(--sp-4)" }}>
        {NAV.map(({ label, href }) => (
          <a key={label} href={href} className="pixi-nav-link">{label}</a>
        ))}
      </nav>
      <WorkingSetIndicator studies={studies} />
      <div style={{ flex: 1 }} />
      <form
        action="/xnat/app/action/QuickSearchAction"
        method="POST"
        target="_blank"
        className = "pixi-row--gap-2"
        style={{
          height: 34, 
          padding: "0 var(--sp-3)", 
          background: "var(--pixi-paper)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--r-sm)", 
          flex: "0 1 320px", 
          minWidth: 160
        }}
      >
        <Icon name="search" size={16} color="var(--fg-3)" />
        <input
          name="searchValue"
          placeholder="Search PIXI for studies, subjects, files…"
          style={{
            flex: 1, 
            minWidth: 0, 
            textOverflow: "ellipsis", 
            border: "none", 
            background: "transparent", 
            outline: "none",
            fontFamily: "var(--font-sans)", 
            fontSize: "var(--fs-13)", 
            color: "var(--fg-1)"
          }}
        />
      </form>
      <a href="/xnat/app/template/Login.vm" target="_xnat"><Button variant="secondary" size="sm">Log in to PIXI Center</Button></a>
    </header>
  );
};

const Footer = () => (
  <>
    <ToastWrapper />
    <footer style={{
      background: "var(--pixi-white)",
      padding: "var(--sp-10) var(--sp-10) var(--sp-7)",
      fontFamily: "var(--font-sans)",
    }}>
      <div className = "pixi-page-section-lg">
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-start", gap: "var(--sp-8)", flexWrap: "wrap",
          paddingBottom: "var(--sp-6)", borderBottom: "1px solid var(--border-subtle)",
        }}>
          <div style={{ flex: "1 1 240px", maxWidth: 420 }}>
            <Logo size={22} />
            <p style={{
              margin: "var(--sp-3) 0 0", fontSize: "var(--fs-13)", color: "var(--fg-3)", lineHeight: "var(--lh-normal)",
            }}>
              PIXI Center is funded by NIH grants. Hosted in collaboration with contributing
              preclinical imaging core facilities.
            </p>
          </div>
          <div style={{ display: "flex", gap: "var(--sp-6) var(--sp-14)", flexWrap: "wrap", flex: "0 0 auto", maxWidth: "100%", marginLeft: "auto", justifyContent: "flex-end" }}>
            {[
              ["Explore", [["Datasets", "/ui_kits/web_app/index.html"]]],
              ["About", [["About PIXI Center", "/about/index.html"], ["Data Use Agreement", "/about/data-use-terms.html"]]],
              ["Contribute", [["Submit a dataset", "/submit-dataset/index.html"], ["Documentation", "#"], ["Contact", "/contact/index.html"]]],
            ].map(([title, items]) => (
              <div key={title} className ="pixi-flex-column--gap-2">
                <div className = "pixi-label">{title}</div>
                {items.map(([label, href]) => (
                  <a key={label} href={href} style={{
                    color: "var(--fg-1)", textDecoration: "none", fontSize: "var(--fs-13)",
                  }}>{label}</a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          gap: "var(--sp-4)", paddingTop: "var(--sp-5)", flexWrap: "wrap",
        }}>
          <div style={{ fontSize: "var(--fs-12)", color: "var(--fg-3)" }}>
            © 2026 PIXI Center. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "var(--sp-4)", fontSize: "var(--fs-12)" }}>
            <a href="#" style={{ color: "var(--fg-3)", textDecoration: "none" }}>Privacy policy</a>
            <a href="#" style={{ color: "var(--fg-3)", textDecoration: "none" }}>Terms</a>
            <a href="#" style={{ color: "var(--fg-3)", textDecoration: "none" }}>Accessibility</a>
          </div>
          <div style={{
            fontSize: "var(--fs-12)", color: "var(--fg-3)",
            padding: "var(--sp-1) var(--sp-3)", border: "1px solid var(--border-subtle)",
            borderRadius: "var(--r-pill)", background: "var(--pixi-paper)",
          }}>
            Funded by NIH grants
          </div>
        </div>
      </div>
    </footer>
  </>
);

Object.assign(window, { NAV, TopNav, Footer });