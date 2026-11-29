// Default content for the island homepage. Descriptions match Faye's resume
// (Forward Deployed Engineer version) where the two overlap; projects that
// aren't on that resume keep the wording from the classic homepage.
// Anything marked PLACEHOLDER still needs real material from Faye.

export const PROFILE = {
  name: 'Faye (Fei) Xia',
  shortName: 'Faye Xia',
  tagline: 'AI systems developer building LLM agents, API integrations, and retrieval pipelines',
  intro:
    'I’m Fei, a CMU Chemical Engineering student and AI startup co-founder. ' +
    'I’m drawn to unmet user needs and the data that reveals them, and enjoy turning ' +
    'open-ended questions into practical technical solutions that make everyday experiences better.',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/fayexia05' },
    { label: 'GitHub', url: 'https://github.com/feixia2754' },
    { label: 'Email', url: 'mailto:feix2@andrew.cmu.edu' },
  ],
  education: {
    school: 'Carnegie Mellon University',
    degree: 'B.S. Chemical Engineering · Minors in Machine Learning and Biomedical Engineering',
    when: 'Expected May 2028 · Pittsburgh, PA',
  },
  honors: [
    'Dean’s List, Fall 2024 and Spring 2026',
    'CMU ChESS Research Fellowship, $4,500 (2025); presented at the Berg Scholars Symposium',
    'Patent co-inventor, “Stem cell exosome-based hair restorer and its application” (2024)',
    'Top 20 Projects Gallery, 15-112, Monument Valley replica (2025)',
  ],
  skills: [
    ['Languages', 'Python, SQL, C/C++, MATLAB'],
    ['Engineering', 'OAuth, REST APIs, Git, GitHub Actions, pytest'],
    ['AI & data', 'Gemini API, GPT-4.1, RAG, text-to-SQL, Databricks, scikit-learn, RDKit, Power BI, NumPy, pandas'],
    ['Machine learning', 'LLM agents, symbolic regression, XGBoost, random forest, feature engineering, cross-validation'],
    ['Design & simulation', 'SolidWorks, COMSOL Multiphysics, 3D printing, Opentrons Flex'],
    ['Wet lab', 'protein purification, Western blot, gel electrophoresis, yeast transformation, TEM, in vivo studies'],
  ],
};

// Résumé versions offered on the site (nav menu and Work panel).
export const RESUMES = [
  { label: 'AI Engineering', note: 'LLM agents, integrations, retrieval', url: 'assets/resume/Faye_Xia_Resume_AI_Engineering.pdf' },
  { label: 'Product Management', note: 'Product, prioritization, cross-team work', url: 'assets/resume/Faye_Xia_Resume_Product.pdf' },
  { label: 'Research', note: 'ML, LLM evaluation, bioengineering', url: 'assets/resume/Faye_Xia_Resume_Research.pdf' },
];

// story: optional sections for the project page (context, did, results, notes).
// A section appears only when it has content.
// kind: 'experience' | 'research' | 'project'
// cover: { type: 'svg' } is a generated flowchart, 'slides' is a swipeable deck preview
// (a slide ending in .svg is drawn inline, e.g. a flowchart between deck pages),
// 'site' cycles screenshots of a live website.
export const WORKS = [
  {
    id: 'pg', kind: 'experience', cover: { type: 'slides', label: 'Final review, Jul 2026', slides: ['assets/pg/s-01.jpg', 'assets/covers/pg.svg', ...Array.from({ length: 8 }, (_, i) => `assets/pg/s-${String(i + 2).padStart(2, '0')}.jpg`)] }, hue: 200,
    title: 'Procter & Gamble — Digital Innovation Intern',
    meta: 'Oral Care R&D · Cincinnati, OH · May–Aug 2026',
    summary: 'Built a GPT-4.1 research agent and the document pipeline behind it for Oral Care R&D researchers.',
    details: [
      'Built a GPT-4.1 research agent combining Databricks Vector Search (RAG) and Genie (text-to-SQL). Raised exact document retrieval from 50% to 90% (10/20 to 18/20) versus vector search alone on the same prompts.',
      'Automated legacy document downloads, evidence extraction, and code classification for Databricks with a single-command CLI. Averaged ~80% parsing success across sampled batches from a ~10,000-document repository.',
      'Embedded the assistant in a Power BI dashboard after researchers reported losing time switching between search and source documents. 30+ researchers tried the tool, and it remained in use after the internship.',
    ],
    story: {
      "context": "Researchers answering \"what claims have we made for this product?\" had to dig through proof-of-claim documents that were unstructured, spread across several databases and not searchable by product code. Simple lookups took significant time.",
      "did": [
        "Built a single-command CLI that downloads review documents, extracts their embedded attachments and finds formula codes using context rules and reference lists.",
        "Joined the extracted codes with other claims data sources and loaded the result into a filterable Power BI dashboard.",
        "Built a GPT-4.1 research agent that first classifies the question, then picks the retrieval route: Databricks Vector Search (RAG) for open-ended discovery, Genie (text-to-SQL) for exact lookups and counts.",
        "Embedded the assistant in the Power BI dashboard after researchers said switching between search and source documents cost them time."
      ],
      "results": [
        "Exact document retrieval rose from 50% to 90% (10/20 to 18/20) versus vector search alone on the same prompts.",
        "About 80% parsing success across sampled batches from a ~10,000-document repository.",
        "30+ researchers tried the tool, and it stayed in use after the internship."
      ]
    },
    tags: ['GPT-4.1', 'RAG', 'text-to-SQL', 'Databricks', 'Power BI'],
    links: [],
  },
  {
    id: 'mafold', kind: 'experience', cover: { type: 'site', url: 'https://mafold.com', frames: ['assets/mafold/1.jpg', 'assets/mafold/2.jpg', 'assets/mafold/3.jpg'] }, hue: 265,
    title: 'Mafold — Co-founder',
    meta: 'AI agent product development · July 2026–present',
    summary: 'Building integrations, onboarding, and a 3D workspace for a multi-agent product.',
    details: [
      'Built 4 Gmail and Google Calendar integrations for AI agents. Configured OAuth scopes and verified email retrieval and delivery end to end. Identified a failure reproduced in 2 of 381 requests, prompting shared timeout handling across integrations.',
      'Built an onboarding workflow that generates 5 personalized agent configurations from a five-question survey. Limited skill selection to a vetted, version-pinned library and passed automated validation for all 7 test personas.',
      'Built a navigable 3D island in Three.js where agents move through the workspace and show when tasks are blocked or ready for review. Co-designed a data schema spanning five data types.',
      'Co-defined agent-to-agent access controls using owner-managed allowlists and owner approval for sensitive requests.',
    ],
    story: {
      "did": [
        "Built 4 Gmail and Google Calendar integrations for AI agents, with OAuth scopes and end-to-end checks of email retrieval and delivery.",
        "Built an onboarding workflow that turns a five-question survey into 5 personalized agent configurations, limited to a vetted, version-pinned skill library.",
        "Built a navigable 3D island in Three.js where agents move through the workspace and show when tasks are blocked or ready for review. Co-designed a data schema spanning five data types.",
        "Co-defined agent-to-agent access controls: owner-managed allowlists, plus owner approval for sensitive requests."
      ],
      "results": [
        "Found a failure that reproduced in 2 of 381 requests, which led to shared timeout handling across integrations.",
        "The onboarding workflow passed automated validation for all 7 test personas."
      ]
    },
    tags: ['AI agents', 'OAuth', 'Gmail & Calendar APIs', 'Three.js', 'multi-agent'],
    links: [{ label: 'Product website', url: 'https://mafold.com' }],
  },
  {
    id: 'kitchin', kind: 'research', cover: { type: 'svg', src: 'assets/covers/kitchin.svg' }, hue: 160,
    title: 'Kitchin Lab — Researcher',
    meta: 'Carnegie Mellon University · Dec 2025–present',
    summary: 'Benchmarking machine-learning models for viscosity prediction, with reproducible splits and leakage checks.',
    details: [
      'Benchmarked MixEmbed against a published D-MPNN on 34,386 viscosity measurements. MixEmbed with learned embeddings and RDKit descriptors lowered random-row test RMSE by 40% (0.067 to 0.040) on log-transformed viscosity.',
      'Designed reproducible data splits and ran 216 training runs across 36 configurations with 5-fold cross-validation for model selection.',
      'Found that 27 of 65 nominally unseen test molecules appeared in training and resolved the overlap using canonical SMILES.',
    ],
    story: {
      "context": "Predicting the viscosity of molecular mixtures from structure, and checking whether a newer model really beats a published baseline.",
      "did": [
        "Benchmarked MixEmbed, with learned embeddings and RDKit descriptors, against a published D-MPNN on 34,386 viscosity measurements.",
        "Designed reproducible data splits and ran 216 training runs across 36 configurations, using 5-fold cross-validation for model selection.",
        "Found that 27 of 65 supposedly unseen test molecules also appeared in training, and removed the overlap using canonical SMILES."
      ],
      "results": [
        "MixEmbed lowered random-row test RMSE by 40% (0.067 to 0.040) on log-transformed viscosity."
      ]
    },
    tags: ['viscosity', 'MixEmbed', 'D-MPNN', 'RDKit', 'cross-validation', 'Python'],
    links: [],
  },
  {
    id: 'robinson', kind: 'research', cover: { type: 'svg', src: 'assets/covers/robinson.svg' }, hue: 330,
    title: 'Robinson Lab — Research Assistant',
    meta: 'Carnegie Mellon University · Sep 2024–May 2026',
    summary: 'Designed and led troubleshooting of a yeast and mammalian protein purification protocol across 7 controlled factors, raising protein yield by 200%.',
    details: [
      'Validated results with gel electrophoresis and Western blot.',
      'Ran collaborative yeast transformation experiments targeting GPCRs using nanodisc technology; funded by a CMU ChESS Research Fellowship and presented at the Berg Scholars Symposium.',
    ],
    story: {
      "did": [
        "Designed and led troubleshooting of a yeast and mammalian protein purification protocol across 7 controlled factors.",
        "Validated results with gel electrophoresis and Western blot.",
        "Ran collaborative yeast transformation experiments targeting GPCRs using nanodisc technology."
      ],
      "results": [
        "Protein yield rose by 200%.",
        "The work was funded by a CMU ChESS Research Fellowship ($4,500) and presented at the Berg Scholars Symposium."
      ]
    },
    tags: ['wet lab', 'Western blot', 'yeast', 'GPCRs'],
    links: [],
  },
  {
    id: 'doublle', kind: 'research', cover: { type: 'svg', src: 'assets/covers/doublle.svg' }, hue: 20,
    title: 'Guangzhou Doublle Bioproducts — Research Intern',
    meta: 'Guangzhou, CN · Jun–Sep 2023',
    summary: 'Engineered hydrogels incorporating stem cell-derived exosomes to improve wound-healing efficiency; characterized with TEM and Western blotting.',
    details: [
      'Conducted in vivo wound-healing studies in mice and analyzed longitudinal biological data.',
      'Co-inventor on the 2024 patent “Stem cell exosome-based hair restorer and its application.”',
    ],
    story: {
      "did": [
        "Engineered hydrogels incorporating stem cell-derived exosomes to improve wound healing.",
        "Characterized the exosomes with TEM and Western blotting.",
        "Ran in vivo wound-healing studies in mice and analyzed the longitudinal data."
      ],
      "results": [
        "Co-inventor on the 2024 patent \"Stem cell exosome-based hair restorer and its application.\""
      ]
    },
    tags: ['patent', 'hydrogels', 'TEM', 'in vivo'],
    links: [],
  },
  {
    id: 'loreal', kind: 'project', cover: { type: 'slides', label: 'Concept deck', slides: [1, 2, 3, 4].map((n) => `assets/loreal/s-${n}.jpg`) }, hue: 45,
    title: 'ÉCHOlogne — L’Oréal Brandstorm 2026',
    meta: 'Nov 2025–Feb 2026 · Initial-stage participation',
    summary: 'Helped shape a Prada-aligned fragrance concept: a refillable dual-chamber system paired with an NFC-connected app for scent discovery, visualizations, and music.',
    details: [
      'Conducted market and competitor research to inform brand selection and identify opportunities in personalization and differentiation.',
      'Contributed to feature definition, pricing, and a phased rollout roadmap.',
      'The deck presents a competition concept; financial and sustainability figures in it are targets or estimates, not achieved results.',
    ],
    story: {
      "did": [
        "Ran market and competitor research to choose the brand and find room for personalization and differentiation.",
        "Helped define the features, pricing and a phased rollout roadmap."
      ],
      "notes": [
        "The deck presents a competition concept. Its financial and sustainability figures are targets or estimates, not achieved results."
      ]
    },
    tags: ['product', 'market research', 'pricing', 'roadmap'],
    links: [{ label: 'Concept deck (PDF)', url: 'assets/Loreal_Brandstorm.pdf' }],
  },
  {
    id: 'yeast', kind: 'project', cover: { type: 'slides', label: 'Results, Feb 23 2026', slides: Array.from({ length: 8 }, (_, i) => `assets/yeast/s-${String(i + 1).padStart(2, '0')}.jpg`) }, hue: 95,
    title: 'Early Prediction of Yeast Protein Expression',
    meta: 'Data Visualization (06-643), graduate course · Jan–Feb 2026',
    summary: 'A Python pipeline that predicts normalized endpoint GFP fluorescence from the first 4 hours of yeast growth.',
    details: [
      'Used optical density features (initial biomass, maximum growth rate, lag time, early biomass accumulation, curvature) from 75 usable samples across 3 media conditions (YPD, YPG, YPDG).',
      'Benchmarked symbolic regression against random forest and XGBoost. Symbolic regression reached 0.988 test R² on a 70/30 random split within the same plate.',
      't-SNE showed that media type structures early growth phenotypes.',
    ],
    story: {
      "context": "Protein yield in yeast screens is usually read out late, around 45 hours, which slows strain and media decisions. The question: can the first 4 hours of growth predict the final yield?",
      "did": [
        "Validated, corrected and smoothed optical density and GFP fluorescence signals from plate experiments.",
        "Extracted early growth features: initial biomass, maximum growth rate, lag time, early biomass accumulation and early curvature, plus media type (YPD, YPG, YPDG).",
        "Trained symbolic regression, random forest and XGBoost models on 75 usable samples to predict log-transformed productivity, and checked feature importance with SHAP."
      ],
      "results": [
        "Symbolic regression reached a test R² of 0.988 with the lowest error, on a 70/30 random split within the same plate.",
        "Media type dominated yield (YPG > YPDG > YPD). Faster early growth was linked to lower per-cell yield."
      ],
      "notes": [
        "Small sample (about 70 wells) and a single strain. More replicates and strains would be needed to generalize."
      ]
    },
    tags: ['symbolic regression', 'random forest', 'XGBoost', 'feature engineering', 'Python'],
    links: [{ label: 'Results slides (PDF)', url: 'assets/Yeast_Protein_Early_Prediction_Results.pdf' }],
  },
  {
    id: 'mana', kind: 'project', cover: { type: 'svg', src: 'assets/covers/mana.svg' }, hue: 230,
    title: 'Mana — AI Scheduling CLI',
    meta: 'Creating Scientific Software (06-643), graduate course · Spring 2026',
    summary: 'A Python CLI that integrates Canvas and Google Calendar and combines a rule-based scheduler with the Gemini API to plan study time around deadlines, priorities, and existing commitments.',
    details: [
      'Added natural-language edits, change previews, and .ics export.',
      'Configured GitHub Actions to run 74 automated tests covering scheduling, conflict handling, and CLI behavior. 10+ peers used the tool.',
    ],
    story: {
      "did": [
        "Built a Python CLI that pulls deadlines from Canvas and events from Google Calendar.",
        "Combined a rule-based scheduler with the Gemini API to plan study time around deadlines, priorities and existing commitments.",
        "Added natural-language edits, change previews and .ics export."
      ],
      "results": [
        "74 automated tests run on every push with GitHub Actions, covering scheduling, conflict handling and CLI behavior.",
        "10+ peers used the tool."
      ]
    },
    tags: ['Gemini API', 'Google OAuth', 'Python', 'pytest', 'CI'],
    links: [{ label: 'GitHub', url: 'https://github.com/feixia2754/Mana' }],
  },
  {
    id: 'venturi', kind: 'project', cover: { type: 'svg', src: 'assets/covers/venturi.svg' }, hue: 185,
    title: 'Inclined Venturi Meter for Fertilizer Irrigation',
    meta: 'Fluid Mechanics term project · Spring 2026',
    summary: 'Designed and analyzed a Venturi meter at a 45° incline in SolidWorks and COMSOL; compared theory, simulation, and a resin-printed prototype.',
    details: [
      'Geometry: 160 mm length, 18 mm inlet/outlet, 6 mm throat, 135° elbow, angled manometer bases; prototype target budget under $25.',
      'Bench measurements of 1649 Pa inlet → 472 Pa throat; the ~785 Pa hydrostatic term proved small relative to the velocity-driven pressure change.',
      'COMSOL put the peak centerline throat velocity near 0.6 m/s. Theory gave an average throat velocity of 0.264 m/s versus about 0.15 m/s measured, a gap traced to viscous losses, leakage and head loss at the 135° elbow.',
    ],
    story: {
      "context": "In irrigation, water passes through a Venturi meter to pull in and mix fertilizer, often while being pumped uphill. The question: how does tilting a Venturi meter against gravity change its pressure and velocity profile? Budget: under $25.",
      "did": [
        "Designed a 160 mm meter with 18 mm inlet and outlet, a 6 mm throat and a 135° elbow in SolidWorks, and printed it in resin.",
        "Mounted it at 45° with three manometer tubes on angled bases so they stay vertical.",
        "Compared Bernoulli and continuity calculations, a COMSOL simulation and bench measurements."
      ],
      "results": [
        "Measured pressure fell from about 1649 Pa at the inlet to 472 Pa at the throat.",
        "Theory gave an average throat velocity of 0.264 m/s versus about 0.15 m/s measured. COMSOL put the peak centerline velocity near 0.6 m/s.",
        "The hydrostatic term from the incline (~785 Pa) was small next to the velocity-driven pressure change."
      ],
      "notes": [
        "The gap between theory and measurement came from viscous losses, leakage and head loss at the elbow. A better seal and an adjustable stand for testing other angles would improve it."
      ]
    },
    tags: ['SolidWorks', 'COMSOL', '3D printing', 'fluid dynamics'],
    links: [],
  },
  {
    id: 'montecarlo', kind: 'project', cover: { type: 'svg', src: 'assets/covers/montecarlo.svg' }, hue: 250,
    title: 'Monte Carlo Simulation of Lennard-Jones Fluids',
    meta: 'Molecular simulation coursework · Oct 2026',
    summary: 'Metropolis Monte Carlo simulations of argon and binary Lennard-Jones mixtures, linking equilibration, radial distribution functions and pressure.',
    details: [
      'Studied how step size and temperature shape equilibration and acceptance rate. At T = 200 K the system reached approximate equilibrium around 5,000 iterations.',
      'Mapped how density, temperature and system size change the radial distribution function g(r), and when the low-density approximation holds.',
      'Compared pressure from the ideal-gas law, the low-density approximation, the pressure equation and the virial route across densities up to 75,000 mol/m³, and tested how RDF binning affects accuracy.',
      'Extended the model to binary mixtures at 75/25, 50/50 and 25/75 ratios. Near 75,000 mol/m³ the 50/50 mixture reached about 4.1e12 Pa versus 1.7e10 Pa for pure argon; fitted virial coefficients B and C tracked the composition.',
    ],
    story: {
      "did": [
        "Ran Metropolis Monte Carlo simulations of Lennard-Jones argon, varying step size, temperature, density and particle count.",
        "Computed radial distribution functions and compared pressure from the ideal-gas law, the low-density approximation, the pressure equation and the virial route.",
        "Extended the model to binary mixtures at 75/25, 50/50 and 25/75 and fitted virial coefficients B and C at high density."
      ],
      "results": [
        "At T = 200 K the system reached approximate equilibrium around 5,000 iterations.",
        "Larger steps lowered the acceptance rate; higher temperature raised it.",
        "Near 75,000 mol/m³ the 50/50 mixture reached about 4.1e12 Pa versus 1.7e10 Pa for pure argon, because the larger atom crowds the box."
      ]
    },
    tags: ['Monte Carlo', 'statistical mechanics', 'Python', 'simulation'],
    links: [],
  },
  {
    id: 'monument', kind: 'project', cover: { type: 'svg', src: 'assets/covers/monument.svg' }, hue: 290,
    title: 'Monument Valley Game Replica',
    meta: '15-112 term project · Group leader · May 2025',
    summary: 'Led a student team to build a playable Python game selected for the Top 20 Projects Gallery out of 150 projects.',
    details: ['Implemented 3D-to-2D projection, matrix transformations, interactive rotation, and screen transitions.'],
    story: {
      "did": [
        "Led the team and implemented 3D-to-2D projection, matrix transformations, interactive rotation and screen transitions."
      ],
      "results": [
        "Selected for the 15-112 Top 20 Projects Gallery out of 150 projects."
      ]
    },
    tags: ['Python', 'graphics', 'team leadership'],
    links: [
      { label: 'GitHub', url: 'https://github.com/feixia2754/Replica-of-Monument-Valley-CMU-15112-S25-term-project-' },
    ],
    video: { label: 'Video demo', driveId: '1ideAAuHOs1DEeXDpG0cGaokMOzICyotT' },
  },
];
