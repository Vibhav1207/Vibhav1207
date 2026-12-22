# Ember Amber — GitHub profile dashboard

Replace the contents in the root of Vibhav1207/Vibhav1207 with the files here. Preserve the data, assets, scripts and hidden .github folders. Upload onto main together (using Git is recommended).

The supplied cards are prepopulated with the public GitHub snapshot verified December 22, 2026: 47 public repositories, 47 followers, 65 starred repositories (repositories you have starred, NOT stars earned) and 472 contributions in the past year. The activity calendar is based on the publicly displayed day-by-day data. The date on the SVG tells readers when the data was captured.

The workflow triggers automatically when the generator, snapshot, or workflow changes on main. It also runs every six hours and can be started in Actions → Update profile dashboard → Run workflow. It uses the repository GITHUB_TOKEN for the GraphQL request and falls back to public GitHub REST and contribution calendar if necessary.

If the workflow fails, look at its Generate dashboard or Commit refreshed cards logs. Confirm that write permissions are allowed in Settings → Actions → General → Workflow permissions. The last successfully generated cards remain visible even if the refresh fails. Never paste a personal token into a public repository.

To regenerate with the saved snapshot locally: node scripts/build.mjs --offline.

The broken third-party Discord presence image has been replaced with a reliable local SVG link; it does not claim to report online/offline status. The small profile-views badge is still an external service.

Colors and animation are editable in scripts/build.mjs. Contribution colors represent actual GitHub activity intensity. Active cells shimmer in a staggered wave, and the intrusive scanning line has been removed. Reduced-motion settings disable the CSS animations where supported.
