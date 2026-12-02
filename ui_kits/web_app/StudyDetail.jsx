// StudyDetail — single study page. Header + tabs + subjects table
const ASSET_BASE = (window.__resources && window.__resources.assetBase) || "/assets";
const FILE_ICONS = new Set(["csv", "pdf", "png", "ppt", "xls", "zip"]);
const FILE_ICON_ALIASES = {
  xlsx: "xls", xlsm: "xls", tsv: "csv",
  pptx: "ppt", jpg: "png", jpeg: "png", gif: "png",
  gz: "zip", tgz: "zip", tar: "zip", "7z": "zip",
};

const fileIconSrc = (file) => {
  const key = FILE_ICON_ALIASES[file.icon] ?? file.icon;
  if (FILE_ICONS.has(key)) {
    return `${ASSET_BASE}/file-${key}.svg`;
  } else {
    return `${ASSET_BASE}/pixi-mark.svg`;
  }  
};

const Tab = ({ children, active, onClick, count }) => (
  <button onClick={onClick} style={{
    height: 38, padding: "0 var(--sp-4)",
    background: "transparent", border: "none",
    borderBottom: `2px solid ${active ? "var(--pixi-navy)" : "transparent"}`,
    color: active ? "var(--pixi-navy)" : "var(--fg-2)",
    fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: active ? 600 : 500,
    cursor: "pointer", marginBottom: -1,
    display: "inline-flex", alignItems: "center", gap: "var(--sp-2)",
  }}>
    {children}
    {count != null && <span style={{
      fontSize: 11, color: "var(--fg-3)", fontFamily: "var(--font-mono)",
      background: "var(--pixi-cloud)", padding: "1px var(--sp-2)", borderRadius: "var(--r-xs)",
    }}>{count}</span>}
  </button>
);

const StudyDetail = ({ study }) => {
  const [tab, setTab] = React.useState("overview");

  const workingSet = loadWorkingSetDatasets();
  var buttonIcon = "";
  var buttonMessage = "";
  var buttonVariant = "";
  var buttonWording = "";

  if (!workingSet.has(study.id)) {
    buttonIcon = "plus";
    buttonMessage = `Added ${study.id} (${study.subjects} subjects) to working set.`
    buttonVariant = "success";
    buttonWording = "Add to Working Set";
  } else {
    buttonIcon = "minus";
    buttonMessage = `Removed ${study.id} (${study.subjects} subjects) from working set.`
    //placeholder variant
    buttonVariant = "danger";
    buttonWording = "Remove from Working Set";
  }

  return (
    <div style={{ fontFamily: "var(--font-sans)" }}>
      {/* Header */}
      <div style={{ padding: "var(--sp-5) var(--sp-8) 0", background: "var(--pixi-white)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "var(--sp-6)", marginBottom: "var(--sp-4)" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className = "pixi-row--gap-3" style={{ marginBottom: "var(--sp-2)" }}>
              <Eyebrow >{study.id}</Eyebrow>
              <span style={{ color: "var(--fg-4)" }}>·</span>
              <Eyebrow>{study.areaOfStudy}</Eyebrow>
              <Badge tone={study.protectionLevel} dot>{study.protectionLevel}</Badge>
            </div>
            <h1 className = "pixi-app-title">{study.title}</h1>
            <div className = "pixi-row--gap-4" style={{ marginTop: "var(--sp-3)", color: "var(--fg-3)", fontSize: 13 }}>
              <Institution  institution={study.institution}/>
              <span>·</span>
              <span>Last Updated {study.updated}</span>
            </div>
          </div>
          <Button variant={buttonVariant} icon={buttonIcon} onClick={() => {
            toggleWorkingSet(study.id);
            alert(buttonMessage);
          }}>{buttonWording}</Button>
          <div style={{ display: "flex", gap: "var(--sp-2)" }}>
            <a href={"/xnat/data/projects/" + study.id} title="Open Project in XNAT" target="_xnat"><Button variant="primary" icon="folder">View in PIXI</Button></a>
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--sp-6)", padding: "var(--sp-3) 0" }}>
          {[
            ["Subjects", study.subjects],
            ["Sessions", study.sessions],
            ["Lead", study.lead],
          ].map(([l, v]) => (
            <div key={l}>
              <div className = "pixi-label">{l}</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600,
                letterSpacing: "var(--tr-snug)", fontVariantNumeric: "tabular-nums" }}>{v}</div>
            </div>
          ))}
          <div>
            <div className = "pixi-label">Modalities</div>
            <Modalities modalities={study.modalities} size = "large" />
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "var(--sp-1)", borderBottom: "1px solid transparent" }}>
          <Tab active={tab === "overview"} onClick={() => setTab("overview")}>Overview</Tab>
          {/* <Tab active={tab === "subjects"} onClick={() => setTab("subjects")} count={study.subjects || ""}>Subjects</Tab> */}
          {/* <Tab active={tab === "imaging"} onClick={() => setTab("imaging")} count={study.sessions || ""}>Imaging</Tab> */}
          <Tab active={tab === "terms"} onClick={() => setTab("terms")}>Data Use Agreement</Tab>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "var(--sp-5) var(--sp-8)" }}>
        {tab === "overview" && <Overview study={study} />}
        {/* {tab === "subjects" && <SubjectsTable rows={SUBJECTS}/>} */}
        {tab === "terms" && <Terms study={study} />}
        {tab !== "subjects" && tab !== "overview" && tab !== "terms" && (
          <div style={{
            padding: "var(--sp-16)", textAlign: "center", background: "var(--pixi-white)",
            border: "1px solid var(--border-subtle)", borderRadius: "var(--r-md)", color: "var(--fg-3)",
          }}>
            <Icon name="layers" size={32} color="var(--pixi-mist)" />
            <div style={{ marginTop: "var(--sp-3)", fontWeight: 600, color: "var(--fg-2)" }}>{tab[0].toUpperCase() + tab.slice(1)}</div>
            <div style={{ fontSize: 13, marginTop: "var(--sp-1)" }}>Tab content not part of this kit.</div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

const OverviewCard = ({ eyebrow, children }) => (
  <div className = "pixi-card" style={{ padding: "var(--sp-5)" }}>
    <Eyebrow>{eyebrow}</Eyebrow>
    {children}
  </div>
);

const Overview = ({ study }) => (
  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "var(--sp-4)" }}>
    <div className ="pixi-flex-column--gap-4">
      <OverviewCard>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--sp-4)"}}>
          <KV label="Species" value="Mus musculus" />
          <KV label="Disease" value={study.areaOfStudy || ""} />
          <KV label="Modalities" value={(study.modalities || []).join(", ")} mono />
          {(study.sequences || []).length > 0 ? (
            <KV label="Sequences" value={study.sequences.join(", ")} mono />
          ) : (
            <KV label="Tracer" value={study.tracer || ""} mono />
          )}
          <KV label="Total Data" value={study.totalSize || ""} mono />
        </div>
      </OverviewCard>

      <OverviewCard eyebrow="Abstract">
        <p style={{ margin: "var(--sp-3) 0 0", fontSize: 14, lineHeight: "var(--lh-loose)", color: "var(--fg-2)" }}>
          <RichText>{study.abstract}</RichText>
        </p>
      </OverviewCard>

      <OverviewCard eyebrow="Data Citation">
        <p style={{ margin: "var(--sp-3) 0 0", fontSize: 13, lineHeight: "var(--lh-loose)", color: "var(--fg-2)", fontStyle: "italic" }}>
          <RichText>{study.dataCitation}</RichText>
        </p>
        <div style={{ marginTop: "var(--sp-4)", paddingTop: "var(--sp-4)", borderTop: "1px solid var(--border-subtle)" }}>
          <KV
            label="DOI"
            mono
            value={
              <a href={`https://doi.org/${study.doi}`} target="_blank" rel="noreferrer"
                 style={{ color: "var(--pixi-navy)", textDecoration: "none" }}>
                {study.doi}
              </a>
            }
          />
        </div>
      </OverviewCard>
    </div>
    <div className = "pixi-card" style={{ padding: "var(--sp-5)" }}>
      <Eyebrow>Resource files</Eyebrow>
      <div className ="pixi-flex-column--gap-3" style={{marginTop: "var(--sp-3)" }}>
        {(study.resources || []).map((file, i) => (
          <a key={i} href={file.filepath} download
             style={{
               display: "flex", gap: "var(--sp-3)", alignItems: "center",
               padding: "var(--sp-2) var(--sp-3)", margin: "0 -10px", borderRadius: "var(--r-sm)",
               color: "var(--fg-2)", textDecoration: "none",
             }}
             onMouseEnter={e => e.currentTarget.style.background = "var(--pixi-paper)"}
             onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <img src={fileIconSrc(file)} alt="" width={20} height={20} style={{ flexShrink: 0 }} />            <span style={{ flex: 1, fontSize: 13, color: "var(--fg-1)", lineHeight: "var(--lh-normal)" }}>{file.filename}</span>
            <Icon name="download" size={14} color="var(--fg-3)" />
          </a>
        ))}
        {(!study.resources || study.resources.length === 0) && (
          <div style={{ fontSize: 13, color: "var(--fg-3)" }}>No resource files.</div>
        )}
      </div>
    </div>
  </div>
);

const Terms = ({ study }) => (
  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "var(--sp-4)" }}>
    <div className ="pixi-flex-column--gap-4">
      <OverviewCard eyebrow="Terms Of Use">
        <p style={{ marginTop: "var(--sp-10)", fontSize: 14, lineHeight: "var(--lh-loose)", color: "var(--fg-2)", maxWidth: 560 }}>
          This dataset is being made available by PIXI Center and the institution named in the dataset abstract.
          Please use the Data Citation below and reference the <a href="/about/data-use-terms.html">CIRP Resource
          Sharing Policy</a>.
        </p>
      </OverviewCard>
      <OverviewCard eyebrow="Data Citation">
        <p style={{ marginTop: "var(--sp-3)", fontSize: 13, lineHeight: "var(--lh-loose)", color: "var(--fg-2)", fontStyle: "italic" }}>
          <RichText>{study.dataCitation}</RichText>
        </p>
        <div style={{ marginTop: "var(--sp-4)", paddingTop: "var(--sp-4)", borderTop: "1px solid var(--border-subtle)" }}>
          <KV
            label="DOI"
            mono
            value={
              <a href={`https://doi.org/${study.doi}`} target="_blank" rel="noreferrer"
                  style={{ color: "var(--pixi-navy)", textDecoration: "none" }}>
                {study.doi}
              </a>
            }
          />
        </div>
      </OverviewCard>
    </div>
  </div>
);

const KV = ({ label, value, mono }) => (
  <div>
    <div className = "pixi-label">{label}</div>
    <div style={{ fontSize: 14, fontFamily: mono ? "var(--font-mono)" : "var(--font-sans)", color: "var(--fg-1)" }}>{value}</div>
  </div>
);

const SubjectsTable = ({ rows, onOpen }) => (
  <div className = "pixi-card" style={{ overflow: "hidden" }}>
    <div className = "pixi-row" style={{ justifyContent: "space-between",
      padding: "var(--sp-3) var(--sp-4)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ fontSize: 13, fontWeight: 600 }}>{rows.length} subjects</div>
      <div style={{ display: "flex", gap: "var(--sp-2)" }}>
        <Button variant="secondary" size="sm" icon="sliders">Filter</Button>
        <Button variant="secondary" size="sm" icon="plus">Add subject</Button>
      </div>
    </div>
    <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-sans)", fontSize: 13 }}>
      <thead>
        <tr>
          {[["Subject","l"],["Cohort","l"],["Sex","c"],["Mass (g)","r"],["Day","r"],["",""]].map(([h, a], i) => (
            <th key={i} className="pixi-th"
              style={{ textAlign: a === "r" ? "right" : a === "c" ? "center" : undefined }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(s => (
          <tr key={s.id} onClick={() => onOpen(s)} style={{ cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--pixi-paper)"}
              onMouseLeave={e => e.currentTarget.style.background = "var(--pixi-white)"}>
            <td className="pixi-td" style={{ fontFamily: "var(--font-mono)", fontWeight: 500, color: "var(--fg-1)" }}>{s.id}</td>
            <td className="pixi-td" style={{ color: "var(--fg-2)" }}>{s.cohort}</td>
            <td className="pixi-td" style={{ textAlign: "center", color: "var(--fg-2)" }}>{s.sex}</td>
            <td className="pixi-td" style={{ textAlign: "right", fontVariantNumeric: "tabular-nums", fontFamily: "var(--font-display)", fontWeight: 500 }}>{s.mass.toFixed(1)}</td>
            <td className="pixi-td" style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{s.day}</td>
            <td className="pixi-td" style={{ width: 32 }}>
              <Icon name="chevronRight" size={16} color="var(--fg-4)" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

Object.assign(window, { StudyDetail});