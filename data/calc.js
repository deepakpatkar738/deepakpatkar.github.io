/* ==========================================================================
   QUICK CALC  -  the calculators on calc.html.

   Two kinds of card:
     units: [["name", factor], ...]   type in one box, the others follow.
            The factor says how many of this unit make one reference unit.
            Use a function pair [to, from] when the relation is not a factor.
     in / out / run                   inputs, results and the formula.
            run(v) gets the inputs in order and returns the results in order.
            Return null for a value that makes no sense; the page shows a dash.

   Constants: CODATA 2022. Atomic weights: IUPAC.
   ========================================================================== */
(function () {
  var R = 8.31446261815324,        /* J / (mol K) */
      KB = 1.380649e-23, H = 6.62607015e-34, NA = 6.02214076e23,
      KCAL = 4.184,                /* kJ */
      HARTREE = 627.509474;        /* kcal/mol */

  var ENERGY = [["kcal/mol", KCAL], ["kJ/mol", 1], ["eV", 96.4853321]];   /* in kJ/mol */
  var CM = "cm<sup>&minus;1</sup>";

  var MASS = {
    H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.9984, Ne: 20.1797,
    Na: 22.9898, Mg: 24.305, Al: 26.9815, Si: 28.085, P: 30.9738, S: 32.06, Cl: 35.45, Ar: 39.948, K: 39.0983, Ca: 40.078,
    Sc: 44.9559, Ti: 47.867, V: 50.9415, Cr: 51.9961, Mn: 54.938, Fe: 55.845, Co: 58.9332, Ni: 58.6934, Cu: 63.546, Zn: 65.38,
    Ga: 69.723, Ge: 72.63, As: 74.9216, Se: 78.971, Br: 79.904, Kr: 83.798, Rb: 85.4678, Sr: 87.62, Y: 88.9058, Zr: 91.224,
    Nb: 92.9064, Mo: 95.95, Tc: 97.9072, Ru: 101.07, Rh: 102.906, Pd: 106.42, Ag: 107.868, Cd: 112.414, In: 114.818, Sn: 118.71,
    Sb: 121.76, Te: 127.6, I: 126.904, Xe: 131.293, Cs: 132.905, Ba: 137.327, La: 138.905, Ce: 140.116, Pr: 140.908, Nd: 144.242,
    Pm: 144.913, Sm: 150.36, Eu: 151.964, Gd: 157.25, Tb: 158.925, Dy: 162.5, Ho: 164.93, Er: 167.259, Tm: 168.934, Yb: 173.054,
    Lu: 174.967, Hf: 178.49, Ta: 180.948, W: 183.84, Re: 186.207, Os: 190.23, Ir: 192.217, Pt: 195.084, Au: 196.967, Hg: 200.592,
    Tl: 204.38, Pb: 207.2, Bi: 208.98, Th: 232.038, U: 238.029
  };

  /* molar mass of a formula such as Cu(NO3)2.3H2O; null if it cannot be read */
  function molarMass(text) {
    var total = 0, parts = String(text).replace(/\s+/g, "").split(/[.\u00b7*]/);
    for (var i = 0; i < parts.length; i++) {
      var m = /^(\d*)(.+)$/.exec(parts[i]);
      if (!m) return null;
      var stack = [0], rest = m[2], t;
      while (rest) {
        if ((t = /^[(\[]/.exec(rest))) stack.push(0);
        else if ((t = /^[)\]](\d*)/.exec(rest))) {
          if (stack.length < 2) return null;
          var inner = stack.pop(); stack[stack.length - 1] += inner * (t[1] ? +t[1] : 1);
        } else if ((t = /^([A-Z][a-z]?)(\d*)/.exec(rest)) && MASS[t[1]]) stack[stack.length - 1] += MASS[t[1]] * (t[2] ? +t[2] : 1);
        else return null;
        rest = rest.slice(t[0].length);
      }
      if (stack.length !== 1) return null;
      total += stack[0] * (m[1] ? +m[1] : 1);
    }
    return total;
  }

  /* exact isotope masses, for X-H and X-D stretches */
  var ISO = { "O&ndash;H": 15.99491462, "N&ndash;H": 14.003074, "C&ndash;H": 12, "S&ndash;H": 31.97207117, "F&ndash;H": 18.99840316, "Cl&ndash;H": 34.96885268 };

  window.CALCS = [
    {
      title: "Unit converters",
      items: [
        { name: "Energy", units: [["kcal/mol", HARTREE], ["kJ/mol", 2625.49964], ["hartree", 1], ["eV", 27.2113862], [CM, 219474.6314], ["K", 315775.025]], start: [0, 1] },
        { name: "Light", units: [
            ["nm", [function (x) { return 1e7 / x; }, function (c) { return 1e7 / c; }]],
            ["&micro;m", [function (x) { return 1e4 / x; }, function (c) { return 1e4 / c; }]],
            [CM, 1], ["THz", 0.0299792458], ["eV", 1.239841984e-4], ["kJ/mol", 0.01196265658]], start: [0, 500] },
        { name: "Length", units: [["&Aring;", 1], ["nm", 0.1], ["pm", 100], ["bohr", 1 / 0.529177210544]], start: [0, 1] },
        { name: "Pressure", units: [["bar", 1], ["atm", 1 / 1.01325], ["kPa", 100], ["Torr", 760 / 1.01325]], start: [1, 1] }
      ]
    },
    {
      title: "Thermodynamics and kinetics",
      items: [
        {
          name: "Free energy to equilibrium constant",
          in: [["&Delta;G&deg;", -1.364, ENERGY], ["Temperature (K)", 298.15]],
          out: ["K", "Product share for A &#8652; B (%)"],
          formula: "K = exp(&minus;&Delta;G&deg; / RT)",
          run: function (v) { if (!(v[1] > 0)) return null; var k = Math.exp(-v[0] * 1000 / (R * v[1])); return [k, k === Infinity ? 100 : 100 * k / (1 + k)]; }
        },
        {
          name: "Barrier to rate constant",
          in: [["&Delta;G<sup>&Dagger;</sup>", 20, ENERGY], ["Temperature (K)", 298.15]],
          out: ["k (s<sup>&minus;1</sup>)", "Half-life (s)"],
          formula: "k = (k<sub>B</sub>T / h) exp(&minus;&Delta;G<sup>&Dagger;</sup> / RT), first-order step",
          run: function (v) { if (!(v[1] > 0)) return null; var k = KB * v[1] / H * Math.exp(-v[0] * 1000 / (R * v[1])); return [k, Math.LN2 / k]; }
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
        },
        {
          name: "Activation energy from two rates",
          in: [["k<sub>1</sub>", 1], ["T<sub>1</sub> (K)", 298.15], ["k<sub>2</sub>", 2], ["T<sub>2</sub> (K)", 308.15]],
          out: ["E<sub>a</sub> (kcal/mol)", "E<sub>a</sub> (kJ/mol)"],
          formula: "E<sub>a</sub> = R ln(k<sub>2</sub> / k<sub>1</sub>) / (1/T<sub>1</sub> &minus; 1/T<sub>2</sub>)",
          run: function (v) {
            if (!(v[0] > 0 && v[1] > 0 && v[2] > 0 && v[3] > 0) || v[1] === v[3]) return null;
            var ea = R * Math.log(v[2] / v[0]) / (1 / v[1] - 1 / v[3]) / 1000; return [ea / KCAL, ea];
          }
        }
      ]
    },
    {
      title: "Quantum chemistry",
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
      title: "Simulations and solutions",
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
          name: "Molar mass",
          in: [["Formula, for example Cu(NO3)2.3H2O", "CuSO4.5H2O", "text"], ["Amount (mmol)", 1]],
          out: ["Molar mass (g/mol)", "Mass (mg)"],
          formula: "Standard atomic weights. Use a dot for crystal water",
          run: function (v) { var m = molarMass(v[0]); return m && v[1] >= 0 ? [m, m * v[1]] : null; }
        },
        {
          name: "Make a solution",
          in: [["Molar mass (g/mol)", 58.44], ["Concentration (mmol/L)", 150], ["Volume (mL)", 100]],
          out: ["Mass to weigh (mg)"],
          formula: "m = c V M",
          run: function (v) { return v.every(function (x) { return x > 0; }) ? [v[0] * v[1] * v[2] / 1000] : null; }
        }
      ]
    }
  ];
})();
