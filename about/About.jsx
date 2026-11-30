// About page for PIXI Center

const proseP = {
  marginBottom: "var(--sp-5)",
  fontFamily: "var(--font-sans)",
  fontSize: 16,
  lineHeight: 1.65,
  color: "var(--fg-2)",
};

const AboutHeader = () => (
  <section style={{
    padding: "var(--sp-18) var(--sp-10) var(--sp-2)",
    maxWidth: 760, margin: "0 auto",
  }}>
    <h1 style={{
      margin: "var(--sp-4) 0 var(--sp-6)",
      fontFamily: "var(--font-display)",
      fontSize: 44, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1,
      color: "var(--fg-1)",
    }}>
      About PIXI Center
    </h1>
    <p style={{
      ...proseP,
      fontSize: 19, lineHeight: 1.55, color: "var(--fg-1)", fontWeight: 500,
    }}>
      PIXI Center is a domain-specific data management and sharing (DMS) resource to enable
      Centralized Learning in oncologic preclinical imaging.
    </p>
  </section>
);

const Mission = () => (
  <section style={{ padding: "var(--sp-2) var(--sp-10) var(--sp-14)", maxWidth: 760, margin: "0 auto" }}>
    <p style={proseP}>
      The <a href="https://pixi-documentation.readthedocs.io/en/latest/" target="_blank" rel="noreferrer"
             style={{ color: "var(--pixi-navy)" }}>
        Preclinical Imaging XNAT-Enabled Informatics (PIXI) platform
      </a> is an open-source extension of the XNAT imaging platform of imaging informatic
      research tools. XNAT offers the ability to import and control access to imaging
      modalities and clinical data, view and annotate images, run analysis pipelines and
      store results, and collaborate with sites and scientific contributors around the
      world. PIXI offers a layer of support for subject modeling and areas of study
      specific to the preclinical research world.
    </p>
    <p style={proseP}>
      Where PIXI exists to support the process of managing a preclinical research program,
      PIXI Center exists to publish the results of those preclinical research efforts, for
      the benefit of the scientific community.
    </p>
    <p style={proseP}>
      PIXI Center houses a growing collection of freely accessible preclinical datasets,
      contributed by PIXI sites around the world. Preclinical researchers can come to PIXI
      Center to search and discover preclinical imaging datasets, associated metadata, and
      linked biology related to their area of disease study. In addition, PIXI Center
      enables centralized learning to apply AI pipelines, taking advantage of the
      computational environment in PIXI.
    </p>
    <p style={{ ...proseP, marginBottom: "var(--sp-8)" }}>
      Overall, the next development of PIXI is expected to have a profound impact on
      management of preclinical imaging datasets and associated correlative data (e.g.,
      -OMICS, spatial) as well as advanced needs in computational preclinical imaging and
      analytics to support the complexity and growing demands in preclinical cancer
      imaging which will ultimately support translational oncologic precision medicine.
    </p>
    <a href="../ui_kits/web_app/index.html">
      <Button variant="primary" size="lg" icon="arrowRight">Browse datasets</Button>
    </a>
  </section>
);

const Contributing = () => (
  <section style={{
    padding: "var(--sp-14) var(--sp-10) var(--sp-20)", maxWidth: 760, margin: "0 auto",
    borderTop: "1px solid var(--border-subtle)",
  }}>
    <h2 style={{
      margin: "var(--sp-12) 0 var(--sp-5)",
      fontFamily: "var(--font-display)",
      fontSize: 28, fontWeight: 600, letterSpacing: "-0.01em",
      color: "var(--fg-1)",
    }}>
      Contributing datasets to PIXI Center
    </h2>
    <p style={proseP}>
      The goal of PIXI Center is to support the aggregation of published preclinical
      datasets, making them widely available for public research consumption. Datasets
      are attributed to their source institution and made available under a
      singular <a href="data-use-terms.html" style={{ color: "var(--pixi-navy)" }}>data
      usage agreement</a>. Datasets are tagged and filterable by modality, tracers and
      sequences, areas of disease study, and counts of preclinical subjects, image
      sessions, and scans.
    </p>
    <p style={proseP}>
      PIXI Center also supports the building of a custom cohort of data pulling from these
      published datasets to allow for the assembly of large datasets for analysis and
      comparison. The PIXI Center front end connects to the XNAT-powered PIXI backend
      where data is hosted.
    </p>
    <p style={proseP}>
      There are multiple ways to contribute your preclinical dataset to PIXI Center.
    </p>
    <ol style={{ ...proseP, paddingLeft: "var(--sp-5)", marginBottom: "var(--sp-5)" }}>
      <li style={{ marginBottom: "var(--sp-3)" }}>
        If you have your own local collection of imaging and clinical data but have never
        used PIXI before, you can work with PIXI Center staff to get it imported into a
        new project in the backing PIXI application.
      </li>
      <li>
        If you already have PIXI installed at your institution, you can use the XNAT
        Project Sync (XSync) plugin to publish your dataset to PIXI Center.
      </li>
    </ol>
    <p style={{ ...proseP, marginBottom: "var(--sp-8)" }}>
      Both methods of contributing begin with filling out an application to submit your
      dataset.
    </p>
    <a href="../submit-dataset/index.html">
      <Button variant="primary" size="lg" icon="arrowRight">Submit a dataset</Button>
    </a>
  </section>
);

const AboutPage = () => (
  <div className="pixi-root" data-screen-label="PIXI Center about">
    <TopNav />
    <AboutHeader />
    <Mission />
    <Contributing />
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<AboutPage />);