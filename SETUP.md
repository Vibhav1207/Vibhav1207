# Ember — GitHub profile dashboard

## Installation
Copy the contents of this directory (not the enclosing folder) into the public GitHub profile repository **Vibhav1207/Vibhav1207**. Keep the hidden .github folder, assets and scripts folders at the repository root alongside README.md.

1. Commit the files to the default branch.
2. In the repository Actions tab, select **Update profile dashboard** and click **Run workflow**.
3. The workflow writes the real statistics back to the repository and repeats every six hours. It uses the repository's automatically provided GITHUB_TOKEN; no personal access token is included or required for the intended public-data query.
4. If write access is blocked, check repository Settings → Actions → General → Workflow permissions and your organization policies. If the API query cannot run, inspect the Actions log; existing dashboard data is preserved.

## Customization
Edit scripts/build.mjs for wording, colors, SVG cards, stack, artwork and project selection. Run `node scripts/build.mjs --offline` to regenerate placeholders locally (this deliberately replaces the live data with empty placeholders). Commit and run the workflow to restore live data.

SVG files are normal GitHub README images; animation uses SVG/CSS rather than JavaScript embedded in the README. Links remain ordinary Markdown/HTML anchors. GitHub image caching and browser settings may affect animation or refresh timing. The Discord badge and view counter use external services and may not load if those services are unavailable.

The dashboard fetches public repository stars/counts, followers, past-year commit contributions and the contribution calendar from the GitHub GraphQL API. A current streak is computed from consecutive contribution days, allowing the current day to be empty. The supplied offline assets contain no invented numbers. The original design mockup was adapted to use original vector shapes, no AI-generated artwork or character.
