# EconLab Micro

### *Learn. Practice. Explore.*

**Live Application (GitHub Pages):** [https://mauep2025.github.io/econlab-micro/](https://mauep2025.github.io/econlab-micro/)

> **EconLab Micro** is the first specialization of **EconLab**, a modular educational web platform vision aimed at graduate economics training. This v1 release focuses exclusively on **graduate-level microeconomics (consumer theory)**, with its interface and educational content written in Spanish.

---

## Overview & Educational Objectives

**EconLab Micro** is a zero-cost, 100% static interactive learning platform designed for graduate students in applied economics. Its objective is to bridge formal mathematical theory, active problem solving, and geometric intuition in consumer theory without requiring external servers, accounts, or paid APIs.

Specifically, the platform enables students to:
1. Review formal definitions, axioms, theorems, LaTeX derivations, and economic intuition across eight core topics in consumer theory.
2. Test conceptual understanding and quantitative mastery through both curated graduate-level questions and dynamically generated numerical exercises with step-by-step derivations.
3. Interactively manipulate prices, income, preference parameters, and observed choice datasets to visualize optimal bundles, corner solutions, Slutsky/Hicks decompositions, exact welfare measures, and revealed preference axioms in real time.

---

## Platform Modules (Implemented in v1)

### 1. Study
- **Dual-view per topic:** Switch seamlessly between a **Structured Academic Guide** (Definitions, Axioms, Theorems, Key Formulas in LaTeX, and Economic Intuition) and an **Interactive 3D Flashcard Deck**.
- **56 original graduate flashcards** (7 per topic) with flip animations, keyboard shortcuts (`Space`, `←`, `→`), deck shuffling, *Review only* filtering, and local mastery tracking (*Por repasar / Dominada*).

### 2. Practice
- **Hybrid practice engine:** Filter by any of the 8 topics (or all combined) across three modes: *Mixto*, *Conceptual*, and *Numérico / Algorítmico*.
- **32 curated conceptual & theoretical questions** (4 per topic) covering proofs, counterexamples, duality identities, Slutsky restrictions, welfare bounds, and revealed preference logic.
- **6 algorithmic exercise generators** producing unlimited randomized instances with numeric tolerance validation and full step-by-step LaTeX solutions:
  1. Cobb-Douglas Marshallian demand ($x_i^M$) and minimum expenditure ($e(p, u_0)$)
  2. CES optimal demand ($x_1^M$) and elasticity of substitution ($\sigma = \frac{1}{1-\rho}$)
  3. Quasilinear utility optimization with Kuhn-Tucker interior vs. corner detection
  4. Slutsky equation in elasticities ($\varepsilon_{x_1, p_1} = \varepsilon_{h_1, p_1} - \varepsilon_{x_1, m} S_1$) and ordinary/Giffen classification
  5. Exact welfare changes ($VC$ and $VE$) under price shifts
  6. Revealed preference diagnostics ($R^D, P^D$, WARP, SARP, GARP, and CCEI)

### 3. Explore — Interactive Economic Simulators
1. **Optimal Consumer Choice Simulator (`Elección Óptima`):**
   - Supports **Cobb-Douglas**, **CES** (with smooth convergence $\rho \to 0$ to Cobb-Douglas and live $\sigma = 1/(1-\rho)$), **Perfect Substitutes**, **Perfect Complements (Leontief)**, and **Quasilinear** utilities.
   - Displays the shaded budget set, budget line intercepts, optimal and reference indifference curves, Leontief expansion ray, corner/multiple-solution Kuhn-Tucker diagnostics, $\text{TMS}(x^*)$ vs. $p_1/p_2$, and expenditure shares $S_1, S_2$.
2. **Slutsky & Welfare Simulator (`Slutsky y Bienestar`):**
   - Simulates a change in $p_1$ ($p_1^0 \to p_1^1$) for Cobb-Douglas, CES, Leontief, and Quasilinear utilities.
   - Toggles between **Hicks decomposition** (constant initial utility $u_0$) and **Slutsky decomposition** (constant initial purchasing power $p^1 \cdot x^0$).
   - Synchronized dual SVG visualization: **(a)** Consumption space $(x_1, x_2)$ showing equilibria $A, B, C$, and **(b)** Demand space $(x_1, p_1)$ comparing Marshallian $x_1^M(p_1)$ with Hicksian curves $h_1(p_1, u_0)$ and $h_1(p_1, u_1)$.
   - Computes exact **Compensating Variation ($VC = m - e(p^1, u_0)$)**, **Equivalent Variation ($VE = e(p^0, u_1) - m$)**, **Consumer Surplus change ($\Delta EC$)** via composite Simpson quadrature, **Laspeyres ($Q_L$) and Paasche ($Q_P$)** observable bounds, and local Slutsky elasticities. *(Adopts the unified positive-for-gain sign convention for $VC$, with an explicit note referencing the opposite compensation-required sign convention.)*
3. **Revealed Preference Lab (`Preferencias Reveladas`):**
   - Interactive editable table for 2 to 6 observations $(p^t, x^t)$ plus 5 preloaded scenarios (including a consistent dataset, direct WARP violation, 3-observation cycle, GARP-consistent / SARP-violating indifference tie, and an Andreoni & Miller-inspired dataset).
   - Computes the expenditure matrix $E_{st} = p^s \cdot x^t$, direct ($R^D$), strict ($P^D$), and transitive-closure ($R$, via Floyd-Warshall) relations, simultaneous **WARP, SARP, and GARP** diagnostics with violating cycle reconstruction, **Afriat's Critical Cost Efficiency Index (CCEI)** via binary search, and a live $\mathbb{R}_+^2$ budget-line SVG plot.

---

## Academic Topic Coverage (8 Core Topics)

| # | Topic | Key Concepts Covered |
| :-: | :--- | :--- |
| 1 | **Preferencias** | Consumption set $X \subset \mathbb{R}_+^n$, $\succsim, \succ, \sim$, completeness, transitivity, continuity, local non-satiation, monotonicity, weak/strict convexity. |
| 2 | **Funciones de Utilidad** | Utility Representation Theorem, ordinality, monotonic transformations, $UMg$, indifference curves ($CI$), $\text{TMS}$, four quasiconcavity criteria (including bordered Hessian $\tilde{H}$), homogeneity, homotheticity. |
| 3 | **Optimización del Consumidor** | UMP with Kuhn-Tucker conditions, equimarginality, corner solutions, Inada conditions, uniqueness, Walras's Law, Envelope Theorem. |
| 4 | **Demandas y Dualidad** | Marshallian $x^M(p,m)$, indirect utility $V(p,m)$, Roy's Identity, Engel/Cournot/Euler aggregation, EMP, Hicksian $h(p,u)$, expenditure $e(p,u)$, Shephard's Lemma, 6 duality propositions. |
| 5 | **Ecuación de Slutsky** | Slutsky equation in derivatives and elasticities ($\varepsilon_{x_1, p_1} = \varepsilon_{h_1, p_1} - \varepsilon_{x_1, m} S_1$), symmetric negative semidefinite substitution matrix, gross vs. net substitutes/complements, Giffen conditions. |
| 6 | **Cambios en el Bienestar** | Marshallian line integral & path dependence, $\Delta EC$, path-independent $VC$ and $VE$, Hicks vs. Slutsky compensation, Laspeyres ($Q_L$) and Paasche ($Q_P$) bounds. |
| 7 | **Preferencias Reveladas** | Relations $R^D, P^D, R$, WARP, SARP, GARP, $n=2$ vs. $n \ge 3$ integrability, Afriat's Theorem (1967), and Afriat's CCEI (Andreoni & Miller, 2002). |
| 8 | **Cobb-Douglas y CES** | Exact demands and expenditure functions, $\text{TMS}$, elasticity of substitution $\sigma = \frac{1}{1-\rho}$, expenditure-share comparative statics, and limit cases ($\rho \to 1, 0, -\infty$). |

---

## Screenshots

### Home Dashboard & Progress Overview
![EconLab Micro Home Dashboard](./docs/screenshots/home.png)

### Study Module (Structured Academic Guide & LaTeX)
![EconLab Micro Study Module](./docs/screenshots/study.png)

### Practice Module (Algorithmic & Curated Exercises)
![EconLab Micro Practice Module](./docs/screenshots/practice.png)

### Explore — Simulator 1: Optimal Consumer Choice (CES)
![Optimal Consumer Choice Simulator](./docs/screenshots/explore-optimal.png)

### Explore — Simulator 2: Slutsky Decomposition & Welfare Changes
![Slutsky and Welfare Simulator](./docs/screenshots/explore-slutsky.png)

### Explore — Simulator 3: Revealed Preference Lab (WARP, SARP, GARP & CCEI)
![Revealed Preference Simulator](./docs/screenshots/explore-revealed.png)

---

## Technologies & Technical Architecture

- **Frontend Stack:** Semantic HTML5, modular CSS3 (custom design tokens with Light and Dark modes, responsive from mobile to desktop), and native **JavaScript ES Modules (`type="module"`)** with **zero build step** and **$0 hosting cost**.
- **Mathematical Typesetting:** [KaTeX](https://katex.org/) (loaded via jsDelivr CDN with graceful fallback).
- **Interactive Visualization:** Custom lightweight responsive **SVG plotting engine** (`src/ui/svgChart.js`) with analytical curve sampling and smooth edge-case handling.
- **GitHub Pages Routing:** Hash-based routing (`#/`, `#/study`, `#/practice`, `#/explore`), relative asset paths (`./...`), and `.nojekyll` to ensure reliable deployment on subpath URLs.

```text
econlab-micro/
├── .nojekyll
├── index.html
├── README.md
├── docs/screenshots/          # Verified application screenshots
├── styles/
│   ├── tokens.css             # Editorial academic theme (Light & Dark)
│   ├── base.css               # Typography, responsive header/footer
│   ├── components.css         # Cards, 3D flashcards, Study & Practice UI
│   └── simulators.css         # Explore controls, SVG charts, matrices
└── src/
    ├── main.js                # App bootstrap, hash router, theme toggle
    ├── state/storage.js       # Versioned localStorage + JSON export/import
    ├── math/
    │   ├── utils.js           # Precision helpers & Simpson quadrature
    │   ├── consumer.js        # Exact UMP/EMP solvers (5 utility families)
    │   ├── slutskyWelfare.js  # Hicks/Slutsky decompositions, VC/VE/ΔEC, Q_L/Q_P
    │   └── revealedPref.js    # R^D, P^D, Floyd-Warshall R, WARP/SARP/GARP, CCEI
    ├── data/
    │   ├── topics.js          # Master registry of the 8 topics
    │   ├── study/             # Modular original content & 56 flashcards
    │   ├── practiceBank.js    # 32 curated graduate-level questions
    │   └── practiceGenerators.js # 6 algorithmic numerical generators
    ├── ui/
    │   ├── mathRender.js      # Safe dynamic KaTeX wrapper
    │   ├── svgChart.js        # Responsive SVG chart primitives
    │   └── toast.js           # Lightweight status notifications
    └── modules/
        ├── home.js            # Landing dashboard & local data management
        ├── study.js           # Structured guide + flashcards view
        ├── practice.js        # Hybrid practice interface
        └── explore/           # Hub + 3 interactive simulators
```

---

## Local Execution & GitHub Pages Deployment

### Running Locally
Because the application uses native JavaScript ES Modules (`type="module"`), serve the repository folder over any local static HTTP server (opening `index.html` directly via `file://` is blocked by browser CORS policies for ES modules):

- **Using Python 3:**
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000/`.
- **Using VS Code:** Install the *Live Server* extension, right-click `index.html`, and select **Open with Live Server**.
- **Using Node.js (optional):**
  ```bash
  npx serve .
  ```

### Deploying on GitHub Pages
1. Push the repository contents to the `main` branch on GitHub (`mauep2025/econlab-micro`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. After GitHub finishes publishing (typically 1–2 minutes), the application will be live at:
   `https://mauep2025.github.io/econlab-micro/`

No build workflow, secrets, or server configuration are required.

---

## Privacy & Local Progress Storage

- **100% client-side:** EconLab Micro collects no personal data, uses no cookies or analytics trackers, and communicates with no backend server.
- **Local persistence (`localStorage`):** Flashcard mastery states, Practice accuracy/streaks by topic, and Light/Dark theme preference are stored locally in the user's browser under the versioned key `econlab_micro_progress_v1`.
- **Portability:** Users can **Export JSON**, **Import JSON**, or **Reset** their local progress directly from the Home dashboard at any time.

---

## Academic References

All educational text, flashcards, exercises, and simulator equations in EconLab Micro are **originally authored** using standard graduate microeconomic theory from the following published works:

- **Afriat, S. N. (1967).** "The Construction of Utility Functions from Expenditure Data." *International Economic Review*, 8(1), 67–77.
- **Andreoni, J., & Miller, J. (2002).** "Giving According to GARP: An Experimental Test of the Consistency of Preferences for Altruism." *Econometrica*, 70(2), 737–753.
- **Boadway, R. W., & Bruce, N. (1984).** *Welfare Economics* (Chapter 7). Basil Blackwell.
- **Deaton, A., & Muellbauer, J. (1980).** *Economics and Consumer Behavior*. Cambridge University Press.
- **Jehle, G. A., & Reny, P. J. (2011).** *Advanced Microeconomic Theory* (3rd ed.). Financial Times / Prentice Hall.
- **Mas-Colell, A., Whinston, M. D., & Green, J. R. (1995).** *Microeconomic Theory*. Oxford University Press.
- **Samuelson, P. A. (1947).** *Foundations of Economic Analysis*. Harvard University Press.
- **Varian, H. R. (1992).** *Microeconomic Analysis* (3rd ed.). W. W. Norton & Company.

---

## Future Extensions (Proposed Roadmap — Not Yet Implemented)

While v1 is strictly focused on **EconLab Micro** (Consumer Theory), the modular data-driven architecture was designed to support future expansions within the broader **EconLab** ecosystem:

- **Additional Microeconomics Modules:** Producer theory (cost minimization, profit maximization), choice under uncertainty (expected utility, risk aversion), game theory, and general equilibrium (Edgeworth box simulator).
- **New EconLab Specializations:**
  - *EconLab Macro* (Solow, Ramsey-Cass-Koopmans, RBC/New Keynesian interactive models)
  - *EconLab Econometrics* (OLS/IV/DID visual intuition and Monte Carlo browser simulations)
  - *EconLab Behavioral* (Prospect theory, hyperbolic discounting, social preferences)
- **Pedagogical Enhancements:** Spaced-repetition scheduling (SM-2) for flashcards, downloadable LaTeX study sheets, and bilingual ES/EN toggle.

---

## Author & Academic Context

- **Author:** Mauricio Escamilla
- **Academic Context:** Final project for the *Taller de Métodos Computacionales*, Master in Applied Economics (*Maestría en Economía Aplicada*), ITAM.
- **Disclaimer:** This is an **independent educational project** created for academic purposes and is **not** an official platform of ITAM.
