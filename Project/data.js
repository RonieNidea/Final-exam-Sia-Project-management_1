
const COLORS = {
  bg: "#FFF9F0",
  card: "#FFFFFF",
  border: "#1a1a1a",
  shadow: "#1a1a1a",
  primary: "#FF6B6B",
  secondary: "#4ECDC4",
  accent: "#FFE66D",
  purple: "#A78BFA",
  orange: "#FFA552",
  green: "#6BCB77",
  blue: "#4D96FF",
  pink: "#FF6EB4",
  dark: "#1a1a1a",
  muted: "#6b7280",
  lightBg: "#FFF3E0",
};

// ─────────────────────────────────────────────────────────
// PRIORITY COLORS
// ─────────────────────────────────────────────────────────
const PRIORITY_COLORS = {
  low: {
    bg: "#D1FAE5",
    text: "#065F46",
    border: "#6BCB77",
  },
  medium: {
    bg: "#FEF3C7",
    text: "#92400E",
    border: "#FFA552",
  },
  high: {
    bg: "#FEE2E2",
    text: "#991B1B",
    border: "#FF6B6B",
  },
  urgent: {
    bg: "#EDE9FE",
    text: "#4C1D95",
    border: "#A78BFA",
  },
};

// ─────────────────────────────────────────────────────────
// STATUS COLORS
// ─────────────────────────────────────────────────────────
const STATUS_COLORS = {
  todo: {
    bg: "#E0F2FE",
    text: "#0C4A6E",
    border: "#4D96FF",
  },
  inprogress: {
    bg: "#FEF9C3",
    text: "#713F12",
    border: "#FFE66D",
  },
  review: {
    bg: "#FCE7F3",
    text: "#831843",
    border: "#FF6EB4",
  },
  done: {
    bg: "#DCFCE7",
    text: "#14532D",
    border: "#6BCB77",
  },
};

// ─────────────────────────────────────────────────────────
// USERS
// ─────────────────────────────────────────────────────────
const SEED_USERS = [
  {
    id: "u1",
    name: "Alex Kim",
    avatar: "AK",
    color: COLORS.primary,
  },
  {
    id: "u2",
    name: "Jordan Lee",
    avatar: "JL",
    color: COLORS.secondary,
  },
  {
    id: "u3",
    name: "Sam Rivera",
    avatar: "SR",
    color: COLORS.purple,
  },
  {
    id: "u4",
    name: "Taylor Mo",
    avatar: "TM",
    color: COLORS.orange,
  },
];

// ─────────────────────────────────────────────────────────
// LABELS
// ─────────────────────────────────────────────────────────
const SEED_LABELS = [
  {
    id: "l1",
    name: "Bug",
    color: "#FF6B6B",
  },
  {
    id: "l2",
    name: "Feature",
    color: "#4ECDC4",
  },
  {
    id: "l3",
    name: "Design",
    color: "#A78BFA",
  },
  {
    id: "l4",
    name: "Backend",
    color: "#4D96FF",
  },
  {
    id: "l5",
    name: "Frontend",
    color: "#FFE66D",
  },
];

// ─────────────────────────────────────────────────────────
// BOARDS
// ─────────────────────────────────────────────────────────
const initialBoards = {
  b1: {
    id: "b1",
    name: "🚀 Product Launch",
    color: COLORS.primary,

    lists: {
      todo: {
        id: "todo",
        name: "To Do",
        taskIds: ["t1", "t2"],
      },

      inprogress: {
        id: "inprogress",
        name: "In Progress",
        taskIds: ["t3"],
      },

      review: {
        id: "review",
        name: "Review",
        taskIds: ["t4"],
      },

      done: {
        id: "done",
        name: "Done",
        taskIds: ["t5"],
      },
    },

    listOrder: [
      "todo",
      "inprogress",
      "review",
      "done",
    ],
  },

  b2: {
    id: "b2",
    name: "🎨 Design System",
    color: COLORS.purple,

    lists: {
      todo: {
        id: "todo",
        name: "To Do",
        taskIds: ["t6"],
      },

      inprogress: {
        id: "inprogress",
        name: "In Progress",
        taskIds: ["t7"],
      },

      review: {
        id: "review",
        name: "Review",
        taskIds: [],
      },

      done: {
        id: "done",
        name: "Done",
        taskIds: ["t8"],
      },
    },

    listOrder: [
      "todo",
      "inprogress",
      "review",
      "done",
    ],
  },
};

// ─────────────────────────────────────────────────────────
// TASKS
// ─────────────────────────────────────────────────────────
const initialTasks = {

  t1: {
    id: "t1",
    title: "Set up CI/CD pipeline",
    description:
      "Configure GitHub Actions for automated testing and deployment.",

    priority: "high",
    status: "todo",

    assignees: ["u1", "u2"],

    labels: ["l4"],

    dueDate: "2025-06-10",

    subtasks: [
      {
        id: "s1",
        title: "Write test scripts",
        status: "completed",
      },

      {
        id: "s2",
        title: "Configure Docker",
        status: "ongoing",
      },

      {
        id: "s3",
        title: "Set up staging env",
        status: "pending",
      },
    ],

    comments: [
      {
        id: "c1",
        user: "u2",
        text: "Started looking into GitHub Actions yesterday!",
        ts: "2025-06-01T10:00",
      },
    ],
  },

  t2: {
    id: "t2",
    title: "Write onboarding docs",

    description:
      "Create onboarding documentation for new users.",

    priority: "medium",
    status: "todo",

    assignees: ["u3"],

    labels: ["l2"],

    dueDate: "2025-06-15",

    subtasks: [
      {
        id: "s4",
        title: "Draft outline",
        status: "completed",
      },
    ],

    comments: [],
  },

  t3: {
    id: "t3",
    title: "Implement dark mode",

    description:
      "Add dark/light mode toggle.",

    priority: "medium",
    status: "inprogress",

    assignees: ["u4"],

    labels: ["l3", "l5"],

    dueDate: "2025-06-08",

    subtasks: [
      {
        id: "s5",
        title: "CSS variables setup",
        status: "completed",
      },

      {
        id: "s6",
        title: "Toggle component",
        status: "ongoing",
      },
    ],

    comments: [],
  },

  t4: {
    id: "t4",
    title: "Fix login page bug",

    description:
      "Users are unable to login with special characters.",

    priority: "urgent",
    status: "review",

    assignees: ["u1", "u3"],

    labels: ["l1"],

    dueDate: "2025-06-03",

    subtasks: [
      {
        id: "s7",
        title: "Reproduce bug",
        status: "completed",
      },
    ],

    comments: [
      {
        id: "c3",
        user: "u3",
        text: "Fixed! Ready for review.",
        ts: "2025-06-02T09:15",
      },
    ],
  },

  t5: {
    id: "t5",
    title: "Launch landing page",

    description:
      "Go live with the new landing page.",

    priority: "high",
    status: "done",

    assignees: ["u2", "u4"],

    labels: ["l2", "l3"],

    dueDate: "2025-05-30",

    subtasks: [],

    comments: [
      {
        id: "c4",
        user: "u2",
        text: "Launched successfully 🎉",
        ts: "2025-05-30T16:00",
      },
    ],
  },

  t6: {
    id: "t6",
    title: "Design button variants",

    description:
      "Create all button styles.",

    priority: "low",
    status: "todo",

    assignees: ["u3"],

    labels: ["l3", "l5"],

    dueDate: "2025-06-20",

    subtasks: [],

    comments: [],
  },

  t7: {
    id: "t7",
    title: "Icon library audit",

    description:
      "Review and standardize icons.",

    priority: "medium",
    status: "inprogress",

    assignees: ["u4"],

    labels: ["l3"],

    dueDate: "2025-06-12",

    subtasks: [
      {
        id: "s8",
        title: "Audit current icons",
        status: "ongoing",
      },
    ],

    comments: [],
  },

  t8: {
    id: "t8",
    title: "Typography scale complete",

    description:
      "Finalize typography scale.",

    priority: "low",
    status: "done",

    assignees: ["u1"],

    labels: ["l3"],

    dueDate: "2025-05-25",

    subtasks: [],

    comments: [],
  },
};

// ─────────────────────────────────────────────────────────
// NOTIFICATIONS
// ─────────────────────────────────────────────────────────
const initialNotifs = [
  {
    id: "n1",
    text: "Alex assigned you to Fix login page bug",
    read: false,
    ts: "2025-06-02T09:00",
    taskId: "t4",
  },

  {
    id: "n2",
    text: "Jordan commented on Implement dark mode",
    read: false,
    ts: "2025-06-02T14:30",
    taskId: "t3",
  },

  {
    id: "n3",
    text: "Task Launch landing page is complete 🎉",
    read: true,
    ts: "2025-05-30T16:05",
    taskId: "t5",
  },
];