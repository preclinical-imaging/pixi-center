// Public contact PIXI form -- posts to api on the Pixi Center backend
//
// Features the following security field:
// A honeypot field ("company") hidden from sighted users via CSS but
// present in the DOM; a bot that fills in every field trips it, and
// the server silently drops the message without erroring the request.

const EMPTY_FORM = { name: "", email: "", institution: "", position: "", message: "" };

const thanksHeader = "Message sent";
const thanksMain = "Thanks for reaching out. PIXI Center staff will get back to you soon.";
const thanksLink = "Back to home";

const ContactForm = ({ onSent }) => {
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [company, setCompany] = React.useState(""); // honeypot — real visitors leave this blank
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState(null);
  const set = (key) => (v) => setForm(f => ({ ...f, [key]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/xnat/xapi/pixiCenter/contactPixi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          ...form,
          company,
        }),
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

      onSent?.();
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className = "pixi-page-section" style={{ padding: "var(--sp-10) var(--sp-10) var(--sp-24)"}}>
      <h1 style={{
        margin: "var(--sp-4) 0 var(--sp-2)", fontFamily: "var(--font-display)",
        fontSize: "var(--fs-36)", fontWeight: 600, letterSpacing: "var(--tr-tight)",
        color: "var(--fg-1)",
      }}>Contact PIXI Center</h1>
      <p style={{ marginBottom: "var(--sp-7)", fontSize: "var(--fs-16)", color: "var(--fg-2)", lineHeight: "var( --lh-normal)" }}>
        Questions about datasets, contributing your own data, or the PIXI platform — send us a
        message and PIXI Center staff will follow up. Fields marked with an asterisk (*) are required.
      </p>

      <form onSubmit={handleSubmit}>
        <FormSection>
          <Row cols={2}>
            <Field label="Name" required value={form.name} onChange={set("name")} placeholder="Jane Doe" />
            <Field label="Email" required type="email" value={form.email} onChange={set("email")} placeholder="jane.doe@example.edu" />
          </Row>
          <Row cols={2}>
            <Field label="Institution" value={form.institution} onChange={set("institution")} placeholder="e.g. Washington University in St. Louis" />
            <Field label="Position" value={form.position} onChange={set("position")} placeholder="e.g. Postdoctoral Researcher" />
          </Row>
          <TextArea
            label="Message" required rows={6}
            value={form.message} onChange={set("message")}
            placeholder="How can we help?"
          />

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

        <div className = "pixi-row--gap-4" style={{ justifyContent: "flex-end", marginTop: "var(--sp-5)" }}>
          {submitError && (
            <span style={{ fontSize: "var(--fs-13)", color: "var(--danger)" }}>{submitError}</span>
          )}
          <Button type="submit" variant="primary" size="lg" disabled={submitting}>
            {submitting ? "Sending…" : "Send message"}
          </Button>
        </div>
      </form>
    </section>
  );
};

const ContactPage = () => {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="pixi-root" data-screen-label="PIXI Center contact">
      <TopNav />
      {sent ? <ThanksSection headerValue={thanksHeader} paragraphValue={thanksMain} linkValue={thanksLink} />: <ContactForm onSent={() => setSent(true)} />}
      <Footer />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<ContactPage />);