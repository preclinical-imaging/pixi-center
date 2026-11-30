// Public contact PIXI form -- posts to api on the Pixi Center backend
//
// Features the following security field:
// A honeypot field ("company") hidden from sighted users via CSS but
// present in the DOM; a bot that fills in every field trips it, and
// the server silently drops the message without erroring the request.

const EMPTY_FORM = { name: "", email: "", institution: "", position: "", message: "" };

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
    <section style={{ padding: "var(--sp-10) var(--sp-10) var(--sp-24)", maxWidth: 720, margin: "0 auto" }}>
      <h1 style={{
        margin: "var(--sp-4) 0 var(--sp-2)", fontFamily: "var(--font-display)",
        fontSize: 36, fontWeight: 600, letterSpacing: "-0.02em",
        color: "var(--fg-1)",
      }}>Contact PIXI Center</h1>
      <p style={{ marginBottom: "var(--sp-7)", fontSize: 15, color: "var(--fg-2)", lineHeight: 1.55 }}>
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

        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "var(--sp-4)", marginTop: "var(--sp-5)" }}>
          {submitError && (
            <span style={{ fontSize: 13, color: "var(--danger)" }}>{submitError}</span>
          )}
          <Button type="submit" variant="primary" size="lg" disabled={submitting}>
            {submitting ? "Sending…" : "Send message"}
          </Button>
        </div>
      </form>
    </section>
  );
};

const ContactThanks = () => (
  <section style={{ padding: "var(--sp-10) var(--sp-10) var(--sp-24)", maxWidth: 720, margin: "0 auto" }}>
    <div style={{
      maxWidth: 560, margin: "var(--sp-16) auto 0", textAlign: "center",
      background: "var(--pixi-white)", border: "1px solid var(--border-subtle)", borderRadius: "var(--r-md)", padding: "var(--sp-12) var(--sp-10)",
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: "50%", background: "var(--pixi-green-soft)",
        display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto var(--sp-5)",
      }}>
        <Icon name="check" size={26} color="var(--pixi-green-deep)" />
      </div>
      <h1 style={{
        margin: "0 0 var(--sp-3)", fontFamily: "var(--font-display)",
        fontSize: 24, fontWeight: 600, letterSpacing: "-0.01em",
      }}>Message sent</h1>
      <p style={{ marginBottom: "var(--sp-7)", fontSize: 14, lineHeight: 1.6, color: "var(--fg-2)" }}>
        Thanks for reaching out. PIXI Center staff will get back to you soon.
      </p>
      <a href="../home/index.html"><Button variant="primary">Back to home</Button></a>
    </div>
  </section>
);

const ContactPage = () => {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="pixi-root" data-screen-label="PIXI Center contact">
      <TopNav />
      {sent ? <ContactThanks /> : <ContactForm onSent={() => setSent(true)} />}
      <Footer />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<ContactPage />);
