/* ==========================================================================
   PUBLICATIONS
   To add a paper: copy one { ... } block, paste it at the TOP of the list,
   and change the text. Order in the file does not matter for display;
   the page sorts by year (newest first).

   type:  "article"      published in a journal
          "preprint"     ChemRxiv / arXiv etc.
          "forthcoming"  accepted / in press (not counted in the totals)
   tags:  link a paper to a theme on the Research page (see profile.js)
   pdf:   optional path to a PDF you are allowed to share, e.g. "papers/x.pdf"
   toc:   graphic beside the paper: assets/img/pubs/<toc>.svg and <toc>-dark.svg
   summary: a few plain sentences about the paper
   note:  optional extra line under the venue, e.g. which version of a preprint
   ========================================================================== */

window.PUBLICATIONS = [
  {
    title: "How water content and branching shape the cooperativity of individual hydrogen bonds: from pure H<sub>2</sub>S to mixed H<sub>2</sub>O&ndash;H<sub>2</sub>S clusters",
    authors: "Patkar, D.",
    journal: "ChemRxiv", year: 2026, volume: "", pages: "",
    doi: "10.26434/chemrxiv-2025-gwdd6/v2", type: "preprint", tags: ["mta"],
    toc: "water-h2s",
    summary: "H<sub>2</sub>S looks like water but forms much weaker hydrogen bonds. I took clusters of three to eight molecules and calculated the energy of every bond on its own. Bonds to oxygen are stronger than bonds to sulfur, and more water in the cluster means more help from the network. Branching works the other way: a bond with no side branches gains 1.94 kcal/mol, a bond branched at both ends (donor D and acceptor A) only 0.40.",
    note: "Version 2, December 2026. Version 1 (January 2025) was titled &ldquo;Uncovering the individual hydrogen bond strengths and cooperativity in pure (H<sub>2</sub>S)<sub>n</sub> and mixed (H<sub>2</sub>O)<sub>m</sub>(H<sub>2</sub>S)<sub>n</sub> (m + n = 2 to 8) clusters&rdquo;."
  },
  {
    title: "Donor and acceptor branching suppresses hydrogen-bond cooperativity in mixed (NH<sub>3</sub>)<sub>m</sub>(H<sub>2</sub>S)<sub>n</sub> clusters",
    authors: "Patkar, D.",
    journal: "ChemRxiv", year: 2026, volume: "", pages: "",
    doi: "10.26434/chemrxiv.15012364/v1", type: "preprint", tags: ["mta"],
    toc: "ammonia-h2s",
    summary: "Ammonia and H<sub>2</sub>S are both poor donors, so their clusters branch easily. In 20 clusters, the S&ndash;H&middot;&middot;&middot;N bond is nearly always the strongest, up to 7.5 kcal/mol. The network gives 33% of the bond energy in a simple ring of four molecules, but only 11% in a crowded, branched cluster of seven."
  },
  {
    title: "Quantitative examination of C&ndash;H&middot;&middot;&middot;F contacts in 2,2,2-trifluoroacetophenone: unravelling substitution effects on interaction strength",
    authors: "Patkar, D.; Deshmukh, M. M.; Chopra, D.",
    journal: "Chem. Commun.", year: 2026, volume: "", pages: "",
    doi: "", type: "forthcoming", tags: ["mta"],
    toc: "trifluoroacetophenone",
    summary: "Fluorine bound to carbon is a weak partner for a hydrogen atom, and the strength of a single C&ndash;H&middot;&middot;&middot;F contact is hard to pin down. This paper puts numbers on these contacts in 2,2,2-trifluoroacetophenone and looks at how substituents change them. The figure is a sketch."
  },
  {
    title: "HF&middot;&middot;&middot;H<sub>2</sub>S hydrogen-bonded clusters as a model for probing subtle cooperative effects",
    authors: "Patkar, D.",
    journal: "ChemRxiv", year: 2026, volume: "", pages: "",
    doi: "10.26434/chemrxiv.15010862/v1", type: "preprint", tags: ["mta"],
    toc: "hf-h2s",
    summary: "HF is a strong donor and H<sub>2</sub>S a weak one. Mixing them shows which of the two builds the cooperativity. Over 20 clusters and 126 bonds the answer is HF: every extra HF brings in about 6.0 kcal/mol of network energy, an extra H<sub>2</sub>S only about 0.4. The size of the cluster matters far less."
  },
  {
    title: "From weak to functional: network cooperativity effects in cyclic neutral (HF)<sub>m</sub>(NH<sub>3</sub>)<sub>n</sub> hydrogen-bonded clusters",
    authors: "Patkar, D.",
    journal: "Phys. Chem. Chem. Phys.", year: 2026, volume: "28", pages: "25990&ndash;26000",
    doi: "10.1039/d6cp02870e", type: "article", tags: ["mta"],
    toc: "hf-ammonia",
    summary: "Twelve rings of HF and ammonia, 66 hydrogen bonds. F&ndash;H&middot;&middot;&middot;N is by far the strongest, 22.7 kcal/mol on average, yet the network supplies just 27.5% of it. For the weak N&ndash;H&middot;&middot;&middot;F bond the share is 68%. Some bonds that look unimportant in a pair become strong once the ring closes."
  },
  {
    title: "From weak to functional: network cooperativity and anti-cooperativity in cyclic neutral (HF)<sub>m</sub>(NH<sub>3</sub>)<sub>n</sub> hydrogen bonded clusters",
    authors: "Patkar, D.",
    journal: "ChemRxiv", year: 2026, volume: "", pages: "",
    doi: "10.26434/chemrxiv.15006482/v1", type: "preprint", tags: ["mta"], published: true,
    toc: "hf-ammonia-preprint",
    summary: "The first version of the HF&ndash;ammonia study. The ring of three HF and one ammonia shows the main idea: the F&ndash;H&middot;&middot;&middot;N bond reaches 30.6 kcal/mol, and the bonds beside it grow stronger as well.",
    note: "Preprint of the article published in <em>Phys. Chem. Chem. Phys.</em> 2026, 28, 25990&ndash;26000."
  },
  {
    title: "Hydrogen bond strengths in microhydrated clusters of HNO and HONO: energetic insights via molecular tailoring approach",
    authors: "Ismail, T. M.; Patkar, D.; Sajith, P. K.; Deshmukh, M. M.",
    journal: "New J. Chem.", year: 2024, volume: "48", pages: "11591&ndash;11605",
    doi: "10.1039/D4NJ02163K", type: "article", tags: ["mta"],
    toc: "hno-hono",
    summary: "HNO and HONO matter in the atmosphere and in living cells, where water is always near. With up to four water molecules, HONO is clearly the better donor: its bonds reach 15.1 kcal/mol, against 7.2 for HNO. The proton of HONO is more acidic, and its bonds also gain more from the network."
  },
  {
    title: "Interplay of hydrogen, pnicogen and chalcogen bonding in X(H<sub>2</sub>O)<sub>n=1&ndash;5</sub> (X = NO, NO<sup>+</sup>, and NO<sup>&minus;</sup>) complexes: energetics insights via molecular tailoring approach",
    authors: "Ismail, T. M.; Patkar, D.; Sajith, P. K.; Deshmukh, M. M.",
    journal: "J. Phys. Chem. A", year: 2023, volume: "127", pages: "10360&ndash;10374",
    doi: "10.1021/acs.jpca.3c04181", type: "article", tags: ["mta"],
    toc: "no-water",
    summary: "Take one electron from NO, or add one, and its contact with water changes completely. Neutral NO barely holds a water molecule. NO<sup>+</sup> binds it strongly through nitrogen, a pnicogen bond, and NO<sup>&minus;</sup> through hydrogen bonds. We followed all three with one to five water molecules. The energies shown are for one water, in kcal/mol."
  },
  {
    title: "Characterization of non-covalent contacts in mono- and di-halo substituted acetaldehydes: probing the substitution effects of electron donating and withdrawing groups",
    authors: "Patkar, D.; Chopra, D.; Deshmukh, M. M.",
    journal: "Phys. Chem. Chem. Phys.", year: 2023, volume: "25", pages: "2946",
    doi: "10.1039/D2CP05269E", type: "article", tags: ["mta"],
    toc: "haloacetaldehydes",
    summary: "How does a halogen change the way two small aldehydes stick together? One F, Cl or Br atom per molecule raises the binding from 17 to between 26 and 32 kJ/mol. No single contact explains it: C&ndash;H&middot;&middot;&middot;O bonds and several weak halogen contacts act together, and other groups on the same carbon shift the balance again."
  },
  {
    title: "A tug of war between the self- and cross-associating hydrogen bonds in neutral ammonia&ndash;water clusters: energetic insights by molecular tailoring approach",
    authors: "Patkar, D.; Ahirwar, M. B.; Deshmukh, M. M.",
    journal: "ChemPhysChem", year: 2022, volume: "23", pages: "e202200476",
    doi: "10.1002/cphc.202200476", type: "article", tags: ["mta"],
    toc: "ammonia-water",
    summary: "In a mixture, water can bind to water or to ammonia, and the two choices compete. Ammonia wins as the acceptor: O&ndash;H&middot;&middot;&middot;N bonds reach 12.5 kcal/mol, O&ndash;H&middot;&middot;&middot;O bonds 9.3. Ammonia is a poor donor, and its own N&ndash;H bonds stay below 6 kcal/mol."
  },
  {
    title: "Energetic ordering of hydrogen bond strengths in methanol&ndash;water clusters: insights via molecular tailoring approach",
    authors: "Patkar, D.; Ahirwar, M. B.; Deshmukh, M. M.",
    journal: "ChemPhysChem", year: 2022, volume: "23", pages: "e202200143",
    doi: "10.1002/cphc.202200143", type: "article", tags: ["mta"],
    toc: "methanol-water",
    summary: "Two molecules on their own can give the wrong idea about a mixture. In pairs, methanol to methanol is the strongest bond. Inside the clusters, methanol to water takes first place, at up to 12.4 kcal/mol, because it gains the most from its neighbours. O<sub>M</sub> is the oxygen of methanol, O<sub>W</sub> that of water."
  },
  {
    title: "Assessment of hydrogen bond strengths and cooperativity in self- and cross-associating cyclic (HF)<sub>m</sub>(H<sub>2</sub>O)<sub>n</sub> (m + n = 2 to 8) clusters",
    authors: "Patkar, D.; Ahirwar, M. B.; Shrivastava, S. P.; Deshmukh, M. M.",
    journal: "New J. Chem.", year: 2022, volume: "46", pages: "2368&ndash;2379",
    doi: "10.1039/D1NJ05431G", type: "article", tags: ["mta"],
    toc: "hf-water",
    summary: "Rings of HF and water with two to eight molecules can hold very strong hydrogen bonds, although every molecule is neutral. When HF gives its hydrogen to water, the bond reaches 21.6 kcal/mol. When water gives to HF, it stays between 1.9 and 10.0. Bond energies in the figure are in kcal/mol."
  },
  {
    title: "Unusually large hydrogen-bond cooperativity in hydrogen fluoride clusters, (HF)<sub>n</sub>, n = 3 to 8, revealed by the molecular tailoring approach",
    authors: "Patkar, D.; Ahirwar, M. B.; Gadre, S. R.; Deshmukh, M. M.",
    journal: "J. Phys. Chem. A", year: 2021, volume: "125", pages: "8836&ndash;8845",
    doi: "10.1021/acs.jpca.1c06478", type: "article", tags: ["mta"],
    toc: "hf",
    summary: "A pair of HF molecules cut out of a ring is held by only 4 to 5 kcal/mol. In the ring itself the same bond is worth up to 11.4. The difference comes from the network, and from five molecules on it makes up more than half of every bond."
  },
  {
    title: "Appraisal of individual hydrogen bond strengths and cooperativity in ammonia clusters via molecular tailoring approach",
    authors: "Ahirwar, M. B.; Patkar, D.; Yadav, I.; Deshmukh, M. M.",
    journal: "Phys. Chem. Chem. Phys.", year: 2021, volume: "23", pages: "17224&ndash;17231",
    doi: "10.1039/D1CP02839A", type: "article", tags: ["mta"],
    toc: "ammonia",
    summary: "The first use of our method on ammonia. The bonds are weak, 0.65 to 5.54 kcal/mol, and the strongest ones are those that gain most from the network. A few lose energy because of their neighbours. The bond energies add up to the energy of the whole cluster within 5.6 kcal/mol."
  }
];

/* Thesis, listed separately on the Publications page. */
window.THESIS = {
  title: "Quantum chemical studies on the mixed molecular clusters: quantitative estimates of hydrogen bond strength and cooperativity",
  institution: "Dr. Harisingh Gour Vishwavidyalaya, Sagar",
  year: 2024,
  url: "https://shodhganga.inflibnet.ac.in/handle/10603/585468",
  toc: "thesis",
  summary: "My PhD work asked a simple question: how strong is one hydrogen bond when it sits among many others? I used the Molecular Tailoring Approach to calculate the energy of each bond in small clusters, and how much of it comes from the neighbours. In mixtures, two kinds of molecule compete for the best bonds. The figure shows three of them, with values from the papers of my PhD years."
};
