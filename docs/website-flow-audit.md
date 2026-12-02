# Navigalex website flow audit

2 December 2026 · Public advisory journey and admin console

The main obstacle was the gap between choosing a business problem and seeing the next relevant service. For example, a finance visitor could open a lender-readiness service, choose its self-check and land on a general questionnaire. The revised path goes directly to the debt-service check. A visitor who already knows the problem can go straight from a service scope to a prefilled inquiry.

| Area reviewed | Finding | Change |
| --- | --- | --- |
| Home | The guided questionnaire appeared before the service areas. Cards repeated standards, mechanisms and team labels. The engagement process appeared again below. | Preserved the hero, placed four business areas immediately after it, reduced card copy and kept the detailed process on How We Work. |
| Guided scoping | Eight cards repeated the same action. Earlier chat replies could point to the currently selected topic instead of the issue discussed in that reply. | Simplified the cards and tied each chat handoff to its own matched issue. |
| Services | All eleven cards displayed implementation details before visitors had chosen a scope. Connections between practices appeared as prose. | Kept filters and search. Each card opens a shareable scope with deliverables, timing, exclusions, one related service and a scoping-call action. |
| Readiness checks | Service-specific tool links opened the general benchmark. Partial answers could appear to be a completed result. | Linked each service to its matching tool, labelled preliminary results and linked results to the relevant service area. |
| About and How We Work | Visitors finished reading without an obvious continuation. | About now leads to services. How We Work leads to the call request. |
| Contact | Optional commercial details competed with scheduling, contact details and the actual question. | Grouped company, role and revenue behind one optional disclosure. Kept selected scope editable and phone requirements conditional on contact method. |
| Navigation and notices | Pages shared one browser title. Policy notices could open without moving keyboard focus. | Added route titles, current-page indicators and focus handling for both notices. |
| Admin | Sign-in instructions were repeated, the account label was hardcoded, and header actions competed for space on narrow screens. | Connected labels to their inputs, used the signed-in account name, shortened dashboard tabs and allowed actions to wrap. |

## Verification and limits

All seven primary production URLs returned HTTP 200 before release. Local checks covered the six public pages, admin entry, legacy entry points, all eleven service scopes, related destinations, the service-to-tool handoff, inquiry prefill, and the privacy and scope notices. Browser checks used 360px and 1366px widths.

TypeScript, the production build and repository static checks passed. Runtime API checks used isolated test data. The sandbox blocked the standard test launcher's IPC socket, so the same runtime assertions ran with Node's tsx loader. Live email delivery, real payments, provider-backed AI and access to production admin records were outside the verification. The audit measures navigation and task completion in tests. Conversion impact requires production visitor data after release.
