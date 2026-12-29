/* ==========================================================================
   CV PAGE  -  the full PDF is DP_CV.pdf (replace that file to update it).
   Each section is a list of rows: { when, what, where, detail }.
     when    the date, or the short label on the left
     what    bold first line          where   normal second line
     detail  smaller grey line below
   timeline: true puts the dates on a line; wide: true makes the card full width.
   ========================================================================== */

window.CV = [
  {
    heading: "Appointments", timeline: true,
    rows: [
      { when: "2025 &ndash; 2027", what: "Postdoctoral Fellow",
        where: "Fujian Institute of Research on the Structure of Matter, Chinese Academy of Sciences, Fuzhou",
        detail: "Copper&ndash;peptide mediated liquid&ndash;liquid phase separation by molecular dynamics; supervised machine learning for materials screening. Host: Prof. Wei Zhuang." },
      { when: "2024 &ndash; 2025", what: "Senior Associate (Subject Matter Expert)",
        where: "Innodata India Private Limited",
        detail: "Image-based training data curation for large language models: annotation, content evaluation and quality assurance." },
      { when: "2021 &ndash; 2023", what: "Teaching Assistant",
        where: "Dr. Harisingh Gour Vishwavidyalaya, Sagar",
        detail: "Undergraduate chemistry laboratories; computational chemistry assignments; guidance in scientific computing and data analysis." }
    ]
  },
  {
    heading: "Education", timeline: true,
    rows: [
      { when: "2019 &ndash; 2024", what: "PhD, Chemistry",
        where: "Dr. Harisingh Gour Vishwavidyalaya, Sagar, India",
        detail: "Thesis: <em>Quantum chemical studies on the mixed molecular clusters: quantitative estimates of hydrogen bond strength and cooperativity.</em> Supervisor: Dr. Milind M. Deshmukh. <a href=\"https://shodhganga.inflibnet.ac.in/handle/10603/585468\">Read the thesis</a>" },
      { when: "2017 &ndash; 2019", what: "MSc, Chemistry",
        where: "Dr. Harisingh Gour Vishwavidyalaya, Sagar, India",
        detail: "Project: application of HPLC and gas chromatography for chemical analysis. Supervisor: Dr. Abhilasha Durgavanshi." },
      { when: "2014 &ndash; 2017", what: "BSc, Physics, Chemistry, Criminology &amp; Forensic Science",
        where: "Dr. Harisingh Gour Vishwavidyalaya, Sagar, India",
        detail: "" }
    ]
  },
  {
    heading: "Fellowships", timeline: true, wide: true,
    rows: [
      { when: "2027", what: "NAWA Ulam Postdoctoral Fellowship", where: "Polish National Agency for Academic Exchange", detail: "" },
      { when: "2025 &ndash; 2027", what: "CAS Postdoctoral Fellowship", where: "Chinese Academy of Sciences", detail: "" },
      { when: "2019", what: "University PhD Fellowship", where: "Dr. Harisingh Gour Vishwavidyalaya", detail: "" },
      { when: "2014", what: "DST-INSPIRE Scholarship", where: "Department of Science and Technology, India", detail: "" }
    ]
  },
  {
    heading: "Awards",
    rows: [
      { when: "2023", what: "3rd prize, oral presentation", where: "Departmental Seminar on Acharya P. C. Ray&rsquo;s 161st Birth Anniversary", detail: "" }
    ]
  },
  {
    heading: "Memberships",
    rows: [
      { when: "Member", what: "American Chemical Society (ACS)", where: "", detail: "" }
    ]
  },
  {
    heading: "Skills",
    rows: [
      { when: "Methods", what: "", where: "DFT, MP2, CCSD(T), Molecular Tailoring Approach (MTA), many-body expansion, SAPT, MESP, QTAIM.", detail: "" },
      { when: "Simulation", what: "", where: "Molecular dynamics, molecular modelling, high-performance computing (HPC).", detail: "" },
      { when: "Machine learning", what: "", where: "Atomistic machine learning, inverse molecular design, cheminformatics, bioinformatics, data analytics, basic quantum computing; TensorFlow and PyTorch (basic).", detail: "" },
      { when: "Programming", what: "", where: "Python, Bash, Fortran, Linux, LaTeX.", detail: "" }
    ]
  },
  {
    heading: "Software",
    rows: [
      { when: "Quantum chemistry", what: "", where: "Gaussian 16, Q-Chem, PySCF, CP2K, VASP.", detail: "" },
      { when: "Analysis", what: "", where: "Multiwfn, AIMAll (QTAIM), VASPKIT.", detail: "" },
      { when: "Simulation", what: "", where: "AmberTools, GROMACS, LAMMPS, RASPA.", detail: "" },
      { when: "Modelling", what: "", where: "pymatgen, RDKit, Discovery Studio, Spartan, ChemDraw.", detail: "" },
      { when: "Visualisation", what: "", where: "PyMOL, ChimeraX, VESTA, OVITO, ChemCraft, GaussView.", detail: "" }
    ]
  },
  {
    heading: "Teaching",
    rows: [
      { when: "Laboratory", what: "", where: "Undergraduate chemistry laboratory instruction.", detail: "" },
      { when: "Assignments", what: "", where: "Computational chemistry assignments.", detail: "" },
      { when: "Mentoring", what: "", where: "Guiding students in scientific computing, data analysis and the interpretation of results.", detail: "" }
    ]
  },
  {
    heading: "Languages",
    rows: [
      { when: "Native", what: "Hindi", where: "", detail: "" },
      { when: "Advanced", what: "English", where: "", detail: "" },
      { when: "Intermediate", what: "Sanskrit", where: "", detail: "" },
      { when: "Beginner", what: "Mandarin Chinese", where: "", detail: "" }
    ]
  },
  {
    heading: "Interests",
    rows: [
      { when: "Outside research", what: "", where: "Reading, travelling, guitar, cricket, cooking and gardening.", detail: "" }
    ]
  }
];
