export const categories = [
  { id: 'c1', name: 'Academics', color: '#2563EB', taskCount: 4 },
  { id: 'c2', name: 'Freelancing', color: '#0D9488', taskCount: 3 },
  { id: 'c3', name: 'Part-time Job', color: '#D97706', taskCount: 2 },
  { id: 'c4', name: 'Personal', color: '#7C3AED', taskCount: 2 },
];

export const categoryColors = [
  '#2563EB',
  '#0D9488',
  '#D97706',
  '#7C3AED',
  '#DC2626',
  '#DB2777',
  '#4F46E5',
  '#059669',
];

const today = new Date();
const at = (days, hours = 10, minutes = 0) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
};

export const tasks = [
  {
    id: 't1',
    title: 'Submit SE assignment',
    description: 'Upload PDF to LMS before midnight.',
    categoryId: 'c1',
    priority: 'High',
    startAt: at(0, 9, 0),
    deadline: at(0, 23, 59),
    completed: false,
    remind: true,
  },
  {
    id: 't2',
    title: 'Client wireframe review',
    description: 'Share Figma link and collect feedback.',
    categoryId: 'c2',
    priority: 'High',
    startAt: at(0, 14, 0),
    deadline: at(0, 18, 0),
    completed: false,
    remind: true,
  },
  {
    id: 't3',
    title: 'Grocery run',
    description: 'Milk, eggs, bread, coffee.',
    categoryId: 'c4',
    priority: 'Low',
    startAt: at(0, 19, 0),
    deadline: at(0, 20, 30),
    completed: false,
    remind: false,
  },
  {
    id: 't4',
    title: 'Read chapter 5 notes',
    description: 'Prepare for midterm quiz.',
    categoryId: 'c1',
    priority: 'Medium',
    startAt: at(1, 10, 0),
    deadline: at(2, 12, 0),
    completed: false,
    remind: true,
  },
  {
    id: 't5',
    title: 'Invoice for March sprint',
    description: 'Send invoice via email with hours breakdown.',
    categoryId: 'c2',
    priority: 'Medium',
    startAt: at(1, 11, 0),
    deadline: at(3, 17, 0),
    completed: false,
    remind: false,
  },
  {
    id: 't6',
    title: 'Shift handover notes',
    description: 'Write summary for evening staff.',
    categoryId: 'c3',
    priority: 'Medium',
    startAt: at(2, 16, 0),
    deadline: at(2, 18, 0),
    completed: false,
    remind: true,
  },
  {
    id: 't7',
    title: 'Lab report draft',
    description: 'Finish introduction and methodology.',
    categoryId: 'c1',
    priority: 'High',
    startAt: at(-2, 9, 0),
    deadline: at(-1, 23, 59),
    completed: false,
    remind: true,
  },
  {
    id: 't8',
    title: 'Update portfolio site',
    description: 'Add latest freelance case study.',
    categoryId: 'c2',
    priority: 'Low',
    startAt: at(-3, 15, 0),
    deadline: at(-2, 20, 0),
    completed: false,
    remind: false,
  },
  {
    id: 't9',
    title: 'Team standup prep',
    description: 'List blockers and progress points.',
    categoryId: 'c3',
    priority: 'Low',
    startAt: at(-1, 8, 0),
    deadline: at(-1, 9, 0),
    completed: true,
    remind: false,
  },
  {
    id: 't10',
    title: 'Pay phone bill',
    description: 'Due this cycle.',
    categoryId: 'c4',
    priority: 'Medium',
    startAt: at(-4, 12, 0),
    deadline: at(-3, 23, 59),
    completed: true,
    remind: false,
  },
  {
    id: 't11',
    title: 'Group project meeting',
    description: 'Discuss module division with teammates.',
    categoryId: 'c1',
    priority: 'Medium',
    startAt: at(0, 16, 30),
    deadline: at(0, 17, 30),
    completed: false,
    remind: true,
  },
];

export function getCategoryById(id) {
  return categories.find((c) => c.id === id);
}

export function formatDeadline(iso) {
  const d = new Date(iso);
  const now = new Date();
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();

  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (sameDay) return `Today · ${time}`;

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const isTomorrow =
    d.getFullYear() === tomorrow.getFullYear() &&
    d.getMonth() === tomorrow.getMonth() &&
    d.getDate() === tomorrow.getDate();
  if (isTomorrow) return `Tomorrow · ${time}`;

  return `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })} · ${time}`;
}

export function isSameDay(iso, ref = new Date()) {
  const d = new Date(iso);
  return (
    d.getFullYear() === ref.getFullYear() &&
    d.getMonth() === ref.getMonth() &&
    d.getDate() === ref.getDate()
  );
}

export function filterTasks(list, tab) {
  const now = new Date();
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);

  switch (tab) {
    case 'Today':
      return list.filter(
        (t) => !t.completed && new Date(t.deadline) >= startOfToday && new Date(t.deadline) <= endOfToday
      );
    case 'Upcoming':
      return list.filter((t) => !t.completed && new Date(t.deadline) > endOfToday);
    case 'Overdue':
      return list.filter((t) => !t.completed && new Date(t.deadline) < startOfToday);
    case 'Completed':
      return list.filter((t) => t.completed);
    default:
      return list;
  }
}
