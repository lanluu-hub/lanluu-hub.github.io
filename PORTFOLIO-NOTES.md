# Lan Luu · Portfolio progress

## December 19, 2026 pre-edit review

The [public site](https://lanluu-hub.github.io/) references the same JS and CSS filenames as the local build. The résumé, all four linked GitHub repositories and the Paint Collection demo returned HTTP 200. This checks reachability only. Résumé contents, visual layout and demo workflows still need review.

The latest project addition was Paint Collection on December 15. Five projects are listed, including ChocAn Data Center and String DSL Interpreter. Experience lists the IDX software internship and VolunteerNet. Lan reports finishing the final PSU term, completing capstone, an additional AWS cloud engineering internship at IDX and a full-stack course website.

## Next edits in priority order

- [x] **Verify graduation and honors.** PSU’s unofficial transcript confirms a B.S. in Computer Science awarded December 12, 2026, summa cum laude. Overall GPA was 3.99 including transfer credits. PSU institutional GPA was 3.98.
- [x] Updated homepage, education and search description for graduation.
- [x] Added the AWS internship separately from summer software development. PropertyLite is credited to IDX.
- [x] **Collect VolunteerNet capstone evidence.** See the progress log for individual contributions, delivery status and publication limits.
- [x] Updated VolunteerNet reporting, request workflows and verification history. Linked the public website.
- [x] **Programming Intensive website** — Lan confirmed that Paint Collection is the PSU Programming Intensive full-stack team project. The existing portfolio entry includes the repository, live demo and individual contributions. No additional project entry is needed.
- [x] Updated the one-page website resume and reviewed its rendered layout. Production build and link rendering checks passed locally.
- [x] Switched site and resume to the professional Gmail address. Lan confirmed continued employment at Analog Devices.

## Presentation and maintenance

- [ ] Add a screenshot or short walkthrough to the strongest projects. Show the Paint Collection search-to-mix flow. For VolunteerNet, a sanitized example would help visitors who cannot access the app.
- [x] Website, demo and repository links render independently.
- [ ] Test navigation, résumé access and project links on mobile and desktop after edits. Check that a visitor can try the paint mixer without modifying anyone else's saved data.

## Progress log

### December 19, 2026 · IDX Exchange · PropertyLite

Lan reported completing the remote AWS Cloud Engineer Intern role. The supplied summary gives September 17–December 17, 2026. IDX supplied PropertyLite, a small sample application for practicing AWS deployment. Lan clarified that he wrote no code. Keep this exercise under the internship and credit IDX for the application.

**Draft experience bullet** — Participated in AWS deployment exercises using PropertyLite, a sample real estate application provided by IDX Exchange.

**Scope to confirm** — Which deployment, configuration, monitoring or testing steps did Lan perform personally? The project documentation describes migration and recovery results but does not establish individual contributions. Leave those metrics out of personal accomplishments pending clarification.

**Peer feedback** — Three anonymous AWS Cloud nomination comments appear under two forms of Lan’s name in `aws_cloud_idx_nominator.png`. They highlight consistent meeting attendance, useful feedback, follow-through on weekly deliverables and willingness to answer teammates’ questions. Use these themes for a teamwork interview example. Gather one specific question Lan helped resolve and what changed for the team. Confirm permission before publishing direct quotes or the screenshot.

**Evidence for later review** — See `week-12/README.md` and `week-12/runbooks/disaster-recovery.md` in the IDX AWS project. The supplied summary leaves clean redeployment after teardown, final billing and formal employer acceptance unconfirmed.

### December 19, 2026 · North Plains Volunteer Network (NPVN)

**Full-Stack Developer · PSU sponsored capstone · Summer–Fall 2026 · Completed**

Lan worked on a five-developer team extending [VolunteerNet.org](https://volunteernet.org/), an existing nonprofit platform connecting seniors with volunteers. A previous team designed the original architecture. Lan presented the architecture and request lifecycle at the final presentation. Local Git history shows 18 non-merge commits from August 18 through November 18.

**Draft portfolio bullets**

- Added three dashboard metrics using React and SQL. Administrators can see fulfilled requests, fulfillment percentage and unique clients served. Counting distinct clients prevents repeat requests from inflating the client count.
- Extended React and Hono API workflows so administrators could create personal service requests and claim open requests. Displayed assigned volunteers in request lists and detail views.
- Authored three PostgreSQL migrations for home addresses, driver’s license verification and transportation access policies. Updated database verification scripts for the address schema.

**Engineering decisions for interviews**

- Lan built the verification interface, expiration date handling, API and database support. Enforcement disrupted existing volunteer accounts. The team bypassed enforcement while retaining the verification workflow. Describe the transportation restriction and warning banner as rolled back. Avoid claiming active enforcement.
- When a teammate’s migration used the same sequence number, Lan renumbered the home address migration from 0020 to 0021 to preserve the migration order.

**Evidence and limits** — The supplied summary reports a live application. Confirm individual feature deployment before claiming production use. Keep source private. Consult final presentation slides 23–34 for architecture and slide 37 for contribution credit. For optional visuals, use an approved dashboard or request screenshot with fictional data. Personal test results, coverage, usage, time savings and performance gains remain undocumented. WCAG 2.1 AA was a requirement, with compliance unverified.

### Fall 2026 · Coursework confirmed by transcript

Paint Collection was the Programming Intensive project. Use the transcript course title CS 465P — Full Stack Web Development (A). Both Software Engineering Capstone I (CS 469, summer) and II (CS 470, fall) received passing grades. Keep the transcript private.

### Template for future entries

Copy this section for each new update. Keep private employer details, credentials and real client data out of this repository.

### [Date] · [Project or role]

- Official name, dates, course or employer, team size —
- Who needed what —
- What I personally built or changed —
- Tools I used and why —
- Challenge, decision and tradeoff —
- How I tested it —
- Result, handoff or measurable change and supporting evidence —
- Public links or approved screenshots —
- Open questions and next step —
