/**
 * The single source for every text, link and image path on the site.
 *
 * How it works
 * - A field set to `undefined` is missing. Whatever would show it is hidden.
 * - Every missing detail is marked with TODO. `npm run check:data` lists them all,
 *   and also reports image or PDF paths that do not exist in public/.
 * - Paths start at public/: the file public/resume/resume.pdf is "/resume/resume.pdf".
 * - A proof can be an image or a PDF. Both open in the full-screen viewer.
 */

export interface MediaAsset {
  /** Path under public/, starting with "/". Images or .pdf files. */
  src: string;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
  caption?: string;
  /** Width divided by height, for example 1440 / 900. Lets a project page show the picture without any border or crop. */
  ratio?: number;
}

export const projectCategories = ["AI/ML", "Data Engineering", "Full Stack", "Libraries"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export interface Metric {
  value: string;
  label: string;
}

export interface Decision {
  choice: string;
  reason: string;
}

/** A silent screen recording. */
export interface VideoAsset {
  /** Path under public/, an .mp4 file. */
  src: string;
  /** Picture shown before the video starts. */
  poster: string;
  /** What happens in the video. Not shown on the page, only read out by screen readers. */
  description: string;
  /** Width and height of the picture. */
  aspect: "16 / 9" | "16 / 10";
}

export interface TechGroup {
  area: string;
  items: string[];
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  /** One or two sentences for the card and the top of the detail page. */
  summary: string;
  /** Short tags for the card. The full list is in `stack`. */
  tags: string[];
  /** The figure shown on the card. */
  headlineMetric?: Metric;
  github?: string;
  demo?: string;
  /** Shown when there is no public demo, for example "Runs locally". */
  availability?: string;
  otherLinks?: ExternalLink[];
  /** Picture on the project card, always shown whole. `background` fills the space beside it. */
  cover?: MediaAsset & { background?: string };
  video?: VideoAsset;
  /** Pictures at the top of the page. Leave empty when there is a video. */
  gallery: MediaAsset[];
  /** Diagram shown with the tech stack. */
  architecture?: MediaAsset;
  problem: string;
  /** What was done, one item per piece of work. */
  work: string[];
  decisions: Decision[];
  whyItMattered: string;
  metrics: Metric[];
  /** How the numbers were measured and where they stop being true. */
  metricsNote?: string;
  stack: TechGroup[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organisation?: string;
  period?: string;
  summary?: string;
  points: string[];
  tags: string[];
  /** Work samples, offer letters, certificates. */
  proofs: MediaAsset[];
  /** "tall" shows a poster in full beside the text. Best with one picture. */
  proofLayout?: "tall";
}

export interface Achievement {
  title: string;
  description?: string;
  date?: string;
  link?: ExternalLink;
  proof?: MediaAsset;
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  link?: ExternalLink;
  proofs: MediaAsset[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  qualification: string;
  location?: string;
  period?: string;
  score?: string;
}

export interface PortfolioData {
  site: { url?: string; description: string };
  person: {
    name: string;
    initials: string;
    title: string;
    headline: string;
    /** When and for what kind of role, shown at the top of the page. */
    availability?: string;
    intro: string;
    portrait?: MediaAsset;
  };
  about: { paragraphs: string[] };
  contact: {
    invitation: string;
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
    leetcode?: string;
  };
  /** Path under public/ and the file name used when it is downloaded. */
  resume?: { src: string; fileName: string };
  projects: Project[];
  experience: ExperienceItem[];
  achievements: Achievement[];
  certifications: Certification[];
  skills: SkillGroup[];
  education: EducationItem[];
}

export const portfolioData: PortfolioData = {
  site: {
    url: undefined, // Only needed for a custom domain, for example "https://example.com". On Vercel the address is found automatically.
    description:
      "Portfolio of Meghana G, data and AI/ML engineer: data pipelines, data quality, AI agents and medical image segmentation.",
  },

  person: {
    name: "Meghana G",
    initials: "MG",
    title: "Data and AI/ML Engineer",
    headline: "From raw data to working AI",
    availability: "Graduating May 2027. Open to internships and full-time roles.",
    intro:
      "Data pipelines that can be trusted, and AI that shows its evidence.",
    portrait: undefined, // Left out on purpose. To add a photo: { src: "/images/profile/portrait.webp", alt: "Meghana G" }
  },

  about: {
    paragraphs: [
      "I work on data and AI: preparing the data, building the pipelines and models, and turning the results into something people can use.",
      "Most of my work is in Python, Java and SQL. So far I have built a data testing pipeline, an agent that explains errors in logs, a hospital booking app and a small Python library. My research focus is healthcare technology.",
      "I like to understand a problem before I start, so I ask questions early. I try to have a reason for each decision, and when something breaks, I look for the real cause and check the small details.",
      "Reviewing the work of others taught me to give clear feedback, and to be open to it myself.",
    ],
  },

  contact: {
    invitation: "Open to internships and full-time roles in data engineering and AI/ML.",
    email: "meghanag450@gmail.com",
    phone: "+91 97394 39905",
    linkedin: "https://www.linkedin.com/in/meghana-g16",
    github: "https://github.com/meghanag-16",
    leetcode: undefined, // Left out on purpose. A profile address here is shown under Contact and Education.
  },

  resume: { src: "/resume/Meghana_G_Resume.pdf", fileName: "Meghana_G_Resume.pdf" },

  projects: [
    {
      slug: "emberwatch",
      title: "Emberwatch",
      categories: ["AI/ML", "Data Engineering"],
      summary:
        "An AIOps agent that reads logs, finds what broke and explains the likely cause, with the log lines that prove it.",
      tags: ["LangGraph", "MCP", "FastAPI", "PostgreSQL", "dbt", "Docker"],
      headlineMetric: { value: "0.78 F1", label: "with no labels, against 0.60 for a trained random forest" },
      github: "https://github.com/meghanag-16/log-agent",
      demo: undefined,
      availability: "Runs locally with one command",
      cover: {
        src: "/images/projects/emberwatch/incident-overview.webp",
        background: "#0b161d",
        alt: "Emberwatch dashboard: 16,001 error lines reduced to 46 incidents",
      },
      video: {
        src: "/videos/emberwatch-demo.mp4",
        poster: "/images/projects/emberwatch/video-poster.webp",
        description:
          "Screen recording of Emberwatch. It reads 29,901 lines of a supercomputer log and groups the errors into 46 incidents. The agent runs its checks on the first one and writes a report with the likely cause, followed by the evidence, the list of incidents and the accuracy scores.",
        aspect: "16 / 9",
      },
      gallery: [],
      problem:
        "A failure rarely shows up in one place. A stopped database appears as refused connections in the application and as 502 errors in the web server, buried in thousands of normal lines. Someone has to join those traces by hand before the repair can start.",
      work: [
        "I built the pipeline that parses logs of any format, masks secrets, groups lines into patterns and ranks incidents from critical to low.",
        "I built a LangGraph agent that investigates each incident through read-only checks served over MCP: what changed, what came just before, what the runbooks say and whether it happened earlier.",
        "I added a validation step that rejects a report when it cites a check that was never run.",
        "I loaded and parsed two public logs into PostgreSQL and modelled them with dbt.",
        "I put it behind a Streamlit dashboard, a FastAPI service and a command line tool that can follow a file, a program or a Kubernetes namespace.",
        "I wrote the evaluation suite and the load tests that measure accuracy and speed.",
      ],
      decisions: [
        {
          choice: "Incident rules instead of a trained detector",
          reason:
            "Rules work on a new log straight away, with no training and no labels. On the BGL log they also scored higher than a random forest trained on labelled data.",
        },
        {
          choice: "Mask first, and give the agent read-only tools",
          reason:
            "Models only ever see masked text, instructions hidden in logs are withheld, and the agent can never change the system it is looking at.",
        },
        {
          choice: "No report without evidence",
          reason: "A confident but wrong cause wastes repair time, so every claim has to point at a check that was really run.",
        },
        {
          choice: "Work without a paid model",
          reason:
            "It uses free cloud tiers, falls back to a local model, and still reports the incident by rules when no model answers.",
        },
      ],
      whyItMattered:
        "In the bundled extract of a supercomputer log, 16,001 error lines become 46 incidents to look at. Each one can be opened as a report with a likely cause, a confidence level and the evidence, so an engineer checks a claim instead of reading the whole log.",
      metrics: [
        { value: "0.78 F1", label: "finding incidents on BGL, against 0.60 for a trained random forest" },
        { value: "0.83 of 1", label: "for naming the known cause, over 9 incidents" },
        { value: "98%", label: "of the minutes with a real operator alert were reported" },
        { value: "4.7 million", label: "log lines in the BGL dataset, and 11.2 million in HDFS" },
        { value: "20,000", label: "lines read per second on a laptop, approximately" },
        { value: "50 ms", label: "median answer of the API with 50 people using it at once" },
        { value: "98%", label: "of 41 queries had the right runbook in the first three hits" },
        { value: "0.96 of 1", label: "of claims backed by evidence, over 9 incidents" },
      ],
      metricsNote:
        "Detection scores are for the newest 20% of each log. The limits of the rules were chosen with the whole BGL log in view; chosen on the oldest 80% only, they reach F1 0.82 on the rest. About one in three reported minutes had no operator alert. The 9 incidents were also used to improve the agent, so new ones can score lower.",
      stack: [
        { area: "Agent", items: ["LangGraph", "MCP", "Pydantic"] },
        { area: "Models", items: ["Groq", "Gemini", "OpenRouter", "Ollama"] },
        { area: "Detection and masking", items: ["Drain3", "scikit-learn", "Presidio", "spaCy"] },
        { area: "Data", items: ["PostgreSQL", "pgvector", "dbt"] },
        { area: "Interface", items: ["FastAPI", "Streamlit"] },
        { area: "Quality and tracing", items: ["pytest", "DeepEval", "Locust", "OpenTelemetry", "Langfuse"] },
        { area: "Infrastructure", items: ["Docker", "Kubernetes", "GitHub Actions"] },
      ],
    },
    {
      slug: "mediqueue",
      title: "MediQueue",
      categories: ["Full Stack"],
      summary:
        "A hospital web app for booking appointments, running a live queue per doctor, and keeping prescriptions, reports and bills together.",
      tags: ["Spring Boot", "React", "MySQL", "JWT", "Docker"],
      headlineMetric: { value: "29 s to 0.12 s", label: "for the slowest request after load testing" },
      github: "https://github.com/meghanag-16/online-appointment-and-queue-management-system",
      demo: "https://mediqueue-web-nkai.onrender.com",
      cover: {
        src: "/images/projects/mediqueue/queue.webp",
        background: "#f7f7f7",
        alt: "MediQueue doctor's queue with an urgent patient in first place",
      },
      video: {
        src: "/videos/mediqueue-demo.mp4",
        poster: "/images/projects/mediqueue/video-poster.webp",
        description:
          "Screen recording of MediQueue with sample patients. A patient books a slot, the front desk sees the day, and the doctor starts a visit, finishes it and calls the next patient while the queue moves up.",
        aspect: "16 / 10",
      },
      gallery: [],
      architecture: {
        src: "/images/projects/mediqueue/architecture.webp",
        ratio: 1440 / 960,
        alt: "Architecture diagram: five user roles reach a React site, which calls a Spring Boot API backed by MySQL, with GitHub Actions testing changes before Render deploys them",
        caption: "Architecture and delivery pipeline",
      },
      problem:
        "Booking, the waiting line, prescriptions, lab reports, bills and complaints are separate jobs handled by different people. Staff lose track of who is next, and two people can end up asking for the same slot.",
      work: [
        "I built the REST API in Spring Boot and the React interface for patients, doctors, lab technicians, receptionists and administrators.",
        "I implemented slot generation, booking, cancelling and rescheduling, the live queue, billing, prescriptions, lab report uploads, complaints and an audit log.",
        "I secured it with JWT sign-in, role checks and ownership checks, so patients see only their own data and doctors only their own patients.",
        "I load tested it, then cut the slowest request from 29 seconds to 0.12 by reducing its database queries from 65,316 to 17.",
        "I fixed a race condition that gave two patients the same place in the queue.",
        "I added a help chatbot that answers how-to questions and account questions within the access of each role.",
        "I set up the delivery pipeline: linting, tests on MySQL, a coverage gate, Docker builds and Cypress runs, then deployment on Render.",
      ],
      decisions: [
        {
          choice: "Lock the slot row while booking",
          reason:
            "Two people booking the same slot at the same moment are handled one after the other, and the second one sees that it is taken.",
        },
        {
          choice: "Appointment events with observers",
          reason:
            "The queue, billing, notifications and audit log each react to a change on their own, so the booking code does not have to know about them.",
        },
        {
          choice: "One pricing rule per class",
          reason: "Standard, follow-up and emergency rates follow the Strategy pattern, so a rate can change without touching the billing flow.",
        },
        {
          choice: "Flyway migrations for the schema",
          reason: "The backend creates and upgrades its own tables, so every environment starts from the same database.",
        },
      ],
      whyItMattered:
        "Patients, doctors and staff work from the same records. A cancelled visit updates the queue, the bill and the notifications together, urgent cases move ahead by rule, and patients get a confirmation and a reminder for each visit.",
      metrics: [
        { value: "29 s to 0.12 s", label: "for the slowest request, with 65,316 database queries cut to 17" },
        { value: "150 ms", label: "or less for 95% of requests with 200 simulated users, with no errors" },
        { value: "100", label: "simultaneous bookings, each with its own place in the queue" },
        { value: "71", label: "REST endpoints in the Spring Boot API" },
        { value: "5", label: "roles, each with its own portal and permissions" },
        { value: "70%", label: "line coverage of the business logic, required by CI" },
      ],
      metricsNote:
        "Load tests ran with k6 on one laptop that also ran the app and the database. With 500 users there were still no errors, but 95% of requests took up to 2.1 seconds. The coverage figure is the minimum the pipeline accepts, not a measured result.",
      stack: [
        { area: "Backend", items: ["Java 17", "Spring Boot 3.5", "Spring Security", "JWT", "Flyway", "Maven"] },
        { area: "Database", items: ["MySQL 8"] },
        { area: "Frontend", items: ["React 18", "Vite", "React Router", "Axios"] },
        { area: "Testing", items: ["JUnit 5", "Mockito", "JaCoCo", "Jest", "React Testing Library", "Cypress", "k6"] },
        { area: "Delivery", items: ["Docker Compose", "Nginx", "GitHub Actions", "GHCR", "Render"] },
      ],
    },
    {
      slug: "datatests-llm",
      title: "datatests-llm",
      categories: ["Data Engineering", "AI/ML"],
      summary:
        "Generates dbt data tests with an LLM, damages copies of the data on purpose, and keeps only the tests that catch something.",
      tags: ["dbt", "DuckDB", "Airflow", "Gemini", "Python"],
      headlineMetric: { value: "58 to 18", label: "tests, with no loss across 188 damaged databases" },
      github: "https://github.com/meghanag-16/datatests-llm",
      demo: undefined,
      availability: "Runs locally",
      otherLinks: [{ label: "Original paper", href: "https://arxiv.org/abs/2605.20500" }],
      cover: {
        src: "/images/projects/datatests-llm/chart-reproduction.webp",
        background: "#ffffff",
        alt: "Bar chart: manual tests catch 7 of 16 anomalies, every extended set catches 16",
      },
      gallery: [
        {
          src: "/images/projects/datatests-llm/chart-reproduction.webp",
          ratio: 1544 / 671,
          alt: "Bar chart: manual tests catch 7 of 16 anomalies, every extended set catches 16",
          caption: "Reproduction of the paper",
        },
        {
          src: "/images/projects/datatests-llm/chart-tests-needed.webp",
          ratio: 1544 / 835,
          alt: "Bar chart comparing all working tests with the minimal set for two datasets and two language models",
          caption: "How many tests are needed",
        },
        {
          src: "/images/projects/datatests-llm/chart-unseen-damage.webp",
          ratio: 1544 / 835,
          alt: "Bar chart of how much the minimal set still catches on damage it never saw, far lower on Olist than on football",
          caption: "What the minimal set misses",
        },
      ],
      problem:
        "A language model can write data tests in seconds, but many of them add nothing. In the 2026 paper this project reproduces, a manual audit judged 16 of the 25 generated tests redundant or low-value. Every extra test costs run time and attention.",
      work: [
        "I reproduced the published result exactly: manual tests catch 7 of 16 injected anomalies, extended sets catch all 16.",
        "I built the generator, which sends the schema and sample rows to an LLM and rejects tests with unknown columns, missing arguments or SQL that does not run.",
        "I built a mutation engine with seven kinds of damage, from missing values and duplicate keys to shifted dates.",
        "I built the scoring step, which sorts tests into useful, redundant, low-value or broken and picks the smallest set that still catches everything.",
        "I ran it on a second dataset, orchestrated it with three Airflow DAGs and published the findings in a Streamlit dashboard.",
      ],
      decisions: [
        {
          choice: "Mutation testing instead of a few hand-made errors",
          reason:
            "The original benchmark has 16 anomalies, too few to tell a useful test from a redundant one. Automated damage gave 188 and 427 test databases.",
        },
        {
          choice: "Judge the kept tests on damage they never saw",
          reason:
            "Choosing and grading tests on the same errors flatters the result. Holding some damage types back gives an honest number.",
        },
        {
          choice: "Compile once, then run the SQL directly in DuckDB",
          reason:
            "Starting dbt for every damaged database took about 14 minutes on the smaller dataset. The fast engine gave identical results in 48,626 comparisons.",
        },
        {
          choice: "DuckDB in place of S3 and Snowflake",
          reason: "The whole experiment runs on a laptop, so anyone can repeat it without a cloud account.",
        },
      ],
      whyItMattered:
        "Pruning looks like a free win: two thirds of the football tests can go. The held-out check shows the catch. On damage it never saw, the minimal set keeps only 33 to 40% of the full set's catches, and under 3% on Olist. Teams that prune generated tests need to know that before they delete them.",
      metrics: [
        { value: "7 to 16 of 16", label: "anomalies caught, matching the paper exactly" },
        { value: "58 to 18", label: "tests kept on football with Gemini, with no detection lost" },
        { value: "188 and 427", label: "damaged databases across two datasets" },
        { value: "48,626", label: "test results compared with dbt, with 0 differences" },
        { value: "45 to 49 seconds", label: "for a full scoring run on the 427 Olist databases" },
        { value: "2.7 to 2.9%", label: "of unseen damage still caught after pruning on Olist" },
      ],
      metricsNote:
        "Measured on football data (100 matches) and a sample of 5,000 Olist orders, with Gemini 2.5 Flash and gpt-oss-120b. The seven damage types are synthetic, and real incidents can look different. Reproduces and builds on Gargouri and Reza, arXiv:2605.20500.",
      stack: [
        { area: "Data", items: ["Python", "dbt", "DuckDB", "pandas", "SQL"] },
        { area: "Orchestration", items: ["Apache Airflow", "Docker"] },
        { area: "Models", items: ["Gemini", "Groq", "OpenRouter"] },
        { area: "Dashboard", items: ["Streamlit"] },
        { area: "Quality", items: ["pytest", "GitHub Actions", "uv"] },
      ],
    },
    {
      slug: "limivault",
      title: "LimiVault",
      categories: ["Libraries"],
      summary:
        "A rate limiting library for Python, published on PyPI, with sync and async APIs and in-memory or Redis storage.",
      tags: ["Python", "Redis", "Lua", "asyncio", "PyPI"],
      headlineMetric: { value: "6 algorithms", label: "each in four versions: sync or async, memory or Redis" },
      github: "https://github.com/meghanag-16/rate-limiter",
      demo: undefined,
      otherLinks: [{ label: "PyPI package", href: "https://pypi.org/project/limivault/" }],
      cover: {
        src: "/images/projects/limivault/token-bucket.webp",
        background: "#0d1117",
        alt: "Terminal running the LimiVault token bucket demo: ten requests, some allowed and some denied as the bucket refills",
      },
      gallery: [
        {
          src: "/images/projects/limivault/token-bucket.webp",
          ratio: 1440 / 900,
          alt: "Terminal running the token bucket demo: ten requests, some allowed and some denied as the bucket refills",
          caption: "Token bucket demo from the command line",
        },
        {
          src: "/images/projects/limivault/fixed-window.webp",
          ratio: 1440 / 900,
          alt: "Terminal running the fixed window demo: five requests allowed, the next three denied",
          caption: "Fixed window demo from the command line",
        },
        {
          src: "/images/projects/limivault/pypi-page.webp",
          ratio: 1374 / 540,
          alt: "PyPI page of limivault 0.1.1 with the install command pip install limivault",
          caption: "Published package on PyPI",
        },
      ],
      problem:
        "A service has to cap how often each client may call it, and no single method suits every case. Some let through double the limit at a window edge, some use more memory as traffic grows, and a check split into several Redis calls can let extra requests slip in between.",
      work: [
        "I implemented fixed window, token bucket, sliding window log, sliding window counter and two leaky bucket algorithms, each with sync, async, in-memory and Redis versions.",
        "I wrote the Redis versions as Lua scripts, so that every decision is one atomic call.",
        "I fixed a clock fault that could admit up to twice the allowed requests. The fix is in the source code and will be part of version 0.1.2.",
        "I added metrics hooks, a command line demo and benchmark tools that report throughput and latency.",
        "I set up strict typing, linting, a security scan and tests on Linux, Windows and a real Redis container in CI.",
        "I published it on PyPI under the MIT licence, with the known limitations documented.",
      ],
      decisions: [
        {
          choice: "One Lua script per decision, replacing lock-based storage",
          reason: "The first Redis version used locks. A single script is atomic by itself, so the locks could be removed.",
        },
        {
          choice: "Use the Redis server's clock",
          reason: "Machines rarely agree on the time. With one shared clock, a client with a wrong clock cannot gain extra requests.",
        },
        {
          choice: "Raise an error when Redis is down",
          reason:
            "Letting everyone in or shutting everyone out is a business choice. The library reports the outage and leaves that choice to the application.",
        },
        {
          choice: "Store one timestamp per key for the Redis token bucket",
          reason: "The GCRA method needs a single value per client, so memory stays constant however busy a client is.",
        },
      ],
      whyItMattered:
        "The trade-offs of each algorithm are written down next to the code: how bursts behave, how much memory a client costs and how exact the limit is. A team can pick the right one, start in memory and move to Redis when several servers have to share a limit.",
      metrics: [
        { value: "6", label: "algorithms, in 24 public classes" },
        { value: "773", label: "tests collected by pytest, 173 of them Redis or end-to-end tests" },
        { value: "1 call", label: "to Redis per decision, so each one is atomic" },
        { value: "0.1.1", label: "latest version on PyPI, released 8 October 2026" },
      ],
      metricsNote:
        "Test counts are from the current source code. The Redis versions were tested on a single Redis 7 server; Cluster and Sentinel have not been tested. Requires Python 3.14 or newer.",
      stack: [
        { area: "Library", items: ["Python 3.14", "asyncio", "structlog"] },
        { area: "Storage", items: ["Redis", "Lua"] },
        { area: "Testing", items: ["pytest", "Hypothesis", "Testcontainers", "coverage.py"] },
        { area: "Quality", items: ["mypy (strict)", "Ruff", "Bandit"] },
        { area: "Delivery", items: ["GitHub Actions", "Hatchling", "PyPI", "Docker"] },
      ],
    },
  ],

  experience: [
    {
      id: "cheal-centre",
      role: "Research Intern",
      organisation: "Centre for Healthcare Engineering and Learning (c-HEAL), PES University",
      period: "Jun 2026 to Jul 2026",
      points: [
        "Built a Python pipeline that checks, aligns, normalises and segments brain MRI scans for schizophrenia research. All 76 scans passed the alignment review.",
        "Trained a five-fold 3D nnU-Net on 49 scans, with a median Dice score of 0.92 against refined training labels. 18 of 19 scans kept apart for testing passed the automated quality checks.",
        "Traced uneven brightness between scans to missing scale factors. Applying them cut the variation by 85%.",
        "Compared six segmentation methods under one quality gate, and kept the scans of each person in a single fold so that no data leaked into the test set.",
      ],
      tags: ["Python", "nnU-Net", "Image registration", "Segmentation", "Cross-validation"],
      proofs: [
        {
          src: "/images/experience/cheal-centre/segmentation-slices.webp",
          alt: "Grid of grayscale image slices 30 to 37, each shown plain and with yellow, orange and cyan segmentation overlays",
          caption: "Segmentation overlays on slices 30 to 37",
        },
        {
          src: "/images/experience/cheal-centre/certificate.webp",
          alt: "Certificate of completion awarded to Meghana G for the summer internship at c-HEAL, PES University, June to July 2026",
          caption: "Internship certificate, June to July 2026",
        },
      ],
    },
    {
      id: "embrione",
      role: "Designer",
      organisation: "The Embrione, PES University",
      period: "Sep 2024 to Apr 2026",
      points: [
        "Talked with the other teams of the club to gather requirements: what each design had to say and how it could attract participants.",
        "Turned those requirements into posters, brochures, presentations and social media posts for club events, including the KODIKON 5.0 hackathon. 50 teams took part.",
        "Became core designer in August 2025, and reviewed and guided the work of the other designers so that event material stayed consistent.",
      ],
      tags: ["Requirements gathering", "Design review", "Figma", "Canva"],
      proofs: [
        {
          src: "/images/embrione-gallery/kodikon-5-poster.webp",
          alt: "Dark blue poster for KODIKON 5.0, a 24 hour national level hackathon at PES University on 15 and 16 November 2025",
          caption: "KODIKON 5.0 hackathon poster, November 2025",
        },
      ],
      proofLayout: "tall",
    },
  ],

  achievements: [
    {
      title: "Reliance Foundation Undergraduate Scholarship",
      description: "Given to the top 5,000 people across India, based on merit and an aptitude test.",
      date: "2023 to 2024",
      proof: {
        src: "/images/achievements/reliance-foundation-scholarship.webp",
        alt: "Letter from Reliance Foundation, dated 15 February 2024, telling Meghana G that she has been selected for the Undergraduate Scholarship for the year 2023 to 2024",
        caption: "Selection letter, Reliance Foundation",
      },
    },
    {
      title: "Distinction Award (DAC) Scholarship",
      description: "PES University. Given for a semester grade point average of 7.75 or higher. Received for three semesters.",
      proof: {
        src: "/images/achievements/distinction-awards.webp",
        alt: "Three Distinction Award Certificates from PES University, the top one awarded to Meghana G for the first semester, April 2024. Grades and registration number are covered.",
        caption: "Three Distinction Award Certificates, PES University",
      },
    },
    {
      title: "Certificate of Excellence for Consistent Performance",
      description: "Deeksha, Bengaluru. For consistent academic performance across classes 11 and 12.",
      date: "2021 to 2023",
      proof: {
        src: "/images/achievements/consistent-performance.webp",
        alt: "Certificate of Excellence in recognition of consistent performance, presented to Meghana G of Deeksha, Thyagarajanagar, Bengaluru, for 2021 to 2023",
        caption: "Certificate of Excellence, Deeksha",
      },
    },
  ],

  certifications: [
    {
      title: "Machine Learning in Production",
      issuer: "DeepLearning.AI, through Coursera",
      date: "30 October 2026",
      link: { label: "Verify on Coursera", href: "https://coursera.org/verify/9AJ6U3X0I6TJ" },
      proofs: [
        {
          src: "/images/certifications/ml-in-production.webp",
          alt: "Coursera course certificate for Machine Learning in Production by DeepLearning.AI, awarded to Meghana G on 30 October 2026",
        },
      ],
    },
    {
      title: "Introduction to Amazon EC2 and Amazon VPC",
      issuer: "Two short courses, AWS Training and Certification",
      date: "8 January 2026",
      proofs: [
        {
          src: "/images/certifications/aws-ec2.webp",
          alt: "AWS completion certificate for Introduction to Amazon EC2, awarded to Meghana G on 8 January 2026",
          caption: "Amazon EC2",
        },
        {
          src: "/images/certifications/aws-vpc.webp",
          alt: "AWS completion certificate for Introduction to Amazon Virtual Private Cloud, awarded to Meghana G on 8 January 2026",
          caption: "Amazon VPC",
        },
      ],
    },
  ],

  skills: [
    { name: "Languages", items: ["Python", "Java", "SQL", "JavaScript", "C"] },
    { name: "Data engineering", items: ["Apache Airflow", "dbt", "DuckDB", "Data modelling", "Data quality testing"] },
    {
      name: "AI and ML",
      items: ["nnU-Net", "scikit-learn", "LangGraph", "MCP", "Retrieval with pgvector", "DeepEval", "NumPy", "pandas"],
    },
    { name: "Backend", items: ["Spring Boot", "FastAPI", "REST APIs", "JWT", "Flask"] },
    { name: "Frontend", items: ["React", "HTML", "CSS"] },
    { name: "Databases", items: ["PostgreSQL", "MySQL", "Redis", "DuckDB"] },
    { name: "Testing", items: ["pytest", "JUnit", "Mockito", "Cypress", "k6", "Locust"] },
    { name: "Tools", items: ["Linux", "Git", "Maven", "GitHub Actions", "Docker", "Kubernetes", "Langfuse"] },
    { name: "Design", items: ["Figma", "Canva"] },
  ],

  education: [
    {
      institution: "PES University",
      qualification: "B.Tech in Computer Science and Engineering",
      location: "Bengaluru, India",
      period: "Graduating May 2027",
      score: undefined, // Left out on purpose
    },
  ],
};
