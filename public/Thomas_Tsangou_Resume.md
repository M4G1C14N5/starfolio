# THOMAS TSANGOU
New York, NY | thomastsangou@gmail.com | [Portfolio](https://thomas.camuedlabs.org) | [LinkedIn](https://www.linkedin.com/in/thomas-tsangou-ab99a218a/) | [GitHub](https://github.com/M4G1C14N5)

## SUMMARY
Computer Science student (bachelor's coursework, one course remaining; A.A.S. completed) and bilingual (English/French) technical instructor specializing in the infrastructure and automation required to bring data and ML models to production. Experience spans Linux system administration, Docker orchestration, database migrations, and Python ETL/ELT pipelines.

## SKILLS

- **Languages:** Python, TypeScript, SQL, Bash
- **Data & ML:** pandas, NumPy, pyarrow, scikit-learn, BigQuery, Google Cloud Storage (Parquet), Power BI (embedded Python/pandas), Microsoft Excel (pywin32 automation), Selenium, data acquisition pipelines, feature engineering
- **Infra & Ops:** Linux (Ubuntu), Docker, PostgreSQL, Apache Airflow, Coolify, Cloudflare Tunnels / Zero Trust, ZeroTier, REST APIs
- **Web & Mobile:** Next.js, React, Node.js, Astro, Streamlit, SwiftUI, Supabase, Stripe, Stream Chat
- **Spoken Languages:** English, French (Bilingual)

## EXPERIENCE

**LIAT (Certificat en Data Science)** | DevOps and MLOps Instructor (Remote) \hfill Nov 2026 - Present

- Teach CDS213 (DevOps and MLOps) with weekly live sessions for a data science certificate program.
- Design course content, hands-on labs, quizzes, and the final project, adapting the official syllabus toward practical work.
- Guide students with basic Python and little Git experience through building a running project in their own GitHub repository using Linux (WSL).
- Deliver bilingual instruction: materials in English with explanations and quizzes in French.

**Focus Mind Tutoring** | Lead Developer (iOS app), Newark, NJ \hfill Oct 2026 - Present

- Delivered 6+ full-stack features for a production iOS tutoring app (SwiftUI, Supabase, Stripe, Stream Chat), maintaining zero regressions across 1,020+ database tests and 425 app tests.
- Led a database migration restructuring account architecture for multi-child families, scoping impact across 58 database functions and 49 Swift files before shipping a phased, zero-downtime rollout with exact pre/post invoice reconciliation on $988.75 in live transaction data.
- Designed and implemented frequency-aware billing logic (weekly, monthly, pay-as-you-go), catching and correcting two production-logic defects before deployment.
- Led a WCAG 2.1 AA accessibility remediation prioritizing 5 compliance-blocking contrast fixes (improved from 1.5:1 to over 5:1) and established a dev/prod branch-isolation deployment workflow.

**Work Ed** | AI Instructor & Program Lead, New York, NY \hfill Jan 2024 - Present

- Lead classes across ~3 programs per year, teaching AI concepts, prompt engineering, and chatbot development to 100+ students and guiding them through training classification models.
- Rated 4.96/5 (staff) and 4.83/5 (program) by participants of the Brooklyn STEAM Cyber/AI Pre-Apprenticeship program (2026 post-survey, n=23).
- Led AI workshops at Amazon for 60+ attendees (students and Amazon employees).

**Morrison Mentors** | Lead Instructor, New York, NY \hfill Nov 2024 - Nov 2025

- Led STEAM education programs in robotics, programming, and web design.
- Taught students to apply the scientific method to structure and visualize data sets.

**Headstarter AI** | Software Engineering Fellow (Remote) \hfill Jul 2024 - Dec 2024

- Completed an intensive 7-week fellowship focused on shipping production-ready code.
- Built and deployed 5 AI applications, prioritizing rapid prototyping and clean architecture.

**IBM Corporation** | Data Engineering Intern (Security), New York, NY \hfill Feb 2023 - Jan 2024

- Automated onboarding of 10,000 databases into IBM Guardium using Python and REST APIs, cutting onboarding time from hours to minutes and clearing a massive data-governance backlog.
- Improved team reporting by embedding Python and pandas directly into Power BI, generating detailed pandas reports, and automating Excel workflows with pywin32.

**IBM Corporation** | Talent Acquisition Intern, New York, NY \hfill Jun 2022 - Dec 2022

- Maintained new features for Select for IBM (SFI) alongside developers and stakeholders.
- Managed and optimized a Cloudant (NoSQL) database with TypeScript.

## PROJECTS

**Football (Soccer) Scouting Report (Scouting Hub)** | [github.com/M4G1C14N5/scouting-report](https://github.com/M4G1C14N5/scouting-report)

- Built a Python ETL pipeline (pandas, pyarrow) into Google Cloud Storage (Parquet) and BigQuery covering 19 leagues: Europe's Big 5 for 2017-2024 via FBref (~20,340 scraped player-season rows per stat table across 4 outfield tables, ~81k rows total, cleaned to 18,584 per table after mid-season transfer aggregation, plus goalkeeping), 15 European leagues for 2024-2026 via API-Football + Understat xG, and 4 US leagues (MLS, USL Championship, USL League One, MLS NEXT Pro) for 2024-2026 via American Soccer Analysis (ASA).
- Built a role- and position-aware cosine-similarity model (NumPy) in a Streamlit scouting app querying BigQuery live (Players & Teams scouting, matchups, report export); deployed with Docker via Coolify and verified with 444 pytest tests.

**Team of the Year Predictor** | [github.com/M4G1C14N5/DataMining](https://github.com/M4G1C14N5/DataMining) \hfill 2024

- Built an end-to-end ML pipeline over 16 seasons of scraped data with Scikit-learn and Pandas, plus CI/CD scaffolding.

**Self-Hosted Homelab & Mission Control** \hfill Jun 2025 - Present

- Administer 2 bare-metal Ubuntu servers hosting 14 apps, 9 services, and PostgreSQL via Docker and Coolify behind Cloudflare Tunnels, Zero Trust Access, and ZeroTier private networking.
- Built Mission Control (165 commits, ~24k lines JS/TS/SQL), a task-orchestration platform dispatching work to 4 AI agents and reporting results to Discord.

## EDUCATION

**Hunter College / CUNY** | New York, NY \hfill Expected May 2027
*Bachelor of Arts, Computer Science, Minor in Mathematics (one course remaining; Aug 2020 - Present)*

**NYC College of Technology / CUNY** | Brooklyn, NY \hfill Aug 2017 - Aug 2020
*Associate of Applied Science, Computer Systems Technology*
