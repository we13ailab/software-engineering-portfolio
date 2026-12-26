# Maintenance

Keep profile details in src/config and update project statuses only when there is evidence. Add projects and articles using the content guide. Review dependency updates with npm ci, npm run check and npm run build. CI runs these checks on pushes and pull requests. The Pages workflow deploys the built static files from main.

The npm audit reported advisories at dependency installation time. Registry audit requests are currently unavailable in this workspace, so refresh the audit when registry access is available.
