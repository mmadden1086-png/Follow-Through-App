# Follow-Through App — Manual Regression & Feature Test Checklist

**App:** https://follow-through-87d50.web.app/focus  
**Testers:** Matt, Megan  
**Legend:** ✅ Pass | ❌ Fail | ⚠️ Partial | — N/A

---

## 1. Authentication

| # | Test | Matt | Megan | Notes |
|---|------|------|-------|-------|
| 1.1 | Login screen appears on first visit (no session) | | | |
| 1.2 | Wrong password shows error message | | | |
| 1.3 | Matt can log in with correct credentials | | | |
| 1.4 | Megan can log in with correct credentials | | | |
| 1.5 | Visiting /focus when logged out redirects to login | | | |
| 1.6 | Sign out returns to login screen | | | |
| 1.7 | Session persists after browser refresh | | | |

---

## 2. Navigation

| # | Test | Result | Notes |
|---|------|--------|-------|
| 2.1 | Bottom nav shows: Focus, Tasks, Dates, Activity, Menu | | |
| 2.2 | All 5 tabs navigate correctly without errors | | |
| 2.3 | Active tab is visually highlighted | | |
| 2.4 | Back/forward browser buttons work without breaking state | | |
| 2.5 | App renders correctly on mobile (iOS Safari, Android Chrome) | | |

---

## 3. Focus Tab

| # | Test | Result | Notes |
|---|------|--------|-------|
| 3.1 | Focus tab loads and shows "Do This Next" or an all-done message | | |
| 3.2 | Not-started task shows **Start** as primary action | | |
| 3.3 | In-progress task shows **Done** as primary action | | |
| 3.4 | **Start** button transitions task to in_progress | | |
| 3.5 | **Done** button completes task and shows next task | | |
| 3.6 | **Snooze** button appears as secondary action | | |
| 3.7 | Snooze hides the task and shows next | | |
| 3.8 | Quick Win section only appears when easy tasks exist | | |
| 3.9 | Adaptive message is contextually relevant | | |
| 3.10 | Date night nudge appears mid-month when no date is planned | | |
| 3.11 | No JS console errors on load | | |
| 3.12 | Focus Mode (from Menu) shows only the next task | | |

---

## 4. Tasks Tab — Filters & Buckets

| # | Test | Result | Notes |
|---|------|--------|-------|
| 4.1 | **Me** filter is active by default | | |
| 4.2 | **Partner** filter shows Megan's tasks | | |
| 4.3 | **Both** filter shows all shared tasks | | |
| 4.4 | **Today** bucket shows tasks due today | | |
| 4.5 | **Upcoming** bucket shows future tasks | | |
| 4.6 | **Backlog** bucket shows undated tasks | | |
| 4.7 | **Snoozed** bucket shows snoozed tasks | | |
| 4.8 | Empty buckets show appropriate empty state (not blank/broken) | | |

---

## 5. Tasks Tab — Task Creation

| # | Test | Result | Notes |
|---|------|--------|-------|
| 5.1 | Quick Add input opens and accepts text | | |
| 5.2 | Pressing Enter / tapping Add creates the task | | |
| 5.3 | New task appears in the correct bucket immediately | | |
| 5.4 | Full task form accessible (title, notes, assignee, due date, due time) | | |
| 5.5 | Due time uses 12-hour dropdown | | |
| 5.6 | Urgency field is present and selectable | | |
| 5.7 | Effort options: Quick, Medium, Heavy | | |
| 5.8 | Category field is present | | |
| 5.9 | "Done when" field is present | | |
| 5.10 | "Why this matters" field is present | | |
| 5.11 | Repeat settings are accessible from the form | | |
| 5.12 | Assigned to: Matt / Megan / Both | | |
| 5.13 | Requester field is present | | |
| 5.14 | AI "Done definition" generator works | | |
| 5.15 | AI "Why this matters" generator produces relevant text | | |
| 5.16 | Generated text avoids negative/guilt language | | |

---

## 6. Tasks Tab — Duplicate Prevention

| # | Test | Result | Notes |
|---|------|--------|-------|
| 6.1 | Submitting the same title twice shows a duplicate modal | | |
| 6.2 | Duplicate modal offers: Update existing, Keep both, Cancel | | |
| 6.3 | "Update existing" updates the original task | | |
| 6.4 | "Keep both" creates a second task | | |
| 6.5 | "Cancel" dismisses without creating anything | | |
| 6.6 | Quick Add submit is locked while processing (no double-submit) | | |

---

## 7. Tasks Tab — Task Lifecycle

| # | Test | Result | Notes |
|---|------|--------|-------|
| 7.1 | Task can be started (→ in_progress) | | |
| 7.2 | Task can be completed (→ completed) | | |
| 7.3 | Undo toast appears after completion | | |
| 7.4 | Undo reverses the completion | | |
| 7.5 | Task can be snoozed — appears in Snoozed bucket | | |
| 7.6 | Task can be rescheduled with new due date | | |
| 7.7 | Task can be edited (title, notes, all fields) | | |
| 7.8 | Delete shows confirmation dialog | | |
| 7.9 | Delete confirmation: Cancel keeps task | | |
| 7.10 | Delete confirmation: Confirm removes task | | |
| 7.11 | Completed task can be reopened from Activity | | |
| 7.12 | Aging indicators appear on stale tasks | | |
| 7.13 | Task history is recorded and visible in detail view | | |
| 7.14 | Status timestamps update correctly | | |

---

## 8. Tasks Tab — Search & Utilities

| # | Test | Result | Notes |
|---|------|--------|-------|
| 8.1 | Search input filters tasks by title | | |
| 8.2 | Search shows empty state when no match found | | |
| 8.3 | Reprioritize: "Keep top 3" works | | |
| 8.4 | Reprioritize: "Simplify list" works | | |
| 8.5 | Check-In: identifies dragging/stale tasks | | |
| 8.6 | Check-In: Reschedule option works | | |
| 8.7 | Check-In: Remove option works | | |
| 8.8 | Check-In: Reassign option works | | |
| 8.9 | Upcoming deadlines shows tasks in next 7 days | | |

---

## 9. Repeat System

| # | Test | Result | Notes |
|---|------|--------|-------|
| 9.1 | Repeat field visible in task creation/edit | | |
| 9.2 | Repeat types available: None, Weekly, Biweekly, Monthly, Specific days | | |
| 9.3 | Saving repeat settings persists correctly | | |
| 9.4 | Task card shows "Repeats … / Next …" for repeating tasks | | |
| 9.5 | Completing a repeating task generates next occurrence | | |
| 9.6 | No duplicate task created when next occurrence generates | | |
| 9.7 | Completed repeating task moves to Snoozed between cycles | | |
| 9.8 | Repeating task reactivates when next due date arrives | | |
| 9.9 | "Skip this time" skips one cycle without stopping the repeat | | |
| 9.10 | "Pause repeat" stops future occurrences | | |
| 9.11 | Repeat history is visible in task detail | | |
| 9.12 | Repeat cycles are shown in Activity tab | | |

---

## 10. Dates Tab

| # | Test | Result | Notes |
|---|------|--------|-------|
| 10.1 | Dates tab loads without errors | | |
| 10.2 | Monthly status is shown: Not planned / Planned / Completed | | |
| 10.3 | Add Idea button opens form | | |
| 10.4 | Add Idea form: title (required), description, category, budget, duration, location, tags | | |
| 10.5 | Category options: At home, Outing, Food, Creative, Adventure, Relaxing | | |
| 10.6 | Budget options: Free, Low, Medium, High | | |
| 10.7 | Duration options: 30–60 min, 1–2h, 2–4h, Half day | | |
| 10.8 | Location options: Home, Out, Either | | |
| 10.9 | Saved idea appears in the idea list | | |
| 10.10 | **"Pick for us"** selects one idea using weighted logic | | |
| 10.11 | Highly rated ideas are more likely to be suggested | | |
| 10.12 | Recently done ideas are less likely (recency penalty) | | |
| 10.13 | "Haven't done in a while" tag appears when relevant | | |
| 10.14 | "Best choice" label shown on top suggestion | | |
| 10.15 | Generator filters by budget, duration, type | | |
| 10.16 | Max 3 suggestions shown at once | | |
| 10.17 | Browse Ideas list is filterable | | |
| 10.18 | "Choose this" CTA on individual idea cards works | | |
| 10.19 | Confirming a date creates a task: "Date night: {idea}" in Tasks | | |
| 10.20 | Date night task includes due date/time and date-night tag | | |
| 10.21 | Completing a date night task shows rating modal | | |
| 10.22 | Rating modal: 👍/👎, 1–5 rating, notes, wouldRepeat | | |
| 10.23 | Rating data saved in dateHistory collection | | |
| 10.24 | Mid-month nudge appears if no date planned by mid-month | | |
| 10.25 | Monthly planning: only one date per month (no weekly logic) | | |

---

## 11. Activity Tab

| # | Test | Result | Notes |
|---|------|--------|-------|
| 11.1 | Activity tab loads without errors | | |
| 11.2 | Weekly progress bar is visible and accurate | | |
| 11.3 | Per-user stats shown (Matt vs Megan) | | |
| 11.4 | Points total is correct | | |
| 11.5 | Weekly goal metric shown | | |
| 11.6 | Completed count matches actual completions | | |
| 11.7 | Missed count is calculated correctly | | |
| 11.8 | Open count is correct | | |
| 11.9 | Reliability % is calculated correctly | | |
| 11.10 | Avg completion time shown | | |
| 11.11 | Days with follow-through shown | | |
| 11.12 | Tasks in a row (streak) shown | | |
| 11.13 | Clicking metrics opens drilldown modals | | |
| 11.14 | Completed tasks modal lists correct tasks | | |
| 11.15 | Streak view shows streak history | | |
| 11.16 | Reliability breakdown modal opens | | |
| 11.17 | Avg time by effort breakdown shown | | |
| 11.18 | Missed tasks section accurate | | |
| 11.19 | Recently Handled section shows recent completions | | |
| 11.20 | Reopen action on recent tasks works | | |
| 11.21 | Completed Timeline shows historical feed | | |
| 11.22 | Timeline items: Reopen and Schedule repeat work | | |
| 11.23 | Date Night section: dates this month count | | |
| 11.24 | Date Night: avg rating shown | | |
| 11.25 | Date Night: last date shown | | |
| 11.26 | Date Night: months completed shown | | |
| 11.27 | "Do again" CTA on date entries works | | |
| 11.28 | Repeat Cycles section shows recurring task history | | |
| 11.29 | Partner Activity shows Megan's recent actions | | |
| 11.30 | Insights: tasks needing cleanup identified | | |
| 11.31 | Insights: repeat candidates identified | | |
| 11.32 | Insights: Fix action works | | |
| 11.33 | Insights: Convert to repeat works | | |

---

## 12. Menu Tab

| # | Test | Result | Notes |
|---|------|--------|-------|
| 12.1 | Focus Mode toggle is present | | |
| 12.2 | Focus Mode toggle persists state across sessions | | |
| 12.3 | Low Energy Mode toggle is present | | |
| 12.4 | Low Energy Mode prioritizes Quick tasks in Focus tab | | |
| 12.5 | Start Here shortcut navigates to first task | | |
| 12.6 | Evening Wrap-Up shows summary of day | | |
| 12.7 | Clear Today prompts confirmation | | |
| 12.8 | Clear Today (confirmed) removes today's task dates | | |
| 12.9 | Move all tasks to tomorrow prompts confirmation | | |
| 12.10 | Move all (confirmed) reschedules all Today tasks | | |
| 12.11 | Notifications Settings section visible | | |
| 12.12 | Push notification status shown (enabled/disabled/blocked) | | |
| 12.13 | Sign out button present and functional | | |

---

## 13. Notifications

| # | Test | Result | Notes |
|---|------|--------|-------|
| 13.1 | Push notification arrives when a task is assigned to you | | |
| 13.2 | Push notification arrives when your task is completed by partner | | |
| 13.3 | Due soon notification fires at the right time | | |
| 13.4 | Morning digest notification arrives | | |
| 13.5 | Evening wrap-up notification arrives | | |
| 13.6 | Notification token validated on login | | |
| 13.7 | Notification subscription resets correctly after sign-out | | |

---

## 14. Rewards & Smart Features

| # | Test | Result | Notes |
|---|------|--------|-------|
| 14.1 | Quick task completion awards 1 point | | |
| 14.2 | Medium task completion awards 2 points | | |
| 14.3 | Heavy task completion awards 3 points | | |
| 14.4 | Points total updates immediately after completion | | |
| 14.5 | AI "Done definition" generator runs without error | | |
| 14.6 | AI "Why this matters" generator runs without error | | |
| 14.7 | Generated "Why" avoids guilt/negative language | | |
| 14.8 | Why-strength score only shows when useful | | |
| 14.9 | Smart clarity suggestions appear when task is vague | | |
| 14.10 | Smart repeat suggestions appear when relevant | | |

---

## 15. Safety & Recovery

| # | Test | Result | Notes |
|---|------|--------|-------|
| 15.1 | Undo toast appears for: complete, delete, snooze | | |
| 15.2 | Undo reverses each action correctly | | |
| 15.3 | Aging indicators appear on tasks not touched in 7+ days | | |
| 15.4 | Missed tasks: Retry option works | | |
| 15.5 | Missed tasks: Reschedule option works | | |
| 15.6 | Missed tasks: Remove option works | | |
| 15.7 | "Clear today" moves tasks correctly | | |
| 15.8 | "Move all to tomorrow" works for all Today tasks | | |
| 15.9 | Task history is tracked and visible | | |

---

## 16. Data & Cross-Device

| # | Test | Result | Notes |
|---|------|--------|-------|
| 16.1 | Tasks created by Matt are visible to Megan when assigned to Both | | |
| 16.2 | Task completion by one user updates for the other user | | |
| 16.3 | Date night creation is reflected for both users | | |
| 16.4 | Activity metrics are per-user (not shared totals) | | |
| 16.5 | App works correctly on iOS Safari | | |
| 16.6 | App works correctly on Android Chrome | | |
| 16.7 | App works correctly on desktop Chrome | | |
| 16.8 | No data loss after browser hard refresh | | |
| 16.9 | No data loss if app is closed mid-edit | | |

---

## Known Issues / Notes

| Date | Area | Description | Status |
|------|------|-------------|--------|
| | | | |

---

*Last updated: 2026-04-24*
