# User Stories for GitHub Project Issues

These user stories are written to be small enough to become GitHub Project issues. They are intentionally concrete, but still leave room for participants to make design and implementation decisions.

The repository starts as an empty skeleton. Story 1 is the first feature participants implement.

## Where to Start

| When | Stories |
| --- | --- |
| **Core for the day** | 1 (create a topic), 2 (list topics), 5 (view a topic), in that order |
| **Bonus** | 3 (search), if you finish the core |
| **After the course** | All the others |

Pick one story and finish it before you start the next. Each story lists the stories it builds directly on under "Depends on". Those may have dependencies of their own.

## Topic Discovery

### Story 1: Create a topic manually

**Core.** Depends on: none.

As a topic owner, I want to create a new topic so that the team has a place to capture and improve guidance for that subject.

Acceptance criteria:

- the user can enter a title, a summary, an initial guidance text, and their own name as creator
- when all four fields are filled in, submitting saves the topic and shows a confirmation with its title
- a saved topic keeps its four values and the time it was created after the app restarts
- when a field is empty or contains only spaces, nothing is saved and an error message names that field
- after an error, the text the user already entered is still in the form

### Story 2: List ambulance topics

**Core.** Depends on: Story 1.

As an ambulance clinician, I want to see a list of operational topics so that I can quickly find relevant guidance.

Acceptance criteria:

- every saved topic appears in the list exactly once
- each topic shows its title, summary, and last updated date
- a topic that has never been changed shows the date it was created as last updated
- the most recently updated topic is at the top
- when there are no topics, the page shows a message saying so instead of an empty list

### Story 3: Search topics by keyword

**Bonus.** Depends on: Story 2.

As an ambulance clinician, I want to search topics by keyword so that I can find relevant guidance without browsing manually.

Possible acceptance criteria:

- provide a text search input
- return topics where the title or summary matches the keyword
- optional extra: also search the full guidance text
- show an empty state when no topics match

### Story 4: Filter topics by area

Depends on: Story 2.

As an ambulance clinician, I want to filter topics by clinical or operational area so that I can narrow the list to the kind of guidance I need.

Possible acceptance criteria:

- support at least one filter dimension
- show active filters clearly
- allow filters to be cleared

### Story 5: View topic details

**Core.** Depends on: Story 2.

As an ambulance clinician, I want to open a topic and read its current guidance so that I understand the current recommendation.

Acceptance criteria:

- selecting a topic in the list opens a page for that topic
- the page shows the title, summary, full guidance text, owner, and last updated date
- the owner is the person who created the topic
- line breaks in the guidance text are kept
- each topic has its own address, and opening that address directly shows the same topic
- an address for a topic that does not exist shows a "not found" message

### Story 6: See why the guidance exists

Depends on: Story 5 and Story 7.

As an ambulance clinician, I want to see the rationale behind a recommendation so that I understand why I am expected to work this way.

Possible acceptance criteria:

- show a rationale or explanation section
- link the explanation to one or more supporting sources

## Submission of New Information

### Story 7: Submit a source

Depends on: none.

As a contributor, I want to submit a source, such as a debrief report or a research finding, so that field learning and new evidence can be reviewed against current guidance.

Possible acceptance criteria:

- capture title, date, source type, and free-text content or summary
- capture metadata that fits the source type, such as a citation for a research finding
- support a small fixed list of source types, including debrief report and research finding
- save the submission as a source item
- show the source type in the source view

## AI-Assisted Analysis

### Story 8: Generate a source summary

Depends on: Story 7. Also needs access to a language model.

As a topic owner, I want a submitted source to have an AI-generated summary so that I can review it faster.

Possible acceptance criteria:

- create and store a generated summary
- show that the summary is system-generated

### Story 9: Suggest related topics

Depends on: Story 1 and Story 7. Also needs access to a language model.

As a reviewer, I want the system to suggest which topic a new source belongs to so that triage is faster.

Possible acceptance criteria:

- generate one or more suggested topics
- show that the suggestions are proposals, not final decisions

### Story 10: Flag possible conflict

Depends on: Story 8 and Story 9. Also needs access to a language model.

As a topic owner, I want the system to flag when new information may conflict with current guidance so that I can review it quickly.

Possible acceptance criteria:

- compare submitted material to current topic guidance
- mark items with a possible conflict state
- show a short reason for the flag

## Review and Approval

### Story 11: Create a change proposal

Depends on: Story 10. Also needs access to a language model.

As a topic owner, I want a possible conflict to produce a draft change proposal so that I can review and refine the suggested update.

Possible acceptance criteria:

- create a change proposal linked to a topic and one or more sources
- include proposed updated guidance text

### Story 12: Review and decide on a change proposal

Depends on: Story 11.

As an approver, I want to review, edit, and then approve or reject a proposed change so that only guidance checked by a professional becomes current.

Possible acceptance criteria:

- show the proposed text
- allow the text to be edited before approval
- record whether the proposal was approved or rejected
- record who made the decision and when

### Story 13: Publish a new topic version

Depends on: Story 12.

As an approver, I want an approved proposal to create a new topic version so that the updated guidance becomes visible to users.

Possible acceptance criteria:

- create a new topic version on approval
- mark the new version as current

## Traceability and History

### Story 14: View topic version history

Depends on: Story 13.

As a reviewer, I want to see previous versions of a topic, what each one is based on, and who approved it so that I can understand how and why the guidance has changed.

Possible acceptance criteria:

- list previous versions with publication date
- show a human-readable summary of what changed in each version
- link each version to the proposal that caused it
- list the source items linked to the version, with title and source type
- show who approved the version and when
