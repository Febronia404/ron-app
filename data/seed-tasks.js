/* Tasks the app drops into her list, one time each.
 *
 * Shape of each entry:
 *   { id: "seed-<something unique>", text: "what she sees", date: "YYYY-MM-DD" }
 *
 * The id is what makes it safe: the app remembers which ids it has already
 * applied (localStorage "ron.v1.seededTasks"), so a task is never added twice
 * and never comes back after she deletes or edits it. Give every new entry a
 * new id, then add it here and it lands in her list on the next open.
 * These become normal tasks: tick, edit, delete, move to another day.
 */
const SEED_TASKS = [
  { id: 'seed-20261210-1', text: 'Sec 5 network', date: '2026-12-10' },
  { id: 'seed-20261210-2', text: 'Sec 6 network', date: '2026-12-10' },
  { id: 'seed-20261210-3', text: 'Lec network 7 pm', date: '2026-12-10' },
  { id: 'seed-20261210-4', text: 'Task 2 network', date: '2026-12-10' },
  { id: 'seed-20261210-5', text: 'Q network', date: '2026-12-10' },
  { id: 'seed-20261210-6', text: 'D krt 10 pm', date: '2026-12-10' },
  { id: 'seed-20261210-7', text: 'CA', date: '2026-12-10' }
];
