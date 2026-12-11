// Expanded & New Engineering Tracks:
// 1. Discrete Mathematics (16 Comprehensive Topics)
// 2. Database Administration & Performance — DBA (14 Topics)
// 3. System Design — HLD & Distributed Architecture (16 Topics)
// 4. AI, Machine Learning, Deep Learning & LLMs (16 Topics)
// 5. Cryptography & Blockchain Engineering (14 Topics)
// Every videoId is pre-verified against YouTube oEmbed + embed playback.

import type { AcademicSubject } from './otherSubjectsData';

export const DISCRETE_MATH_SUBJECT: AcademicSubject = {
  id: 'discrete-math',
  title: 'Discrete Mathematics (DM)',
  code: 'CS 203',
  category: 'Mathematical Foundations',
  instructor: 'Gate Smashers, Abdul Bari & Kimberly Brehm',
  icon: '🔢',
  color: '#06B6D4',
  playlistId: 'PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3',
  description:
    'Complete CS Discrete Mathematics: Propositional & Predicate Logic, Mathematical Induction, Set Theory, Posets & Hasse Diagrams, Combinatorics, Master Theorem, Graph Theory, Planar Graphs, Boolean Algebra, Modular Number Theory, Group Theory & Discrete Probability.',
  lecturesCount: 16,
  totalDuration: '4 hrs 45 mins',
  keyTopics: [
    'Propositional Logic, Tautologies & De Morgan Equivalences',
    'Predicate Logic, Nested Quantifiers & Rules of Inference',
    'Set Theory, Power Sets & Inclusion-Exclusion Principle',
    'Relations, Equivalence Classes & Partial Orders (POSETs)',
    'Injective, Surjective & Bijective Function Counting',
    'Mathematical Induction & Strong Induction Proofs',
    'Combinatorics & Generalized Pigeonhole Principle',
    'Recurrence Relations, Characteristic Roots & Master Theorem',
    'Graph Theory, Handshaking Lemma & Bipartite Graphs',
    'Eulerian Circuits, Hamiltonian Cycles & Planar Graphs (Euler Formula)',
    'Spanning Trees, Cayley Formula & Chromatic Number Graph Coloring',
    'Hasse Diagrams, Join/Meet Semilattices & Boolean Lattices',
    'Boolean Algebra Simplification & Karnaugh Maps (K-Maps)',
    'Modular Arithmetic, Fermat Little Theorem & CRT',
    'Algebraic Structures: Semigroups, Monoids, Groups & Lagrange Theorem',
    'Discrete Probability, Conditional Probability & Bayes Theorem',
  ],
  lectures: [
    {
      id: 'dm-1',
      lectureNumber: 1,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L1: Propositional Logic, Truth Tables & Logical Equivalences',
      duration: '12:20',
      videoId: '6490tKrGEic',
      topics: ['Tautology & Contradiction', 'Implication vs Contrapositive', 'De Morgan Laws'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# Truth Table & Logical Equivalence Verifier
print("P     | Q     | P->Q  | !P|Q  | Contrapositive(!Q->!P)")
print("-" * 58)
for p in [False, True]:
    for q in [False, True]:
        imp = (not p) or q
        contra = (not (not q)) or (not p)
        print(f"{str(p):5} | {str(q):5} | {str(imp):5} | {str(imp):5} | {str(contra):5}")
`,
      },
      detailedNotes:
        '### Key Equivalences:\n1. **Implication:** $P \\to Q \\equiv \\neg P \\lor Q$\n2. **Contrapositive:** $P \\to Q \\equiv \\neg Q \\to \\neg P$ (logically identical!)\n3. **Converse:** $Q \\to P$ and **Inverse:** $\\neg P \\to \\neg Q$ are NOT equivalent to $P \\to Q$.\n4. **De Morgan:** $\\neg(P \\land Q) \\equiv \\neg P \\lor \\neg Q$.',
    },
    {
      id: 'dm-2',
      lectureNumber: 2,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L2: Predicates, Quantifiers & Nested Quantification',
      duration: '10:11',
      videoId: 'FpGeg27Ffk8',
      topics: ['Universal (∀) vs Existential (∃)', 'Quantifier Negation', 'Domain of Discourse'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# Check quantified formulas over domain D = [1, 2, 3, 4]
D = [1, 2, 3, 4]
# Does every x have some y such that x + y == 5?
cond_forall_exists = all(any(x + y == 5 for y in D) for x in D)
# Does a single universal y work for all x?
cond_exists_forall = any(all(x + y == 5 for x in D) for y in D)
print("∀x ∃y (x+y=5):", cond_forall_exists)
print("∃y ∀x (x+y=5):", cond_exists_forall)
`,
      },
      detailedNotes:
        '### Quantifier Order Matters:\n- $\\forall x \\exists y P(x,y)$ allows $y$ to depend on $x$.\n- $\\exists y \\forall x P(x,y)$ demands ONE fixed $y$ for every $x$ — much stronger.\n- Negation flips quantifiers: $\\neg \\forall x \\exists y P(x,y) \\equiv \\exists x \\forall y \\neg P(x,y)$.',
    },
    {
      id: 'dm-3',
      lectureNumber: 3,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L3: Set Theory, Power Sets & Inclusion-Exclusion Principle',
      duration: '51:31',
      videoId: 'd85818yUU60',
      topics: ['Cartesian Product', 'Power Set Cardinality 2^n', 'Inclusion-Exclusion'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# Count numbers in [1..1000] divisible by 2, 3, or 5 using Inclusion-Exclusion
N = 1000
div = lambda k: N // k
ans = div(2) + div(3) + div(5) - div(6) - div(10) - div(15) + div(30)
brute = sum(1 for x in range(1, N + 1) if x % 2 == 0 or x % 3 == 0 or x % 5 == 0)
print(f"Inclusion-Exclusion: {ans}, Brute Force: {brute}")
`,
      },
      detailedNotes:
        '### Power Set & Inclusion-Exclusion:\n- $|\\mathcal{P}(A)| = 2^{|A|}$ and proper subsets $= 2^{|A|} - 1$.\n- **3-Set Inclusion-Exclusion:** $|A \\cup B \\cup C| = |A|+|B|+|C| - |A\\cap B| - |B\\cap C| - |A\\cap C| + |A\\cap B\\cap C|$.',
    },
    {
      id: 'dm-4',
      lectureNumber: 4,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L4: Relations, Equivalence Classes & Partial Orders (POSETs)',
      duration: '8:26',
      videoId: 'h5Lv5ZeNl0g',
      topics: ['Reflexive, Symmetric, Antisymmetric, Transitive', 'Equivalence Partitions', 'POSET'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Verify Partial Order vs Equivalence Relation properties
S = {1, 2, 3, 4}
# Divides relation (a | b) -> Partial Order!
R = {(a, b) for a in S for b in S if b % a == 0}

reflexive = all((a, a) in R for a in S)
antisymmetric = all((b, a) not in R or a == b for (a, b) in R)
transitive = all((a, c) in R for (a, b) in R for (b2, c) in R if b == b2)
print(f"Divides on {S}: Reflexive={reflexive}, Antisym={antisymmetric}, Transitive={transitive}")
`,
      },
      detailedNotes:
        '### Classification of Relations on Set $S$ ($|S|=n$):\n- **Total Relations:** $2^{n^2}$\n- **Reflexive Relations:** $2^{n(n-1)}$\n- **Symmetric Relations:** $2^{n(n+1)/2}$\n- **Equivalence Relation:** Reflexive + Symmetric + Transitive (partitions $S$, counted by Bell numbers $B_n$).\n- **Partial Order (POSET):** Reflexive + Antisymmetric + Transitive.',
    },
    {
      id: 'dm-5',
      lectureNumber: 5,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L5: Functions — Injective, Surjective, Bijective & Inverse Counting',
      duration: '7:53',
      videoId: 'z810qMsf5So',
      topics: ['One-to-One (Injection)', 'Onto (Surjection)', 'Bijection & Pigeonhole Link'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `import math
# Number of Onto functions from size m to size n using Inclusion-Exclusion
def count_onto(m: int, n: int) -> int:
    return sum(((-1)**k) * math.comb(n, k) * ((n - k)**m) for k in range(n + 1))

print("Total functions |A|=4 -> |B|=3:", 3**4)
print("Onto functions  |A|=4 -> |B|=3:", count_onto(4, 3))
`,
      },
      detailedNotes:
        '### Counting Functions $f: A \\to B$ with $|A|=m, |B|=n$:\n- **Total functions:** $n^m$\n- **Injective (1-to-1):** $P(n, m) = \\frac{n!}{(n-m)!}$ (requires $m \\le n$)\n- **Surjective (Onto):** $\\sum_{k=0}^n (-1)^k \\binom{n}{k} (n-k)^m$ (requires $m \\ge n$)\n- **Bijective:** $n!$ (requires $m = n$).',
    },
    {
      id: 'dm-6',
      lectureNumber: 6,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L6: Proof Techniques, Mathematical Induction & Strong Induction',
      duration: '7:32',
      videoId: 'dMn5w4_ztSw',
      topics: ['Direct vs Contrapositive Proof', 'Weak Induction', 'Strong Induction'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Verify sum of first n odd numbers == n^2 across 1..50
for n in range(1, 51):
    lhs = sum(2 * k - 1 for k in range(1, n + 1))
    assert lhs == n * n
print("Verified sum of first n odd integers == n^2 for n=1..50")
`,
      },
      detailedNotes:
        '### Induction Proof Template:\n1. **Base Case:** Prove $P(n_0)$ holds explicitly.\n2. **Inductive Hypothesis:** Assume $P(k)$ holds for arbitrary $k \\ge n_0$ (or Strong Induction: assume $P(n_0) \\land \\dots \\land P(k)$).\n3. **Inductive Step:** Derive $P(k+1)$ cleanly using the hypothesis.',
    },
    {
      id: 'dm-7',
      lectureNumber: 7,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L7: Combinatorics, Stars & Bars, and Pigeonhole Principle',
      duration: '11:23',
      videoId: 'a-O-ioYy1rI',
      topics: ['Permutations & Combinations', 'Generalized Pigeonhole', 'Stars & Bars'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `import math
# Stars and Bars: non-negative integer solutions to x1 + x2 + x3 + x4 = 12
n_sum, k_vars = 12, 4
solutions = math.comb(n_sum + k_vars - 1, k_vars - 1)
print(f"Non-negative solutions to x1+x2+x3+x4=12: {solutions}")
`,
      },
      detailedNotes:
        '### Combinatorial Identities:\n- **Stars & Bars:** Number of non-negative solutions to $x_1+\\dots+x_k=n$ is $\\binom{n+k-1}{k-1}$.\n- **Generalized Pigeonhole:** Placing $N$ objects into $k$ boxes guarantees at least one box contains $\\lceil N/k \\rceil$ objects.',
    },
    {
      id: 'dm-8',
      lectureNumber: 8,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L8: Recurrence Relations, Characteristic Roots & Master Theorem',
      duration: '16:50',
      videoId: 'OynWkEj0S-s',
      topics: ['Divide & Conquer Recurrences', 'Master Theorem Cases', 'Linear Recurrences'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Compare T(n) = 4*T(n//2) + n^2 vs analytical n^2 * log2(n)
import math
def T(n):
    if n <= 1: return 1
    return 4 * T(n // 2) + n * n

for p in range(3, 10):
    n = 2**p
    ratio = T(n) / (n * n * math.log2(n))
    print(f"n={n:4}: T(n)={T(n):9}, ratio to n^2 log n = {ratio:.3f}")
`,
      },
      detailedNotes:
        '### Master Theorem for $T(n) = aT(n/b) + f(n)$:\nLet $c_{crit} = \\log_b a$.\n- **Case 1:** $f(n) = O(n^{c_{crit}-\\epsilon}) \\implies T(n) = \\Theta(n^{c_{crit}})$.\n- **Case 2:** $f(n) = \\Theta(n^{c_{crit}} \\log^k n) \\implies T(n) = \\Theta(n^{c_{crit}} \\log^{k+1} n)$.\n- **Case 3:** $f(n) = \\Omega(n^{c_{crit}+\\epsilon})$ (+ regularity) $\\implies T(n) = \\Theta(f(n))$.',
    },
    {
      id: 'dm-9',
      lectureNumber: 9,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L9: Graph Theory — Handshaking Lemma, Degrees & Bipartite Graphs',
      duration: '7:43',
      videoId: 'Led6YwVxko0',
      topics: ['Handshaking Theorem', 'Bipartite Characterization', 'Complement Graphs'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Verify Handshaking Lemma: sum(degrees) == 2 * |E|
edges = [(0,1), (1,2), (2,3), (3,0), (0,2)]
deg = [0]*4
for u, v in edges:
    deg[u] += 1
    deg[v] += 1
print(f"Sum of degrees = {sum(deg)}, 2*|E| = {2*len(edges)}")
print("Odd-degree vertices count (always even!):", sum(1 for d in deg if d % 2 == 1))
`,
      },
      detailedNotes:
        '### Foundational Graph Theorems:\n- **Handshaking Lemma:** $\\sum_{v \\in V} \\deg(v) = 2|E|$. Consequently, the number of odd-degree vertices is ALWAYS even.\n- **Bipartite Theorem:** A graph is bipartite $\\iff$ it contains NO odd-length cycle.',
    },
    {
      id: 'dm-10',
      lectureNumber: 10,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L10: Eulerian Circuits, Hamiltonian Cycles & Planar Graphs',
      duration: '6:45',
      videoId: 'FoiLXsV-bnI',
      topics: ['Eulerian Path & Circuit', 'Dirac Theorem for Hamiltonian', "Euler's Planar Formula"],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Euler's Planar Graph Check: V - E + F = 2 and E <= 3V - 6
V, E = 10, 16
F = 2 - V + E
print(f"For connected planar graph V={V}, E={E}: Faces F={F}, obeys E<=3V-6: {E <= 3*V - 6}")
`,
      },
      detailedNotes:
        '### Euler vs Hamilton vs Planarity:\n- **Eulerian Circuit (visit every EDGE once):** Every vertex has even degree (and graph connected).\n- **Hamiltonian Cycle (visit every VERTEX once):** NP-complete in general; Dirac’s theorem guarantees one if $\\deg(v) \\ge n/2$ for $n \\ge 3$.\n- **Planar Graphs:** $V - E + F = 2$ and $E \\le 3V - 6$ ($E \\le 2V - 4$ if triangle-free). $K_5$ and $K_{3,3}$ are non-planar.',
    },
    {
      id: 'dm-11',
      lectureNumber: 11,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L11: Spanning Trees, Cayley Formula & Graph Chromatic Number',
      duration: '10:33',
      videoId: 'G-dkYSoluys',
      topics: ['Trees & Leaf Bound', 'Cayley n^(n-2)', 'Graph Coloring χ(G)'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Greedy Graph Coloring upper bound <= max_degree + 1
edges = [(0,1), (1,2), (2,0), (2,3), (3,4)]
adj = {i: [] for i in range(5)}
for u, v in edges:
    adj[u].append(v); adj[v].append(u)
colors = {}
for u in range(5):
    used = {colors[v] for v in adj[u] if v in colors}
    c = 0
    while c in used: c += 1
    colors[u] = c
print("Greedy Coloring:", colors, "| Colors used:", len(set(colors.values())))
`,
      },
      detailedNotes:
        '### Trees & Coloring:\n- Any tree on $n$ vertices has exactly $n-1$ edges.\n- **Cayley’s Formula:** $K_n$ has $n^{n-2}$ labeled spanning trees.\n- **4-Color Theorem:** Every planar graph has chromatic number $\\chi(G) \\le 4$.',
    },
    {
      id: 'dm-12',
      lectureNumber: 12,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L12: Hasse Diagrams, Lattices & Distributive Boolean Lattices',
      duration: '8:26',
      videoId: 'h5Lv5ZeNl0g',
      topics: ['Minimal/Maximal vs Least/Greatest', 'LUB & GLB', 'Distributive & Complemented Lattices'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `import math
# Divisibility Lattice D_30: {divisors of 30}, join = lcm, meet = gcd
divisors = [d for d in range(1, 31) if 30 % d == 0]
print("D_30 elements:", divisors)
print("6 JOIN 10 = lcm(6,10) =", math.lcm(6, 10))
print("6 MEET 10 = gcd(6,10) =", math.gcd(6, 10))
print("Complement of 6 (lcm=30, gcd=1):", [x for x in divisors if math.lcm(6,x)==30 and math.gcd(6,x)==1])
`,
      },
      detailedNotes:
        '### Lattices:\n- A POSET where every pair $(a,b)$ has a Least Upper Bound ($a \\lor b$, Join) and Greatest Lower Bound ($a \\land b$, Meet).\n- **Boolean Algebra:** Bounded + Distributive + Complemented Lattice (size is always $2^n$, e.g. $D_{30}$ where $30=2\\cdot 3\\cdot 5$ has 8 divisors!).',
    },
    {
      id: 'dm-13',
      lectureNumber: 13,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L13: Boolean Algebra & Karnaugh Map (K-Map) Minimization',
      duration: '25:45',
      videoId: 'FPrcIhqNPVo',
      topics: ['SOP vs POS', 'Consensus Theorem', 'Prime Implicants & K-Maps'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Verify Absorption Law: A + (A & B) == A
for A in [0, 1]:
    for B in [0, 1]:
        assert (A | (A & B)) == A
        assert (A & (A | B)) == A
print("Absorption laws verified for all binary inputs!")
`,
      },
      detailedNotes:
        '### Core Boolean Algebra Laws:\n- **Consensus Theorem:** $XY + X\'Z + YZ = XY + X\'Z$.\n- **Duality:** Swap $\\land \\leftrightarrow \\lor$ and $0 \\leftrightarrow 1$.\n- **Prime Implicants:** Maximal power-of-2 groups ($1, 2, 4, 8$) in a Gray-coded Karnaugh Map eliminate variables whose bit flips.',
    },
    {
      id: 'dm-14',
      lectureNumber: 14,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L14: Modular Arithmetic, Fermat Little Theorem & Chinese Remainder Theorem',
      duration: '5:18',
      videoId: '_37sr2Njq4c',
      topics: ['Extended Euclidean Algorithm', 'Modular Inverses', 'Fermat Little Theorem & CRT'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Extended GCD for Modular Inverse
def egcd(a, b):
    if a == 0: return b, 0, 1
    g, y, x = egcd(b % a, a)
    return g, x - (b // a) * y, y

g, x, _ = egcd(17, 43)
inv = x % 43
print(f"gcd(17,43)={g}, inverse of 17 mod 43 = {inv}, check (17*{inv})%43={(17*inv)%43}")
`,
      },
      detailedNotes:
        '### Modular Number Theory in CS & Crypto:\n- $a^{-1} \\pmod m$ exists iff $\\gcd(a, m) = 1$.\n- **Fermat’s Little Theorem:** For prime $p$ and $p \\nmid a$, $a^{p-1} \\equiv 1 \\pmod p$.\n- Essential backbone for RSA, Diffie-Hellman, hashing, and competitive programming.',
    },
    {
      id: 'dm-15',
      lectureNumber: 15,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L15: Group Theory — Semigroups, Monoids, Groups & Lagrange Theorem',
      duration: '7:39',
      videoId: 'wYPEEJLVjXg',
      topics: ['Closure, Associativity, Identity, Inverse', 'Cyclic Groups', 'Lagrange Theorem'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Check generators of cyclic additive group (Z_6, +)
n = 6
for g in range(n):
    generated = {(k * g) % n for k in range(n)}
    if len(generated) == n:
        print(f"Generator of Z_{n}: {g}")
`,
      },
      detailedNotes:
        '### Algebraic Hierarchy:\n1. **Groupoid:** Closure.\n2. **Semigroup:** + Associativity.\n3. **Monoid:** + Identity ($e$).\n4. **Group:** + Every element has an Inverse.\n5. **Abelian Group:** + Commutative.\n- **Lagrange’s Theorem:** Subgroup order $|H|$ always divides finite group order $|G|$.',
    },
    {
      id: 'dm-16',
      lectureNumber: 16,
      subjectId: 'discrete-math',
      subjectName: 'Discrete Math',
      title: 'L16: Discrete Probability, Linearity of Expectation & Bayes Theorem',
      duration: '5:31',
      videoId: 'XQoLVl31ZfQ',
      topics: ['Conditional Probability', 'Bayes Theorem', 'Randomized Algorithms Expectation'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Bayes Theorem medical test paradox (base rate neglect)
p_disease = 0.01
p_pos_given_disease = 0.99
p_pos_given_healthy = 0.05

p_pos = p_pos_given_disease * p_disease + p_pos_given_healthy * (1 - p_disease)
p_disease_given_pos = (p_pos_given_disease * p_disease) / p_pos
print(f"P(Disease | Positive Test) = {p_disease_given_pos:.2%}")
`,
      },
      detailedNotes:
        '### Bayes Theorem & Expectation:\n- $P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$\n- **Linearity of Expectation:** $E[X+Y] = E[X] + E[Y]$ ALWAYS holds — even when $X$ and $Y$ are NOT independent! Crucial for analyzing QuickSort, hashing collisions, and randomized algorithms.',
    },
  ],
};

export const DBA_SUBJECT: AcademicSubject = {
  id: 'dba',
  title: 'Database Administration & Internals (DBA)',
  code: 'CS 310',
  category: 'Core Systems & Databases',
  instructor: 'Hussein Nasser & PostgreSQL Internals Engineers',
  icon: '🛡️',
  color: '#10B981',
  playlistId: 'PLwxrtuGg5dNGv4jvDY3TEddn2HIn4-uF9',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLwxrtuGg5dNGv4jvDY3TEddn2HIn4-uF9',
  description:
    'Production Database Administration & Performance Engineering: PostgreSQL Process/Memory Internals, 8KB Heap Pages, B-Tree/GIN/GiST Indexing, EXPLAIN ANALYZE Query Tuning, MVCC & AUTOVACUUM, WAL & Point-in-Time Recovery (PITR), Streaming Replication, Partitioning, PgBouncer Pooling, RLS Security & Zero-Downtime Migrations.',
  lecturesCount: 14,
  totalDuration: '4 hrs 30 mins',
  keyTopics: [
    'Production DBA Responsibilities & Incident Triage',
    'PostgreSQL Process & Memory Architecture (shared_buffers, work_mem, wal_buffers)',
    'B-Tree, Hash, GIN, GiST & BRIN Index Internals',
    'Reading EXPLAIN ANALYZE Plans & Planner Cost Optimization',
    'MVCC Tuple Visibility (xmin/xmax) & Transaction ID Wraparound',
    'VACUUM, AUTOVACUUM Tuning & Table Bloat Reclamation',
    'Write-Ahead Logging (WAL), Checkpoints & Crash Recovery',
    'Physical Backups & Point-in-Time Recovery (pg_dump, pg_basebackup)',
    'High Availability: Streaming Replication & Automated Failover',
    'Table Partitioning (Range/Hash/List) vs Horizontal Sharding',
    'Connection Pooling Architecture with PgBouncer',
    'Security: Least Privilege RBAC, Row-Level Security (RLS) & Audit Logs',
    'Lock Contention, Deadlock Forensics & Slow Query Diagnostics',
    'Zero-Downtime Schema Migrations (Expand-and-Contract & CONCURRENTLY)',
  ],
  lectures: [
    {
      id: 'dba-1',
      lectureNumber: 1,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L1: Modern DBA Role — Reliability, Capacity Planning & SRE Foundations',
      duration: '7:29',
      videoId: 'fO5tDyOY5Fw',
      topics: ['RPO vs RTO', 'Observability Golden Signals', 'Backup Verification'],
      difficulty: 'Beginner',
      starterCodes: {
        sql: `-- Check database sizes and active connections (PostgreSQL DBA diagnostics)
SELECT datname AS database_name,
       pg_size_pretty(pg_database_size(datname)) AS size_pretty
FROM pg_database
ORDER BY pg_database_size(datname) DESC;`,
        python: `# Compute Availability SLA & RPO/RTO Risk Budget
annual_minutes = 365 * 24 * 60
for sla in [99.9, 99.95, 99.99, 99.999]:
    downtime_mins = annual_minutes * (1 - sla / 100)
    print(f"{sla}% SLA -> max annual downtime: {downtime_mins:.1f} mins")
`,
      },
      detailedNotes:
        '### Core DBA Golden Objectives:\n1. **RPO (Recovery Point Objective):** Max acceptable data loss in time (e.g. RPO=0 via sync replication, RPO=5s via WAL archiving).\n2. **RTO (Recovery Time Objective):** Max acceptable downtime to restore service.\n3. An untested backup is NOT a backup — automate restore drills!',
    },
    {
      id: 'dba-2',
      lectureNumber: 2,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L2: PostgreSQL Memory & Process Internals (shared_buffers, work_mem, 8KB Pages)',
      duration: '12:04',
      videoId: 'qZgcDtCQb7o',
      topics: ['Postmaster & Backends', 'shared_buffers vs OS Page Cache', 'work_mem OOM Risk'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# PostgreSQL Memory Sizing Calculator
total_ram_gb = 32
shared_buffers = total_ram_gb * 0.25        # ~25% RAM
effective_cache_size = total_ram_gb * 0.75  # Planner hint (shared + OS cache)
work_mem_mb = 32                            # Per sort/hash node!
max_conns = 200
worst_case_work_mem_gb = (max_conns * 3 * work_mem_mb) / 1024
print(f"shared_buffers={shared_buffers}GB | effective_cache={effective_cache_size}GB | worst work_mem={worst_case_work_mem_gb:.1f}GB")
`,
      },
      detailedNotes:
        '### Memory Tuning Rules of Thumb:\n- **`shared_buffers`:** Start at 25% of system RAM; double-buffering with OS kernel page cache handles the rest.\n- **`work_mem`:** Allocated **per query operation (Sort/HashJoin) per connection** — setting it too high with high `max_connections` causes OOM crashes!\n- **`maintenance_work_mem`:** Memory used by `VACUUM` and `CREATE INDEX`.',
    },
    {
      id: 'dba-3',
      lectureNumber: 3,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L3: Indexing Mastery — B-Tree, Hash, GIN, GiST, BRIN & Covering Indexes',
      duration: '14:16',
      videoId: 'BHCSL_ZifI0',
      topics: ['Leftmost Prefix Rule', 'INCLUDE Covering Indexes', 'GIN JSONB & BRIN Time-Series'],
      difficulty: 'Intermediate',
      starterCodes: {
        sql: `-- Composite + Covering Index (enables Index-Only Scans!)
CREATE INDEX CONCURRENTLY idx_orders_user_created
ON orders (user_id, created_at DESC)
INCLUDE (total_cents, status);

-- Partial Index for hot active rows only (95% smaller index!)
CREATE INDEX idx_jobs_pending ON jobs (scheduled_at) WHERE status = 'pending';`,
      },
      detailedNotes:
        '### Choosing the Right PostgreSQL Index:\n- **B-Tree (Default):** Equality, ranges (`<, >, BETWEEN`), sorting (`ORDER BY`), prefix `LIKE \'abc%\'`.\n- **GIN:** Arrays, `JSONB`, Full-Text Search (`tsvector`).\n- **BRIN:** Tiny block-range summaries ideal for billion-row append-only timestamp tables.\n- **`INCLUDE (col)`:** Enables zero-heap **Index-Only Scans**!',
    },
    {
      id: 'dba-4',
      lectureNumber: 4,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L4: Query Execution Plans (EXPLAIN ANALYZE), Seq Scan vs Index vs Bitmap Scan',
      duration: '10:17',
      videoId: 'P7EUFtjeAmI',
      topics: ['Cost Units', 'Buffers (Shared Hit vs Read)', 'Nested Loop vs Hash Join'],
      difficulty: 'Intermediate',
      starterCodes: {
        sql: `-- Always inspect buffers & timing! (Wrap DML in ROLLBACK)
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT o.id, o.total_cents, u.email
FROM orders o
JOIN users u ON u.id = o.user_id
WHERE o.status = 'paid'
  AND o.created_at >= NOW() - INTERVAL '30 days'
ORDER BY o.created_at DESC
LIMIT 50;`,
      },
      detailedNotes:
        '### Reading `EXPLAIN (ANALYZE, BUFFERS)`:\n- Check **estimated rows vs actual rows** (large mismatch? Run `ANALYZE table_name;` or create extended statistics).\n- Watch `Buffers: shared hit=... read=...`: `read` hits disk (slow), `hit` came from `shared_buffers`.\n- Watch `Sort Method: external merge Disk` — increase session `work_mem` or add matching index order.',
    },
    {
      id: 'dba-5',
      lectureNumber: 5,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L5: MVCC (Multi-Version Concurrency Control) & Transaction ID Wraparound',
      duration: '14:16',
      videoId: 'Q6oN_sND1Bo',
      topics: ['Snapshot Isolation', 'xmin / xmax Tuple Headers', 'XID Wraparound Protection'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Inspect why Readers NEVER block Writers in MVCC
snapshots = [
    {"tx": "Reader-10", "xid_limit": 10},
    {"tx": "Writer-11", "modifies_row": "id=1 (creates v2 with xmin=11, sets v1.xmax=11)"},
]
print("Reader-10 still reads v1 cleanly without acquiring locks!")
print("Dead tuple v1 awaits VACUUM once all xid < 11 snapshots finish.")
`,
      },
      detailedNotes:
        '### MVCC Mechanics:\n- Every tuple stores `xmin` (creating XID) and `xmax` (deleting/updating XID).\n- Readers do not block writers and writers do not block readers.\n- **32-bit XID Wraparound:** If `VACUUM FREEZE` lags behind 2B transactions, PostgreSQL halts writes to protect data visibility — always monitor `age(datfrozenxid)`.',
    },
    {
      id: 'dba-6',
      lectureNumber: 6,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L6: VACUUM, AUTOVACUUM, Table Bloat & HOT Updates',
      duration: '7:52',
      videoId: 'EccDA7kHxqw',
      topics: ['Dead Tuples', 'VACUUM vs VACUUM FULL Lock', 'fillfactor & HOT Updates'],
      difficulty: 'Intermediate',
      starterCodes: {
        sql: `-- Inspect dead tuples and bloat risk across tables
SELECT relname AS table_name,
       n_live_tup,
       n_dead_tup,
       ROUND(100.0 * n_dead_tup / NULLIF(n_live_tup + n_dead_tup, 0), 2) AS dead_pct,
       last_autovacuum
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 20;`,
      },
      detailedNotes:
        '### Managing Bloat Safely:\n- Regular `VACUUM` frees dead tuple space *inside* pages for reuse without taking an exclusive table lock.\n- **`VACUUM FULL` takes an `ACCESS EXCLUSIVE` lock** (blocks ALL reads/writes!) — use `pg_repack` online instead!\n- Tune `autovacuum_vacuum_scale_factor = 0.02` on huge tables so vacuum runs earlier instead of waiting for 20% dead rows.',
    },
    {
      id: 'dba-7',
      lectureNumber: 7,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L7: Write-Ahead Logging (WAL), Checkpoints & Crash Recovery',
      duration: '11:11',
      videoId: 's3hKYMOpp3E',
      topics: ['REDO Log Sequence Number (LSN)', 'Checkpointer Tuning', 'full_page_writes'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# WAL Crash Recovery Simulation
wal = [("LSN1", "BEGIN"), ("LSN2", "UPDATE bal=900"), ("LSN3", "COMMIT"), ("LSN4", "UPDATE bal=500 (UNCOMMITTED)")]
committed = set()
for lsn, op in wal:
    if op == "COMMIT": committed.add(lsn)
print("WAL records verified:", len(wal), "| Only committed tx replayed cleanly during crash recovery!")
`,
      },
      detailedNotes:
        '### Why WAL Makes Databases Fast & Durable:\n- Random heap/index page writes in memory don’t have to `fsync` synchronously at commit — only the sequential WAL append must hit durable disk.\n- On crash, PostgreSQL replays WAL forward from the latest **Checkpoint REDO point**.\n- Tune `max_wal_size` and `checkpoint_completion_target = 0.9` to smooth disk I/O spikes.',
    },
    {
      id: 'dba-8',
      lectureNumber: 8,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L8: Backup Strategies & Point-in-Time Recovery (pg_dump, pg_basebackup, PITR)',
      duration: '19:31',
      videoId: 'Jvdtx-Smffo',
      topics: ['Logical vs Physical Backups', 'WAL Archiving', 'PITR Target Timestamp'],
      difficulty: 'Intermediate',
      starterCodes: {
        sql: `-- Check PostgreSQL current WAL LSN & switch to next WAL segment before archiving
SELECT pg_current_wal_lsn(), pg_switch_wal();`,
        python: `# Point-in-Time Recovery (PITR) Command Builder
base_cmd = "pg_basebackup -h primary.db.internal -U replicator -D /backups/base -Ft -z -Xs -P"
dump_cmd = "pg_dump -Fc -j 4 -d prod_db -f backup_prod.dump"
print("Logical:", dump_cmd)
print("Physical Base + WAL:", base_cmd)
`,
      },
      detailedNotes:
        '### Backup Strategy Architecture:\n- **`pg_dump` / `pg_restore`:** Logical SQL/custom snapshot; great for schema/table restores, not continuous PITR.\n- **PITR (`pg_basebackup` + WAL archiving / pgBackRest):** Restores base snapshot + replays WAL strictly up to `recovery_target_time = \'2026-12-11 14:29:59 UTC\'` (1 second before an accidental `DROP TABLE`!).',
    },
    {
      id: 'dba-9',
      lectureNumber: 9,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L9: Streaming Replication, Synchronous Commit & High Availability (Patroni)',
      duration: '15:54',
      videoId: 'Yy0GJjRQcRQ',
      topics: ['Physical WAL Streaming', 'Replication Slots', 'Split-Brain Prevention (Fencing)'],
      difficulty: 'Advanced',
      starterCodes: {
        sql: `-- Check Replication Lag on Primary
SELECT client_addr,
       state,
       sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS replay_lag_bytes
FROM pg_stat_replication;`,
      },
      detailedNotes:
        '### High Availability & Quorum Failover:\n- **Async vs Sync (`synchronous_commit = on` vs `remote_apply`):** Sync guarantees zero RPO at the cost of network RTT on every commit.\n- **Patroni + etcd:** Uses distributed consensus leader lease locks so a stale partitioned Primary demotes itself immediately (preventing split-brain!).',
    },
    {
      id: 'dba-10',
      lectureNumber: 10,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L10: Declarative Table Partitioning (Range/Hash/List) vs Horizontal Sharding',
      duration: '5:12',
      videoId: 'feyeQfLNT_8',
      topics: ['Partition Pruning', 'Instant DROP Partition Retention', 'Cross-Shard Joins'],
      difficulty: 'Intermediate',
      starterCodes: {
        sql: `-- Monthly Time-Series Range Partitioning (zero-bloat retention!)
CREATE TABLE events (
    id BIGINT GENERATED ALWAYS AS IDENTITY,
    created_at TIMESTAMPTZ NOT NULL,
    payload JSONB
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_12 PARTITION OF events
FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');`,
      },
      detailedNotes:
        '### Partitioning vs Sharding:\n- **Partitioning (Single Node):** Splits one huge table into physical sub-tables so indexes fit in RAM and old data can be dropped via instant `DROP TABLE events_2025_01` (zero VACUUM overhead!).\n- **Sharding (Multi-Node):** Distributes partitions across independent DB servers using shard keys (e.g. `tenant_id`).',
    },
    {
      id: 'dba-11',
      lectureNumber: 11,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L11: Connection Pooling Architecture (PgBouncer Transaction vs Session Mode)',
      duration: '6:06',
      videoId: 'yvFqmuY_4fM',
      topics: ['Connection Process Overhead', 'Transaction Pooling', 'Max Client vs Pool Size'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Optimal PostgreSQL Connection Pool Formula (Little's Law & SSD saturation)
cpu_cores = 16
ideal_server_pool_size = (cpu_cores * 2) + 4  # ~2x-3x cores, NOT 5000!
print(f"For {cpu_cores} cores: set PgBouncer default_pool_size={ideal_server_pool_size} while serving 5,000+ client conns!")
`,
      },
      detailedNotes:
        '### Why 5,000 App Connections Kill PostgreSQL:\n- Each PostgreSQL connection forks an OS backend process (~5-10MB RAM + context switching + lock array contention).\n- **PgBouncer (`pool_mode = transaction`):** Multiplexes thousands of serverless/microservice connections onto ~32 active DB backend processes cleanly.',
    },
    {
      id: 'dba-12',
      lectureNumber: 12,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L12: Database Security — RBAC, Row-Level Security (RLS) & Audit Logging',
      duration: '19:18',
      videoId: 'yG6ciNnQQc0',
      topics: ['Principle of Least Privilege', 'Multi-Tenant RLS Policies', 'SCRAM-SHA-256 & TLS'],
      difficulty: 'Intermediate',
      starterCodes: {
        sql: `-- Enforce Multi-Tenant Isolation inside the Database Engine via RLS
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON invoices
USING (tenant_id = current_setting('app.current_tenant_id')::UUID);`,
      },
      detailedNotes:
        '### Defense-in-Depth DB Security:\n- Never run applications as `postgres` superuser; separate **Migrator Role** (DDL) from **App Role** (DML only).\n- **Row-Level Security (RLS):** Even if application SQL omits a `WHERE tenant_id = ...`, PostgreSQL enforces tenant boundaries natively!',
    },
    {
      id: 'dba-13',
      lectureNumber: 13,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L13: Lock Contention Forensics, Deadlocks & Slow Query Diagnostics',
      duration: '1:10:47',
      videoId: 'Eq1jdw40duk',
      topics: ['pg_stat_activity & pg_blocking_pids', 'pg_stat_statements Top N', 'Lock Order Discipline'],
      difficulty: 'Advanced',
      starterCodes: {
        sql: `-- Find blocked queries and the exact blocking root PID
SELECT blocked.pid AS blocked_pid,
       blocked.query AS blocked_query,
       pg_blocking_pids(blocked.pid) AS blocked_by_pids,
       NOW() - blocked.state_change AS wait_duration
FROM pg_stat_activity blocked
WHERE CARDINALITY(pg_blocking_pids(blocked.pid)) > 0;`,
      },
      detailedNotes:
        '### Triage Playbook for Latency Spikes:\n1. Query `pg_stat_activity` + `pg_blocking_pids()` to find idle-in-transaction blockers or DDL lock queues.\n2. Sort `pg_stat_statements` by `total_exec_time` to isolate the highest aggregate CPU/IO queries.\n3. Enforce deterministic primary-key ordering (`ORDER BY id`) before multi-row `UPDATE`/`SELECT FOR UPDATE` to prevent deadlocks.',
    },
    {
      id: 'dba-14',
      lectureNumber: 14,
      subjectId: 'dba',
      subjectName: 'DBA',
      title: 'L14: Zero-Downtime Schema Migrations & Lock Timeout Safety',
      duration: '8:36',
      videoId: '2XhMr0UvU0c',
      topics: ['lock_timeout Guard', 'NOT VALID Constraints', 'Expand-and-Contract Pattern'],
      difficulty: 'Advanced',
      starterCodes: {
        sql: `-- Safe Zero-Downtime Migration Template
SET lock_timeout = '2s';
SET statement_timeout = '30s';

-- 1. Add Foreign Key WITHOUT scanning & locking the whole table at once!
ALTER TABLE orders ADD CONSTRAINT fk_orders_user
  FOREIGN KEY (user_id) REFERENCES users(id) NOT VALID;

-- 2. Validate asynchronously using a lighter SHARE UPDATE EXCLUSIVE lock
ALTER TABLE orders VALIDATE CONSTRAINT fk_orders_user;`,
      },
      detailedNotes:
        '### Never Take Down Production with `ALTER TABLE`:\n- **Lock Queue Hazard:** Even a quick `ALTER TABLE ... ADD COLUMN` needing `ACCESS EXCLUSIVE` gets stuck behind one slow analytics `SELECT` — and every subsequent `SELECT` queues behind the `ALTER TABLE`, stalling the entire site!\n- **Fix:** Always set `SET lock_timeout = \'2s\'` + use `CREATE INDEX CONCURRENTLY` + `ADD CONSTRAINT ... NOT VALID` + `VALIDATE CONSTRAINT`.',
    },
  ],
};

export const SYSTEM_DESIGN_SUBJECT: AcademicSubject = {
  id: 'system-design',
  title: 'System Design (HLD & Distributed Systems)',
  code: 'CS 401',
  category: 'Architecture & Distributed Systems',
  instructor: 'Gaurav Sen & ByteByteGo',
  icon: '🏗️',
  color: '#EC4899',
  playlistId: 'PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX',
  description:
    'Master High-Level Distributed Systems & FAANG Architecture Interviews: Vertical/Horizontal Scaling, Consistent Hashing, Redis Caching & Stampede Prevention, Sharding, SQL vs NoSQL, Kafka Event Streaming, Rate Limiters, CAP/PACELC, Raft Consensus, CDNs & 6 Complete Case Studies (TinyURL, Instagram, WhatsApp, Uber, Netflix, Payments).',
  lecturesCount: 16,
  totalDuration: '5 hrs 50 mins',
  keyTopics: [
    'Scaling Basics, Latency Numbers & Back-of-the-Envelope Estimation',
    'Load Balancers (L4 vs L7) & Health Checks',
    'Caching Patterns (Cache-Aside, Write-Through) & Stampede Protection',
    'Database Sharding, Partition Keys & Read Replicas',
    'SQL vs NoSQL Engines (B+ Tree vs LSM Tree)',
    'Apache Kafka Partitions, Consumer Groups & Backpressure',
    'CAP Theorem, PACELC & Vector Clocks / Eventual Consistency',
    'Distributed Rate Limiting (Token Bucket & Sliding Window Log)',
    'CDN Edge Architecture & Anycast DNS Routing',
    'Raft Distributed Consensus & Leader Election',
    'Case Study: URL Shortener (TinyURL & Base62)',
    'Case Study: Instagram News Feed (Hybrid Fan-Out)',
    'Case Study: WhatsApp Real-Time Messaging (WebSockets)',
    'Case Study: Uber Geo-Spatial Driver Matching (QuadTree & Geohash)',
    'Case Study: Netflix Video Streaming (Adaptive HLS/DASH & OpenConnect)',
    'Case Study: Global Payment System (Idempotency Keys & Double-Entry Ledger)',
  ],
  lectures: [
    {
      id: 'sd-1',
      lectureNumber: 1,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L1: Scalability Fundamentals — Vertical vs Horizontal & Capacity Estimation',
      duration: '7:56',
      videoId: 'xpDnVSmNFX0',
      topics: ['QPS & Bandwidth Math', 'Stateless Web Tier', 'Single Point of Failure'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# Back-of-the-Envelope Estimator (DAU -> QPS & Storage)
dau = 100_000_000
reads_per_user = 20
avg_qps = (dau * reads_per_user) / 86400
peak_qps = avg_qps * 3
print(f"Avg QPS: {avg_qps:,.0f} | Peak QPS (3x): {peak_qps:,.0f}")
`,
      },
      detailedNotes:
        '### Key Scaling Numbers:\n- **1 day** $\\approx 86,400 \\text{ s} \\approx 10^5 \\text{ s}$.\n- **Peak Traffic:** Commonly $2\\times$ to $5\\times$ average QPS.\n- **Stateless Tiers:** Store session state externally in Redis/DB so any server can handle any request behind a load balancer.',
    },
    {
      id: 'sd-2',
      lectureNumber: 2,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L2: Load Balancers (L4 vs L7), Consistent Hashing & Service Discovery',
      duration: '13:50',
      videoId: 'K0Ta65OqQkY',
      topics: ['Least Connections vs Round Robin', 'TLS Termination', 'Consistent Hashing Ring'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `import hashlib, bisect
class Ring:
    def __init__(self, vnodes=20):
        self.ring, self.map, self.vnodes = [], {}, vnodes
    def add(self, node):
        for i in range(self.vnodes):
            h = int(hashlib.md5(f"{node}:{i}".encode()).hexdigest(), 16)
            bisect.insort(self.ring, h)
            self.map[h] = node
    def route(self, key):
        h = int(hashlib.md5(key.encode()).hexdigest(), 16)
        return self.map[self.ring[bisect.bisect_right(self.ring, h) % len(self.ring)]]

r = Ring()
for n in ["srv-1", "srv-2", "srv-3"]: r.add(n)
print("session_99 routed to:", r.route("session_99"))
`,
      },
      detailedNotes:
        '### L4 vs L7 Load Balancing:\n- **L4 (TCP/UDP):** Ultra-fast packet forwarding based on IP/Port (DSR, NAT).\n- **L7 (HTTP/gRPC):** Inspects paths, cookies, headers; performs TLS termination, sticky sessions & canary routing.',
    },
    {
      id: 'sd-3',
      lectureNumber: 3,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L3: Distributed Caching Strategies, LRU Eviction & Cache Stampede Defense',
      duration: '9:01',
      videoId: 'Cm7gem9mBeg',
      topics: ['Cache-Aside vs Write-Through', 'Thundering Herd Mitigation', 'Hot Key Sharding'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `from collections import OrderedDict
class LRUCache:
    def __init__(self, cap):
        self.cap, self.od = cap, OrderedDict()
    def get(self, k):
        if k not in self.od: return -1
        self.od.move_to_end(k)
        return self.od[k]
    def put(self, k, v):
        self.od[k] = v
        self.od.move_to_end(k)
        if len(self.od) > self.cap: self.od.popitem(last=False)

c = LRUCache(2); c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3)
print("Evicted b? b=", c.get("b"), "| Remaining a=", c.get("a"))
`,
      },
      detailedNotes:
        '### Caching Failure Modes & Fixes:\n1. **Cache Stampede:** Use singleflight/mutex lock per key or randomized TTL jitter.\n2. **Cache Penetration (missing keys):** Cache null sentinel briefly OR check a **Bloom Filter** first!',
    },
    {
      id: 'sd-4',
      lectureNumber: 4,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L4: Database Sharding, Partition Keys & Celebrity Hot-Spot Mitigation',
      duration: '8:42',
      videoId: '_1IKwnbscQU',
      topics: ['Horizontal Sharding', 'Range vs Hash Partitioning', 'Cross-Shard Joins'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Celebrity Salted Shard Key Example
import hashlib
def shard_key(user_id: str, shard_count: int = 8, is_celebrity: bool = False, salt_bucket: int = 0) -> int:
    key = f"{user_id}#{salt_bucket % 4}" if is_celebrity else user_id
    return int(hashlib.sha256(key.encode()).hexdigest(), 16) % shard_count

print("Normal user shard:", shard_key("usr_101"))
print("Celebrity spread:", [shard_key("celeb_1", 8, True, s) for s in range(4)])
`,
      },
      detailedNotes:
        '### Sharding Challenges:\n- **Resharding:** Avoided with Consistent Hashing or logical virtual shards mapped to physical DBs.\n- **Hot Shards:** Mitigate by appending random salt suffix (`key#0..N`) to scatter celebrity writes/reads.',
    },
    {
      id: 'sd-5',
      lectureNumber: 5,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L5: SQL vs NoSQL Trade-Offs (B+ Trees vs LSM Trees & Wide-Column Stores)',
      duration: '6:58',
      videoId: 'kkeFE6iRfMM',
      topics: ['ACID vs BASE', 'LSM Compaction & SSTables', 'Document vs Graph vs Key-Value'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Simple MemTable + WAL Flush Concept (LSM Tree write path)
memtable = {}
sstables = []
def put(k, v):
    memtable[k] = v
    if len(memtable) >= 3:
        sstables.append(sorted(memtable.items()))
        memtable.clear()

for k, v in [("u3", 30), ("u1", 10), ("u2", 20)]: put(k, v)
print("Flushed immutable sorted SSTable #0:", sstables[0])
`,
      },
      detailedNotes:
        '### Storage Engine Tradeoffs:\n- **B+ Trees (Postgres/MySQL InnoDB):** Fast balanced point & range reads; random disk page updates.\n- **LSM Trees (Cassandra/RocksDB):** Sequential append to MemTable + WAL -> ultra-fast write throughput! Reads check MemTable + Bloom Filters + SSTables.',
    },
    {
      id: 'sd-6',
      lectureNumber: 6,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L6: Asynchronous Messaging, Apache Kafka Architecture & Backpressure',
      duration: '4:55',
      videoId: '-RDyEFvnTXI',
      topics: ['Topics & Partitions', 'Consumer Groups & Offsets', 'Dead Letter Queues (DLQ)'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Partitioned Event Log Simulation with Offset Tracking
partitions = {0: [], 1: [], 2: []}
for i, ev in enumerate(["order.1", "order.2", "order.3", "order.4"]):
    p = hash(ev) % 3
    partitions[p].append((len(partitions[p]), ev))
print("Kafka Partitions:", partitions)
`,
      },
      detailedNotes:
        '### Kafka Decoupling & Ordering:\n- Messages sharing the same **partition key** (e.g., `order_id`) land in the same partition, guaranteeing strict ordering.\n- Consumer groups scale horizontally up to the partition count.\n- Failed retries route to a **Dead Letter Queue (DLQ)** to unblock healthy traffic.',
    },
    {
      id: 'sd-7',
      lectureNumber: 7,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L7: CAP Theorem, PACELC & Strong vs Eventual Consistency',
      duration: '25:42',
      videoId: 'm4q7VkgDWrM',
      topics: ['CP vs AP Trade-off', 'Quorum R + W > N', 'Read Repair & Vector Clocks'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Dynamo Quorum Rule: W + R > N guarantees overlap of at least 1 latest write
N, W, R = 5, 3, 3
print(f"N={N}, W={W}, R={R} -> Strong Quorum Overlap: {W + R > N} (overlaps by {W + R - N} node(s))")
`,
      },
      detailedNotes:
        '### PACELC Complete Picture:\n- If **P**artition occurs: choose **A**vailability or **C**onsistency.\n- **E**lse (normal operation): choose **L**atency vs **C**onsistency.\n- Tunable consistency via **Quorum ($R + W > N$)**.',
    },
    {
      id: 'sd-8',
      lectureNumber: 8,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L8: Distributed Rate Limiting — Token Bucket, Leaky Bucket & Sliding Window Log',
      duration: '7:46',
      videoId: 'YXkOdWBwqaA',
      topics: ['Redis Lua Atomic Scripts', 'Sliding Window Counter', 'HTTP 429 & Retry-After'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Sliding Window Log Rate Limiter (max 3 requests per 10 seconds)
window = []
def allow(ts):
    while window and ts - window[0] >= 10:
        window.pop(0)
    if len(window) < 3:
        window.append(ts); return True
    return False

print([allow(t) for t in [1, 2, 3, 5, 11]])
`,
      },
      detailedNotes:
        '### Rate Limiting in Production:\n- Execute checks atomically inside **Redis Lua scripts** (avoid race conditions between `GET` and `INCR`).\n- Always return `429 Too Many Requests` with `X-RateLimit-Remaining` and `Retry-After` headers.',
    },
    {
      id: 'sd-9',
      lectureNumber: 9,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L9: Content Delivery Networks (CDN), Edge Caching & Anycast DNS Routing',
      duration: '4:24',
      videoId: 'RI9np1LWzqw',
      topics: ['Push vs Pull CDN', 'BGP Anycast Routing', 'Cache Invalidation & Versioned Assets'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# Cache-Control Header Strategy Builder
headers = {
    "hashed_js_css": "public, max-age=31536000, immutable",
    "html_document": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
    "private_api": "private, no-store",
}
for k, v in headers.items():
    print(f"{k:15} -> Cache-Control: {v}")
`,
      },
      detailedNotes:
        '### CDN Best Practices:\n- **Immutable content-hashed filenames** (`app.8a3f9c.js`) enable 1-year edge caching without manual purge delays.\n- **BGP Anycast:** Routes users dynamically to the geographically/topologically nearest Point of Presence (PoP).',
    },
    {
      id: 'sd-10',
      lectureNumber: 10,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L10: Raft Distributed Consensus — Leader Election & Replicated State Machines',
      duration: '8:51',
      videoId: 'IujMVjKvWP4',
      topics: ['Terms & Heartbeats', 'Randomized Election Timeout', 'Majority Quorum Commit'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Quorum Fault Tolerance Table
for nodes in [3, 5, 7, 9]:
    quorum = nodes // 2 + 1
    tolerable_failures = nodes - quorum
    print(f"Nodes={nodes} -> Quorum={quorum} | Tolerates up to {tolerable_failures} crash(es)")
`,
      },
      detailedNotes:
        '### How Raft Achieves Safety:\n- **Leader Election:** Followers start randomized election timers (150–300ms) preventing split votes.\n- **Log Replication:** Leader appends entry locally, replicates to followers, and **commits** once $\\lfloor N/2 \\rfloor + 1$ acknowledge.',
    },
    {
      id: 'sd-11',
      lectureNumber: 11,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L11: Case Study — Design TinyURL / Bitly URL Shortener (Base62 & KGS)',
      duration: '1:18:23',
      videoId: 'Y-BO_4XNw8c',
      topics: ['301 vs 302 Redirect Analytics', 'Snowflake / Base62 IDs', 'Read-Heavy Redis Caching'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `ALPHA = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
def b62(n):
    s = []
    while n: s.append(ALPHA[n % 62]); n //= 62
    return "".join(reversed(s or ["0"]))
print("Capacity of 7 Base62 chars:", f"{62**7:,}", "unique URLs!")
print("Sample short code for 999888777:", b62(999888777))
`,
      },
      detailedNotes:
        '### TinyURL Design Decisions:\n- **$62^7 \\approx 3.52 \\text{ trillion}$ URLs** fits in 7 alphanumeric characters.\n- **301 Moved Permanently** reduces server load (browser caches), whereas **302 Found** hits your service for click analytics.\n- Use distributed **Range-based ID counters (ZooKeeper/etcd/Snowflake)** to avoid DB collision retries.',
    },
    {
      id: 'sd-12',
      lectureNumber: 12,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L12: Case Study — Design Instagram / Twitter News Feed (Hybrid Fan-Out)',
      duration: '24:29',
      videoId: 'QmX2NPkJTKg',
      topics: ['Fan-out-on-Write vs Fan-out-on-Read', 'Celebrity Merge', 'Redis Feed Timelines'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Hybrid Feed Fan-Out Dispatcher
def publish_post(author_id, post_id, followers, is_celebrity=False):
    if is_celebrity:
        return f"Stored in celeb outbox only ({len(followers)} followers pull on read!)"
    return f"Pushed post {post_id} into {len(followers)} Redis timelines"

print(publish_post("user42", "p1", ["u1", "u2", "u3"], False))
print(publish_post("cr7", "p2", range(50_000_000), True))
`,
      },
      detailedNotes:
        '### News Feed Tradeoff:\n- **Push (Fan-out-on-Write):** $O(1)$ feed reads via precomputed Redis sorted sets, but blows up on accounts with millions of followers.\n- **Hybrid:** Push for normal users, pull-merge on read for high-fanout celebrities.',
    },
    {
      id: 'sd-13',
      lectureNumber: 13,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L13: Case Study — Design WhatsApp / Real-Time Chat (WebSockets & Presence)',
      duration: '25:15',
      videoId: 'vvhC64hQZMk',
      topics: ['Stateful WebSocket Gateways', 'Message Ordering & ACKs', 'Group Fan-out & Offline Queue'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Lamport / Snowflake Ordering & Delivery State Machine
states = ["SENT (✓)", "DELIVERED TO DEVICE (✓✓)", "READ (💙)"]
print(" -> ".join(states))
`,
      },
      detailedNotes:
        '### Chat Architecture Pillars:\n- Persistent bidirectional **WebSocket** connections pinned to Chat Gateway nodes tracked in Redis.\n- Offline recipient messages wait in encrypted storage until reconnect.\n- Debounce heartbeats for Online/Last-Seen status to avoid presence storms.',
    },
    {
      id: 'sd-14',
      lectureNumber: 14,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L14: Case Study — Design Uber Geo-Spatial Driver Matching (QuadTree & Geohash)',
      duration: '20:37',
      videoId: 'eBuHWBSu18Y',
      topics: ['Geohash Precision Prefix', 'Hilbert Curve S2', 'High-Frequency Location Ingestion'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `import math
def haversine_km(lat1, lon1, lat2, lon2):
    R = 6371.0
    dlat, dlon = math.radians(lat2-lat1), math.radians(lon2-lon1)
    a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1))*math.cos(math.radians(lat2))*math.sin(dlon/2)**2
    return 2 * R * math.asin(math.sqrt(a))

print(f"Distance between SF Downtown & Airport: {haversine_km(37.7749,-122.4194,37.6213,-122.3790):.2f} km")
`,
      },
      detailedNotes:
        '### Spatial Indexing Comparison:\n- **Geohash / Redis GEOHASH:** 1D string prefix where nearby points usually share prefixes (check all 8 neighbor cells for boundary cases!).\n- **QuadTree:** Adapts cell resolution automatically to dense downtown Manhattan vs sparse suburbs.',
    },
    {
      id: 'sd-15',
      lectureNumber: 15,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L15: Case Study — Design Netflix Adaptive Video Streaming (HLS, DASH & Edge CDN)',
      duration: '30:53',
      videoId: '-JtjQ-OA7XE',
      topics: ['DAG Transcoding Pipeline', 'Adaptive Bitrate Streaming', 'OpenConnect Edge Appliances'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Adaptive Bitrate (ABR) Segment Selector
bandwidth_kbps = 3200
ladder = [(400, "360p"), (1200, "480p"), (2500, "720p"), (5500, "1080p"), (15000, "4K")]
selected = max([r for br, r in ladder if br <= bandwidth_kbps * 0.85], default="360p")
print(f"Client bandwidth={bandwidth_kbps}kbps -> Chosen ABR Stream: {selected}")
`,
      },
      detailedNotes:
        '### Video Streaming at Scale:\n- Split uploaded masters into 4-second chunks and transcode in parallel into multiple bitrate/codec ladders (AV1/HEVC/H.264).\n- Player dynamically switches resolution per chunk using `.m3u8` / `.mpd` manifests based on live throughput.',
    },
    {
      id: 'sd-16',
      lectureNumber: 16,
      subjectId: 'system-design',
      subjectName: 'System Design',
      title: 'L16: Case Study — Design Global Payment System (Idempotency, Double-Entry & Sagas)',
      duration: '16:36',
      videoId: 'm6DtqSb1BDM',
      topics: ['Idempotency Keys', 'Double-Entry Immutable Ledger', 'Outbox Pattern & Reconciliation'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Double-Entry Ledger Assertion: Global Debits + Credits MUST equal 0
ledger = [("user_wallet", -100_00), ("merchant_acct", +97_00), ("platform_fee", +3_00)]
assert sum(amt for _, amt in ledger) == 0
print("Double-entry ledger balanced cleanly ($100.00 -> $97.00 + $3.00 fee)!")
`,
      },
      detailedNotes:
        '### Financial Correctness Guarantees:\n- **Idempotency Keys:** Prevent duplicate charges on network timeouts/retries.\n- **Double-Entry Bookkeeping:** Append-only immutable ledger rows where every transaction sums to 0.\n- **Transactional Outbox:** Guarantees PSP events & DB commits never diverge.',
    },
  ],
};

export const ML_AI_SUBJECT: AcademicSubject = {
  id: 'ml-ai',
  title: 'AI, Machine Learning & LLMs',
  code: 'CS 501',
  category: 'Artificial Intelligence & Data Science',
  instructor: 'StatQuest, 3Blue1Brown, Andrej Karpathy & Krish Naik',
  icon: '🤖',
  color: '#EC4899',
  playlistId: 'PLZoTAELRMXVPBTrWtJkn3wWQxZkmTXGwe',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLZoTAELRMXVPBTrWtJkn3wWQxZkmTXGwe',
  description:
    'Complete AI & Machine Learning Mastery: Feature Scaling & EDA, Gradient Descent Linear/Logistic Regression, Regularization, Decision Trees, Random Forest & XGBoost, SVM Kernels, K-Means & PCA, ROC-AUC Metrics, Neural Networks & Backprop, CNNs, LSTMs, Transformers Self-Attention, LLMs (RLHF & LoRA) & Production RAG Vector Pipelines.',
  lecturesCount: 16,
  totalDuration: '10 hrs 40 mins',
  keyTopics: [
    'ML Taxonomy (Supervised, Unsupervised, RL) & Tensor Foundations',
    'Exploratory Data Analysis, Standardization vs Normalization & Data Leakage',
    'Linear Regression, MSE Cost & Gradient Descent Optimization',
    'Logistic Regression, Sigmoid, Cross-Entropy & L1/L2 Regularization',
    'Decision Trees (Entropy, Information Gain & Gini Impurity)',
    'Ensemble Learning: Bagging (Random Forest) vs Gradient Boosting (XGBoost)',
    'Support Vector Machines (SVM), Margins & RBF Kernel Trick',
    'K-Means Clustering, K-Means++ & Elbow WCSS Optimization',
    'Dimensionality Reduction: PCA Covariance & Eigenvalues',
    'Imbalanced Metrics: Precision, Recall, F1 & ROC-AUC',
    'Deep Neural Networks, Activations & Backpropagation Chain Rule',
    'Convolutional Neural Networks (CNNs) for Computer Vision',
    'Sequence Models: RNNs, LSTMs & Vanishing Gradient Gating',
    'Transformers & Multi-Head Self-Attention Mechanisms',
    'Large Language Models: Tokenization, Scaling Laws, RLHF & LoRA',
    'Production AI: Vector Embeddings, HNSW, RAG & Agentic Workflows',
  ],
  lectures: [
    {
      id: 'ml-1',
      lectureNumber: 1,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L1: End-to-End Machine Learning Foundations & Supervised/Unsupervised Taxonomy',
      duration: '6:37:52',
      videoId: 'JxgmHe2NyeY',
      topics: ['Train/Val/Test Split', 'Bias-Variance Tradeoff', 'Data Leakage Prevention'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# Pure Python Train / Validation / Test Stratified Split Check
data = list(range(100))
train, val, test = data[:70], data[70:85], data[85:]
print(f"Split sizes -> Train: {len(train)}, Val: {len(val)}, Test: {len(test)}")
`,
      },
      detailedNotes:
        '### Core ML Workflow:\n- Always fit scalers, encoders, and imputers **strictly on the Training fold**, then transform Validation/Test to prevent **Data Leakage**.\n- **High Bias = Underfitting**, **High Variance = Overfitting**.',
    },
    {
      id: 'ml-2',
      lectureNumber: 2,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L2: Feature Scaling — Z-Score Standardization vs Min-Max Normalization',
      duration: '12:52',
      videoId: 'mnKm3YP56PY',
      topics: ['Z-Score (μ=0, σ=1)', 'Min-Max [0, 1]', 'Distance vs Tree Invariance'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `import math
xs = [10, 20, 30, 40, 100]
mu = sum(xs)/len(xs)
std = math.sqrt(sum((x-mu)**2 for x in xs)/len(xs))
z_scores = [round((x-mu)/std, 3) for x in xs]
print("Z-Score Standardized:", z_scores)
`,
      },
      detailedNotes:
        '### When Scaling Is Mandatory:\n- **Required:** Gradient Descent, KNN, K-Means, SVM, PCA, Neural Networks.\n- **Invariant (Not needed):** Decision Trees, Random Forests, XGBoost (threshold splits depend only on rank ordering!).',
    },
    {
      id: 'ml-3',
      lectureNumber: 3,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L3: Linear Regression, MSE Loss & Gradient Descent Step-by-Step',
      duration: '23:54',
      videoId: 'sDv4f4s2SB8',
      topics: ['Partial Derivatives', 'Learning Rate Scheduling', 'Convex Optimization'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `X, Y = [1, 2, 3, 4], [3, 5, 7, 9]
w, b, lr = 0.0, 0.0, 0.05
for _ in range(400):
    dw = sum((w*x + b - y)*x for x,y in zip(X,Y)) * (2/len(X))
    db = sum((w*x + b - y) for x,y in zip(X,Y)) * (2/len(X))
    w -= lr * dw; b -= lr * db
print(f"Fitted line: y = {w:.2f}x + {b:.2f}")
`,
      },
      detailedNotes:
        '### Gradient Descent Update Rule:\n$$\\theta_{t+1} = \\theta_t - \\eta \\nabla_{\\theta} \\mathcal{L}(\\theta_t)$$\n- Too high $\\eta$: divergence / oscillation.\n- Too low $\\eta$: painfully slow convergence.',
    },
    {
      id: 'ml-4',
      lectureNumber: 4,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L4: Logistic Regression, Regularization (Ridge L2 & Lasso L1)',
      duration: '20:27',
      videoId: 'Q81RR3yKn30',
      topics: ['Sigmoid Probability Calibration', 'Log-Loss Cross Entropy', 'L1 Sparsity vs L2 Shrinkage'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `import math
def sigmoid(z): return 1 / (1 + math.exp(-z))
for z in [-4, -1, 0, 1, 4]:
    print(f"z={z:2} -> P(y=1)={sigmoid(z):.4f}")
`,
      },
      detailedNotes:
        '### L1 (Lasso) vs L2 (Ridge):\n- **L2 (`λ∑w²`):** Shrinks correlated weights proportionally toward zero cleanly.\n- **L1 (`λ∑|w|`):** Drives redundant weights to **exact 0**, performing embedded feature selection.',
    },
    {
      id: 'ml-5',
      lectureNumber: 5,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L5: Decision Trees — Shannon Entropy, Information Gain & Gini Impurity',
      duration: '18:08',
      videoId: '_L39rN6gz7Y',
      topics: ['CART Gini Split Criterion', 'Pruning & Max Depth', 'Axis-Aligned Boundaries'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `import math
def gini(counts):
    tot = sum(counts)
    return 1 - sum((c/tot)**2 for c in counts)
def entropy(counts):
    tot = sum(counts)
    return -sum((c/tot)*math.log2(c/tot) for c in counts if c > 0)

print(f"Pure [10, 0] -> Gini={gini([10,0]):.3f}, Entropy={entropy([10,0]):.3f}")
print(f"50/50 [5, 5] -> Gini={gini([5,5]):.3f}, Entropy={entropy([5,5]):.3f}")
`,
      },
      detailedNotes:
        '### Decision Tree Splitting:\n- Both Gini ($1 - \\sum p_i^2$, max 0.5 binary) and Entropy ($-\\sum p_i \\log_2 p_i$, max 1.0 binary) reach 0 for pure leaves.\n- Unpruned deep trees memorize noise cleanly — control with `max_depth` and `min_samples_leaf`.',
    },
    {
      id: 'ml-6',
      lectureNumber: 6,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L6: Ensemble Learning — Random Forest (Bagging) vs Gradient Boosting (XGBoost)',
      duration: '15:52',
      videoId: '3CC4N4z3GJc',
      topics: ['Bootstrap Aggregation', 'Residual Fitting', 'Regularized Second-Order Splits'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Intuition: 3-stage Gradient Boosting on residual errors
targets = [10.0, 20.0, 30.0]
pred = [sum(targets)/len(targets)] * 3  # F0 = mean = 20.0
lr = 0.5
for step in range(4):
    res = [t - p for t, p in zip(targets, pred)]
    pred = [p + lr * r for p, r in zip(pred, res)]
print("Boosted predictions after 4 shrinkage steps:", [round(x, 2) for x in pred])
`,
      },
      detailedNotes:
        '### Why XGBoost / LightGBM Dominate Tabular Data:\n- **Bagging (Random Forest):** Trains independent deep trees on bootstrapped subsets + random feature subsets -> crushes **variance**.\n- **Boosting:** Sequentially fits shallow trees on prior negative gradients -> crushes **bias**.',
    },
    {
      id: 'ml-7',
      lectureNumber: 7,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L7: Support Vector Machines (SVM), Margin Maximization & Kernel Trick',
      duration: '20:32',
      videoId: 'efR1C6CvhmE',
      topics: ['Soft Margin Hyperparameter C', 'RBF Gaussian Kernel', 'Support Vectors'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `import math
def rbf_kernel(x1, x2, gamma=0.5):
    sq_dist = sum((a - b)**2 for a, b in zip(x1, x2))
    return math.exp(-gamma * sq_dist)

print("Same point K(x,x):", rbf_kernel([1,2], [1,2]))
print("Far points K([0,0],[5,5]):", round(rbf_kernel([0,0], [5,5]), 6))
`,
      },
      detailedNotes:
        '### Kernel Trick Power:\n- Computes inner products $\\phi(x_i)\\cdot \\phi(x_j)$ in infinite-dimensional feature spaces (RBF kernel) in $O(d)$ without explicitly materializing high-dimensional vectors!',
    },
    {
      id: 'ml-8',
      lectureNumber: 8,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L8: K-Means Clustering, K-Means++ Initialization & The Elbow Method',
      duration: '8:30',
      videoId: '4b5d3muPQmA',
      topics: ['Voronoi Assignment Step', 'Centroid Update Step', 'Inertia / Silhouette Score'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# 1D K-Means Loop Simulation (k=2)
pts = [1.0, 2.0, 2.5, 10.0, 11.0, 12.0]
c1, c2 = 1.0, 3.0
for _ in range(5):
    g1 = [p for p in pts if abs(p-c1) <= abs(p-c2)]
    g2 = [p for p in pts if abs(p-c1) > abs(p-c2)]
    c1, c2 = sum(g1)/len(g1), sum(g2)/len(g2)
print(f"Converged Centroids: c1={c1:.2f}, c2={c2:.2f}")
`,
      },
      detailedNotes:
        '### K-Means Convergence & Pitfalls:\n- Minimizes Within-Cluster Sum of Squares (WCSS).\n- Sensitive to initialization (always use **K-Means++**) and assumes spherical clusters of similar size.',
    },
    {
      id: 'ml-9',
      lectureNumber: 9,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L9: Dimensionality Reduction — Principal Component Analysis (PCA)',
      duration: '21:58',
      videoId: 'FgakZw6K1QQ',
      topics: ['Covariance Matrix Eigenvectors', 'Variance Explained Ratio', 'Curse of Dimensionality'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Eigenvalue Variance Explained Example
eigenvalues = [4.2, 1.5, 0.25, 0.05]
total = sum(eigenvalues)
ratios = [round(e / total * 100, 1) for e in eigenvalues]
print("Variance Explained % per PC:", ratios, "| Top 2 preserve:", sum(ratios[:2]), "%")
`,
      },
      detailedNotes:
        '### PCA Pipeline:\n1. Center/Standardize data ($\\mu=0, \\sigma=1$).\n2. Compute SVD or eigendecomposition of covariance matrix $\\Sigma$.\n3. Project onto top-$k$ orthonormal eigenvectors capturing $\\ge 95\\%$ variance.',
    },
    {
      id: 'ml-10',
      lectureNumber: 10,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L10: Classification Evaluation — Confusion Matrix, F1 & ROC-AUC',
      duration: '16:17',
      videoId: '4jRBRDbJemM',
      topics: ['Precision vs Recall', 'TPR vs FPR Curves', 'PR-AUC on Imbalanced Data'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `TP, FP, FN, TN = 45, 5, 10, 940
prec = TP / (TP + FP)
rec = TP / (TP + FN)
f1 = 2 * prec * rec / (prec + rec)
print(f"Precision={prec:.3f}, Recall={rec:.3f}, F1={f1:.3f}")
`,
      },
      detailedNotes:
        '### Precision vs Recall Tradeoff:\n- **High Precision priority (Spam filter / Checkout fraud):** Minimize False Positives.\n- **High Recall priority (Cancer diagnosis / Security intrusion):** Minimize False Negatives.',
    },
    {
      id: 'ml-11',
      lectureNumber: 11,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L11: Deep Neural Networks, Backpropagation & Activation Functions',
      duration: '20:33',
      videoId: 'IHZwWFHWa-w',
      topics: ['Chain Rule Gradients', 'ReLU / GELU vs Sigmoid', 'AdamW Optimizer'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# 1-Neuron Backprop Step (MSE Loss: L = (w*x - y)^2)
x, y, w, lr = 2.0, 10.0, 1.5, 0.1
for step in range(8):
    pred = w * x
    loss = (pred - y) ** 2
    grad_w = 2 * (pred - y) * x
    w -= lr * grad_w
print(f"Final weight w={w:.3f}, pred={w*x:.3f}, loss={loss:.5f}")
`,
      },
      detailedNotes:
        '### Modern Deep Learning Essentials:\n- Replace Sigmoid hidden activations with **ReLU / GELU / SwiGLU** + **LayerNorm / RMSNorm** + **Residual Skip Connections** so gradients flow cleanly through 100+ layers.',
    },
    {
      id: 'ml-12',
      lectureNumber: 12,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L12: Convolutional Neural Networks (CNNs) — Kernels, Strides & ResNets',
      duration: '15:24',
      videoId: 'HGwBXDKFk9I',
      topics: ['Translation Equivariance', 'Receptive Field', 'Spatial Output Formula'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# 1D Discrete Convolution Edge Detector
signal = [0, 0, 10, 10, 10, 0, 0]
edge_kernel = [-1, 0, 1]
conv = [sum(signal[i+k]*edge_kernel[k] for k in range(3)) for i in range(len(signal)-2)]
print("Detected edges (spikes at transitions):", conv)
`,
      },
      detailedNotes:
        '### CNN Output Size Formula:\n$$O = \\left\\lfloor \\frac{W - K + 2P}{S} \\right\\rfloor + 1$$\n- Residual skip connections ($y = F(x) + x$) solve degradation in very deep networks.',
    },
    {
      id: 'ml-13',
      lectureNumber: 13,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L13: Sequence Models — RNNs, LSTM Memory Gates & Vanishing Gradients',
      duration: '20:45',
      videoId: 'YCzL96nL7j0',
      topics: ['Backprop Through Time', 'Forget / Input / Output Gates', 'Additive Cell State'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# LSTM Cell State Additive Highway Intuition (preserves gradient!)
forget_gate, cell_state, input_gate, candidate = 0.9, 1.2, 0.8, 0.5
next_cell = forget_gate * cell_state + input_gate * candidate
print(f"Updated LSTM Cell State: {next_cell:.3f}")
`,
      },
      detailedNotes:
        '### Why Transformers Replaced RNNs:\n- RNN/LSTM computation is strictly sequential ($O(T)$ non-parallelizable steps across sequence tokens) and forgets distant context beyond ~200 tokens.',
    },
    {
      id: 'ml-14',
      lectureNumber: 14,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L14: Transformers & Multi-Head Self-Attention ("Attention Is All You Need")',
      duration: '26:10',
      videoId: 'eMlx5fFNoYc',
      topics: ['Queries, Keys & Values', 'Scaled Dot-Product Attention', 'Causal Masking & KV Cache'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `import math
# Causal Attention Mask for Autoregressive LLM
T = 4
mask = [[0.0 if j <= i else float('-inf') for j in range(T)] for i in range(T)]
for r in mask: print(r)
`,
      },
      detailedNotes:
        '### Transformer Architecture Anatomy:\n- **Attention:** $\\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}} + M_{causal}\\right)V$.\n- Allows full sequence parallelization during training ($O(T^2)$ attention matrix) and **KV Caching** during autoregressive token generation.',
    },
    {
      id: 'ml-15',
      lectureNumber: 15,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L15: Large Language Models — Pretraining, Tokenization (BPE), RLHF & LoRA',
      duration: '59:48',
      videoId: 'zjkBMFhNj_g',
      topics: ['Byte-Pair Encoding', 'SFT & Alignment (RLHF/DPO)', 'Quantization (INT4/FP8)'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# LoRA Parameter Reduction Calculator (70B-scale Transformer layer)
d, r = 8192, 16
full_params = d * d
lora_params = 2 * d * r
print(f"Full W: {full_params:,} | LoRA (rank={r}): {lora_params:,} ({lora_params/full_params:.3%})")
`,
      },
      detailedNotes:
        '### LLM Lifecycle:\n1. **Pretraining:** Next-token prediction across trillions of web/code tokens.\n2. **Post-Training (SFT + RLHF/DPO):** Aligning the assistant to follow instructions safely.\n3. **Inference Optimization:** KV Cache, PagedAttention, Speculative Decoding & LoRA adapters.',
    },
    {
      id: 'ml-16',
      lectureNumber: 16,
      subjectId: 'ml-ai',
      subjectName: 'AI & ML',
      title: 'L16: Production RAG Pipelines, Vector Databases (HNSW) & Agentic Tool Use',
      duration: '10:01',
      videoId: 'rXFV1ivDe6c',
      topics: ['Hybrid Search (Dense + BM25)', 'Reranking & Chunking', 'Function Calling Agents'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Reciprocal Rank Fusion (RRF) for Hybrid Vector + Keyword Search
vector_rank = {"docA": 1, "docB": 3, "docC": 2}
bm25_rank   = {"docB": 1, "docC": 2, "docA": 5}
k = 60
rrf = {d: round(1/(k + vector_rank[d]) + 1/(k + bm25_rank[d]), 5) for d in vector_rank}
print("Hybrid RRF Ranking:", sorted(rrf.items(), key=lambda x: -x[1]))
`,
      },
      detailedNotes:
        '### Production RAG Engineering:\n- **Chunking:** Split semantically (300–600 tokens with overlap).\n- **Hybrid Search + Cross-Encoder Rerank:** Fuse semantic embeddings + exact keyword BM25 using **Reciprocal Rank Fusion (RRF)**.\n- **Agent Loop:** Plan -> Tool Call -> Observe Output -> Verify before final answer.',
    },
  ],
};

export const CRYPTO_BLOCKCHAIN_SUBJECT: AcademicSubject = {
  id: 'crypto-blockchain',
  title: 'Cryptography & Blockchain Engineering',
  code: 'CS 512',
  category: 'Security, Cryptography & Web3',
  instructor: 'Computerphile, 3Blue1Brown, Eddie Woo & Whiteboard Crypto',
  icon: '⛓️',
  color: '#F59E0B',
  playlistId: 'PLPIwNooIb9vgfXs-QkRYqqZbDXX-yLf59',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLPIwNooIb9vgfXs-QkRYqqZbDXX-yLf59',
  description:
    'Deep Dive from Applied Mathematics & Modern Cryptography to Production Blockchain Systems: One-Time Pad, SHA-256 & Merkle Trees, AES-GCM, Diffie-Hellman, RSA, Elliptic Curve Cryptography (ECC), ECDSA & Nonce Reuse Bugs, TLS 1.3 PKI, Bitcoin UTXO, PoW/PoS Consensus, Ethereum EVM & Gas, Solidity Reentrancy Security & Zero-Knowledge Proofs (zk-SNARKs) / DeFi AMMs.',
  lecturesCount: 14,
  totalDuration: '2 hrs 25 mins',
  keyTopics: [
    'Information-Theoretic Security, Entropy & XOR One-Time Pad',
    'Cryptographic Hashing (SHA-256) & Avalanche Effect',
    'Merkle Trees, Merkle Roots & Light-Client SPV Proofs',
    'Symmetric Encryption (AES-256-GCM) vs Weak ECB Mode',
    'Diffie-Hellman Key Exchange & Forward Secrecy (ECDHE)',
    'RSA Asymmetric Encryption & Modular Exponentiation',
    'Elliptic Curve Cryptography (secp256k1 & Curve25519)',
    'Digital Signatures (ECDSA), RFC 6979 & Nonce Reuse Attacks',
    'PKI, X.509 Certificate Chains & TLS 1.3 Handshake',
    'Bitcoin Architecture: Immutable Hash Chains & UTXO Model',
    'Consensus Mechanisms: Proof of Work, Proof of Stake & BFT',
    'Ethereum Virtual Machine (EVM), State Tries & Gas Fees',
    'Solidity Smart Contracts & Reentrancy Attack Prevention',
    'Zero-Knowledge Proofs (zk-SNARKs), Layer-2 Rollups & DeFi AMMs',
  ],
  lectures: [
    {
      id: 'cb-1',
      lectureNumber: 1,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L1: Foundations of Cryptography — Kerckhoffs Principle & One-Time Pad',
      duration: '4:33',
      videoId: 'QVV_bUxxiZ8',
      topics: ['XOR Perfect Secrecy', 'Why Key Reuse Fails', 'CSPRNG Entropy'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `# XOR One-Time Pad Demonstration
msg = b"ADA_HUB"
key = b"\x2a\x7f\x11\x90\x44\x3b\x5e"  # Truly random key matching length!
cipher = bytes(m ^ k for m, k in zip(msg, key))
plain  = bytes(c ^ k for c, k in zip(cipher, key))
print("Cipher hex:", cipher.hex(), "| Recovered:", plain.decode())
`,
      },
      detailedNotes:
        '### Shannon’s Perfect Secrecy:\n- An OTP key must be **(1) truly random**, **(2) at least as long as the message**, and **(3) NEVER reused** (`C1 ^ C2 == M1 ^ M2` instantly breaks reused keys!).\n- **Kerckhoffs’ Principle:** Security must depend solely on keeping the secret key private, never on hiding the algorithm.',
    },
    {
      id: 'cb-2',
      lectureNumber: 2,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L2: Cryptographic Hash Functions — SHA-256, Preimage & Collision Resistance',
      duration: '5:06',
      videoId: 'S9JGmA5_unY',
      topics: ['2^256 Search Space', 'Birthday Paradox 2^128', 'Avalanche Effect'],
      difficulty: 'Beginner',
      starterCodes: {
        python: `import hashlib
h1 = hashlib.sha256(b"Transfer $100").hexdigest()
h2 = hashlib.sha256(b"Transfer $101").hexdigest()
diff_bits = bin(int(h1, 16) ^ int(h2, 16)).count("1")
print(f"h1={h1[:24]}...\nh2={h2[:24]}...\nBit flips out of 256: {diff_bits} ({diff_bits/256:.1%})")
`,
      },
      detailedNotes:
        '### 3 Security Properties of Cryptographic Hashes:\n1. **Preimage Resistance:** Given $h$, infeasible to find $m$ with $H(m)=h$ ($2^{256}$ work).\n2. **Second Preimage Resistance:** Given $m_1$, find $m_2 \\ne m_1$ with same hash.\n3. **Collision Resistance:** Find ANY $m_1 \\ne m_2$ with $H(m_1)=H(m_2)$ ($2^{128}$ by Birthday Bound).',
    },
    {
      id: 'cb-3',
      lectureNumber: 3,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L3: Merkle Trees, Merkle Proofs & Light Client SPV Verification',
      duration: '2:31',
      videoId: 'fB41w3JcR7U',
      topics: ['O(log N) Proof Size', 'Tamper Evidence', 'Bitcoin & Ethereum State Trees'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `import hashlib
H = lambda s: hashlib.sha256(s.encode()).hexdigest()
leaves = [H(f"tx{i}") for i in range(4)]
n01, n23 = H(leaves[0] + leaves[1]), H(leaves[2] + leaves[3])
root = H(n01 + n23)
print("Merkle Root:", root[:24] + "...")
`,
      },
      detailedNotes:
        '### Why Blockchains Rely on Merkle Trees:\n- A mobile light wallet downloads only **80-byte block headers** (containing the Merkle Root) and verifies any single transaction among thousands using just $\\log_2 N$ sibling hashes!',
    },
    {
      id: 'cb-4',
      lectureNumber: 4,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L4: Symmetric Encryption — AES-256, Block Modes & Authenticated Encryption (GCM)',
      duration: '18:02',
      videoId: '-fpVv_T4xwA',
      topics: ['SP-Network Substitution-Permutation', 'Why ECB Fails', 'AEAD Nonces & Auth Tags'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Conceptual Authenticated Encryption (AEAD) Envelope
envelope = {
    "cipher": "AES-256-GCM",
    "iv_nonce_bytes": 12,
    "aad": "protocol=v2|user=42",  # Authenticated, unencrypted header
    "tag_bytes": 16                # Prevents silent ciphertext tampering!
}
print("Modern AEAD Envelope:", envelope)
`,
      },
      detailedNotes:
        '### Symmetric Best Practices:\n- **NEVER use AES-ECB** (leaks plaintext blocks) or **unauthenticated CBC** (padding oracle attacks).\n- Always use **AEAD ciphers**: **AES-256-GCM** or **ChaCha20-Poly1305** with a unique nonce per key!',
    },
    {
      id: 'cb-5',
      lectureNumber: 5,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L5: Diffie-Hellman Key Exchange & Ephemeral Forward Secrecy',
      duration: '8:40',
      videoId: 'NmM9HA2MQGI',
      topics: ['Discrete Logarithm Hardness', 'ECDHE Forward Secrecy', 'MITM Defense with Signatures'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `p, g = 467, 2
a_priv, b_priv = 153, 211
A, B = pow(g, a_priv, p), pow(g, b_priv, p)
s_alice, s_bob = pow(B, a_priv, p), pow(A, b_priv, p)
assert s_alice == s_bob
print(f"Shared secret established over insecure channel: {s_alice}")
`,
      },
      detailedNotes:
        '### Diffie-Hellman & Forward Secrecy:\n- Unauthenticated DH is vulnerable to Man-in-the-Middle attacks — TLS signs DH public shares with the server certificate private key!\n- **Ephemeral DH (ECDHE):** Generates fresh temporary keys per session so even future server key compromise cannot decrypt past recorded traffic.',
    },
    {
      id: 'cb-6',
      lectureNumber: 6,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L6: RSA Asymmetric Cryptography — Euler Totient & Modular Exponentiation',
      duration: '8:40',
      videoId: '4zahvcJ9glg',
      topics: ['Key Generation (p, q, e, d)', 'OAEP Padding Requirement', 'Integer Factorization'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Toy RSA Keygen & Encrypt/Decrypt
p, q = 61, 53
n = p * q               # 3233
phi = (p - 1) * (q - 1) # 3120
e = 17
d = pow(e, -1, phi)     # 2753
msg = 123
cipher = pow(msg, e, n)
decrypted = pow(cipher, d, n)
print(f"n={n}, e={e}, d={d} | Encrypted {msg} -> {cipher} -> Decrypted {decrypted}")
`,
      },
      detailedNotes:
        '### Real-World RSA Notes:\n- Always use $\\ge 2048$-bit (prefer 3072-bit) modulus and **RSA-OAEP** padding (textbook RSA is homomorphically malleable).\n- For signatures & Web3 wallets, modern systems favor **Elliptic Curves** for 10x smaller keys.',
    },
    {
      id: 'cb-7',
      lectureNumber: 7,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L7: Elliptic Curve Cryptography (ECC secp256k1 & Curve25519)',
      duration: '8:42',
      videoId: 'NF1pwjL9-DE',
      topics: ['Point Addition Chord-and-Tangent', '256-bit ECC ≈ 3072-bit RSA', 'Scalar Multiplication'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Finite Field Elliptic Curve Point Check: y^2 ≡ x^3 + 7 (mod p) (secp256k1 equation!)
p = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
on_curve = (pow(Gy, 2, p) == (pow(Gx, 3, p) + 7) % p)
print("Bitcoin/Ethereum secp256k1 Generator G verified on curve:", on_curve)
`,
      },
      detailedNotes:
        '### Why Bitcoin & Ethereum Use `secp256k1`:\n- Curve equation $y^2 = x^3 + 7 \\pmod p$.\n- A 256-bit private scalar $k$ maps cleanly in one direction via double-and-add point multiplication to $K = k \\cdot G$ (~128-bit symmetric security!).',
    },
    {
      id: 'cb-8',
      lectureNumber: 8,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L8: Digital Signatures (ECDSA & EdDSA) & Catastrophic Nonce Reuse Bugs',
      duration: '10:10',
      videoId: 'e3ugVpBBlhc',
      topics: ['Sign & Verify Math', 'PS3/Wallet k-Reuse Exploit', 'RFC 6979 Deterministic Nonce'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Demonstrate private-key recovery if ECDSA nonce k is EVER reused across two signatures!
n = 97  # Toy prime curve order
d = 42  # Secret private key
k = 19  # Reused nonce (FATAL BUG!)
z1, z2 = 11, 25
r = 17
s1 = (pow(k, -1, n) * (z1 + r * d)) % n
s2 = (pow(k, -1, n) * (z2 + r * d)) % n

# Attacker recovers k and d from public (r, s1, s2, z1, z2)!
k_stolen = ((z1 - z2) * pow((s1 - s2) % n, -1, n)) % n
d_stolen = ((s1 * k_stolen - z1) * pow(r, -1, n)) % n
print(f"True d={d} | Stolen Private Key d_stolen={d_stolen}")
`,
      },
      detailedNotes:
        '### Critical ECDSA Rule:\n- Never generate nonce $k$ with a weak RNG or reuse it once! Use **RFC 6979 deterministic nonces** or **Ed25519** (natively deterministic).',
    },
    {
      id: 'cb-9',
      lectureNumber: 9,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L9: PKI, Certificate Authorities & How TLS 1.3 Handshake Secures the Web',
      duration: '5:54',
      videoId: 'j9QmMEWmcfo',
      topics: ['1-RTT TLS 1.3 Handshake', 'Root CA Trust Chain', 'Certificate Transparency'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# TLS 1.3 Handshake Flow (1-RTT!)
steps = [
    "1. ClientHello + supported ciphers + client ECDHE key_share",
    "2. ServerHello + server ECDHE key_share + Encrypted Certificate + Finished",
    "3. Client verifies X.509 CA chain -> derives AES-GCM traffic keys -> Encrypted HTTP Data!"
]
for s in steps: print(s)
`,
      },
      detailedNotes:
        '### TLS 1.3 Upgrades over TLS 1.2:\n- Dropped insecure RSA static key transport, RC4, SHA-1, CBC ciphers.\n- Combines Key Exchange + Auth into **1 Round Trip (1-RTT)** (or 0-RTT resumption).',
    },
    {
      id: 'cb-10',
      lectureNumber: 10,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L10: Blockchain Architecture — Hash Chains & Bitcoin’s UTXO Ledger Model',
      duration: '25:16',
      videoId: 'bBC-nXj3Ng4',
      topics: ['Byzantine Double-Spend Problem', 'UTXO Consumption vs Account Balances', 'Coinbase TX'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# Minimal Immutable Blockchain Class with Tamper Check
import hashlib, time
class Block:
    def __init__(self, idx, data, prev):
        self.idx, self.data, self.prev = idx, data, prev
        self.hash = hashlib.sha256(f"{idx}|{data}|{prev}".encode()).hexdigest()

chain = [Block(0, "Genesis", "0"*64)]
chain.append(Block(1, "Alice->Bob:5 BTC", chain[-1].hash))
print("Block 1 prev matches Genesis hash:", chain[1].prev == chain[0].hash)
`,
      },
      detailedNotes:
        '### Why Decentralized Ledgers Work:\n- Every block embeds the cryptographic hash of its predecessor.\n- **UTXO Model (Bitcoin):** Easy parallel verification and no global mutable nonce race conditions.',
    },
    {
      id: 'cb-11',
      lectureNumber: 11,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L11: Consensus Mechanisms — Proof of Work, Proof of Stake & BFT Finality',
      duration: '3:54',
      videoId: 'KOxTKqIpXHc',
      topics: ['Difficulty Adjustment', '51% Attack Economics', 'PoS Slashing & Casper FFG'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `import hashlib
# Mine PoW block with 3 leading hex zeros
nonce = 0
while True:
    h = hashlib.sha256(f"block#42|{nonce}".encode()).hexdigest()
    if h.startswith("000"):
        print(f"Found valid PoW nonce={nonce} -> {h[:20]}...")
        break
    nonce += 1
`,
      },
      detailedNotes:
        '### PoW vs PoS Comparison:\n- **PoW (Bitcoin):** Sybil resistance via thermodynamic electricity + ASIC work; probabilistic finality (6 confirmations).\n- **PoS (Ethereum):** Sybil resistance via locked economic stake (32 ETH validators) with explicit cryptographic **slashing** of equivocating validators.',
    },
    {
      id: 'cb-12',
      lectureNumber: 12,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L12: Ethereum Virtual Machine (EVM), Accounts & EIP-1559 Gas Mechanics',
      duration: '9:41',
      videoId: '3ehaSqwUZ0s',
      topics: ['EOA vs Contract Accounts', 'EIP-1559 BaseFee Burn', 'Merkle Patricia Trie'],
      difficulty: 'Intermediate',
      starterCodes: {
        python: `# EIP-1559 Gas Fee Breakdown
gas_used = 21_000        # Standard ETH transfer
base_fee_gwei = 15       # Burned!
priority_fee_gwei = 2    # Paid to validator
total_eth = gas_used * (base_fee_gwei + priority_fee_gwei) / 1e9
print(f"Total Tx Fee: {total_eth:.6f} ETH | Burned: {gas_used*base_fee_gwei/1e9:.6f} ETH")
`,
      },
      detailedNotes:
        '### Why Gas Exists in Turing-Complete Smart Contracts:\n- Stops infinite loops from halting the global network (Halting Problem protection).\n- Every EVM opcode (`ADD`, `SLOAD`, `SSTORE`) costs deterministic gas proportional to CPU/storage work.',
    },
    {
      id: 'cb-13',
      lectureNumber: 13,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L13: Smart Contract Security — Reentrancy Attacks & Checks-Effects-Interactions',
      duration: '3:47',
      videoId: '76So4jCysAQ',
      topics: ['The 2016 DAO Hack', 'Checks-Effects-Interactions', 'ReentrancyGuard Mutex'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Demonstrate Vulnerable vs Secure (Checks-Effects-Interactions) Withdraw
balances = {"attacker": 100}
# SAFE order: 1) Check balance, 2) Zero state BEFORE external call, 3) External transfer
amt = balances["attacker"]
assert amt > 0
balances["attacker"] = 0  # Effect BEFORE Interaction stops recursive drain!
print("Secure withdraw executed safely. Remaining balance:", balances["attacker"])
`,
      },
      detailedNotes:
        '### Top Smart Contract Security Rules:\n1. Always follow **Checks -> Effects -> Interactions**.\n2. Guard external calls with `nonReentrant` mutex.\n3. Never authenticate with `tx.origin` (phishable via proxy contract); use `msg.sender`.',
    },
    {
      id: 'cb-14',
      lectureNumber: 14,
      subjectId: 'crypto-blockchain',
      subjectName: 'Crypto & Blockchain',
      title: 'L14: Zero-Knowledge Proofs (zk-SNARKs), Layer-2 Rollups & DeFi AMMs',
      duration: '2:21',
      videoId: 'JjLjIsBF2pQ',
      topics: ['Completeness, Soundness, Zero-Knowledge', 'Optimistic vs ZK Rollups', 'Uniswap x*y=k'],
      difficulty: 'Advanced',
      starterCodes: {
        python: `# Constant Product AMM (x * y = k) Price Impact & Slippage
x, y = 100.0, 200_000.0  # Spot price = 2000 USDC/ETH
k = x * y
dx_in = 10.0
dy_out = y - (k / (x + dx_in * 0.997))
eff_price = dy_out / dx_in
print(f"Spot=2000 USDC | Swapped 10 ETH -> {dy_out:.2f} USDC (Effective {eff_price:.2f}/ETH)")
`,
      },
      detailedNotes:
        '### Scaling Ethereum & Privacy with Math:\n- **ZK Proofs:** Prove $f(x, w) = y$ without revealing secret witness $w$ (verification takes $O(1)$ ms).\n- **Rollups:** Execute thousands of txs off-chain and post compressed calldata/blobs + validity or fraud proofs onto L1 Ethereum.',
    },
  ],
};
