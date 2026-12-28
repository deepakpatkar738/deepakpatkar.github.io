/* ==========================================================================
   SOFTWARE  -  sections of the Software page, shown in this order.
   logo:   file name in assets/img/software/ without .svg; each logo has a
           second file ending in -dark.svg for the dark theme.
   io:     short rows under the text, [ label, text ].
   figure: (optional) makes a wide card with a picture on the right; same
           two files as a logo. numbers: large figures shown under the text.
   ========================================================================== */

window.SOFTWARE = [
  {
    title: "Programs",
    items: [
      {
        name: "iHBEQuant", logo: "ihbequant",
        text: "Energy of each individual hydrogen bond in a molecular cluster, by the Molecular Tailoring Approach. It finds the molecules and the hydrogen bonds, writes and runs the Gaussian inputs of all fragments, and combines the energies.",
        io: [ ["Input", "XYZ file of the cluster"], ["Result", "Energy in the cluster, energy of the isolated dimer, cooperativity"] ],
        links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/iHBEQuant" },
                 { label: "Manual", url: "https://github.com/deepakpatkar738/iHBEQuant/blob/main/manual/iHBEQuant_manual.pdf" } ]
      },
      {
        name: "IntraHBQ", logo: "intrahbq",
        text: "Energy of each hydrogen bond inside a single molecule. It detects the bonds, cuts out the donor and acceptor groups, caps the broken bonds with hydrogen, and can reuse calculations that have already been run.",
        io: [ ["Input", "XYZ file or Gaussian input of the molecule"], ["Result", "Hydrogen-bond energies and cooperativity contributions"] ],
        links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/IntraHBQ" },
                 { label: "Manual", url: "https://github.com/deepakpatkar738/IntraHBQ/blob/main/manual/IntraHBQ_manual.pdf" } ]
      },
      {
        name: "MetSiteFinder", logo: "metsitefinder",
        text: "Metal-binding sites and metal&ndash;metal pairs in proteins and peptides, from geometry alone. In a check on seven copper proteins it found 16 of the 18 copper positions, all within 0.41 &Aring; of the crystal structure.",
        io: [ ["Input", "PDB file with hydrogens; Cu, Zn, Fe, Co or Mn"], ["Result", "Ranked single sites and metal pairs"] ],
        links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/MetSiteFinder" },
                 { label: "Manual", url: "https://github.com/deepakpatkar738/MetSiteFinder/blob/main/manual/MetSiteFinder_manual.pdf" } ]
      }
    ]
  },
  {
    title: "Machine learning",
    items: [
      {
        name: "hbpredict", logo: "hbpredict",
        text: "Predicts hydrogen-bond energies and cooperativity within seconds from the XYZ file of an optimised cluster of HF, H<sub>2</sub>O, NH<sub>3</sub> and H<sub>2</sub>S molecules. No quantum chemical calculation is needed, and the Windows program also runs without Python.",
        numbers: [ ["1329", "hydrogen bonds for training"], ["0.31", "kcal/mol mean absolute error"] ],
        figure: "plot-hbpredict",
        caption: "Predicted against calculated energies for clusters the models had not seen (five-fold test by cluster).",
        links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/hbpredict" },
                 { label: "Manual", url: "https://github.com/deepakpatkar738/hbpredict/blob/main/manual/hbpredict_manual.pdf" },
                 { label: "Windows program", url: "https://github.com/deepakpatkar738/hbpredict/releases/latest" } ]
      }
    ]
  },
  {
    title: "Database",
    items: [
      {
        name: "HBdatabase", logo: "hbdatabase",
        text: "Open dataset of individual hydrogen-bond energies in clusters of HF, H<sub>2</sub>O, NH<sub>3</sub> and H<sub>2</sub>S with 3 to 8 molecules. Each bond has its energy in the cluster, the energy of its isolated dimer, its cooperativity and its geometry, from the Molecular Tailoring Approach at the MP2/aug-cc-pVTZ level.",
        numbers: [ ["1362", "hydrogen bonds"], ["192", "clusters"] ],
        figure: "plot-hbdatabase",
        caption: "All 1362 hydrogen bonds, by donor. One point is one bond.",
        links: [ { label: "Zenodo", url: "https://doi.org/10.5281/zenodo.25709795" } ]
      }
    ]
  }
];
