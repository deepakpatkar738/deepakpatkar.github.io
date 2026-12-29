/* ==========================================================================
   ABOUT + RESEARCH
   Text may contain simple HTML: <em>, <strong>, <sub>, <sup>, <a href="">.
   ========================================================================== */

window.PROFILE = {

  /* Home page, next to the photo. One string per paragraph. */
  about: [
    "I am a theoretical and computational chemist. My PhD work quantified individual hydrogen-bond energies and their cooperativity in molecular clusters, using the <strong>Molecular Tailoring Approach (MTA)</strong>, and I wrote two programs, iHBEQuant and IntraHBQ, to automate it. I am a <strong>Postdoctoral Fellow at FJIRSM, Chinese Academy of Sciences (2025&ndash;present)</strong>, where I study copper&ndash;peptide mediated liquid&ndash;liquid phase separation with molecular dynamics simulations and apply supervised machine learning to materials screening. I am a recipient of the <strong>NAWA Ulam Postdoctoral Fellowship, Poland (2027)</strong> and the CAS Postdoctoral Fellowship, China (2025). Earlier I held the University PhD Fellowship (India, 2019) and the DST-INSPIRE Scholarship (India, 2014). More broadly, I am interested in noncovalent interactions, transition-metal and main-group chemistry, biomolecular simulation, and connecting quantum chemistry with data-driven methods."
  ],

  /* Research page. Each area: figure = file name in assets/img/research/ without
     .svg (a second file ending in -dark.svg is used in the dark theme),
     short = name in the contents row, caption = read aloud by screen readers.
     text: about 640 letters, which makes 11 lines, the height of the figure. */
  research: [
    {
      title: "Noncovalent interactions", short: "Noncovalent interactions",
      period: "2019 &ndash; present",
      figure: "noncovalent",
      caption: "Water ring (H<sub>2</sub>O)<sub>4</sub>: each hydrogen bond gains 3.6 kcal/mol from the network. MP2/aug-cc-pVTZ energies in kcal/mol.",
      text: "Hydrogen bonds and other weak contacts rarely act alone: in a network, each one strengthens or weakens its neighbours. I ask how much a single interaction contributes inside such a network. With the <strong>Molecular Tailoring Approach (MTA)</strong>, I estimate individual hydrogen-bond energies directly in the parent molecule or cluster, and separate the cooperative part of each bond from its intrinsic strength. In the water ring shown here, every bond gains 3.6 kcal/mol from the network. I study <a href=\"blog.html#pure-clusters-hydrogen-fluoride-water-ammonia-and-hydrogen-sulfide\">pure</a> and <a href=\"blog.html#mixed-clusters-when-two-molecules-compete\">mixed</a> clusters of water, ammonia, methanol, HF and H<sub>2</sub>S, and also use the many-body expansion, SAPT, MESP and QTAIM. My programs <a href=\"software.html\">iHBEQuant and IntraHBQ</a> automate all of this work."
    },
    {
      title: "Reaction mechanisms and catalysis", short: "Reaction mechanisms",
      period: "2019 &ndash; present",
      figure: "catalysis",
      caption: "Sketch of a catalytic path: the metal (black) breaks a C&ndash;H bond, then a new C&ndash;C bond forms.",
      text: "I use quantum chemistry to follow catalytic reactions step by step. I locate the intermediates and the <strong>transition states</strong>, and trace the <strong>intrinsic reaction coordinate (IRC)</strong> to confirm which structures each transition state connects. The energy profile then shows which step controls the reaction. When several paths are possible, I compare their barriers to find the one the reaction takes. In the sketch, the metal first breaks a C&ndash;H bond, and a new C&ndash;C bond forms in the second step. Reactions of this type, catalysed by transition metals, are one part of my work. The other part is main-group catalysts, above all calcium, a cheap and common metal well suited to sustainable chemistry."
    },
    {
      title: "Copper&ndash;peptide phase separation and metalloproteins", short: "Copper and peptides",
      period: "2025 &ndash; present",
      figure: "copper",
      caption: "Sketch: copper ions (blue) hold peptide chains together through the rings of histidine.",
      text: "Copper ions can drive peptides to condense into <strong>liquid droplets</strong>. In the sketch, copper (blue) holds the peptide chains together through the rings of histidine. With <strong>molecular dynamics simulations</strong>, I examine where copper binds in His/Gly-rich peptide aggregates and whether those sites are preorganised, that is, already in place before the metal arrives. The simulations follow every atom, which is hard to do in experiments. To help with this, I wrote <a href=\"software.html\">MetSiteFinder</a>, a program that predicts and ranks metal-binding sites in proteins and peptides directly from their structure. It uses geometry alone, and I have tested it on copper proteins of known structure."
    },
    {
      title: "Machine learning for molecules and materials", short: "Machine learning",
      period: "2025 &ndash; present",
      figure: "ml",
      caption: "From structure to property. The plot shows hydrogen-bond energies predicted by hbpredict against calculated ones.",
      text: "Accurate quantum-chemical calculations take a long time, so I also train models on their results. Once trained, a model answers in seconds, so many more systems can be studied. I use <strong>supervised learning</strong>, with gradient boosting and graph neural networks, to screen materials and to link quantum-chemical descriptors with properties. My program <a href=\"software.html\">hbpredict</a> estimates hydrogen-bond energies from the coordinates of a cluster of HF, H<sub>2</sub>O, NH<sub>3</sub> and H<sub>2</sub>S molecules. The plot compares predicted and calculated bond energies. The training data are openly available as a <a href=\"https://doi.org/10.5281/zenodo.25709795\">database</a>. I am also interested in atomistic machine learning, cheminformatics and in the inverse design of new molecules."
    }
  ]
};
