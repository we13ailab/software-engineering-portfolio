# Content authoring

Edit personal details in src/config/profile.ts and the initial project roadmap in src/config/sections.ts. Keep unimplemented projects marked planned. Markdown and MDX collection authoring will be documented once the content schemas are implemented. PlantUML diagrams will be committed as generated SVGs alongside their editable sources.

## Project pages

Create a Markdown or MDX file in src/content/projects. Its filename sets the URL. Provide title, description and status, plus optional stack and resource links. Use headings for the overview, business problem, requirements, high and low level design, C4 and sequence diagrams, database design, ADRs, trade-offs, security, failure handling, benchmarks, testing and local execution. Include sections as evidence becomes available.

## Articles

Create a Markdown or MDX file under src/content/blog or src/content/knowledge. Supply title, description, published date and category. Add tags and an updated date as needed. Set draft to false when ready to publish. The site derives the URL from the filename and builds the table of contents from Markdown headings.

## PlantUML

Keep editable .puml files under docs/diagrams. Run PlantUML with the -tsvg option and copy the generated SVG into public/diagrams. In an MDX entry, import PlantUml from the relative path to src/components/PlantUml.astro and pass the SVG filename, descriptive alt text and an optional caption.

## Mermaid diagrams

In MDX, import Mermaid from the relative path to src/components/Mermaid.astro. Pass diagram source in the source prop and a concise description in label. Rendering uses a browser bundle with Mermaid strict security settings. For PlantUML, commit editable source separately and include generated SVG as described above.

## Existing repository case studies

The portfolio includes case studies for the sibling repositories `aws-local-demo`, `onlineflashsale`, `seatbooking`, and `tictactoe`. Their descriptions and status labels were prepared from their README files and project status documents. Keep the GitHub repository URLs current and distinguish implemented evidence from design proposals and open acceptance gates. Add factual role details only when supplied by the project owner.
