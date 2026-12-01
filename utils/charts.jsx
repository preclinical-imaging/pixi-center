//Houses chart elements used in multiple locations

const DISEASE_CHART_DEFAULTS = {
  "barColor": "#1E3C87",
  "barCount": 7,
  "sortByCount": true,
  "showValues": true
};

function summarizeDiseaseAreas(studies) {
  const totals = new Map();
  for (const study of studies) {
    if (!study.areaOfStudy) continue;
    totals.set(study.areaOfStudy, (totals.get(study.areaOfStudy) || 0) + (Number(study.subjects) || 0));
  }
  return [...totals.entries()].map(([area, count]) => ({ area, count }));
}

const DiseaseAreaChart = ({ diseaseAreas }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const sorted = React.useMemo(() => {
    const out = [...diseaseAreas];
    return DISEASE_CHART_DEFAULTS.sortByCount
      ? out.sort((a, b) => b.count - a.count)
      : out.sort((a, b) => a.area.localeCompare(b.area));
  }, [diseaseAreas]);

  const rows = sorted.slice(0, Math.max(3, Math.min(8, DISEASE_CHART_DEFAULTS.barCount)));
  const max = Math.max(1, ...diseaseAreas.map(d => d.count));

  return (
    <div style={{
      background: "var(--pixi-white)",
      borderRadius: "var(--r-lg)",
      border: "1px solid var(--border-default)",
      padding: "var(--sp-7) var(--sp-7) var(--sp-6)",
      boxShadow: "0 var(--sp-6) var(--sp-16) rgba(16,24,40,.10), 0 var(--sp-2) var(--sp-5) rgba(16,24,40,.06)",
      display: "flex", flexDirection: "column", gap: "var(--sp-6)",
    }}>
      <div>
        <h3 style={{
          margin: "var(--sp-3) 0 0", fontFamily: "var(--font-display)",
          fontSize: 22, fontWeight: 600, letterSpacing: "var(--tr-snug)", color: "var(--fg-1)",
        }}>
          Most studied areas of disease by subject count
        </h3>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-4)" }}>
        {rows.map(({ area, count }, i) => {
          const pct = (count / max) * 100;
          return (
            <div key={area} style={{ display: "flex", flexDirection: "column", gap: "var(--sp-2)" }}>
              <div style={{
                display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--sp-3)",
              }}>
                <span style={{
                  fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 500,
                  color: "var(--fg-1)", lineHeight: "var(--lh-snug)", minWidth: 0,
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>{area}</span>
                {DISEASE_CHART_DEFAULTS.showValues && (
                  <span style={{
                    fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 500,
                    color: "var(--fg-3)", fontVariantNumeric: "tabular-nums", flexShrink: 0,
                  }}>{count}</span>
                )}
              </div>
              <div style={{
                height: 9, borderRadius: "var(--r-pill)", background: "var(--pixi-cloud)", overflow: "hidden",
              }}>
                <div style={{
                  height: "100%", borderRadius: "var(--r-pill)", background: DISEASE_CHART_DEFAULTS.barColor,
                  width: mounted ? `${pct}%` : "0%",
                  transition: `width 720ms var(--ease-out) ${i * 70}ms`,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

Object.assign(window, { DiseaseAreaChart, summarizeDiseaseAreas });