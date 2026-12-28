/* ==========================================================================
   SOFTWARE  -  shown in this order.
   logo: file name in assets/img/software/ without .svg; each logo has a second
         file ending in -dark.svg for the dark theme. Leave it out for no logo.
   ========================================================================== */

window.SOFTWARE = [
  {
    name: "iHBEQuant", logo: "ihbequant",
    text: "Individual Hydrogen Bond Energy Quantifier. Starting from an XYZ file of a molecular cluster, it finds the monomers and the intermolecular hydrogen bonds, writes every fragment input the Molecular Tailoring Approach needs, runs Gaussian, and reports each bond&rsquo;s in-cluster energy, its isolated-dimer energy and the cooperativity contribution.",
    links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/iHBEQuant" } ]
  },
  {
    name: "IntraHBQ", logo: "intrahbq",
    text: "The intramolecular counterpart of iHBEQuant. It detects hydrogen bonds inside a single molecule, cuts out the donor and acceptor groups, caps the broken bonds with hydrogen, writes the Gaussian inputs, and converts the results into hydrogen-bond energies and cooperativity contributions. It can also reuse calculations that have already been run.",
    links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/IntraHBQ" } ]
  },
  {
    name: "hbpredict", logo: "hbpredict",
    text: "Estimates hydrogen-bond energies and cooperativity by machine learning. It reads the XYZ file of an optimised cluster of HF, H<sub>2</sub>O, NH<sub>3</sub> and H<sub>2</sub>S molecules, finds the hydrogen bonds and gives the energy of each one within seconds. A Windows program that needs no Python is on the release page.",
    links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/hbpredict" },
             { label: "Download", url: "https://github.com/deepakpatkar738/hbpredict/releases" } ]
  },
  {
    name: "HBdatabase", logo: "hbdatabase",
    text: "Open dataset of 1362 individual hydrogen bonds in 192 clusters of HF, H<sub>2</sub>O, NH<sub>3</sub> and H<sub>2</sub>S with 3 to 8 molecules. Every bond has its energy in the cluster, its isolated-dimer energy and its cooperativity from the Molecular Tailoring Approach at the MP2/aug-cc-pVTZ level, together with its geometry.",
    links: [ { label: "Zenodo", url: "https://doi.org/10.5281/zenodo.25709795" } ]
  },
  {
    name: "MetSiteFinder", logo: "metsitefinder",
    text: "Predicts metal-binding sites and metal&ndash;metal (dinuclear) sites in protein and peptide structures from geometry alone, without a force field, an energy calculation or a trained model. In a check on seven copper proteins it found 16 of the 18 copper positions, all within 0.41 &Aring; of the crystal structure.",
    links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/MetSiteFinder" } ]
  },
  {
    name: "CuBind",
    text: "Places Cu(I) or Cu(II) ions into histidine coordination sites of a protein or peptide PDB file: two His for Cu(I), three for Cu(II). The Cu position is a geometric estimate, so the structure should be energy-minimised before MD or QM/MM work.",
    links: [ { label: "GitHub", url: "https://github.com/deepakpatkar738/CuBind" } ]
  }
];
