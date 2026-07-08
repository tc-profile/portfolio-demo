/*
 * portfolio.js — single source of truth for site content.
 * Edit this file to personalize the site; main.js renders it into the DOM.
 */
window.PORTFOLIO = {
  // ---- Logo strip (advisory / leadership orgs) ----
  logos: [
    "Northwind Financial",
    "Helios Health",
    "Vector Retail",
    "Atlas Logistics",
    "Lumen Media",
    "Quanta Robotics",
  ],

  // ---- Expertise domains ----
  expertise: [
    {
      icon: "🧠",
      title: "Machine Learning & AI",
      blurb: "Applied ML from forecasting to LLMs, delivered as reliable products.",
      tags: ["LLMs & RAG", "Deep Learning", "Forecasting", "Recommenders", "Computer Vision", "NLP"],
    },
    {
      icon: "🏗️",
      title: "Data Platform & Engineering",
      blurb: "Lakehouse, streaming, and governed data products at petabyte scale.",
      tags: ["Lakehouse", "Spark", "Kafka", "dbt", "Airflow", "Snowflake"],
    },
    {
      icon: "🚀",
      title: "MLOps & Infrastructure",
      blurb: "The boring glue that makes AI dependable in production.",
      tags: ["MLflow", "Kubernetes", "Feature Stores", "CI/CD", "Model Monitoring", "Vector DBs"],
    },
    {
      icon: "📊",
      title: "Analytics & Decision Science",
      blurb: "Experimentation and metrics that change how the business decides.",
      tags: ["A/B Testing", "Causal Inference", "BI & Semantic Layers", "KPI Design"],
    },
    {
      icon: "🛡️",
      title: "AI Governance & Risk",
      blurb: "Responsible-AI frameworks that satisfy auditors and customers alike.",
      tags: ["Model Risk", "Fairness", "Privacy", "EU AI Act", "Explainability"],
    },
    {
      icon: "👥",
      title: "Leadership & Strategy",
      blurb: "Org design, roadmaps, and executive alignment that compound.",
      tags: ["Org Design", "Hiring", "Roadmapping", "Board Comms", "P&L Ownership"],
    },
  ],

  // ---- Experience timeline ----
  experience: [
    {
      role: "Chief Data & AI Officer",
      org: "Northwind Financial",
      period: "2021 — Present",
      location: "San Francisco, CA",
      points: [
        "Built the enterprise AI function from 4 to 60 people across ML, data engineering, and governance.",
        "Launched a GenAI assistant for 12k advisors, cutting research time 38% and lifting NPS by 11 points.",
        "Delivered a fraud platform saving $42M annually while reducing false positives by 27%.",
      ],
      tags: ["FinTech", "GenAI", "Leadership"],
    },
    {
      role: "VP, Data Science & Machine Learning",
      org: "Vector Retail",
      period: "2017 — 2021",
      location: "Seattle, WA",
      points: [
        "Scaled personalization engine driving $80M incremental revenue across web and app.",
        "Migrated legacy warehouse to a lakehouse, cutting pipeline cost 45% and latency from hours to minutes.",
        "Established the company's first experimentation platform, now running 400+ tests per quarter.",
      ],
      tags: ["Retail", "Personalization", "Platform"],
    },
    {
      role: "Head of Analytics Engineering",
      org: "Helios Health",
      period: "2014 — 2017",
      location: "Boston, MA",
      points: [
        "Stood up a HIPAA-compliant analytics platform serving 30M patient records.",
        "Shipped readmission-risk models adopted by 9 hospital systems.",
        "Introduced data-governance practices that passed the org's first SOC 2 audit.",
      ],
      tags: ["HealthTech", "Governance"],
    },
    {
      role: "Senior Data Scientist",
      org: "Atlas Logistics",
      period: "2010 — 2014",
      location: "Chicago, IL",
      points: [
        "Optimized routing with reinforcement learning, trimming fuel spend 14%.",
        "Built demand-forecasting models that reduced stockouts by 22%.",
      ],
      tags: ["Logistics", "Optimization"],
    },
  ],

  // ---- Selected work / projects ----
  projects: [
    {
      title: "Enterprise GenAI Advisor Assistant",
      category: "GenAI",
      summary: "A retrieval-augmented copilot that grounds 12k financial advisors in real-time, compliant knowledge.",
      metrics: [ ["38%", "faster research"], ["11pt", "NPS lift"] ],
      stack: ["LLMs", "RAG", "Vector DB", "Guardrails"],
      accent: "violet",
    },
    {
      title: "Real-Time Fraud Detection Platform",
      category: "ML",
      summary: "Streaming feature store + gradient-boosted models scoring transactions in under 40ms.",
      metrics: [ ["$42M", "annual savings"], ["-27%", "false positives"] ],
      stack: ["Kafka", "Feature Store", "XGBoost", "MLOps"],
      accent: "blue",
    },
    {
      title: "Lakehouse Modernization",
      category: "Platform",
      summary: "Re-platformed a decade of siloed warehouses into a governed, self-serve lakehouse.",
      metrics: [ ["-45%", "infra cost"], ["10×", "faster pipelines"] ],
      stack: ["Spark", "Delta", "dbt", "Airflow"],
      accent: "teal",
    },
    {
      title: "Personalization Engine",
      category: "ML",
      summary: "Multi-armed bandit + deep recommenders powering homepage, search, and email.",
      metrics: [ ["$80M", "incremental rev"], ["+9%", "conversion"] ],
      stack: ["Recommenders", "Bandits", "Ranking", "A/B"],
      accent: "amber",
    },
    {
      title: "Responsible-AI Governance Program",
      category: "Governance",
      summary: "Model-risk framework, fairness testing, and an approval workflow adopted org-wide.",
      metrics: [ ["100%", "models governed"], ["SOC 2", "audit passed"] ],
      stack: ["Model Cards", "Fairness", "Lineage", "Policy"],
      accent: "rose",
    },
    {
      title: "Experimentation Platform",
      category: "Platform",
      summary: "Self-serve A/B testing with sequential analysis and automated guardrail metrics.",
      metrics: [ ["400+", "tests / quarter"], ["3×", "velocity"] ],
      stack: ["Causal Inference", "Stats Engine", "BI"],
      accent: "blue",
    },
  ],

  // ---- Speaking & writing ----
  speaking: [
    { type: "Keynote", title: "From Pilots to Production: Operationalizing Enterprise AI", venue: "Data + AI Summit", year: "2025" },
    { type: "Panel", title: "Governing GenAI Without Killing Velocity", venue: "MLOps World", year: "2024" },
    { type: "Essay", title: "The Data Product Mindset", venue: "Personal blog · 40k reads", year: "2024" },
    { type: "Workshop", title: "Building Your First Feature Store", venue: "PyData", year: "2023" },
    { type: "Guest", title: "What Boards Get Wrong About AI", venue: "The Analytics Podcast", year: "2023" },
  ],

  // ---- Testimonials ----
  quotes: [
    {
      text: "Tim turned a scattered data team into the engine of our growth strategy. Rare blend of technical depth and executive presence.",
      name: "Dana Whitfield",
      title: "CEO, Northwind Financial",
    },
    {
      text: "The most effective technical leader I've worked with. Ships real value, builds real teams, and never oversells the tech.",
      name: "Marcus Lee",
      title: "CTO, Vector Retail",
    },
    {
      text: "Tim made responsible AI something our auditors and our engineers could both get behind. That balance is genuinely hard.",
      name: "Priya Raman",
      title: "Chief Risk Officer, Helios Health",
    },
  ],
};
