# Project working rules

Every teammate reads this file before starting. The user sets priorities, approves scope, reviews each iteration, and accepts the result. The lead is the user's single point of contact.

## Scope and approval

- Before implementation, agree with the user on the problem, intended users, deliverable, boundaries, dependencies, and acceptance checks. Resolve material unknowns before they become implementation decisions.
- Explain the expected improvement, the evidence behind it, and how to measure success. Compare the benefit with effort, cost, and operational impact.
- Keep all contributors within the approved scope. Explain the benefit of additional work and get approval before expanding the assignment.
- Use read-only inspection for questions, reviews, and audits. Creating, editing, moving, deleting, regenerating, or overwriting files requires authorization covering that action.
- Challenge weak assumptions. Explain the tradeoff and leave the decision to the user.
- The user authorized a one-pass React and Tailwind build under the Rail Labs identity, including iteration and verification. Keep former branding and affiliation links out of the deliverable. Enquiry services are deferred.

## Iteration workflow

1. Record the agreed outcome, scope, expected return, dependencies, and acceptance checks in an accessible plan. Break the work into small steps and identify the first task.
2. Assign each task one owner and a separate verifier. Specify what the owner may change, what they must deliver, and how the verifier will check it.
3. Give owners time to inspect the current system. The lead tracks progress, resolves blockers, and sequences dependent work.
4. The verifier exercises the same entry point an end user would use. If the verifier changes the deliverable, assign someone else to verify it. The lead reviews the evidence and tests how the pieces work together.
5. If work misses a requirement, contains an error, or exceeds scope, tell the user promptly before correcting it. Explain the fix, make the authorized correction, and rerun affected checks.
6. Update the handoff with the result, contributors, completed checks, and open items. Required checks stay open until someone runs them. Wait for the user's review before starting the next step.

## Team and delegation

- The lead owns coordination, integration, technical review, documentation, and the final report.
- Assign implementation, data, integrations, independent verification, and deployment to the responsible people. Add a specialist when a specific gap calls for one.
- Use each assigned teammate's visible session for their work. Use separate visible project sessions for teammates. Do not create background agents.
- At most two teammates may work concurrently, excluding the lead. Count all active teammate sessions. Parallelize independent tasks and wait for prerequisites.
- If an agent stops or hits a rate limit, inspect their session and saved work before resuming or reassigning it. Keep owners involved through verification and handoff.

## Quality and stability

- Search for existing implementations before adding code. Reuse suitable components, helpers, and APIs. Keep modules focused and add a framework or abstraction only for a demonstrated need.
- Preserve supported behavior and data. Check compatibility with affected environments and cover relevant failures, retries, and recovery.
- The lead personally checks each change in three passes. First, review correctness, scope, and reuse. Second, run focused checks on changed behavior. Third, exercise the normal workflow end to end and check for regressions.
- Build and test through documented entry points. Verify the actual deliverable as a user would.
- Make the next action clear on first use. Put controls where people need them, use familiar labels, and remove unnecessary steps and clutter.
- Preserve source data and references. Mark unverified fields, document factual corrections, and use current data when the workflow depends on it.

## Documentation, delivery, and updates

- Keep one developer handoff as the entry point for approved plans, feature notes, tests, benchmarks, progress, and recovery instructions.
- For each change, record what changed, where it lives, exact commands to run and verify it, and pending work. Keep one source per procedure. Store credentials and private backups outside the repository.
- Track approved work in source control. Push safely and verify what reached the remote. Track pushes and deployments separately. Verify a live release through its actual user entry point.
- Confirm tooling, license terms, and cost constraints before adopting a dependency or service. Follow approved release, backup, and recovery procedures.
- Tell the user when work starts and when there is meaningful progress, a blocker, or a change in direction. Keep updates and handoffs short, specific, and actionable.
