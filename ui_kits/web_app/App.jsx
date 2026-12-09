// App shell — wires views

const STUDY_HASH = /^#studies\/(.+)$/;
const PIXI_SAVE_STATE = { view: "pixi.studiesView", scroll: "pixi.scrollPositions" };
const pixiSaveStateGet = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } };
const pixiSaveStateSet = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} };

// Maps a #hash to a nav section — shared by the initial page load and the
// hashchange listener below, so a link that only changes the hash (no full
// page reload — e.g. the address bar, or back/forward) still navigates.
function navFromHash(hash) {
  if (hash === "#studies" || STUDY_HASH.test(hash)) return "studies";
  return "home";
}

const App = () => {
  const { studies } = useStudies();
  const studiesRef = React.useRef(studies);
  studiesRef.current = studies;

  const [nav, setNav] = React.useState(
    () => (typeof location !== "undefined") ? navFromHash(location.hash) : "studies"
  );
  const [openStudy, setOpenStudy] = React.useState(null);
  const [studiesView, setStudiesView] = React.useState(
    () => (pixiSaveStateGet(PIXI_SAVE_STATE.view) === "list" ? "list" : "grid")
  );

  const [toast, setToast] = React.useState(null);
  const toastTimer = React.useRef(null);
  const showToast = (nextToast) => {
    setToast(nextToast);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  };

  React.useEffect(() => () => clearTimeout(toastTimer.current), []);

  const [workingSet, setWorkingSet] = React.useState(loadWorkingSetDatasets);
  const toggleWorkingSet = (study) => {
    const adding = !workingSet.has(study.id);
    const next = new Set(workingSet);
    adding ? next.add(study.id) : next.delete(study.id);
    setWorkingSet(next);
    saveWorkingSetDatasets(next);

    showToast({
      tone: adding ? "success" : "info",
      message: `${adding ? "Added" : "Removed"} ${study.id} (${study.subjects} subjects) ${adding ? "to" : "from"} working set.`,
      actionLabel: "Undo",
      onAction: () => {
        const reverted = new Set(next);
        adding ? reverted.delete(study.id) : reverted.add(study.id);
        setWorkingSet(reverted);
        saveWorkingSetDatasets(reverted);
        setToast(null);
      },
    });
  };

  const mainRef = React.useRef(null);
  const positions = React.useRef(null);
  if (positions.current === null) {
    try { positions.current = JSON.parse(pixiSaveStateGet(PIXI_SAVE_STATE.scroll) || "{}"); }
    catch { positions.current = {}; }
  }
  const saveTimer = React.useRef(null);
  const savePositions = () => pixiSaveStateSet(PIXI_SAVE_STATE.scroll, JSON.stringify(positions.current));

  const showView = (nav, study = null) => {
    setNav(nav);
    setOpenStudy(study);
  };

  const onNavigate  = (n) => { history.pushState(null, "", n === "home" ? location.pathname : "#" + n); showView(n); };
  const onOpenStudy = (s) => { history.pushState(null, "", "#studies/" + encodeURIComponent(s.id)); showView("studies", s); };

  React.useEffect(() => pixiSaveStateSet(PIXI_SAVE_STATE.view, studiesView), [studiesView]);
  
  // Deep-link support: the public Home page's "Recent datasets" cards link
  // here as index.html#study/<id> — open that study's detail view once the
  // study list has loaded.
  React.useEffect(() => {
    const match = typeof location !== "undefined" && location.hash.match(/^#studies\/(.+)$/);
    if (!match || !studies.length) return;
    const study = studies.find(s => s.id === decodeURIComponent(match[1]));
    if (study) showView("studies", study);
  }, [studies]);

  // A #hash-only change (address bar edit, back/forward, an in-page link)
  // doesn't reload the document, so it wouldn't otherwise reach the nav
  // state set up above on mount — listen for it explicitly.
  React.useEffect(() => {
    const onHashChange = () => {
      const match = location.hash.match(STUDY_HASH);
      if (match) {
        const studyReference = studiesRef.current.find(x => x.id === decodeURIComponent(match[1]));
        if (studyReference) showView("studies", studyReference);
        return;
      }
      setOpenStudy(null);
      setNav(navFromHash(location.hash));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  React.useEffect(() => {
    window.addEventListener("pagehide", savePositions);
    return () => window.removeEventListener("pagehide", savePositions);
  }, []);

  React.useLayoutEffect(() => {
    if (!mainRef.current) return;
    const visitedBefore = !!(history.state && history.state.key);
    const key = entryKey();
    mainRef.current.scrollTop = visitedBefore ? (positions.current[key] || 0) : 0;
  }, [nav, openStudy, studies.length]);

  const getUUID = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return Math.random().toString(36).slice(2);
  };

  const entryKey = () => {
    if (!history.state || !history.state.key) {
      history.replaceState({ key: getUUID()}, "");
    }
    return history.state.key;
  };

  const handleScroll = (e) => {
    positions.current[entryKey()] = e.currentTarget.scrollTop;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(savePositions, 200);
  };

  React.useLayoutEffect(() => {
    if (!mainRef.current) return;
    const visitedBefore = !!(history.state && history.state.key);
    const key = entryKey();
    mainRef.current.scrollTop = visitedBefore ? (positions.current[key] || 0) : 0;
  }, [nav, openStudy]);

  let view;
  if (openStudy) view = <StudyDetail study={openStudy}
    workingSet={workingSet} onToggleWorkingSet={toggleWorkingSet}/>;
  else if (nav === "studies") view = (
    <Studies
      onOpenStudy={onOpenStudy}
      view={studiesView} onViewChange={setStudiesView}
      workingSet={workingSet} onToggleWorkingSet={toggleWorkingSet}
    /> 
  );
  else view = <HomeView onOpenStudy={onOpenStudy} onNavigate={onNavigate} workingSet={workingSet} onToggleWorkingSet={toggleWorkingSet}/>;

  return (
    <div className="pixi-root" style={{
      height: "100vh", display: "flex",
      background: "var(--pixi-paper)", position: "relative", overflow: "hidden",
    }}>
      <div className ="pixi-flex-column" style={{ flex: 1, minWidth: 0, position: "relative" }}>
        <TopNav workingSet={workingSet} />
        <main ref={mainRef} style={{ flex: 1, overflow: "auto", background: "var(--pixi-paper)" }} onScroll={handleScroll}>
          {view}
        </main>
        <Toast
          message={toast?.message}
          tone={toast?.tone}
          actionLabel={toast?.actionLabel}
          onAction={toast?.onAction}
          onDismiss={() => setToast(null)}
        />
      </div>
    </div>
  );
};

// ---------- Data Snapshot: summary stats + charts ----------

// Sessions-by-modality pie chart — each study's session count is split evenly
// across the modalities it lists then summed per modality across the library.
function summarizeSessionsByModality(studies) {
  const totals = new Map();
  for (const study of studies) {
    if (!study.modalities || !study.modalities.length || !study.modalitiesByCount || study.modalitiesByCount.size === 0) continue;
    for (const modality of study.modalities) {
      let modalityShare = study.modalitiesByCount[modality];
      totals.set(modality, (totals.get(modality) || 0) + modalityShare);
    }
  }
  return [...totals.entries()].map(([modality, count]) => ({ modality, count }));
}

// Fixed modality → color assignment, so a slice's color always identifies
// the same modality rather than shifting with its rank in the data.
const MODALITY_COLORS = { MR: "var(--pixi-chart-blue)", SR: "var(--pixi-chart-orange)", CT: "var(--pixi-chart-green)", PET: "var(--pixi-chart-yellow)" };
const MODALITY_COLOR_FALLBACK = "var(--pixi-slate)";

function polarPoint(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutSlicePath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  const p1 = polarPoint(cx, cy, rOuter, endAngle);
  const p2 = polarPoint(cx, cy, rOuter, startAngle);
  const p3 = polarPoint(cx, cy, rInner, startAngle);
  const p4 = polarPoint(cx, cy, rInner, endAngle);
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 1 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ");
}

const SessionsByModalityChart = ({ modalities }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const pieChartSlices = React.useMemo(() => {
    const sortedModalities = [...modalities].sort((a, b) => b.count - a.count);
    const total = sortedModalities.reduce((sum, d) => sum + d.count, 0) || 1;
    let angle = 0;
    return sortedModalities.map(({ modality, count }) => {
      const startAngle = angle;
      angle += (count / total) * 360;
      return {
        modality, count, pct: count / total,
        startAngle, endAngle: angle,
        color: MODALITY_COLORS[modality] || MODALITY_COLOR_FALLBACK,
      };
    });
  }, [modalities]);

  const total = pieChartSlices.reduce((sum, d) => sum + d.count, 0);
  const size = 200, cx = size / 2, cy = size / 2, rOuter = 92, rInner = 56;

  return (
    <div className ="pixi-flex-column--gap-6" style={{
      background: "var(--pixi-white)", borderRadius: "var(--r-xl)",
      border: "1px solid var(--border-default)",
      padding: "var(--sp-7) var(--sp-7) var(--sp-6)",
      boxShadow: "var(--shadow-popover)",
    }}>
      <div>
        <h3 className="pixi-card-title" style={{ marginTop: "var(--sp-3)"}}>Sessions by modality</h3>
      </div>

      <div className = "pixi-row--gap-8">
        <svg viewBox={`0 0 ${size} ${size}`}
          style={{ flex: "1 1 0", minWidth: 120, maxWidth: 340, height: "auto", opacity: mounted ? 1 : 0, transition: "opacity 480ms var(--ease-out)" }}>          
          {pieChartSlices.map(s => (
            <path key={s.modality} d={donutSlicePath(cx, cy, rOuter, rInner, s.startAngle, s.endAngle)}
                  fill={s.color} stroke="var(--pixi-white)" strokeWidth={2} />
          ))}
          <text x={cx} y={cy - 6} textAnchor="middle" style={{
            fontFamily: "var(--font-display)", fontSize: "var(--fs-22)", fontWeight: 600,
            letterSpacing: "var(--tr-tight)", fill: "var(--fg-1)",
          }}>{Math.round(total).toLocaleString()}</text>
          <text x={cx} y={cy + 14} textAnchor="middle" style={{
            fontFamily: "var(--font-sans)", fontSize: "var(--fs-11)", fontWeight: 600,
            letterSpacing: "var(--tr-label)", textTransform: "uppercase", fill: "var(--fg-3)",
          }}>Sessions</text>
        </svg>

        <div className ="pixi-flex-column--gap-3" style={{ flex: "0 0 auto" }}>
          {pieChartSlices.map(s => (
            <div key={s.modality} className = "pixi-row--gap-3">
              <span style={{ width: 10, height: 10, borderRadius: "var(--r-xs)", background: s.color, flexShrink: 0 }} />
              <span style={{
                fontFamily: "var(--font-sans)", fontSize: "var(--fs-13)", fontWeight: 500, color: "var(--fg-1)", flex: 1,
              }}>{s.modality}</span>
              <span style={{
                fontFamily: "var(--font-mono)", fontSize: "var(--fs-12)", fontWeight: 500,
                color: "var(--fg-3)", fontVariantNumeric: "tabular-nums", flexShrink: 0,
              }}>{Math.round(s.count).toLocaleString()} · {(s.pct * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{
        fontSize: "var(--fs-12)", color: "var(--fg-3)", lineHeight: "var(--lh-normal)",
        paddingTop: 14, borderTop: "1px solid var(--border-subtle)",
      }}>
        Sessions which do not have listed modality are not included.
      </div>
    </div>
  );
};

const HomeView = ({ onOpenStudy, onNavigate, workingSet, onToggleWorkingSet }) => {
  const { studies } = useStudies();

  const diseaseAreas = React.useMemo(() => summarizeDiseaseAreas(studies), [studies]);
  const modalities = React.useMemo(() => summarizeSessionsByModality(studies), [studies]);

  // Same counts, computed the same way, as the public home page's hero
  // stats (see home/Home.jsx's Hero component).
  const stats = React.useMemo(() => {
    const institutions = new Set(studies.map(study => study.institution).filter(Boolean));
    const sum = (key) => studies.reduce((total, study) => total + (Number(study[key]) || 0), 0);
    return {
      institutions: institutions.size,
      datasets: studies.length,
      subjects: sum("subjects"),
      sessions: sum("sessions"),
      modalities: modalities.length,
      diseaseAreas: diseaseAreas.length
    };
  }, [studies]);

  // Most recently updated first
  const recentStudies = React.useMemo(
    () => [...studies].sort((a, b) => (b.updated || "").localeCompare(a.updated || "")).slice(0, 4),
    [studies]
  );

  return (
    <div style={{ fontFamily: "var(--font-sans)" }}>
      <div className = "pixi-page-section-lg" style={{ padding: "var(--sp-6) var(--sp-10)"}}>
        <h1 className="pixi-app-title" style={{ marginTop: "var(--sp-2)", marginBottom: "var(--sp-6)"}}>Site Dashboard</h1>

        <section style={{ marginBottom: "var(--sp-10)" }}>
          <h2 style={{ marginBottom: "var(--sp-3)", fontFamily: "var(--font-display)", fontSize: "var(--fs-18)", fontWeight: 600 }}>Data Snapshot</h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "var(--sp-4)", marginBottom: "var(--sp-7)" }}>
            {[
              ["Institutions", stats.institutions],
              ["Datasets", stats.datasets],
              ["Subjects", stats.subjects],
              ["Sessions", stats.sessions],
              ["Modalities", stats.modalities],
              ["Disease Areas", stats.diseaseAreas]
            ].map(([l, v]) => (
              <div key={l} className = "pixi-card" style={{ padding: "var(--sp-4)" }}>
                <div className = "pixi-label">{l}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--fs-32)", fontWeight: 600, letterSpacing: "var(--tr-tight)", color: "var(--fg-1)", fontVariantNumeric: "tabular-nums" }}>{v.toLocaleString()}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-4)" }}>
            <DiseaseAreaChart diseaseAreas={diseaseAreas} />
            <SessionsByModalityChart modalities={modalities} />
          </div>
        </section>

        <div className = "pixi-row" style={{ justifyContent: "space-between", marginBottom: "var(--sp-3)" }}>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--fs-18)", fontWeight: 600 }}>Recent studies</h2>
          <Button variant="ghost" size="lg" icon="arrowRight" onClick={() => onNavigate("studies")}>View all</Button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "var(--sp-4)" }}>
          {recentStudies.map(study => <StudyCard key={study.id} study={study} onOpen={onOpenStudy}
            inWorkingSet={workingSet.has(study.id)}
            onButtonPress={() => onToggleWorkingSet(study)} />)}
        </div>
      </div>
      <Footer />
    </div>
  );
};

Object.assign(window, { App, HomeView, SessionsByModalityChart });