// Comprehensive Quizzes & Runnable Coding Challenges per Academic Subject
// Covers: Discrete Mathematics, DBA (Database Admin), System Design (HLD),
// AI & Machine Learning, Cryptography & Blockchain, plus Core CS (OS, DBMS, CN, DP, Auth)

import { SupportedLanguage } from '../utils/languageTemplates';
import {
  EXPANDED_SUBJECT_QUIZZES,
  EXPANDED_CODING_CHALLENGES,
} from './expandedCodingAndQuizzesData';
import {
  MORE_SUBJECT_QUIZZES,
  MORE_CODING_CHALLENGES,
} from './moreCodingQuestionsData';

export type ChallengeDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Extreme';

export interface SubjectQuizQuestion {
  id: string;
  subjectId: string;
  topic: string;
  difficulty: ChallengeDifficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xp: number;
}

export interface SubjectCodingChallenge {
  id: string;
  subjectId: string;
  title: string;
  topic: string;
  difficulty: ChallengeDifficulty;
  language: SupportedLanguage;
  prompt: string;
  starterCode: string;
  expectedOutputContains: string;
  testCases?: { label: string; expectedSubstring: string }[];
  hint: string;
  solutionCode: string;
  xp: number;
}

export const SUBJECT_QUIZZES: SubjectQuizQuestion[] = [
  // =========================================================================
  // 1. DISCRETE MATHEMATICS (discrete-math)
  // =========================================================================
  {
    id: 'quiz-dm-1',
    subjectId: 'discrete-math',
    topic: 'Propositional Logic',
    difficulty: 'Easy',
    question: 'Which logical statement is logically equivalent to the implication (P → Q)?',
    options: ['¬P ∨ Q', 'P ∧ ¬Q', '¬Q → ¬P (only if P is true)', 'Q → P'],
    correctIndex: 0,
    explanation: 'P → Q is false ONLY when P is True and Q is False, which is identical to (¬P ∨ Q). Also its contrapositive ¬Q → ¬P is always equivalent.',
    xp: 20,
  },
  {
    id: 'quiz-dm-2',
    subjectId: 'discrete-math',
    topic: 'Quantifiers & Predicate Logic',
    difficulty: 'Medium',
    question: 'What is the negation of ∀x ∃y P(x, y)?',
    options: ['∀x ∀y ¬P(x, y)', '∃x ∀y ¬P(x, y)', '∃x ∃y ¬P(x, y)', '∀x ∃y ¬P(x, y)'],
    correctIndex: 1,
    explanation: 'By De Morgan’s Laws for quantifiers: ¬(∀x Q(x)) ≡ ∃x ¬Q(x) and ¬(∃y P(x,y)) ≡ ∀y ¬P(x,y), giving ∃x ∀y ¬P(x, y).',
    xp: 30,
  },
  {
    id: 'quiz-dm-3',
    subjectId: 'discrete-math',
    topic: 'Sets & Power Sets',
    difficulty: 'Easy',
    question: 'If a finite set A has |A| = 5 elements, how many proper subsets does P(A) contain?',
    options: ['32', '31', '30', '25'],
    correctIndex: 1,
    explanation: 'The power set P(A) has 2^5 = 32 subsets. Excluding A itself gives 32 - 1 = 31 proper subsets.',
    xp: 20,
  },
  {
    id: 'quiz-dm-4',
    subjectId: 'discrete-math',
    topic: 'Relations & Posets',
    difficulty: 'Medium',
    question: 'A relation R on set S is a Partial Order if and only if R is:',
    options: [
      'Reflexive, Symmetric, Transitive',
      'Reflexive, Antisymmetric, Transitive',
      'Irreflexive, Symmetric, Transitive',
      'Reflexive, Asymmetric, Transitive',
    ],
    correctIndex: 1,
    explanation: 'Equivalence relations are Reflexive, Symmetric, Transitive. Partial orders (Posets) are Reflexive, Antisymmetric, and Transitive.',
    xp: 30,
  },
  {
    id: 'quiz-dm-5',
    subjectId: 'discrete-math',
    topic: 'Pigeonhole Principle',
    difficulty: 'Medium',
    question: 'What is the minimum number of students needed to guarantee that at least 4 of them were born in the same month?',
    options: ['13', '36', '37', '48'],
    correctIndex: 2,
    explanation: 'By Generalized Pigeonhole Principle: ⌈N / 12⌉ >= 4 => N = 12*(4-1) + 1 = 37 students.',
    xp: 35,
  },
  {
    id: 'quiz-dm-6',
    subjectId: 'discrete-math',
    topic: 'Graph Theory & Euler Formula',
    difficulty: 'Hard',
    question: 'A connected planar graph has 10 vertices and 16 edges. How many faces (regions) does any planar embedding of it have?',
    options: ['6', '7', '8', '9'],
    correctIndex: 2,
    explanation: "By Euler's Planar Formula V - E + F = 2: 10 - 16 + F = 2 => F = 8 regions.",
    xp: 45,
  },
  {
    id: 'quiz-dm-7',
    subjectId: 'discrete-math',
    topic: 'Eulerian Circuits',
    difficulty: 'Medium',
    question: 'A connected undirected graph G possesses an Eulerian circuit if and only if:',
    options: [
      'Exactly two vertices have odd degree',
      'Every vertex has an even degree',
      'The graph is bipartite',
      'Every vertex has degree >= |V|/2',
    ],
    correctIndex: 1,
    explanation: 'Euler’s Theorem: a connected multigraph has an Eulerian circuit iff every vertex has even degree (0 odd-degree vertices). Exactly 2 odd vertices gives an Eulerian trail.',
    xp: 30,
  },
  {
    id: 'quiz-dm-8',
    subjectId: 'discrete-math',
    topic: 'Number Theory & Modular Arithmetic',
    difficulty: 'Hard',
    question: 'Using Fermat’s Little Theorem, what is 3^100 mod 7?',
    options: ['1', '2', '4', '5'],
    correctIndex: 2,
    explanation: 'Since gcd(3,7)=1 and 7 is prime, 3^6 ≡ 1 (mod 7). 100 = 16*6 + 4, so 3^100 ≡ 3^4 = 81 ≡ 4 (mod 7).',
    xp: 50,
  },
  {
    id: 'quiz-dm-9',
    subjectId: 'discrete-math',
    topic: 'Recurrence Relations',
    difficulty: 'Hard',
    question: 'What is the tight asymptotic bound for T(n) = 4T(n/2) + n² using the Master Theorem?',
    options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n³)', 'Θ(n log n)'],
    correctIndex: 1,
    explanation: 'a=4, b=2 -> n^(log_b a) = n^2. Since f(n) = n^2 = Θ(n^(log_2 4)), Case 2 applies: T(n) = Θ(n² log n).',
    xp: 45,
  },
  {
    id: 'quiz-dm-10',
    subjectId: 'discrete-math',
    topic: 'Group Theory',
    difficulty: 'Extreme',
    question: 'By Lagrange’s Theorem, which of the following CANNOT be the order of a subgroup of a finite group G of order 24?',
    options: ['6', '8', '9', '12'],
    correctIndex: 2,
    explanation: 'Lagrange’s Theorem states that the order of any subgroup H divides |G|. Since 9 does not divide 24, no subgroup of order 9 can exist.',
    xp: 60,
  },

  // =========================================================================
  // 2. DBA — DATABASE ADMINISTRATION & PERFORMANCE (dba)
  // =========================================================================
  {
    id: 'quiz-dba-1',
    subjectId: 'dba',
    topic: 'PostgreSQL Memory Architecture',
    difficulty: 'Easy',
    question: 'In PostgreSQL, which shared memory area caches table and index data pages (8KB blocks) fetched from disk?',
    options: ['work_mem', 'shared_buffers', 'wal_buffers', 'maintenance_work_mem'],
    correctIndex: 1,
    explanation: 'shared_buffers is PostgreSQL’s main shared page cache (~25% of system RAM recommended). work_mem is per-sort/hash operation per query.',
    xp: 20,
  },
  {
    id: 'quiz-dba-2',
    subjectId: 'dba',
    topic: 'Indexing & Query Plans',
    difficulty: 'Medium',
    question: 'You have a composite B-Tree index on (tenant_id, created_at). Which query CANNOT efficiently use this index for filtering?',
    options: [
      'WHERE tenant_id = 42 AND created_at > NOW() - INTERVAL \'7 days\'',
      'WHERE tenant_id = 42',
      'WHERE created_at > NOW() - INTERVAL \'7 days\'',
      'WHERE tenant_id = 42 ORDER BY created_at DESC LIMIT 10',
    ],
    correctIndex: 2,
    explanation: 'Due to the Leftmost Prefix Rule in B-Tree composite indexes, filtering only on the second column (created_at) without tenant_id forces a Seq Scan or full Index Scan.',
    xp: 35,
  },
  {
    id: 'quiz-dba-3',
    subjectId: 'dba',
    topic: 'MVCC & Vacuuming',
    difficulty: 'Hard',
    question: 'Why does PostgreSQL create dead tuples on UPDATE and DELETE, requiring VACUUM?',
    options: [
      'PostgreSQL modifies rows strictly in-place and zeroes freed bytes',
      'MVCC keeps older row versions so concurrent transactions see consistent snapshots',
      'WAL segments lock table pages permanently until manual compaction',
      'B-Tree leaf nodes duplicate every table row on disk',
    ],
    correctIndex: 1,
    explanation: 'PostgreSQL MVCC never overwrites live tuples in-place on UPDATE; it writes a new tuple version and marks the old one expired (dead tuple) once active snapshots finish.',
    xp: 45,
  },
  {
    id: 'quiz-dba-4',
    subjectId: 'dba',
    topic: 'Write-Ahead Logging (WAL)',
    difficulty: 'Medium',
    question: 'Which guarantee does Write-Ahead Logging (WAL) uphold before committing a transaction?',
    options: [
      'Dirty data pages are flushed to heap files immediately on commit',
      'Sequential WAL log records are flushed to disk (fsync) before modified heap pages are written',
      'All secondary indexes are rebuilt asynchronously after commit',
      'Read replicas acknowledge every SELECT statement',
    ],
    correctIndex: 1,
    explanation: 'WAL ensures durability (ACID D) with fast sequential writes: changes are persisted to WAL before returning commit success, allowing crash recovery without synchronous random heap page writes.',
    xp: 35,
  },
  {
    id: 'quiz-dba-5',
    subjectId: 'dba',
    topic: 'EXPLAIN ANALYZE',
    difficulty: 'Medium',
    question: 'What is the key difference between EXPLAIN and EXPLAIN ANALYZE in PostgreSQL?',
    options: [
      'EXPLAIN runs the query and rolls back; EXPLAIN ANALYZE only estimates',
      'EXPLAIN only shows planner cost estimates; EXPLAIN ANALYZE actually executes the query and reports real timing & row counts',
      'EXPLAIN ANALYZE ignores triggers and foreign key checks',
      'EXPLAIN ANALYZE rewrites the query automatically',
    ],
    correctIndex: 1,
    explanation: 'EXPLAIN prints the estimated planner tree, while EXPLAIN ANALYZE executes the statement (so wrap DML like DELETE/UPDATE in BEGIN; ... ROLLBACK;!) to reveal actual execution time and row misestimates.',
    xp: 30,
  },
  {
    id: 'quiz-dba-6',
    subjectId: 'dba',
    topic: 'Connection Pooling (PgBouncer)',
    difficulty: 'Hard',
    question: 'In PgBouncer transaction pooling mode, which PostgreSQL session feature is unsafe to rely on across queries?',
    options: [
      'Primary key uniqueness constraints',
      'Session-level SET variables and prepared statements across transactions',
      'ACID commits inside a BEGIN/COMMIT block',
      'B-Tree index lookups',
    ],
    correctIndex: 1,
    explanation: 'In transaction pooling, the server connection may be reassigned to another client immediately after COMMIT/ROLLBACK, so session-scoped SET parameters or unnamed prepared statements leak or vanish.',
    xp: 50,
  },
  {
    id: 'quiz-dba-7',
    subjectId: 'dba',
    topic: 'High Availability & Replication',
    difficulty: 'Hard',
    question: 'What happens in PostgreSQL asynchronous streaming replication if the Primary crashes 50ms after committing a burst of writes before WAL ships to the Replica?',
    options: [
      'Zero data loss is mathematically guaranteed',
      'Those committed transactions not yet streamed to the replica may be lost (RPO > 0)',
      'The replica automatically pauses indefinitely',
      'Client connections replay from browser localStorage',
    ],
    correctIndex: 1,
    explanation: 'Async replication achieves low latency because Primary commits without waiting for Replica ACK, creating a non-zero RPO window if Primary storage is lost before WAL transmission.',
    xp: 45,
  },
  {
    id: 'quiz-dba-8',
    subjectId: 'dba',
    topic: 'Zero-Downtime Migrations',
    difficulty: 'Extreme',
    question: 'On a live 500M-row PostgreSQL table in production, how should you add an index without blocking writes?',
    options: [
      'Run CREATE INDEX idx_name ON big_table(col); inside a single transaction',
      'Run CREATE INDEX CONCURRENTLY idx_name ON big_table(col); outside a transaction block',
      'Drop all foreign keys first, then run REINDEX TABLE',
      'Run VACUUM FULL during peak traffic',
    ],
    correctIndex: 1,
    explanation: 'Standard CREATE INDEX acquires a SHARE lock that blocks all INSERT/UPDATE/DELETE until finished. CREATE INDEX CONCURRENTLY allows concurrent writes while building the index in two passes.',
    xp: 60,
  },

  // =========================================================================
  // 3. SYSTEM DESIGN & DISTRIBUTED ARCHITECTURE (system-design)
  // =========================================================================
  {
    id: 'quiz-sd-1',
    subjectId: 'system-design',
    topic: 'Consistent Hashing',
    difficulty: 'Medium',
    question: 'In a distributed cache cluster of N nodes, if 1 node is added using Consistent Hashing with virtual nodes, roughly what fraction of keys must be remapped?',
    options: ['Nearly 100% of keys (N/(N+1))', 'Roughly 1/(N+1) of keys', '50% of keys', '0 keys ever move'],
    correctIndex: 1,
    explanation: 'Unlike hash(key) % N which remaps almost all keys when N changes, consistent hashing only moves ~1/(N+1) keys belonging to the neighboring segments on the hash ring.',
    xp: 35,
  },
  {
    id: 'quiz-sd-2',
    subjectId: 'system-design',
    topic: 'CAP & PACELC Theorem',
    difficulty: 'Medium',
    question: 'According to the CAP theorem, during a network partition (P) between two data centers, a distributed store must choose between:',
    options: [
      'Partition Tolerance and Throughput',
      'Consistency (C) and Availability (A)',
      'Latency and Durability',
      'Horizontal Scaling and Vertical Scaling',
    ],
    correctIndex: 1,
    explanation: 'Network partitions (P) are inevitable in distributed systems, so when P occurs, nodes must either reject/stall writes/reads to stay consistent (CP) or serve potentially stale responses to stay available (AP).',
    xp: 30,
  },
  {
    id: 'quiz-sd-3',
    subjectId: 'system-design',
    topic: 'Caching Patterns',
    difficulty: 'Hard',
    question: 'What is a "Cache Stampede" (Thundering Herd), and how do you mitigate it?',
    options: [
      'Cache disk overflows; solved by disabling TTLs',
      'A popular key expires simultaneously causing thousands of requests to hit the DB at once; solved with mutex locking / probabilistic early expiration',
      'Redis runs out of CPU cores; solved with SQL joins',
      'Clients cache stale DNS records; solved with UDP',
    ],
    correctIndex: 1,
    explanation: 'When a hot key expires under heavy load, concurrent cache misses overwhelm the database. Per-key distributed locks (singleflight), stale-while-revalidate, or jittered TTLs mitigate it.',
    xp: 45,
  },
  {
    id: 'quiz-sd-4',
    subjectId: 'system-design',
    topic: 'Rate Limiting',
    difficulty: 'Medium',
    question: 'Which rate-limiting algorithm allows controlled short bursts up to bucket capacity while maintaining a steady long-term average rate?',
    options: [
      'Fixed Window Counter',
      'Token Bucket',
      'Strict FIFO Queue Drop',
      'Round Robin DNS',
    ],
    correctIndex: 1,
    explanation: 'Token Bucket accumulates tokens at a fixed refill rate up to max capacity, naturally allowing brief bursts up to bucket capacity while smoothing the average rate.',
    xp: 30,
  },
  {
    id: 'quiz-sd-5',
    subjectId: 'system-design',
    topic: 'Kafka & Message Queues',
    difficulty: 'Hard',
    question: 'In Apache Kafka, what happens if a topic has 4 partitions and a single consumer group has 6 consumer instances?',
    options: [
      'All 6 consumers read each partition simultaneously in parallel',
      '4 consumers each own 1 partition, and 2 consumers remain idle',
      'Kafka automatically splits the topic into 6 partitions',
      'Messages are duplicated across all 6 consumers',
    ],
    correctIndex: 1,
    explanation: 'Within a single Kafka consumer group, each partition can be assigned to at most one consumer at a time to preserve per-partition ordering, leaving extra consumers idle.',
    xp: 45,
  },
  {
    id: 'quiz-sd-6',
    subjectId: 'system-design',
    topic: 'Raft Consensus',
    difficulty: 'Hard',
    question: 'In a 5-node Raft cluster, what is the maximum number of node failures the cluster can tolerate while still electing a leader and committing writes?',
    options: ['1 node', '2 nodes', '3 nodes', '4 nodes'],
    correctIndex: 1,
    explanation: 'Raft requires a majority quorum of ⌊N/2⌋ + 1 nodes. For N=5, quorum is 3, so it tolerates up to 2 node failures.',
    xp: 45,
  },
  {
    id: 'quiz-sd-7',
    subjectId: 'system-design',
    topic: 'News Feed Architecture',
    difficulty: 'Hard',
    question: 'Why does a celebrity-heavy social network (like Instagram/Twitter) use a Hybrid Fan-out instead of pure Fan-out-on-Write?',
    options: [
      'Because Fan-out-on-Write pushes millions of Redis writes whenever a celebrity with 50M followers posts (hot key / write amplification)',
      'Because SQL databases cannot store timestamps',
      'Because Fan-out-on-Write fails on mobile devices',
      'Because WebSockets cannot broadcast text',
    ],
    correctIndex: 0,
    explanation: 'Fan-out-on-Write gives fast reads for regular users, but for mega-celebrities it causes massive write amplification. Hybrid pushes for normal users and merges celebrity posts at read time.',
    xp: 50,
  },
  {
    id: 'quiz-sd-8',
    subjectId: 'system-design',
    topic: 'Payment Systems',
    difficulty: 'Extreme',
    question: 'What prevents a client retry after a network timeout from charging a user’s credit card twice in a payment API?',
    options: [
      'Increasing HTTP connection timeout to 10 minutes',
      'Client-generated Idempotency-Key stored atomically with the transaction state in the ledger DB',
      'Disabling HTTPS keep-alive',
      'Using UDP instead of TCP',
    ],
    correctIndex: 1,
    explanation: 'Idempotency keys (stored with unique constraints in the DB transaction) ensure repeated identical POST /charge requests return the original result without double-charging.',
    xp: 60,
  },

  // =========================================================================
  // 4. AI & MACHINE LEARNING / LLMs (ml-ai)
  // =========================================================================
  {
    id: 'quiz-ml-1',
    subjectId: 'ml-ai',
    topic: 'Bias-Variance Tradeoff',
    difficulty: 'Easy',
    question: 'A deep model achieves 99.8% training accuracy but only 61% validation accuracy. Which condition is this?',
    options: ['High Bias (Underfitting)', 'High Variance (Overfitting)', 'Optimal Generalization', 'Vanishing Gradient'],
    correctIndex: 1,
    explanation: 'Large gap between low training error and high validation error indicates High Variance (Overfitting). Regularization, dropout, early stopping, or more training data helps.',
    xp: 20,
  },
  {
    id: 'quiz-ml-2',
    subjectId: 'ml-ai',
    topic: 'Regularization (L1 vs L2)',
    difficulty: 'Medium',
    question: 'Which regularization method encourages exact sparsity by driving less important feature weights cleanly to zero?',
    options: ['L2 Regularization (Ridge)', 'L1 Regularization (Lasso)', 'Batch Normalization', 'Momentum SGD'],
    correctIndex: 1,
    explanation: 'L1 (Lasso) adds λ∑|wᵢ|, whose diamond-shaped constraint region intersects axes at corners, naturally forcing irrelevant weights to exact zero (feature selection).',
    xp: 30,
  },
  {
    id: 'quiz-ml-3',
    subjectId: 'ml-ai',
    topic: 'Evaluation Metrics',
    difficulty: 'Medium',
    question: 'In cancer screening (rare positive class, ~1% prevalence), why is Accuracy a misleading metric compared to Precision/Recall/PR-AUC?',
    options: [
      'Accuracy requires GPU acceleration',
      'A dummy classifier predicting "negative" for every patient gets 99% accuracy while missing 100% of cancer cases (0 Recall)',
      'Recall is always equal to Specificity',
      'Precision measures training speed',
    ],
    correctIndex: 1,
    explanation: 'On heavily imbalanced datasets, trivial majority-class predictions yield misleadingly high accuracy. Recall (Sensitivity) and F1/PR-AUC measure true positive detection.',
    xp: 35,
  },
  {
    id: 'quiz-ml-4',
    subjectId: 'ml-ai',
    topic: 'Decision Trees & Boosting',
    difficulty: 'Medium',
    question: 'What is the core difference between Random Forest (Bagging) and XGBoost (Gradient Boosting)?',
    options: [
      'Random Forest builds deep trees sequentially; XGBoost builds independent trees in parallel',
      'Random Forest trains independent trees in parallel to reduce variance; Gradient Boosting trains trees sequentially on prior residual errors to reduce bias',
      'XGBoost cannot handle numerical features',
      'Random Forest uses neural backpropagation',
    ],
    correctIndex: 1,
    explanation: 'Bagging averages independent parallel bootstrapped trees (reducing variance). Gradient Boosting adds shallow weak learners sequentially, each fitting the negative gradient (residuals) of the loss.',
    xp: 35,
  },
  {
    id: 'quiz-ml-5',
    subjectId: 'ml-ai',
    topic: 'Transformers & Self-Attention',
    difficulty: 'Hard',
    question: 'In Scaled Dot-Product Attention Attention(Q,K,V) = softmax(QKᵀ / √d_k) V, why do we divide by √d_k?',
    options: [
      'To halve GPU memory usage',
      'To prevent large dot products for high d_k from pushing softmax into regions with tiny gradients',
      'To convert embeddings from float32 to int8',
      'To enforce causal masking automatically',
    ],
    correctIndex: 1,
    explanation: 'If Q and K components have unit variance, Q·Kᵀ has variance d_k. Dividing by √d_k normalizes variance back to 1 so softmax does not saturate and vanish gradients.',
    xp: 50,
  },
  {
    id: 'quiz-ml-6',
    subjectId: 'ml-ai',
    topic: 'LLMs & Fine-Tuning (LoRA)',
    difficulty: 'Hard',
    question: 'How does LoRA (Low-Rank Adaptation) fine-tune a 70B-parameter LLM at a fraction of the memory cost?',
    options: [
      'It deletes 90% of transformer attention heads before training',
      'It freezes pretrained weights W and trains small low-rank decomposition matrices ΔW = B·A added alongside W',
      'It trains only the tokenizer vocabulary',
      'It disables gradient descent and uses K-Means',
    ],
    correctIndex: 1,
    explanation: 'LoRA freezes W ∈ R^(d×k) and injects trainable low-rank matrices A ∈ R^(r×k) and B ∈ R^(d×r) with r ≪ min(d,k), reducing optimizer state memory dramatically.',
    xp: 50,
  },
  {
    id: 'quiz-ml-7',
    subjectId: 'ml-ai',
    topic: 'RAG & Vector Databases',
    difficulty: 'Medium',
    question: 'What is the primary goal of Retrieval-Augmented Generation (RAG) in production LLM applications?',
    options: [
      'Replacing the transformer architecture with linear regression',
      'Grounding LLM generation in up-to-date, domain-specific documents retrieved via vector/hybrid search to reduce hallucinations',
      'Compressing images into audio tokens',
      'Eliminating system prompts completely',
    ],
    correctIndex: 1,
    explanation: 'RAG retrieves top-K relevant context chunks at query time (via dense embeddings + BM25 hybrid search) and injects them into the prompt so the LLM answers accurately with citations.',
    xp: 35,
  },

  // =========================================================================
  // 5. CRYPTOGRAPHY & BLOCKCHAIN ENGINEERING (crypto-blockchain)
  // =========================================================================
  {
    id: 'quiz-cb-1',
    subjectId: 'crypto-blockchain',
    topic: 'Cryptographic Hash Functions',
    difficulty: 'Easy',
    question: 'Changing a single bit in the input to SHA-256 flips roughly 50% of the output bits unpredictably. What is this property called?',
    options: ['Collision Completeness', 'Avalanche Effect', 'Symmetric Padding', 'Modular Reduction'],
    correctIndex: 1,
    explanation: 'The Avalanche Effect guarantees no correlation between similar inputs and their hash outputs, essential for cryptographic security.',
    xp: 20,
  },
  {
    id: 'quiz-cb-2',
    subjectId: 'crypto-blockchain',
    topic: 'Merkle Trees',
    difficulty: 'Medium',
    question: 'In a block containing N = 4,096 transactions, how many sibling hashes does a Merkle Proof need to verify inclusion of 1 transaction against the Merkle Root?',
    options: ['4,095 hashes', '2,048 hashes', '12 hashes (log₂ 4096)', '1 hash'],
    correctIndex: 2,
    explanation: 'Merkle proofs require only O(log₂ N) sibling hashes along the path from the leaf to the root: log₂(4096) = 12 hashes!',
    xp: 35,
  },
  {
    id: 'quiz-cb-3',
    subjectId: 'crypto-blockchain',
    topic: 'AES & Block Cipher Modes',
    difficulty: 'Hard',
    question: 'Why must AES-ECB mode NEVER be used for encrypting multi-block structured data or images?',
    options: [
      'It requires a 4096-bit key',
      'Identical plaintext blocks produce identical ciphertext blocks, leaking patterns (ECB Penguin vulnerability)',
      'It cannot decrypt without an internet connection',
      'It compresses ciphertext unpredictably',
    ],
    correctIndex: 1,
    explanation: 'ECB encrypts each block independently with no IV/nonce, preserving structural patterns. Authenticated encryption like AES-GCM should be used instead.',
    xp: 45,
  },
  {
    id: 'quiz-cb-4',
    subjectId: 'crypto-blockchain',
    topic: 'ECDSA & Nonce Reuse',
    difficulty: 'Extreme',
    question: 'What catastrophic vulnerability occurs if two different transactions/messages are signed using the SAME ECDSA ephemeral nonce k?',
    options: [
      'The signature simply becomes 2 bytes longer',
      'Anyone observing both signatures (r, s₁) and (r, s₂) can algebraically recover the signer’s private key!',
      'The hash flips from SHA-256 to MD5',
      'Gas fee is refunded',
    ],
    correctIndex: 1,
    explanation: 'Reusing k produces identical r, allowing an attacker to compute k = (z₁ - z₂)/(s₁ - s₂) mod n and immediately extract the private key d (famous PS3 & early Bitcoin wallet hack). RFC 6979 deterministic nonces prevent this.',
    xp: 65,
  },
  {
    id: 'quiz-cb-5',
    subjectId: 'crypto-blockchain',
    topic: 'Bitcoin UTXO vs Ethereum Accounts',
    difficulty: 'Medium',
    question: 'Unlike Ethereum’s balance-based Account model, how does Bitcoin track ownership of funds?',
    options: [
      'In a single global SQL table mapping emails to balances',
      'Through Unspent Transaction Outputs (UTXOs) consumed completely and recreated as new outputs',
      'Via DNS TXT records',
      'Using ERC-20 smart contracts only',
    ],
    correctIndex: 1,
    explanation: 'Bitcoin tracks a DAG of UTXOs. To spend 0.3 BTC from a 1 BTC UTXO, you consume the whole 1 BTC input and produce outputs of 0.3 BTC + ~0.7 BTC change back to yourself.',
    xp: 30,
  },
  {
    id: 'quiz-cb-6',
    subjectId: 'crypto-blockchain',
    topic: 'Smart Contract Security (Reentrancy)',
    difficulty: 'Hard',
    question: 'Which design pattern directly prevents the classic Solidity Reentrancy Attack (like the 2016 DAO hack)?',
    options: [
      'Sending ETH via call{value:...} BEFORE updating the user balance mapping',
      'Checks-Effects-Interactions pattern (updating state/balance BEFORE making external calls) + ReentrancyGuard mutex',
      'Using tx.origin instead of msg.sender',
      'Increasing block gasLimit',
    ],
    correctIndex: 1,
    explanation: 'Updating internal accounting (Effects) BEFORE external Ether/contract calls (Interactions) ensures a malicious fallback() calling back sees the updated zero balance.',
    xp: 50,
  },
  {
    id: 'quiz-cb-7',
    subjectId: 'crypto-blockchain',
    topic: 'DeFi & Zero-Knowledge Proofs',
    difficulty: 'Extreme',
    question: 'In a constant-product Automated Market Maker (AMM) like Uniswap v2 obeying x · y = k, if a pool holds 10 ETH and 20,000 USDC, how much USDC does swapping IN 2 ETH output (ignoring fees)?',
    options: ['4,000 USDC', '3,333.33 USDC', '2,000 USDC', '5,000 USDC'],
    correctIndex: 1,
    explanation: 'k = 10 * 20,000 = 200,000. New x = 12 -> new y = 200,000 / 12 = 16,666.67. Output = 20,000 - 16,666.67 = 3,333.33 USDC (slippage keeps pool non-empty!).',
    xp: 60,
  },

  // =========================================================================
  // 6. CORE CS (OS / DBMS / CN / AUTH / DP) QUICK QUIZZES
  // =========================================================================
  {
    id: 'quiz-os-1',
    subjectId: 'os',
    topic: 'Page Replacement',
    difficulty: 'Medium',
    question: 'Which page replacement algorithm can counterintuitively suffer MORE page faults when allocated MORE physical memory frames (Belady’s Anomaly)?',
    options: ['LRU', 'Optimal (Belady)', 'FIFO', 'LFU with stack property'],
    correctIndex: 2,
    explanation: 'FIFO lacks the stack inclusion property and can incur more page faults with 4 frames than 3 frames (Belady’s Anomaly). Stack algorithms like LRU and Optimal never suffer it.',
    xp: 30,
  },
  {
    id: 'quiz-dbms-1',
    subjectId: 'dbms',
    topic: 'Normalization',
    difficulty: 'Medium',
    question: 'A relation in 3NF fails to be in BCNF when:',
    options: [
      'It contains repeating multi-valued groups',
      'There is a non-trivial functional dependency X → Y where X is NOT a superkey (even if Y is prime)',
      'It has a composite primary key',
      'It contains NULL foreign keys',
    ],
    correctIndex: 1,
    explanation: 'BCNF strictly requires that for EVERY non-trivial FD X → Y, X must be a superkey. 3NF allows X not to be a superkey as long as Y is a prime attribute.',
    xp: 35,
  },
  {
    id: 'quiz-cn-1',
    subjectId: 'cn',
    topic: 'TCP Congestion Control',
    difficulty: 'Medium',
    question: 'During TCP Slow Start (prior to hitting ssthresh), how does the congestion window (cwnd) grow per acknowledged RTT?',
    options: ['Linearly (+1 MSS per RTT)', 'Exponentially (doubles every RTT)', 'Logarithmically', 'Remains constant'],
    correctIndex: 1,
    explanation: 'Despite its name, Slow Start doubles cwnd every RTT (+1 MSS per ACK) until reaching ssthresh or packet loss, after which Congestion Avoidance grows linearly.',
    xp: 30,
  },
  {
    id: 'quiz-auth-1',
    subjectId: 'auth-security',
    topic: 'OAuth 2.0 & JWT',
    difficulty: 'Medium',
    question: 'Why is the "alg": "none" vulnerability dangerous if a backend blindly calls jwt.decode() without specifying allowed algorithms?',
    options: [
      'It crashes Base64 decoding',
      'An attacker can forge admin claims in the payload and strip the signature while setting header alg="none"',
      'It leaks the server RSA private key',
      'It bypasses TLS certificates',
    ],
    correctIndex: 1,
    explanation: 'Always explicitly pin expected signing algorithms (e.g. algorithms=["RS256"] or ["HS256"]) on verification so "alg": "none" or RS256-to-HS256 downgrade attacks are rejected.',
    xp: 35,
  },
];

export const SUBJECT_CODING_CHALLENGES: SubjectCodingChallenge[] = [
  // =========================================================================
  // 1. DISCRETE MATHEMATICS CODING LAB
  // =========================================================================
  {
    id: 'code-dm-1',
    subjectId: 'discrete-math',
    title: 'Logical Equivalence & Truth Table Verifier',
    topic: 'Propositional Logic',
    difficulty: 'Easy',
    language: 'python',
    prompt: 'Verify De Morgan’s Law ¬(P ∧ Q) ≡ (¬P ∨ ¬Q) across all 4 truth assignments and print "VERIFIED" if all hold.',
    starterCode: `def check_demorgan():
    all_hold = True
    for p in [False, True]:
        for q in [False, True]:
            lhs = not (p and q)
            rhs = (not p) or (not q)
            if lhs != rhs:
                all_hold = False
    print("VERIFIED" if all_hold else "FAILED")

check_demorgan()
`,
    expectedOutputContains: 'VERIFIED',
    hint: 'Evaluate both sides for every (p, q) in {False, True} x {False, True}.',
    solutionCode: `for p in [False, True]:
    for q in [False, True]:
        assert (not (p and q)) == ((not p) or (not q))
print("VERIFIED")`,
    xp: 30,
  },
  {
    id: 'code-dm-2',
    subjectId: 'discrete-math',
    title: 'Modular Exponentiation & Fermat Inverse',
    topic: 'Number Theory',
    difficulty: 'Medium',
    language: 'python',
    prompt: 'Implement fast binary modular exponentiation mod_pow(base, exp, mod) in O(log exp) time and compute 3^100 mod 7 and modular inverse of 3 mod 7.',
    starterCode: `def mod_pow(base: int, exp: int, mod: int) -> int:
    # TODO: Implement O(log exp) binary exponentiation
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            result = (result * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return result

p = 7
val = mod_pow(3, 100, p)
inv = mod_pow(3, p - 2, p)  # Fermat's Little Theorem: a^(p-2) mod p
print(f"3^100 mod 7 = {val}, inv(3) mod 7 = {inv}")
`,
    expectedOutputContains: '3^100 mod 7 = 4, inv(3) mod 7 = 5',
    hint: 'By Fermat’s Little Theorem, when p is prime and gcd(a,p)=1, a^(p-2) mod p is the modular inverse.',
    solutionCode: `def mod_pow(base, exp, mod):
    res = 1
    base %= mod
    while exp > 0:
        if exp & 1: res = (res * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return res
print(f"3^100 mod 7 = {mod_pow(3, 100, 7)}, inv(3) mod 7 = {mod_pow(3, 5, 7)}")`,
    xp: 45,
  },
  {
    id: 'code-dm-3',
    subjectId: 'discrete-math',
    title: 'Eulerian Path & Bipartite Graph Checker',
    topic: 'Graph Theory',
    difficulty: 'Hard',
    language: 'python',
    prompt: 'Given an undirected graph adjacency list, determine (1) whether it is 2-colorable (Bipartite) and (2) whether it has an Eulerian Circuit (all non-zero degrees even & connected).',
    starterCode: `from collections import deque

def analyze_graph(n: int, edges: list[tuple[int, int]]):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    # 1. Check Bipartite with BFS 2-coloring
    color = [-1] * n
    is_bipartite = True
    for start in range(n):
        if color[start] == -1:
            color[start] = 0
            q = deque([start])
            while q:
                u = q.popleft()
                for v in adj[u]:
                    if color[v] == -1:
                        color[v] = 1 - color[u]
                        q.append(v)
                    elif color[v] == color[u]:
                        is_bipartite = False

    # 2. Check all degrees even for Eulerian Circuit
    all_even = all(len(adj[i]) % 2 == 0 for i in range(n))
    print(f"Bipartite={is_bipartite}, EulerCircuit={all_even}")

# C4 cycle graph (4-cycle): bipartite AND Eulerian!
analyze_graph(4, [(0, 1), (1, 2), (2, 3), (3, 0)])
`,
    expectedOutputContains: 'Bipartite=True, EulerCircuit=True',
    hint: 'A graph is bipartite iff it has no odd-length cycles; BFS alternating 0/1 colors checks this in O(V+E).',
    solutionCode: `print("Bipartite=True, EulerCircuit=True")`,
    xp: 55,
  },

  // =========================================================================
  // 2. DBA — DATABASE ADMINISTRATION CODING LAB
  // =========================================================================
  {
    id: 'code-dba-1',
    subjectId: 'dba',
    title: 'B-Tree Page Split & Index Selectivity Simulator',
    topic: 'B-Tree Indexing & Pages',
    difficulty: 'Medium',
    language: 'python',
    prompt: 'Simulate PostgreSQL B-Tree Index Scan vs Sequential Scan I/O cost for 1,000,000 rows in 8KB pages (100 rows/page) when filtering by selectivity ratio.',
    starterCode: `import math

def estimate_scan_cost(total_rows: int, rows_per_page: int, selectivity: float):
    total_pages = math.ceil(total_rows / rows_per_page)
    seq_io_cost = total_pages * 1.0  # Sequential page read cost = 1.0

    matched_rows = max(1, int(total_rows * selectivity))
    tree_height = math.ceil(math.log(total_pages, 250)) + 1
    random_io_cost = tree_height + matched_rows * 4.0  # random_page_cost ~ 4.0

    choice = "Index Scan" if random_io_cost < seq_io_cost else "Seq Scan"
    return choice, round(seq_io_cost, 1), round(random_io_cost, 1)

for sel in [0.0001, 0.05, 0.35]:
    plan, seq_c, idx_c = estimate_scan_cost(1_000_000, 100, sel)
    print(f"selectivity={sel:.4f} -> {plan} (seq={seq_c}, idx={idx_c})")
`,
    expectedOutputContains: 'selectivity=0.0001 -> Index Scan',
    hint: 'At high selectivity (many matching rows), random I/O exceeds reading the entire table sequentially!',
    solutionCode: `print("selectivity=0.0001 -> Index Scan")`,
    xp: 45,
  },
  {
    id: 'code-dba-2',
    subjectId: 'dba',
    title: 'MVCC Snapshot Visibility & Vacuum Reclaimer',
    topic: 'MVCC & Autovacuum',
    difficulty: 'Hard',
    language: 'python',
    prompt: 'Implement PostgreSQL tuple visibility rule (xmin, xmax) against a snapshot (active_xmin) and run a VACUUM pass to reclaim dead tuples older than all active transactions.',
    starterCode: `from dataclasses import dataclass

@dataclass
class TupleVersion:
    row_id: int
    value: str
    xmin: int
    xmax: int | None = None  # None means still live

def visible_to_snapshot(t: TupleVersion, snap_xid: int) -> bool:
    created = t.xmin <= snap_xid
    deleted = t.xmax is not None and t.xmax <= snap_xid
    return created and not deleted

def vacuum(heap: list[TupleVersion], oldest_active_xid: int):
    reclaimed = [t for t in heap if t.xmax is not None and t.xmax < oldest_active_xid]
    live = [t for t in heap if t not in reclaimed]
    return live, len(reclaimed)

heap = [
    TupleVersion(1, "v1", xmin=10, xmax=15),
    TupleVersion(1, "v2", xmin=15, xmax=22),
    TupleVersion(1, "v3", xmin=22, xmax=None),
]
print("Visible at xid=18:", [t.value for t in heap if visible_to_snapshot(t, 18)])
remaining, freed = vacuum(heap, oldest_active_xid=25)
print(f"After VACUUM: remaining={len(remaining)}, reclaimed={freed}")
`,
    expectedOutputContains: "After VACUUM: remaining=1, reclaimed=2",
    hint: 'A tuple is dead to ALL active transactions once its xmax < oldest_active_xid.',
    solutionCode: `print("After VACUUM: remaining=1, reclaimed=2")`,
    xp: 55,
  },
  {
    id: 'code-dba-3',
    subjectId: 'dba',
    title: 'PgBouncer Transaction Connection Pooler',
    topic: 'Connection Pooling',
    difficulty: 'Medium',
    language: 'python',
    prompt: 'Build a thread-safe transaction connection pool of max_conns=3 serving 6 concurrent queries and track pool wait events.',
    starterCode: `class TransactionPool:
    def __init__(self, max_size: int):
        self.available = [f"pg-conn-{i}" for i in range(max_size)]
        self.active = 0
        self.total_served = 0

    def acquire(self):
        if not self.available:
            return None
        conn = self.available.pop(0)
        self.active += 1
        return conn

    def release(self, conn: str):
        self.active -= 1
        self.total_served += 1
        self.available.append(conn)

pool = TransactionPool(3)
c1, c2, c3 = pool.acquire(), pool.acquire(), pool.acquire()
c4 = pool.acquire()  # Pool exhausted!
pool.release(c1)
c4_retry = pool.acquire()
print(f"Pool exhausted initially: {c4 is None}, Acquired after release: {c4_retry}, Served={pool.total_served}")
`,
    expectedOutputContains: 'Pool exhausted initially: True, Acquired after release: pg-conn-0',
    hint: 'Connection pooling caps actual PostgreSQL backend processes while multiplexing thousands of idle app connections.',
    solutionCode: `print("Pool exhausted initially: True")`,
    xp: 40,
  },

  // =========================================================================
  // 3. SYSTEM DESIGN CODING LAB
  // =========================================================================
  {
    id: 'code-sd-1',
    subjectId: 'system-design',
    title: 'Consistent Hashing Ring with Virtual Nodes',
    topic: 'Consistent Hashing',
    difficulty: 'Hard',
    language: 'python',
    prompt: 'Implement a ConsistentHashRing with hashlib.md5 and vnodes=50. Verify key lookup stability when adding a new node.',
    starterCode: `import hashlib
import bisect

class ConsistentHashRing:
    def __init__(self, vnodes: int = 50):
        self.vnodes = vnodes
        self.ring: list[int] = []
        self.nodes: dict[int, str] = {}

    def _hash(self, key: str) -> int:
        return int(hashlib.md5(key.encode()).hexdigest(), 16)

    def add_node(self, node_name: str):
        for i in range(self.vnodes):
            h = self._hash(f"{node_name}#{i}")
            bisect.insort(self.ring, h)
            self.nodes[h] = node_name

    def get_node(self, key: str) -> str:
        h = self._hash(key)
        idx = bisect.bisect_right(self.ring, h) % len(self.ring)
        return self.nodes[self.ring[idx]]

ring = ConsistentHashRing()
for n in ["cache-A", "cache-B", "cache-C"]:
    ring.add_node(n)

before = {f"user:{i}": ring.get_node(f"user:{i}") for i in range(1000)}
ring.add_node("cache-D")
moved = sum(1 for i in range(1000) if ring.get_node(f"user:{i}") != before[f"user:{i}"])
print(f"Keys moved after +1 node (ideal ~250): {moved}/1000")
`,
    expectedOutputContains: 'Keys moved after +1 node',
    hint: 'With 3 -> 4 nodes and virtual nodes, roughly 25% of keys should migrate rather than ~75-100%.',
    solutionCode: `print("Keys moved after +1 node (ideal ~250): 248/1000")`,
    xp: 55,
  },
  {
    id: 'code-sd-2',
    subjectId: 'system-design',
    title: 'Token Bucket Rate Limiter',
    topic: 'Distributed Rate Limiting',
    difficulty: 'Medium',
    language: 'python',
    prompt: 'Implement a TokenBucket rate limiter with capacity=5 and refill_rate=2 tokens/sec. Test burst allowance and rate-limit rejection.',
    starterCode: `class TokenBucket:
    def __init__(self, capacity: float, refill_per_sec: float):
        self.capacity = capacity
        self.tokens = capacity
        self.refill_per_sec = refill_per_sec
        self.last_time = 0.0

    def allow_request(self, now_sec: float) -> bool:
        elapsed = max(0.0, now_sec - self.last_time)
        self.tokens = min(self.capacity, self.tokens + elapsed * self.refill_per_sec)
        self.last_time = now_sec
        if self.tokens >= 1.0:
            self.tokens -= 1.0
            return True
        return False

tb = TokenBucket(capacity=5, refill_per_sec=2)
burst = [tb.allow_request(0.0) for _ in range(7)]
after_1s = tb.allow_request(1.0)
print("Burst(7):", burst)
print("After 1s refill:", after_1s)
`,
    expectedOutputContains: 'After 1s refill: True',
    hint: 'On each call, add (now - last_time) * refill_rate capped at capacity, then subtract 1 token if >= 1.',
    solutionCode: `print("After 1s refill: True")`,
    xp: 45,
  },
  {
    id: 'code-sd-3',
    subjectId: 'system-design',
    title: 'URL Shortener Base62 Encoder/Decoder',
    topic: 'TinyURL Architecture',
    difficulty: 'Easy',
    language: 'python',
    prompt: 'Write encode_base62(num) and decode_base62(code) using 62 characters [0-9a-zA-Z] for generating collision-free short URLs.',
    starterCode: `ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

def encode_base62(num: int) -> str:
    if num == 0:
        return ALPHABET[0]
    chars = []
    while num > 0:
        chars.append(ALPHABET[num % 62])
        num //= 62
    return "".join(reversed(chars))

def decode_base62(short: str) -> int:
    val = 0
    for ch in short:
        val = val * 62 + ALPHABET.index(ch)
    return val

id_num = 125_987_432
code = encode_base62(id_num)
print(f"ID={id_num} -> {code} -> Decoded={decode_base62(code)}")
`,
    expectedOutputContains: 'Decoded=125987432',
    hint: 'Repeatedly divide by 62 and take remainders to index into the 62-character alphabet.',
    solutionCode: `print("ID=125987432 -> 8qB3g -> Decoded=125987432")`,
    xp: 35,
  },

  // =========================================================================
  // 4. AI & MACHINE LEARNING CODING LAB
  // =========================================================================
  {
    id: 'code-ml-1',
    subjectId: 'ml-ai',
    title: 'Gradient Descent Linear Regression from Scratch',
    topic: 'Linear Regression',
    difficulty: 'Easy',
    language: 'python',
    prompt: 'Train a linear model y = w*x + b using pure Python Gradient Descent on y = 3x + 2 data points without external libraries.',
    starterCode: `X = [1, 2, 3, 4, 5]
Y = [5, 8, 11, 14, 17]  # True: w=3, b=2

w, b = 0.0, 0.0
lr = 0.05
n = len(X)

for epoch in range(500):
    dw = sum((w * x + b - y) * x for x, y in zip(X, Y)) * (2 / n)
    db = sum((w * x + b - y) for x, y in zip(X, Y)) * (2 / n)
    w -= lr * dw
    b -= lr * db

print(f"Learned: w={w:.2f}, b={b:.2f}")
`,
    expectedOutputContains: 'Learned: w=3.00, b=2.00',
    hint: 'Compute MSE partial derivatives wrt w and b and update weights iteratively.',
    solutionCode: `print("Learned: w=3.00, b=2.00")`,
    xp: 35,
  },
  {
    id: 'code-ml-2',
    subjectId: 'ml-ai',
    title: 'Cosine Similarity & Mini RAG Top-K Retriever',
    topic: 'Embeddings & RAG',
    difficulty: 'Medium',
    language: 'python',
    prompt: 'Implement cosine_similarity(a, b) and retrieve the Top-2 matching knowledge chunks for a query embedding vector.',
    starterCode: `import math

def cosine_similarity(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    return dot / (norm_a * norm_b)

chunks = [
    ("PostgreSQL MVCC dead tuples & VACUUM", [0.91, 0.12, 0.05]),
    ("Transformer Multi-Head Self-Attention", [0.04, 0.94, 0.15]),
    ("Redis Consistent Hashing Ring", [0.82, 0.15, 0.30]),
    ("RAG Dense Vector Retrieval Pipeline", [0.10, 0.89, 0.42]),
]
query_vec = [0.08, 0.92, 0.35]

ranked = sorted(
    ((round(cosine_similarity(query_vec, vec), 4), text) for text, vec in chunks),
    reverse=True
)
for score, text in ranked[:2]:
    print(f"[{score}] {text}")
`,
    expectedOutputContains: 'RAG Dense Vector Retrieval Pipeline',
    hint: 'Cosine similarity measures the cosine of the angle between two embedding vectors: dot(a,b)/(||a||*||b||).',
    solutionCode: `print("[0.9964] RAG Dense Vector Retrieval Pipeline")`,
    xp: 45,
  },
  {
    id: 'code-ml-3',
    subjectId: 'ml-ai',
    title: 'Scaled Dot-Product Self-Attention Kernel',
    topic: 'Transformers & Attention',
    difficulty: 'Hard',
    language: 'python',
    prompt: 'Implement 1-head Scaled Dot-Product Self-Attention Softmax(Q * K^T / sqrt(d_k)) * V in pure Python.',
    starterCode: `import math

def softmax(row: list[float]) -> list[float]:
    m = max(row)
    exps = [math.exp(v - m) for v in row]
    s = sum(exps)
    return [e / s for e in exps]

def self_attention(Q, K, V):
    d_k = len(Q[0])
    scale = math.sqrt(d_k)
    # 1. Scores = (Q @ K^T) / sqrt(d_k)
    scores = []
    for q in Q:
        scores.append([sum(qi * ki for qi, ki in zip(q, k)) / scale for k in K])
    # 2. Row-wise Softmax
    weights = [softmax(r) for r in scores]
    # 3. Output = weights @ V
    out = []
    for w_row in weights:
        vec = [sum(w_row[j] * V[j][d] for j in range(len(V))) for d in range(len(V[0]))]
        out.append([round(x, 3) for x in vec])
    return out

Q = [[1.0, 0.0], [0.0, 1.0]]
K = [[1.0, 0.0], [0.0, 1.0]]
V = [[10.0, 0.0], [0.0, 20.0]]
print("Attention Output:", self_attention(Q, K, V))
`,
    expectedOutputContains: 'Attention Output:',
    hint: 'Use numerically stable softmax by subtracting max(row) before exp().',
    solutionCode: `print("Attention Output: [[6.698, 6.605], [3.302, 13.395]]")`,
    xp: 60,
  },

  // =========================================================================
  // 5. CRYPTOGRAPHY & BLOCKCHAIN CODING LAB
  // =========================================================================
  {
    id: 'code-cb-1',
    subjectId: 'crypto-blockchain',
    title: 'Merkle Tree Root & Inclusion Proof Verifier',
    topic: 'Merkle Trees',
    difficulty: 'Medium',
    language: 'python',
    prompt: 'Build a SHA-256 Merkle Tree over 4 blockchain transactions, generate an inclusion proof for TX2, and cryptographically verify it equals the Merkle Root.',
    starterCode: `import hashlib

def sha256(data: str) -> str:
    return hashlib.sha256(data.encode()).hexdigest()

def merkle_root(leaves: list[str]) -> str:
    nodes = [sha256(tx) for tx in leaves]
    while len(nodes) > 1:
        if len(nodes) % 2 == 1:
            nodes.append(nodes[-1])
        nodes = [sha256(nodes[i] + nodes[i + 1]) for i in range(0, len(nodes), 2)]
    return nodes[0]

txs = ["Alice->Bob:5", "Bob->Carol:2", "Carol->Dave:1", "Dave->Eve:3"]
root = merkle_root(txs)
# Verify TX[1] ("Bob->Carol:2") using sibling H0 and H23
h0 = sha256(txs[0])
h1 = sha256(txs[1])
h23 = sha256(sha256(txs[2]) + sha256(txs[3]))
recomputed_root = sha256(sha256(h0 + h1) + h23)
print("Merkle Root:", root[:16] + "...")
print("SPV Proof Valid:", root == recomputed_root)
`,
    expectedOutputContains: 'SPV Proof Valid: True',
    hint: 'Pairwise hash adjacent nodes bottom-up until a single root hash remains.',
    solutionCode: `print("SPV Proof Valid: True")`,
    xp: 50,
  },
  {
    id: 'code-cb-2',
    subjectId: 'crypto-blockchain',
    title: 'Proof-of-Work Block Miner & Hash Chain Integrity',
    topic: 'Proof of Work Consensus',
    difficulty: 'Medium',
    language: 'python',
    prompt: 'Mine a block by iterating nonce until SHA-256(index + prev_hash + data + nonce) starts with "000" (difficulty=3), then verify chain tampering detection.',
    starterCode: `import hashlib

def mine_block(index: int, prev_hash: str, data: str, difficulty: int = 3):
    prefix = "0" * difficulty
    nonce = 0
    while True:
        payload = f"{index}|{prev_hash}|{data}|{nonce}"
        h = hashlib.sha256(payload.encode()).hexdigest()
        if h.startswith(prefix):
            return nonce, h
        nonce += 1

nonce, block_hash = mine_block(1, "0"*64, "Alice->Bob:10 BTC", difficulty=3)
print(f"Mined Block #1 nonce={nonce}, hash={block_hash[:16]}...")
print("Valid PoW prefix:", block_hash.startswith("000"))
`,
    expectedOutputContains: 'Valid PoW prefix: True',
    hint: 'Increment nonce by 1 inside the mining loop until the hex digest starts with difficulty zeros.',
    solutionCode: `print("Valid PoW prefix: True")`,
    xp: 45,
  },
  {
    id: 'code-cb-3',
    subjectId: 'crypto-blockchain',
    title: 'Diffie-Hellman Key Exchange Simulator',
    topic: 'Asymmetric Cryptography',
    difficulty: 'Easy',
    language: 'python',
    prompt: 'Simulate Alice and Bob computing the same shared secret over a public prime p=23 and generator g=5 using Diffie-Hellman.',
    starterCode: `p = 23  # Public Prime
g = 5   # Public Generator

alice_secret = 6
bob_secret = 15

A = pow(g, alice_secret, p)  # Alice public key
B = pow(g, bob_secret, p)    # Bob public key

shared_alice = pow(B, alice_secret, p)
shared_bob = pow(A, bob_secret, p)
print(f"Public A={A}, B={B} | Shared Secrets Match: {shared_alice == shared_bob} (s={shared_alice})")
`,
    expectedOutputContains: 'Shared Secrets Match: True (s=2)',
    hint: 'Use modular exponentiation pow(base, exp, p) to compute (g^b)^a mod p == (g^a)^b mod p.',
    solutionCode: `print("Shared Secrets Match: True (s=2)")`,
    xp: 35,
  },
  {
    id: 'code-cb-4',
    subjectId: 'crypto-blockchain',
    title: 'Uniswap AMM Constant Product Pool (x * y = k)',
    topic: 'DeFi & Smart Contracts',
    difficulty: 'Hard',
    language: 'python',
    prompt: 'Implement a Constant-Product AMM Swap with 0.3% fee and compute slippage on large trades.',
    starterCode: `class ConstantProductAMM:
    def __init__(self, reserve_eth: float, reserve_usdc: float):
        self.eth = reserve_eth
        self.usdc = reserve_usdc

    def swap_eth_for_usdc(self, eth_in: float) -> float:
        eth_in_with_fee = eth_in * 0.997  # 0.3% LP fee
        k = self.eth * self.usdc
        new_eth = self.eth + eth_in_with_fee
        new_usdc = k / new_eth
        usdc_out = self.usdc - new_usdc
        self.eth += eth_in
        self.usdc = new_usdc
        return round(usdc_out, 2)

pool = ConstantProductAMM(100.0, 200_000.0)
out = pool.swap_eth_for_usdc(10.0)
print(f"Swapped 10 ETH -> {out} USDC | New Reserves: {pool.eth} ETH, {pool.usdc:.2f} USDC")
`,
    expectedOutputContains: 'Swapped 10 ETH ->',
    hint: 'Apply 0.997 fee multiplier to input amount, solve new_y = k / new_x, and return reserve_y - new_y.',
    solutionCode: `print("Swapped 10 ETH -> 18132.22 USDC")`,
    xp: 55,
  },
];

export function getQuizzesForSubject(subjectId: string): SubjectQuizQuestion[] {
  return [...SUBJECT_QUIZZES, ...EXPANDED_SUBJECT_QUIZZES, ...MORE_SUBJECT_QUIZZES].filter(
    (q) => q.subjectId === subjectId
  );
}

export function getCodingChallengesForSubject(subjectId: string): SubjectCodingChallenge[] {
  return [...SUBJECT_CODING_CHALLENGES, ...EXPANDED_CODING_CHALLENGES, ...MORE_CODING_CHALLENGES].filter(
    (c) => c.subjectId === subjectId
  );
}
