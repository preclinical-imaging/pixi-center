// Public dataset proposal form -- posts to api on the Pixi Center backend
//
// The "Primary Disease Area of Study" option list is a curated sample pulled from
// the live TCIA proposal form (tcia-streamlit.duckdns.org/proposal), which backs
// this field with a large controlled vocabulary (NCIt histology terms). This kit
// seeds the same searchable-multiselect behavior with a representative subset
// rather than the full multi-thousand-term list.

const HISTOLOGIC_DIAGNOSIS_OPTIONS = [
  "Adenocarcinoma",
  "Alzheimer's Disease",
  "Amyotrophic Lateral Sclerosis (ALS)",
  "Breast Cancer",
  "Brain Cancer / Glioma",
  "Carcinoma",
  "Cervical Cancer",
  "Colon Cancer",
  "Diabetes",
  "Esophageal Cancer",
  "Heart Disease",
  "Kidney Disease",
  "Leukemia",
  "Lung Cancer",
  "Lymphoma",
  "Mesothelioma",
  "Melanoma / Skin Cancer",
  "Parkinson's Disease",
  "Sarcoma"
];

const IMAGING_MODALITY_OPTIONS = ["MR", "PET", "CT", "Ultrasound", "Mammogram", "X-Ray", "Whole Slide Image"];
const IMAGING_FORMAT_OPTIONS = ["NIFTI", "DICOM", "Inveon", "BLI", "Other"];

const EMPTY_FORM = {
  contactName: "", contactEmail: "", 
  title: "", authors: "", identifier: "", institutions: "", studyAbstract: "", doi: "",
  histologicDiagnoses: [], modalities: [], format: "",
  subjects: "", sessions: "", diskSpace: "",
};

const thanksHeader = "Proposal submitted";
const thanksMain = "Thank you for submitting your dataset proposal. PIXI Center administrators will be in touch to discuss next steps and data uploads.";
const thanksLink = "Browse datasets";

const SubmitDatasetForm = ({ onSubmitted }) => {
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [company, setCompany] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState(null);
  const set = (key) => (v) => setForm(f => ({ ...f, [key]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const splitList = (value, separator = ",") =>
      String(value || "").split(separator).map(item => item.trim()).filter(Boolean);

    const payload = {
      ...form,
      authors: splitList(form.authors),
      institutions: splitList(form.institutions, ";"),
      company,
    };

    try {
      const res = await fetch("/xnat/xapi/pixiCenter/submitDataset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        let message = text;
        try {
          const data = JSON.parse(text);
          message = data.message || data.error || text;
        } catch {
          // Body wasn't JSON; use the raw text
        }
        throw new Error(message || `Server responded ${res.status}`);
      }

      onSubmitted?.(form);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className = "pixi-page-section" style={{ padding: "var(--sp-10) var(--sp-10) var(--sp-24)" }}>
      <h1 style={{
        margin: "var(--sp-4) 0 var(--sp-2)", fontFamily: "var(--font-display)",
        fontSize: "var(--fs-36)", fontWeight: 600, letterSpacing: "var(--tr-tight)",
        color: "var(--fg-1)",
      }}>Submit a dataset</h1>
      <p style={{ marginBottom: "var(--sp-7)", fontSize: "var(--fs-16)", color: "var(--fg-2)", lineHeight: "var(--lh-normal)"}}>
        Propose a new dataset for inclusion in the PIXI Center library. Fields marked with an asterisk (*) are required.
      </p>

      <form className ="pixi-flex-column--gap-4" onSubmit={handleSubmit}>
        <FormSection title="Contact">
          <Row cols={2}>
            <Field label="Contact Name" required maxLength={128} value={form.contactName} onChange={set("contactName")} placeholder="Jane Doe" />
            <Field label="Contact Email" required maxLength={128} type="email" value={form.contactEmail} onChange={set("contactEmail")} placeholder="jane.doe@example.edu" />
          </Row>
        </FormSection>

        <FormSection title="Publication Details">
          <Field label="Dataset Title" required maxLength={512} value={form.title} onChange={set("title")} placeholder="Descriptive title for the dataset" />
          <Field label="Authors" value={form.authors} onChange={set("authors")} placeholder="e.g. Doe J, Smith A, Lee K" />
          <Row cols={3}>
            <Field label="Dataset Identifier" required maxLength={64} value={form.identifier} onChange={set("identifier")} placeholder="e.g. PXI-2411-D" />
            <Field label="Institution(s)" required value={form.institutions} onChange={set("institutions")} placeholder="e.g. Washington University in St. Louis" />
            <Field label="DOI" maxLength={128} value={form.doi} onChange={set("doi")} placeholder="10.7937/xxxx" />
          </Row>
          <TextArea
            label="Abstract" 
            required 
            rows={5}
            maxLength={1024}
            value={form.studyAbstract} onChange={set("studyAbstract")}
            placeholder="Provide a brief overview of the dataset, under 1000 characters."
            helper="Include subject count, imaging types, supporting data, and potential research applications."
          />
        </FormSection>

        <FormSection title="Data Collection Details">
          <Row cols={3}>
            <MultiSelect
              label="Primary Disease Area of Study"
              options={HISTOLOGIC_DIAGNOSIS_OPTIONS}
              value={form.histologicDiagnoses}
              onChange={set("histologicDiagnoses")}
            />
            <MultiSelect
              label="Imaging Modalities"
              options={IMAGING_MODALITY_OPTIONS}
              value={form.modalities}
              onChange={set("modalities")}
            />
            <Select
              label="Imaging Format"
              options={IMAGING_FORMAT_OPTIONS}
              value={form.format}
              onChange={set("format")}
            />
          </Row>
          <Row cols={3}>
            <Field label="Number of Subjects" type="number" value={form.subjects} onChange={set("subjects")} placeholder="e.g. 40" />
            <Field label="Number of Sessions" type="number" value={form.sessions} onChange={set("sessions")} placeholder="e.g. 80" />
            <Field label="Required Disk Space" value={form.diskSpace} onChange={set("diskSpace")} placeholder="e.g. 12 GB" />
          </Row>

          {/* Honeypot: off-screen, not display:none (some bots skip that),
            unreachable by tab order, and not read by screen readers —
            real visitors never see or fill it in. */}
          <div aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
            <label>
              Company
              <input
                type="text" tabIndex={-1} autoComplete="off"
                value={company} onChange={(e) => setCompany(e.target.value)}
              />
            </label>
          </div>
        </FormSection>

        <div className = "pixi-row--gap-4" style={{ justifyContent: "flex-end"}}>
          {submitError && (
            <span style={{ fontSize: "var(--fs-13)", color: "var(--danger)" }}>{submitError}</span>
          )}
          <Button type="submit" variant="primary" size="lg" disabled={submitting}>
            {submitting ? "Submitting…" : "Submit"}
          </Button>
        </div>
      </form>
    </section>
  );
};

const SubmitDatasetPage = () => {
  const [submitted, setSubmitted] = React.useState(false);
  return (
    <div className="pixi-root" data-screen-label="PIXI Center submit dataset">
      <TopNav />
      {submitted ? <ThanksSection headerValue={thanksHeader} paragraphValue={thanksMain} linkValue={thanksLink} /> : <SubmitDatasetForm onSubmitted={() => setSubmitted(true)} />}
      <Footer />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<SubmitDatasetPage />);