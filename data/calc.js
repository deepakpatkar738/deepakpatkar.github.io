/* ==========================================================================
   TOOLBOX  -  the calculators on calc.html.

   Two kinds of card:
     units: [["name", factor], ...]   type in one box, the others follow.
            The factor says how many of this unit make one reference unit.
            Use a function pair [to, from] when the relation is not a factor.
     in / out / run                   inputs, results and the formula.
            run(v) gets the inputs in order and returns the results in order.
            Return null for a value that makes no sense; the page shows a dash.

   Constants: CODATA 2022.
   ========================================================================== */
(function () {
  var R = 8.31446261815324,        /* J / (mol K) */
      KB = 1.380649e-23, H = 6.62607015e-34, NA = 6.02214076e23,
      KCAL = 4.184,                /* kJ */
      HARTREE = 627.509474,        /* kcal/mol */
      HCK = 1.438776877;           /* hc/k in cm K */

  var ENERGY = [["kcal/mol", KCAL], ["kJ/mol", 1], ["eV", 96.4853321]];   /* in kJ/mol */
  var CM = "cm<sup>&minus;1</sup>";

  /* exact isotope masses, for X-H and X-D stretches */
  var ISO = { "O&ndash;H": 15.99491462, "N&ndash;H": 14.003074, "C&ndash;H": 12, "S&ndash;H": 31.97207117, "F&ndash;H": 18.99840316, "Cl&ndash;H": 34.96885268 };

  window.CALCS = [
    {
      title: "Units",
      items: [
        { name: "Energy", units: [["kcal/mol", HARTREE], ["kJ/mol", 2625.49964], ["hartree", 1], ["eV", 27.2113862], [CM, 219474.6314], ["K", 315775.025]], start: [0, 1] },
        { name: "Light", units: [
            ["nm", [function (x) { return 1e7 / x; }, function (c) { return 1e7 / c; }]],
            ["&micro;m", [function (x) { return 1e4 / x; }, function (c) { return 1e4 / c; }]],
            [CM, 1], ["THz", 0.0299792458], ["eV", 1.239841984e-4], ["kJ/mol", 0.01196265658]], start: [0, 500] },
        { name: "Length", units: [["&Aring;", 1], ["nm", 0.1], ["pm", 100], ["bohr", 1 / 0.529177210544]], start: [0, 1] },
        { name: "Force", units: [["hartree/bohr", 1], ["eV/&Aring;", 51.42206751], ["kcal/mol/&Aring;", 1185.821047], ["kJ/mol/nm", 49614.75259]], start: [1, 1] }
      ]
    },
    {
      title: "Energies",
      items: [
        {
          name: "Hydrogen bond energy by MTA",
          in: [["E(F<sub>1</sub>), hartree", ""], ["E(F<sub>2</sub>), hartree", ""], ["E(F<sub>12</sub>), hartree", ""], ["E(M), hartree", ""],
               ["E(M<sub>1</sub>), hartree", ""], ["E(M<sub>2</sub>), hartree", ""], ["E(M<sub>1</sub>&middot;&middot;&middot;M<sub>2</sub>), hartree", ""]],
          out: ["Bond in the cluster (kcal/mol)", "Same bond alone (kcal/mol)", "Cooperativity (kcal/mol)"],
          formula: 'E<sub>HB</sub> = [E(F<sub>1</sub>) + E(F<sub>2</sub>) &minus; E(F<sub>12</sub>)] &minus; E(M). <a href="blog.html#what-the-molecular-tailoring-approach-measures">How it works</a>',
          run: function (v) { var c = (v[0] + v[1] - v[2] - v[3]) * HARTREE, d = (v[4] + v[5] - v[6]) * HARTREE; return [c, d, c - d]; }
        },
        {
          name: "Counterpoise correction",
          in: [["E(AB), hartree", ""], ["E(A) in the AB basis", ""], ["E(B) in the AB basis", ""], ["E(A) in its own basis", ""], ["E(B) in its own basis", ""]],
          out: ["Corrected interaction (kcal/mol)", "Uncorrected (kcal/mol)", "BSSE (kcal/mol)"],
          formula: "A and B keep the geometry they have in AB. BSSE = corrected &minus; uncorrected",
          run: function (v) { var c = (v[0] - v[1] - v[2]) * HARTREE, u = (v[0] - v[3] - v[4]) * HARTREE; return [c, u, c - u]; }
        },
        {
          name: "Basis set limit from two points",
          in: [["Smaller basis, X", 3], ["Larger basis, Y", 4], ["E<sub>corr</sub>(X), hartree", ""], ["E<sub>corr</sub>(Y), hartree", ""]],
          out: ["E<sub>corr</sub> at the limit (hartree)"],
          formula: "E = (Y&sup3;E<sub>Y</sub> &minus; X&sup3;E<sub>X</sub>) / (Y&sup3; &minus; X&sup3;). D = 2, T = 3, Q = 4. Correlation energy only",
          digits: 10,
          run: function (v) { if (!(v[0] > 0 && v[1] > v[0])) return null; var x = Math.pow(v[0], 3), y = Math.pow(v[1], 3); return [(y * v[3] - x * v[2]) / (y - x)]; }
        },
        {
          name: "Frontier orbitals",
          in: [["HOMO (eV)", -6], ["LUMO (eV)", -1]],
          out: ["Gap (eV)", "Electronegativity &chi; (eV)", "Hardness &eta; (eV)", "Electrophilicity &omega; (eV)"],
          formula: "Koopmans: I = &minus;HOMO, A = &minus;LUMO. &chi; = (I + A)/2, &eta; = I &minus; A, &omega; = &chi;&sup2;/2&eta;",
          run: function (v) { var g = v[1] - v[0], x = -(v[0] + v[1]) / 2; return g > 0 ? [g, x, g, x * x / (2 * g)] : null; }
        }
      ]
    },
    {
      title: "Thermochemistry and rates",
      items: [
        {
          name: "Vibrational corrections",
          in: [["Temperature (K)", 298.15], ["Scale factor", 1], ["Frequencies (" + CM + "), with commas", "1595, 3657, 3756", "text"]],
          out: ["Zero-point energy (kcal/mol)", "Thermal energy (kcal/mol)", "T &times; S<sub>vib</sub> (kcal/mol)"],
          formula: "Harmonic oscillators, real frequencies only. Example: the three modes of water",
          run: function (v) {
            var w = String(v[2]).split(/[,;\s]+/).filter(Boolean).map(Number), rt = R * v[0] / 1000 / KCAL, z = 0, e = 0, s = 0;
            if (!(v[0] > 0 && v[1] > 0) || !w.length || !w.every(function (x) { return x > 0; })) return null;
            w.forEach(function (f) {
              var x = HCK * f * v[1] / v[0], n = x / Math.expm1(x) || 0;
              z += rt * x / 2; e += rt * n; s += rt * (n - Math.log1p(-Math.exp(-x)));
            });
            return [z, e, s];
          }
        },
        {
          name: "Standard state, 1 atm to 1 mol/L",
          in: [["&Delta;G at 1 atm", -5, ENERGY], ["Temperature (K)", 298.15], ["Change in number of molecules, for example &minus;1 for A + B &rarr; AB", -1]],
          out: ["Correction (kcal/mol)", "&Delta;G at 1 mol/L (kcal/mol)"],
          formula: "&Delta;G(1 M) = &Delta;G(1 atm) + &Delta;n RT ln(V<sub>m</sub>), V<sub>m</sub> = molar volume of the ideal gas in L",
          run: function (v) { if (!(v[1] > 0)) return null; var d = v[2] * R * v[1] * Math.log(R * v[1] / 101.325) / 1000; return [d / KCAL, (v[0] + d) / KCAL]; }
        },
        {
          name: "Barrier to rate constant",
          in: [["&Delta;G<sup>&Dagger;</sup>", 20, ENERGY], ["Temperature (K)", 298.15]],
          out: ["k (s<sup>&minus;1</sup>)", "Half-life (s)"],
          formula: "k = (k<sub>B</sub>T / h) exp(&minus;&Delta;G<sup>&Dagger;</sup> / RT), first-order step",
          run: function (v) { if (!(v[1] > 0)) return null; var k = KB * v[1] / H * Math.exp(-v[0] * 1000 / (R * v[1])); return [k, Math.LN2 / k]; }
        },
        {
          name: "Tunnelling correction (Wigner)",
          in: [["Imaginary frequency (" + CM + ")", 1000], ["Temperature (K)", 298.15]],
          out: ["&kappa;, multiply the rate by this", "Same as lowering the barrier by (kcal/mol)"],
          formula: "&kappa; = 1 + (h&nu; / k<sub>B</sub>T)&sup2; / 24. Good only for small tunnelling",
          run: function (v) { if (!(v[1] > 0)) return null; var x = HCK * v[0] / v[1], q = 1 + x * x / 24; return [q, R * v[1] * Math.log(q) / 1000 / KCAL]; }
        },
        {
          name: "Free energy to equilibrium constant",
          in: [["&Delta;G&deg;", -1.364, ENERGY], ["Temperature (K)", 298.15]],
          out: ["K", "Product share for A &#8652; B (%)"],
          formula: "K = exp(&minus;&Delta;G&deg; / RT)",
          run: function (v) { if (!(v[1] > 0)) return null; var k = Math.exp(-v[0] * 1000 / (R * v[1])); return [k, k === Infinity ? 100 : 100 * k / (1 + k)]; }
        },
        {
          name: "Boltzmann populations",
          in: [["Energy unit", 0, ENERGY, "only"], ["Temperature (K)", 298.15], ["Relative energies, with commas", "0, 0.5, 1.0", "text"]],
          out: ["Populations (%)"],
          formula: "p<sub>i</sub> = exp(&minus;E<sub>i</sub> / RT) / &Sigma; exp(&minus;E<sub>j</sub> / RT)",
          run: function (v) {
            var e = String(v[2]).split(/[,;\s]+/).filter(Boolean).map(Number);
            if (!(v[1] > 0) || !e.length || e.some(isNaN)) return null;
            var low = Math.min.apply(null, e);
            var w = e.map(function (x) { return Math.exp(-(x - low) * v[0] * 1000 / (R * v[1])); });
            var sum = w.reduce(function (a, b) { return a + b; }, 0);
            return [w.map(function (x) { return (100 * x / sum).toFixed(1); }).join(", ")];
          }
        }
      ]
    },
    {
      title: "Spin, redox and spectra",
      items: [
        {
          name: "Exchange coupling, broken symmetry",
          in: [["E(high spin), hartree", ""], ["E(broken symmetry), hartree", ""], ["&lang;S&sup2;&rang; high spin", 2], ["&lang;S&sup2;&rang; broken symmetry", 1]],
          out: ["J (" + CM + ")", "Coupling"],
          formula: "J = (E<sub>BS</sub> &minus; E<sub>HS</sub>) / (&lang;S&sup2;&rang;<sub>HS</sub> &minus; &lang;S&sup2;&rang;<sub>BS</sub>), for H = &minus;2J S<sub>1</sub>&middot;S<sub>2</sub> (Yamaguchi)",
          run: function (v) { if (!(v[2] > v[3])) return null; var j = (v[1] - v[0]) / (v[2] - v[3]) * 219474.6314; return isFinite(j) ? [j, j > 0 ? "ferromagnetic" : j < 0 ? "antiferromagnetic" : "none"] : null; }
        },
        {
          name: "Redox potential",
          in: [["&Delta;G of reduction in solution", -110, ENERGY], ["Electrons, n", 1], ["Absolute potential of the reference (V)", 4.28]],
          out: ["Absolute potential (V)", "Against the reference (V)"],
          formula: "E = &minus;&Delta;G / nF &minus; E<sub>ref</sub>. For SHE in water 4.28 V and 4.44 V are both in use",
          run: function (v) { if (!(v[1] > 0)) return null; var e = -v[0] / (v[1] * 96.4853321); return [e, e - v[2]]; }
        },
        {
          name: "pK<sub>a</sub> from free energy",
          in: [["&Delta;G of deprotonation in solution", 10, ENERGY], ["Temperature (K)", 298.15]],
          out: ["pK<sub>a</sub>"],
          formula: "pK<sub>a</sub> = &Delta;G / (RT ln 10), 1 mol/L standard state",
          run: function (v) { return v[1] > 0 ? [v[0] * 1000 / (R * v[1] * Math.LN10)] : null; }
        },
        {
          name: "Isotope shift, X&ndash;H to X&ndash;D",
          in: [["Bond", 0, Object.keys(ISO).map(function (k) { return [k, ISO[k]]; }), "only"], ["X&ndash;H stretch (" + CM + ")", 3500]],
          out: ["X&ndash;D stretch (" + CM + ")", "Shift (" + CM + ")"],
          formula: "&nu;<sub>D</sub> = &nu;<sub>H</sub> &radic;(&mu;<sub>XH</sub> / &mu;<sub>XD</sub>), harmonic, two atoms only",
          run: function (v) {
            if (!(v[1] > 0)) return null;
            function mu(a, b) { return a * b / (a + b); }
            var d = v[1] * Math.sqrt(mu(v[0], 1.00782503) / mu(v[0], 2.01410178)); return [d, d - v[1]];
          }
        }
      ]
    },
    {
      title: "Molecular dynamics",
      items: [
        {
          name: "Water and salt for an MD box",
          in: [["Box volume (nm&sup3;)", 512], ["Salt, 1:1 (mol/L)", 0.15], ["Charge of the solute (e)", 0]],
          out: ["Water molecules, box full of water", "Positive ions (+1)", "Negative ions (&minus;1)"],
          formula: "Water at 25 &deg;C, 0.997 g/mL. The solute takes some of this space, so the real number is lower",
          run: function (v) {
            if (!(v[0] > 0 && v[1] >= 0) || v[2] !== Math.round(v[2])) return null;
            var L = v[0] * 1e-24, n = Math.round(v[1] * L * NA);
            return [Math.round(997 * L * NA / 18.015), n + Math.max(0, -v[2]), n + Math.max(0, v[2])];
          }
        },
        {
          name: "Length of an MD run",
          in: [["Simulated time (ns)", 100], ["Time step (fs)", 2], ["Save a frame every (ps)", 10], ["Speed (ns/day)", 200]],
          out: ["Steps", "Frames", "Wall time (hours)"],
          formula: "steps = time / time step. 1 ns = 10<sup>6</sup> fs",
          run: function (v) { return v.every(function (x) { return x > 0; }) ? [Math.round(v[0] * 1e6 / v[1]), Math.floor(v[0] * 1000 / v[2] + 1e-9), v[0] / v[3] * 24] : null; }
        },
        {
          name: "Width of a harmonic restraint",
          in: [["Force constant k", 10, [["kcal/mol/&Aring;&sup2;", KCAL], ["kJ/mol/nm&sup2;", 0.01]]], ["Form of the potential", 0, [["U = &frac12;k x&sup2;", 1], ["U = k x&sup2;", 2]], "only"], ["Temperature (K)", 298.15]],
          out: ["Spread &sigma; (&Aring;)", "95% of the time within &plusmn; (&Aring;)"],
          formula: "&sigma; = &radic;(RT / k), or &radic;(RT / 2k) without the &frac12;. Helps to space umbrella windows",
          run: function (v) { if (!(v[0] > 0 && v[2] > 0)) return null; var s = Math.sqrt(R * v[2] / 1000 / (v[0] * v[1])); return [s, 1.959964 * s]; }
        },
        {
          name: "Diffusion, box size correction",
          in: [["D from the run (10<sup>&minus;5</sup> cm&sup2;/s)", 2.1], ["Edge of the cubic box (nm)", 4], ["Viscosity (mPa s)", 0.89], ["Temperature (K)", 298.15]],
          out: ["Correction (10<sup>&minus;5</sup> cm&sup2;/s)", "Corrected D (10<sup>&minus;5</sup> cm&sup2;/s)"],
          formula: "D = D<sub>run</sub> + 2.837297 k<sub>B</sub>T / (6&pi;&eta;L) (Yeh and Hummer). Use the viscosity of your water model",
          run: function (v) { if (!v.every(function (x) { return x > 0; })) return null; var d = 2.837297 * KB * v[3] / (6 * Math.PI * v[2] * 1e-3 * v[1] * 1e-9) * 1e9; return [d, v[0] + d]; }
        }
      ]
    }
  ];
})();
