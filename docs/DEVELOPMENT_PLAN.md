# TutorMatch Development Plan

This is the working plan for building TutorMatch from the project requirements. Keep it current when a feature is implemented, a business rule is decided, or the next milestone changes. A screen or local preview does not count as a completed feature: completion means the flow is connected to persistent data, validated, permission checked, and handles its expected success and failure cases.

## Current project state

The project is a Next.js and TypeScript frontend prototype. It has useful responsive UI and sample data, but no configured database, backend service, authentication provider, private file storage, or payment integration. The visible flows generally do not save or transmit data.

| Area | Current state | Evidence in the app |
|---|---|---|
| Landing and navigation | Prototype present | `app/page.tsx`, shared site components |
| Student registration | Form prototype; account and ID image are not saved | `app/sign-up/page.tsx`, `components/site/sign-up-form.tsx` |
| Sign in | Form prototype; any valid form navigates without checking credentials | `app/sign-in/page.tsx`, `components/site/sign-in-form.tsx` |
| Student verification | Informational form; no submit handling or review workflow | `app/verification/page.tsx` |
| Tutor application | Multi-step preview; application/results are not submitted or saved | `app/become-a-tutor/page.tsx`, `components/site/tutor-application-wizard.tsx` |
| Tutor/course discovery | Search and filters operate on local sample data | `app/tutors/page.tsx`, `components/site/tutor-directory.tsx`, `lib/sample-data.ts` |
| Tutor profile and booking | Booking preview; no slot reservation or booking record | `app/tutors/[id]/page.tsx`, `components/site/tutor-booking-panel.tsx` |
| Dashboards and admin tools | UI shells present; no connected data or permissions | `app/dashboard/page.tsx`, `app/tutor-dashboard/page.tsx`, `app/admin/page.tsx` |
| Shared backend and operations | Not present | No database, API, auth, private storage, payment, or notification integration configured |

The latest project work completed the main student, tutor, and administrator preview journeys and a cross-route copy and navigation pass. No implementation milestone in this plan is complete end to end yet.

## How to use this plan

- Work on the **Next up** item unless a dependency or user decision blocks it.
- Mark a milestone complete only when the complete-feature definition above is met.
- Keep unresolved product and provider decisions in the decision register. Do not invent policy values or academic eligibility rules.
- Update the status and next item after each meaningful implementation change.

## Next up

**Frontend-only work is the current scope. Backend, database, authentication provider, file storage, and payment integration decisions are deferred.** Keep all current flows clearly in preview mode and do not connect external services as part of this UI pass.

The student and tutor entry journeys explain their verification prerequisites, and sign-in returns to the tutor application when requested. Tutor discovery/profile/booking labels sample records, supports course, format, availability, rate-range, and rating filters, and keeps booking at a review plus verification gate. Student, tutor, and administrator dashboards show their sections and honest preview states. Admin has local interactive verification, per-course tutor review, course-suggestion review, catalogue management, user status/audit, and booking/dispute review previews. Student and tutor dashboards include fictional conversations with local unread states and message composition, fictional notification cards with local read controls, and a review experience with a local student form preview, completed-session eligibility gate, and sample tutor responses. No messages or reviews are sent or saved. Dashboard section links resolve to their sections, the shared focus style covers keyboard controls, and dashboard navigation and notification actions have more comfortable touch targets. The homepage and shared footer now identify the frontend preview. Navigation, footer, dashboard, and admin section destinations resolve to existing routes or sections. Keep the single-account rule visible: an account can be used as a student and a tutor. **Next:** the frontend-only work order is complete. Backend work remains deferred; no provider or architecture choices have been made.

The dashboards are interface previews only; role-based access, records, and management actions still require later backend work. Milestone statuses below describe end-to-end feature completion and must not be marked complete from visual work alone.

## Milestones

Status meanings: **Not started** means no meaningful implementation; **Prototype** means UI or local behavior exists but the required real workflow is incomplete; **In progress** means persistent implementation has begun; **Blocked** means a listed decision or dependency must be resolved first; **Complete** means the full requirement is working and checked.

| # | Milestone | Status | Exit condition |
|---:|---|---|---|
| 0 | Architecture and launch decisions | Deferred | Record database/backend, auth, private file storage, hosting, and the immediate provider choices when backend implementation is scheduled. Record unresolved later policy separately; do not block unrelated frontend work on decisions that are not yet needed. |
| 1 | Shared foundation, accounts, and authentication | Prototype | Persistent users support one or both roles; registration, login/logout, email verification, secure sessions, password reset, and server-side role/verification checks work. Establish reusable validation, error handling, and data-access patterns. |
| 2 | University, programme, and course catalogue | Prototype | Persistent multi-university model and admin-managed programmes/courses exist; flexible course search works; missing-course suggestions can be reviewed; tutors can only be surfaced for approved courses. |
| 3 | Student identity verification | Prototype | Private ID upload, email ownership state, pending/review/verified/rejected/more-info states, admin decisions and reasons, resubmission, and authorised access work with retention controls. |
| 4 | Tutor applications and course qualification | Prototype | Verified students apply per course, upload results privately, see application status/reasons, and resubmit or appeal; admins can approve/reject each course independently and request information. Do not add an unapproved minimum grade rule. |
| 5 | Tutor profiles and discovery | Prototype | Approved tutors manage profile, session types, and permitted pricing; students search/filter real tutors; recommendation order follows course approval, availability, requested format, then ratings/reviews. |
| 6 | Availability and booking lifecycle | Prototype | Tutors manage recurring availability and blocks; booking validates duration and availability, prevents overlap and concurrent double-booking, and retains confirmed slots when future availability changes. Booking records and student/tutor booking views are persistent. Payment-dependent confirmation remains gated on milestone 7. |
| 7 | Payments, commission, earnings, and payouts | Not started | Provider capability is confirmed; verified idempotent payment/webhook flow, holds, refunds, commission accounting, tutor balances, payout records, reconciliation, and safe failure handling work. Do not describe a provider balance as escrow without legal/provider validation. |
| 8 | Session completion, cancellation, rescheduling, and disputes | Not started | Agreed policies are implemented; both parties can complete/report sessions; disputes hold payout where supported; cancellation/refund and rescheduling transitions are recorded and notified. |
| 9 | Messaging and notifications | Not started | Participant-only conversations and private restricted attachments work; in-app/email notifications and relevant reminders are delivered with read state and rate limits. Add SMS only after provider/cost decision. |
| 10 | Student, tutor, and administrator dashboards | Prototype | Role-specific dashboard shells show account, verification, application, course, booking, payment, message, notification, review, and admin sections. Connected data and server-side permissions remain required for completion. |
| 11 | Ratings, reviews, and moderation | Not started | Only eligible completed bookings can create one review; edit window, reporting, tutor response, moderation, and private student reliability handling work. |
| 12 | Security, privacy, and launch readiness | Not started | Access control, private document handling, retention/deletion/export processes, audit logs, rate limits, upload protections, backups, monitoring, and operational recovery are in place; legal/payment obligations are validated for the chosen providers and jurisdiction. |

Some work can proceed in parallel after the shared foundation, but milestone dependencies still apply. In particular, real discovery depends on the catalogue and tutor approvals; paid booking depends on availability and payment decisions; earnings depend on payment records and completion/dispute rules.

## Decision register

Resolve a decision before implementation depends on it. Values below are intentionally left open where the requirements do not decide them.

| Decision | State | Needed before |
|---|---|---|
| Backend/database stack | Open | Milestone 1 |
| Authentication/session provider | Open | Milestone 1 |
| Private document storage and retention implementation | Open | Milestone 3 |
| Hosting/deployment | Open | Production release |
| Payment provider and supported mobile money methods | Open | Milestone 7 |
| Whether provider supports the desired hold/release and payout workflow; legal treatment of funds | Open | Milestone 7 |
| Commission rate | Open | Milestone 7 |
| Tutor price limits | Open | Milestone 5 / pricing enforcement |
| Cancellation windows and refund amounts | Open | Milestone 8 |
| Completion confirmation deadline and one-sided confirmation procedure | Open | Milestone 8 |
| Dispute timelines and outcomes | Open | Milestone 8 |
| Minimum academic grade | Undecided; do not assume one | Milestone 4, only if product owner establishes a rule |
| SMS provider and costs | Open | SMS notifications |
| Optional user 2FA policy | Open | Authentication hardening |

## Requirements that must remain true

- A single account can act as student and tutor; do not create separate accounts for the two roles.
- A verified student identity is required before booking or applying to tutor. Browsing remains available before identity verification.
- Tutor qualification approval is per course and requires administrator review. Passing a course is not proof of teaching ability; do not make up grade thresholds.
- Students may search for courses outside their own programme. Only tutors approved for the selected course are eligible.
- A browser redirect or local success message is not proof of authentication, verification, payment, booking, or application submission.
- Payment state must come from server-verified provider events. Prevent duplicate payments and double bookings, and preserve financial and administrative audit records.
- Student IDs and academic results are sensitive: use private storage and least-privilege, short-lived access for authorised reviewers.
- External meeting platforms are in scope; custom video conferencing, group messaging, a learning library, university database integration, automatic qualification approval, and public student ratings are out of the initial scope.

## Suggested implementation order after milestone 0

1. Create the shared persistent user model and account/auth flows with role and verification states.
2. Build the university/programme/course model and admin catalogue operations.
3. Connect private ID uploads and administrator student verification.
4. Connect the tutor application, per-course review, and private results uploads.
5. Replace sample-only discovery with approved tutor records and profile management.
6. Implement availability and booking records, then decide and integrate payments before enabling paid confirmation.
7. Add lifecycle operations, dashboards, communications, reviews, and production security in dependency order.

## Frontend-only work order

This order is active while backend work is deferred. It improves the prototype journeys without implying that any data is saved or any action is real.

1. Student sign-up and first-use flow: clarify role choice and how one account can use both roles; show email verification and student identity verification as separate UI states; make navigation into browse and booking previews coherent.
2. Tutor application flow: make prerequisites, per-course review, draft/progress, results upload preview, and final submission preview states understandable; preserve the rule that no minimum grade is assumed.
3. Student and tutor dashboard shells: provide clear account, verification, booking, application, and profile states with realistic empty, pending, and preview content.
4. Administrator review UI: provide verification and course-by-course tutor application review screens with decision/reason states, using clearly identified sample data. Interactive local review previews now cover verification, tutor courses, catalogue suggestions and management, user actions, bookings, and disputes.
5. Cross-flow polish: responsive behavior, accessible form labels and keyboard use, consistent loading/empty/error/success preview states, and reliable navigation between journeys. Main pass complete; add further UI fixes as specific gaps are identified.

For each UI task, keep claims honest: a preview must say whether information was saved or submitted, and controls that cannot act should not appear to perform a real transaction.

## Progress log

| Date | Update |
|---|---|
| 2026-12-26 | Initial plan created from the supplied complete project requirements and a review of the current repository. Existing account, verification, tutor application, discovery, and booking work is classified as prototype UI/local behavior. |
| 2026-12-26 | User deferred backend work. Frontend-only work order added; the immediate focus is the student account and first-use UI journey. Architecture decisions are marked deferred. |
| 2026-12-26 | Added Student/Tutor/Both account choice to student sign-up and clarified that the account setup and next-step links are previews. Next UI task is the student verification preview flow. |
| 2026-12-26 | Reworked the student verification screen into separate email-ownership and ID-review steps. Added required-field validation and an honest local preview state with Pending, Under review, Verified, Rejected, and More information required examples. Next UI task is to show the verification gate in the booking preview. |
| 2026-12-26 | Added verification-required messaging at the booking preview and a route to verification. Browsing and session detail review remain available; the unconnected preview does not show a real confirmation step. Next UI task is the tutor application verification prerequisite. |
| 2026-12-26 | Updated the tutor application preview to use one existing account, removed duplicate password and student ID card collection, and added the verification prerequisite at entry and completion. Its finish state clearly says the application is not submitted. Next UI task is consistency across tutor discovery, profiles, and booking. |
| 2026-12-26 | Added an existing-account sign-in path that returns to the tutor application. The preview explains that profile details will be reused and that actual profile loading requires the deferred auth/backend work; manual fields are labeled as preview inputs for now. |
| 2026-12-26 | Added rate-range and minimum-rating discovery filters, made course matches score ahead of tutor names, filled the missing sample course label, and marked directory/profile/booking facts as sample data. Next UI task is the student dashboard shell. |
| 2026-12-26 | Added `/dashboard` with student quick actions, verification status guidance, session empty states, and message/notification/payment preview sections. Added student workspace navigation and changed homepage tutor discovery calls to open browsing without requiring sign-in. Next UI task is the tutor dashboard shell. |
| 2026-12-26 | Added `/tutor-dashboard` with application status, approved course, session, availability, earnings, message, notification, and review sections. Added workspace navigation between student and tutor dashboards and labeled all unavailable data as preview. Next UI task is the administrator dashboard shell. |
| 2026-12-26 | Added `/admin` with overview metrics and UI sections for identity verification, tutor course reviews, catalogue, users, bookings, finance, disputes, moderation, and audit history. Clearly labeled the route as an unprotected layout preview with no real records or sensitive uploads. Dashboard milestone remains Prototype; next is cross-flow UI polish. |
| 2026-12-26 | Cross-flow polish: added missing Privacy and Terms placeholder routes without inventing policy text; repaired footer links to missing earnings/guidelines routes; added student/tutor dashboard links in the footer; added hero-slider pause/play controls, reduced-motion-aware auto-advance, and pressed state for slide selectors. Encoding scan found no malformed UTF-8 text; terminal rendering was misleading for the Ghana cedi symbol. Next is the form validation and mobile/keyboard pass. |
| 2026-12-26 | Added visible focus-within rings to hidden file-upload controls on signup, student verification, and tutor results upload so keyboard focus is visible on the drop zone. Remaining polish: inspect mobile layouts and form feedback, then sweep routes and preview wording. |
| 2026-12-26 | Finished the main cross-flow pass: form steps retain native/custom validation, upload controls show visible keyboard focus, footer destinations resolve, and preview copy stays clear. Removed the unconfirmed 6:00 PM booking cutoff and GH₵1–1000 price range because those policies remain undecided. No malformed text sequences were found. Next UI task is interactive administrator review previews. |
| 2026-12-26 | Added local interactive sample admin reviews: verification can move through Pending, Under review, Verified, Rejected, and More information required; rejection and information requests require a reason. Tutor course decisions are independent, and a local activity log records the preview actions. No real documents or accounts are exposed. Next UI task is missing-course suggestions and catalogue review. |
| 2026-12-26 | Added a student missing-course suggestion preview with course code/name and optional programme, plus local admin approve/reject/request-information controls for a fictional catalogue suggestion. Decisions require reasons where appropriate and do not change the sample catalogue. Next UI task is sample catalogue management for universities, programmes, and courses. |
| 2026-12-26 | Added local catalogue management previews for universities, programmes, and courses with add, edit, activate, and deactivate controls. Programme and course entries require a parent association in the form; no changes leave page state. Next UI task is sample user management and audit history. |
| 2026-12-26 | Added fictional user management with local suspend/restore actions and required reasons, a local account action audit history, and explicit Super Administrator/Operations Administrator role labels with permissions left unconfigured. Next UI task is booking and dispute management preview interactions. |
| 2026-12-26 | Added local sample booking case reviews for cancellation, rescheduling, no-show, and dispute reports; added review notes and a completion-confirmation explainer. Policy-dependent refunds, deadlines, and payout changes remain untouched. Next UI task is messaging and notification-center previews. |
| 2026-12-26 | Added fictional student and tutor inboxes with sample conversations, local unread/read state, and message composition that never sends or persists; added role-specific notification previews with local read controls. Integrated both into the dashboards. Next UI task is a ratings and reviews experience preview with a clear completed-session eligibility gate. |
| 2026-12-27 | Added student and tutor review previews. The student view explains that only completed sessions qualify; the tutor view shows fictional review cards and responses. Both are clearly labeled and have no submission or persistence. Finished the dashboard pass: section links point to existing sections, global focus styling applies to keyboard navigation, and navigation and notification actions have larger touch targets. Next: review remaining routes for clear preview-only claims and working internal links. |
| 2026-12-27 | Finished the route sweep. Added a frontend-preview disclosure to the homepage and clarified the shared footer description. Confirmed navigation, footer, dashboard, and admin section destinations resolve; enlarged admin section chips for mobile touch use. Frontend-only work order is complete; backend remains deferred. |
| 2026-12-27 | Added a fictional completed-session review form preview for students, with accessible star ratings and a local confirmation that makes clear the review is not sent or stored. Backend work remains deferred. |
