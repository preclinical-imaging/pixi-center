// Home page for PIXI Center.
// Data is fetched once and cached for every section on this page.

const Hero = () => {
  const { studies } = useStudies();
  const diseaseAreas = React.useMemo(() => summarizeDiseaseAreas(studies), [studies]);
  const stats = React.useMemo(() => {
    const institutions = new Set(studies.map(study => study.institution).filter(Boolean));
    const sum = (key) => studies.reduce((total, study) => total + (Number(study[key]) || 0), 0);
    return {
      institutions: institutions.size,
      datasets: studies.length,
      subjects: sum("subjects"),
      sessions: sum("sessions"),
    };
  }, [studies]);

  return (
    <section className = "pixi-page-section-lg" style={{
      display: "grid",
      gridTemplateColumns: "1.05fr 1fr",
      gap: "var(--sp-12)",
      alignItems: "center",
      padding: "var(--sp-18) var(--sp-10) var(--sp-14)",
    }}>
      <div>
        <Eyebrow >Preclinical research · open data</Eyebrow>
        <h1 className = "pixi-display" style={{ marginTop: "var(--sp-3)", marginBottom: "var(--sp-4)"}}>
          A shared workbench for <span style={{color:"var(--pixi-navy)"}}>preclinical</span> imaging research.
        </h1>
        <p style={{
          marginBottom: "var(--sp-7)",
          fontFamily: "var(--font-sans)",
          fontSize: "var(--fs-18)", 
          lineHeight: "var( --lh-normal)",
          color: "var(--fg-2)",
          maxWidth: 560,
          textWrap: "pretty",
        }}>
          PIXI Center hosts curated preclinical imaging datasets, compute, and a peer-to-peer
          knowledge base — built so investigators, study directors, and core facilities can
          share methods and reproduce results across institutions.
        </p>
        <div style={{ display: "flex", gap: "var(--sp-3)", alignItems: "center" }}>
          <a href="/ui_kits/web_app/index.html"><Button variant="primary" size="lg" icon="arrowRight">Browse datasets</Button></a>
          <a href="../about/index.html"><Button variant="ghost" size="lg">Learn more</Button></a>
        </div>
        <div style={{
          display: "flex", gap: "var(--sp-6)", marginTop: "var(--sp-9)",
          paddingTop: "var(--sp-5)", borderTop: "1px solid var(--border-subtle)",
        }}>
          {[
            ["Institutions", stats.institutions],
            ["Datasets", stats.datasets],
            ["Subjects", stats.subjects],
            ["Sessions", stats.sessions],
          ].map(([l, v]) => (
            <div key={l}>
              <div style={{
                fontFamily: "var(--font-display)", fontSize: "var(--fs-28)", fontWeight: 600,
                letterSpacing: "var(--tr-snug)", fontVariantNumeric: "tabular-nums",
                color: "var(--fg-1)",
              }}>{v.toLocaleString()}</div>
              <div className = "pixi-label">{l}</div>
            </div>
          ))}
        </div>
      </div>
      <DiseaseAreaChart diseaseAreas={diseaseAreas} />
    </section>
  );
};

// ---------- Section 1: What can I find ----------
const FindCard = ({ icon, title, body }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className ="pixi-flex-column--gap-4"
      style={{
        background: "var(--pixi-white)",
        border: `1px solid ${hover ? "var(--border-default)" : "var(--border-subtle)"}`,
        borderRadius: "var(--r-lg)", padding: "var(--sp-7) var(--sp-6)",
        boxShadow: hover ? "var(--shadow-sm)" : "none",
        transition: "box-shadow 120ms, border-color 120ms",
      }}>
      <div style={{
        width: 44, height: 44, borderRadius: "var(--r-md)",
        background: "var(--pixi-navy-soft)",
        color: "var(--pixi-navy)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon name={icon} size={22} />
      </div>
      <h3 style={{
        margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--fs-22)", fontWeight: 600,
        letterSpacing: "var(--tr-snug)", color: "var(--fg-1)",
      }}>{title}</h3>
      <p style={{
        margin: 0, fontSize: "var(--fs-14)", lineHeight: "var( --lh-normal)", color: "var(--fg-2)",
      }}>{body}</p>
    </div>
  );
};

const FindSection = () => (
  <section className = "pixi-page-section-lg" style={{ padding: "var(--sp-18) var(--sp-10) var(--sp-8)" }}>
    <div style={{ marginBottom: "var(--sp-8)" }}>
      <Eyebrow>Overview</Eyebrow>
      <h2 className="pixi-section-title" style={{ marginTop: "var(--sp-2)", textWrap: "balance" }}>
        What can I find in PIXI Center?
      </h2>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap:  "var(--sp-4)" }}>
      <FindCard
        icon="layers"
        title="Preclinical datasets"
        body="Curated imaging studies — PET, CT, MRI, optical — with subject metadata, protocols, and reconstruction parameters preserved end-to-end."
      />
      <FindCard
        icon="activity"
        title="Compute resources"
        body="Reproducible analysis environments with shared GPU compute, ROI workflows, and reconstruction pipelines that run next to the data."
      />
      <FindCard
        icon="library"
        title="Knowledge base"
        body="Method notes, protocol templates, and validated SOPs from contributing investigators and core facilities, citable by version."
      />
    </div>
    <div style={{ display: "flex", justifyContent: "center", marginTop: "var(--sp-9)" }}>
      <a href="../about/index.html"><Button variant="secondary" size="lg" icon="arrowRight">About PIXI Center</Button></a>
    </div>
  </section>
);

// ---------- Section 2: Recent datasets ----------
// Cards show the first four datasets from API.
const RecentSection = () => {
  const { studies } = useStudies();
  // Most recently updated first — study.updated is an ISO "YYYY-MM-DD"
  // string, so a plain descending string compare sorts it chronologically.
  const recent = React.useMemo(
    () => [...studies].sort((a, b) => (b.updated || "").localeCompare(a.updated || "")).slice(0, 4),
    [studies]
  );

  return (
    <section className = "pixi-page-section-lg" style={{ padding: "var(--sp-8) var(--sp-10) var(--sp-18)" }}>
      <div style={{
        display: "flex", alignItems: "flex-end", justifyContent: "space-between",
        gap: "var(--sp-6)", marginBottom: "var(--sp-6)", flexWrap: "wrap",
      }}>
        <div style={{ flex: "1 1 auto", minWidth: 0 }}>
          <Eyebrow>Studies · recent</Eyebrow>
          <h2 className="pixi-section-title" style={{ marginTop: "var(--sp-2)", whiteSpace: "nowrap" }}>
            Recent datasets
          </h2>
        </div>
      </div>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--sp-4)" }}>
        {recent.map(study => (
          <StudyCard key={study.id} study={study} href={`../ui_kits/web_app/index.html#studies/${encodeURIComponent(study.id)}`} />
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "var(--sp-8)" }}>
        <a href="/ui_kits/web_app/index.html"><Button variant="primary" size="lg" icon="arrowRight">Browse datasets</Button></a>
      </div>
    </section>
  );
};

const HomePage = () => {
  return (
    <div className="pixi-root" data-screen-label="PIXI Center home">
      <TopNav />
      <Hero />
      <FindSection />
      <RecentSection />
      <Footer />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<HomePage />);