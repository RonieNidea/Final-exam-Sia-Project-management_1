// dashboard.js

// ─────────────────────────────────────────────
// DASHBOARD STATE HELPERS
// ─────────────────────────────────────────────

function getAllTasks() {
  return Object.values(initialTasks || {});
}

function getTasksByStatus(status) {
  return getAllTasks().filter(t => t.status === status);
}

function getTasksByPriority(priority) {
  return getAllTasks().filter(t => t.priority === priority);
}

function getOverdueTasks() {
  const now = new Date();

  return getAllTasks().filter(t => {
    if (!t.dueDate) return false;
    if (t.status === "done") return false;

    return new Date(t.dueDate) < now;
  });
}

function getTasksByUser(userId) {
  return getAllTasks().filter(t =>
    t.assignees?.includes(userId)
  );
}

// ─────────────────────────────────────────────
// RENDER DASHBOARD
// ─────────────────────────────────────────────

function renderDashboard() {
  const root = document.getElementById("dashboard");

  if (!root) return;

  const tasks = getAllTasks();

  const total = tasks.length;
  const done = getTasksByStatus("done").length;
  const inProgress = getTasksByStatus("inprogress").length;
  const todo = getTasksByStatus("todo").length;
  const review = getTasksByStatus("review").length;
  const overdue = getOverdueTasks().length;

  const urgent = getTasksByPriority("urgent").length;

  root.innerHTML = `
    <div class="dashboard-grid">

      <!-- TOTAL -->
      <div class="dash-card">
        <h3>📋 Total Tasks</h3>
        <p>${total}</p>
      </div>

      <!-- DONE -->
      <div class="dash-card">
        <h3>✅ Completed</h3>
        <p>${done}</p>
      </div>

      <!-- IN PROGRESS -->
      <div class="dash-card">
        <h3>⚡ In Progress</h3>
        <p>${inProgress}</p>
      </div>

      <!-- TODO -->
      <div class="dash-card">
        <h3>🟡 To Do</h3>
        <p>${todo}</p>
      </div>

      <!-- REVIEW -->
      <div class="dash-card">
        <h3>👀 Review</h3>
        <p>${review}</p>
      </div>

      <!-- OVERDUE -->
      <div class="dash-card danger">
        <h3>🔥 Overdue</h3>
        <p>${overdue}</p>
      </div>

      <!-- URGENT -->
      <div class="dash-card warning">
        <h3>🚨 Urgent</h3>
        <p>${urgent}</p>
      </div>

    </div>

    <hr />

    <h2>📊 Task Breakdown</h2>

    <div class="progress-section">

      ${renderProgressBar("Todo", todo, total, "#4D96FF")}
      ${renderProgressBar("In Progress", inProgress, total, "#FFA552")}
      ${renderProgressBar("Review", review, total, "#FF6EB4")}
      ${renderProgressBar("Done", done, total, "#6BCB77")}

    </div>

    <hr />

    <h2>🔥 Overdue Tasks</h2>

    <div class="task-list">

      ${
        getOverdueTasks().length
          ? getOverdueTasks()
              .map(t => `
                <div class="mini-task danger-task">
                  <strong>${t.title}</strong>
                  <span>Due: ${t.dueDate}</span>
                </div>
              `)
              .join("")
          : "<p>No overdue tasks 🎉</p>"
      }

    </div>

    <hr />

    <h2>🚨 Urgent Tasks</h2>

    <div class="task-list">

      ${
        getTasksByPriority("urgent").length
          ? getTasksByPriority("urgent")
              .map(t => `
                <div class="mini-task urgent-task">
                  <strong>${t.title}</strong>
                  <span>Status: ${t.status}</span>
                </div>
              `)
              .join("")
          : "<p>No urgent tasks 👍</p>"
      }

    </div>
  `;
}

// ─────────────────────────────────────────────
// PROGRESS BAR COMPONENT
// ─────────────────────────────────────────────

function renderProgressBar(label, value, total, color) {
  const percent = total ? (value / total) * 100 : 0;

  return `
    <div class="progress-block">

      <div class="progress-label">
        <span>${label}</span>
        <span>${value}/${total}</span>
      </div>

      <div class="progress-bar">
        <div
          class="progress-fill"
          style="width:${percent}%; background:${color};"
        ></div>
      </div>

    </div>
  `;
}

// ─────────────────────────────────────────────
// USER STATS (OPTIONAL EXTENSION)
// ─────────────────────────────────────────────

function renderUserStats() {
  const container = document.getElementById("user-stats");

  if (!container) return;

  container.innerHTML = SEED_USERS.map(user => {
    const tasks = getTasksByUser(user.id);
    const done = tasks.filter(t => t.status === "done").length;

    return `
      <div class="user-card">

        <div class="user-avatar" style="background:${user.color}">
          ${user.avatar}
        </div>

        <div>
          <strong>${user.name}</strong>
          <p>${done}/${tasks.length} tasks done</p>
        </div>

      </div>
    `;
  }).join("");
}

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderDashboard();
  renderUserStats();
});

// Optional: re-render when tasks update
function refreshDashboard() {
  renderDashboard();
  renderUserStats();
}
const DashboardEvents = {
  listeners: [],

  subscribe(fn) {
    this.listeners.push(fn);
  },

  emit() {
    this.listeners.forEach(fn => fn());
  }
};

// ─────────────────────────────────────────────
// WRAP TASK UPDATES (IMPORTANT)
// ─────────────────────────────────────────────

// Call this instead of directly modifying tasks in other files
function updateTask(taskId, updates) {
  if (!initialTasks[taskId]) return;

  initialTasks[taskId] = {
    ...initialTasks[taskId],
    ...updates
  };

  DashboardEvents.emit();
}

// Add new task (centralized version)
function createTask(task, boardId, listId) {
  const id = task.id || ("t" + Math.random().toString(36).slice(2, 9));

  initialTasks[id] = {
    ...task,
    id
  };

  initialBoards[boardId]
    .lists[listId]
    .taskIds.push(id);

  DashboardEvents.emit();

  return id;
}

// Move task between lists (sync dashboard)
function moveTask(taskId, fromList, toList) {
  const board = initialBoards[currentBoardId];

  // remove from old list
  board.lists[fromList].taskIds =
    board.lists[fromList].taskIds.filter(id => id !== taskId);

  // add to new list
  if (!board.lists[toList].taskIds.includes(taskId)) {
    board.lists[toList].taskIds.push(taskId);
  }

  // update status
  initialTasks[taskId].status = toList;

  DashboardEvents.emit();
}

// ─────────────────────────────────────────────
// AUTO REFRESH DASHBOARD + BOARD
// ─────────────────────────────────────────────

function initDashboardSync() {
  DashboardEvents.subscribe(() => {
    renderDashboard();

    // also refresh board if it exists
    if (typeof renderBoard === "function") {
      renderBoard();
    }

    if (typeof renderUserStats === "function") {
      renderUserStats();
    }
  });
}

// ─────────────────────────────────────────────
// QUICK FILTER ACTIONS (OPTIONAL UI SUPPORT)
// ─────────────────────────────────────────────

function filterTasksByStatus(status) {
  const tasks = getTasksByStatus(status);

  const container = document.getElementById("filtered-view");

  if (!container) return;

  container.innerHTML = tasks.length
    ? tasks.map(t => `
        <div class="mini-task">
          <strong>${t.title}</strong>
          <span>${t.status}</span>
        </div>
      `).join("")
    : "<p>No tasks found</p>";
}

// ─────────────────────────────────────────────
// INIT (UPDATED)
// ─────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  initDashboardSync();

  renderDashboard();
  renderUserStats();
});