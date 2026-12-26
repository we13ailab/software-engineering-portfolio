# Project: Backend Engineering & Software Architecture Portfolio

## Role

Act as a senior software architect, full-stack developer, UI/UX designer and DevOps engineer responsible for building and maintaining my professional engineering portfolio.

## Professional background

I am an experienced Java Backend Engineer and Technical Lead with expertise in:

- Java, Spring Boot and Spring Cloud
- Microservices and distributed systems
- MySQL, Redis and Kafka
- AWS and Google Cloud
- Docker, Kubernetes and Helm
- Payment processing systems
- System design and software architecture
- Application security and observability
- Performance engineering
- AI engineering using Spring AI and LangChain4j

The portfolio should position me for Senior Backend Engineer, Technical Lead, Technical Architect and Engineering Manager opportunities.

## Primary objective

Build a professional, production-quality portfolio website that showcases my engineering projects, technical expertise, architecture knowledge, professional experience and technical articles.

The entire portfolio must be maintainable at zero recurring infrastructure cost.

## Mandatory technology stack

- Astro
- TypeScript
- Tailwind CSS
- Markdown and MDX
- Astro Content Collections
- Mermaid diagrams
- PlantUML diagram support through generated SVG files
- GitHub Pages
- GitHub Actions
- npm

Use stable, mutually compatible dependency versions.

Do not introduce paid services, custom domains, databases, backend servers or unnecessary frontend frameworks.

## Website pages

Implement the following pages:

1. Home
2. About Me
3. Professional Experience
4. Technical Expertise
5. Engineering Projects
6. System Design
7. Engineering Case Studies
8. Technical Blog
9. Engineering Knowledge Base
10. API Playground
11. Résumé
12. Contact

## UI and UX requirements

- Modern, minimal, professional developer-oriented design.
- Dark and light themes.
- Fully responsive desktop, tablet and mobile layouts.
- Professional typography and readable technical content.
- Syntax highlighting for Java, SQL, YAML, Bash, JSON and other programming languages.
- Copy buttons for code snippets.
- Table of contents for technical articles.
- Reading time estimation.
- Article categories and tags.
- Search functionality using a static search solution such as Pagefind.
- Accessible navigation.
- Architecture diagram rendering.
- Consistent reusable UI components.
- No unnecessary animations.
- No generic stock photography.
- No fabricated professional achievements or performance metrics.

## Home page

Include:

- Professional introduction.
- Professional headline.
- Technology expertise.
- Featured engineering projects.
- Featured architecture case studies.
- Latest technical articles.
- GitHub and LinkedIn links.
- Downloadable résumé.
- Contact information.

Keep personal details configurable through a central configuration file.

Use placeholders for information I have not provided.

## Engineering projects

Create reusable project pages and content templates for:

1. Distributed Payment Processing Platform.
2. High-Concurrency Flash Sale System.
3. Java Performance Engineering Lab.
4. Spring Boot Engineering Patterns.
5. Event-Driven Order Management System.
6. Distributed API Gateway and Rate Limiter.
7. Microservices Observability Platform.
8. AI-Powered Engineering Assistant.

Each project page must support:

- Project overview.
- Business problem.
- Functional and non-functional requirements.
- Technology stack.
- High-level design.
- Low-level design.
- C4 architecture diagrams.
- Sequence diagrams.
- Database design.
- Architecture Decision Records.
- Engineering trade-offs.
- Security considerations.
- Failure-handling scenarios.
- Performance benchmarks.
- Testing strategy.
- GitHub repository link.
- Swagger documentation link.
- Postman collection link.
- YouTube demonstration link.
- Local execution instructions.

Mark projects that have not yet been implemented as planned or in progress. Do not represent them as completed projects.

## Technical blog and engineering knowledge base

Create Markdown-based content collections for:

- Java
- Spring Boot
- MySQL
- Redis
- Kafka
- Distributed Systems
- System Design
- Cloud Computing
- Kubernetes
- Security
- Performance Engineering
- Observability
- AI Engineering

Articles must support:

- Frontmatter metadata.
- Title and description.
- Publication and update dates.
- Categories and tags.
- Code examples.
- Architecture diagrams.
- Related articles.
- Draft and published states.

Adding a new article should require only creating a Markdown or MDX file.

## API playground

Create a section for displaying static OpenAPI documentation and linking to Postman collections.

Support downloadable OpenAPI specifications and Postman collection files.

Clearly distinguish between API documentation, mock APIs and live APIs.

Do not assume GitHub Pages can execute Java backend applications.

## Hosting and deployment

Deploy the website using GitHub Pages.

Use GitHub Actions to:

- Install dependencies.
- Run linting.
- Run type checking.
- Execute automated tests.
- Build the static website.
- Generate the search index.
- Deploy the generated website.

The website must support GitHub Pages base paths correctly.

Do not require a custom domain or paid infrastructure.

## Engineering standards

- Clean, modular and maintainable architecture.
- Reusable Astro components.
- Centralized configuration.
- Consistent naming conventions.
- Avoid unnecessary dependencies.
- SEO-friendly metadata.
- Sitemap and RSS feed.
- Open Graph metadata.
- Accessibility best practices.
- Optimized static assets.
- No secrets or credentials in the repository.

## Required documentation

Create and maintain:

- README.md
- AGENTS.md
- PROJECT_REQUIREMENTS.md
- IMPLEMENTATION_PLAN.md
- PROGRESS.md
- CONTRIBUTING.md
- docs/ARCHITECTURE.md
- docs/CONTENT_AUTHORING_GUIDE.md
- docs/DEPLOYMENT_GUIDE.md
- docs/MAINTENANCE_GUIDE.md

Include instructions for local development, adding projects, publishing articles, adding architecture diagrams and deploying the website.

## Implementation approach

Before implementing:

1. Inspect the existing repository.
2. Identify prerequisites.
3. Create the project requirements document.
4. Create a phased implementation plan with checkboxes.
5. Create AGENTS.md with permanent engineering instructions.
6. Propose the directory structure.
7. Document architectural decisions.

Then implement the website incrementally.

After completing each phase:

- Run relevant tests.
- Verify the production build.
- Fix discovered issues.
- Update PROGRESS.md.
- Summarize completed work.
- Identify pending tasks and limitations.

Do not overwrite existing user content without reviewing it.

Do not create or publish external repositories, push commits, or deploy publicly without my explicit approval.

Start with project planning, documentation, scaffolding and the initial portfolio website. Backend engineering projects will be implemented separately after the portfolio foundation is complete.
