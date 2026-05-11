/* =========================================
   STATE
========================================= */

const state = {
  currentView: "board",
  activeBoard: "board1",
  draggedTask: null,

  users: [
    { id: "u1", name: "Alex Kim", avatar: "AK", role: "Admin" },
    { id: "u2", name: "Jordan Lee", avatar: "JL", role: "Member" },
    { id: "u3", name: "Sam Rivera", avatar: "SR", role: "Member" }
  ],

  notifications: [
    { id: 1, text: "Alex assigned you to Fix login bug", read: false },
    { id: 2, text: "Task completed successfully 🎉", read: true }
  ],

  boards: [
    {
      id: "board1",
      name: "🚀 Product Launch",
      columns: {
        todo: {
          id: "todo",
          title: "To Do",
          tasks: [
            {
              id: "task1",
              title: "Set up CI/CD pipeline",
              priority: "high",
              dueDate: "2025-06-10",
              labels: ["backend"],
              users: ["AK", "JL"],
              description: "Configure GitHub Actions for deployment.",
              subtasks: [
                { text: "Write test scripts", completed: true },
                { text: "Configure Docker", completed: false }
              ],
              checklist: [{ text: "Testing framework", completed: false }],
              comments: [
                { user: "Jordan Lee", text: "Started working on GitHub Actions yesterday." }
              ]
            },
            {
              id: "task2",
              title: "Write onboarding docs",
              priority: "medium",
              dueDate: "2025-06-15",
              labels: ["feature"],
              users: ["SR"],
              description: "Create onboarding documentation.",
              subtasks: [],
              checklist: [],
              comments: []
            }
          ]
        },

        inprogress: {
          id: "inprogress",
          title: "In Progress",
          tasks: [
            {
              id: "task3",
              title: "Implement dark mode",
              priority: "medium",
              dueDate: "2025-06-08",
              labels: ["design"],
              users: ["SR"],
              description: "Add dark mode feature.",
              subtasks: [],
              checklist: [],
              comments: []
            }
          ]
        },

        review: {
          id: "review",
          title: "Review",
          tasks: [
            {
              id: "task4",
              title: "Fix login page bug",
              priority: "urgent",
              dueDate: "2025-06-03",
              labels: ["bug"],
              users: ["AK"],
              description: "Fix login validation issue.",
              subtasks: [],
              checklist: [],
              comments: []
            }
          ]
        },

        done: {
          id: "done",
          title: "Done",
          tasks: [
            {
              id: "task5",
              title: "Launch landing page",
              priority: "high",
              dueDate: "2025-05-30",
              labels: ["feature"],
              users: ["JL"],
              description: "Landing page successfully launched.",
              subtasks: [],
              checklist: [],
              comments: []
            }
          ]
        }
      }
    }
  ]
};

/* =========================================
   ELEMENTS
========================================= */

const boardView = document.getElementById("board-view");
const dashboardView = document.getElementById("dashboard-view");
const notificationsView = document.getElementById("notifications-view");
const membersView = document.getElementById("members-view");

const modal = document.getElementById("task-modal");
const modalContent = modal.querySelector(".modal-body");

/* =========================================
   ROLE SYSTEM (BASIC RBAC)
========================================= */

function getCurrentUser() {
  return state.users[0]; // Alex Kim = Admin (default logged-in user)
}

function isAdmin() {
  return getCurrentUser().role === "Admin";
}

/* =========================================
   INIT
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  renderBoard();
  setupModal();
  setupSearch();
});

/* =========================================
   NAVIGATION
========================================= */

function setupNavigation() {
  const navButtons = document.querySelectorAll(".nav-btn");

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      navButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      changeView(btn.dataset.view);
    });
  });
}

function changeView(view) {
  state.currentView = view;

  boardView.classList.add("hidden");
  dashboardView.classList.add("hidden");
  notificationsView.classList.add("hidden");
  membersView.classList.add("hidden");

  if (view === "board") boardView.classList.remove("hidden");
  if (view === "dashboard") dashboardView.classList.remove("hidden");
  if (view === "notifications") notificationsView.classList.remove("hidden");
  if (view === "members") membersView.classList.remove("hidden");
}

/* =========================================
   BOARD RENDER
========================================= */

function renderBoard() {
  const board = state.boards[0];
  const columns = document.querySelectorAll(".kanban-column");

  columns.forEach(col => col.querySelector(".task-list").innerHTML = "");

  Object.keys(board.columns).forEach((key, index) => {
    const columnData = board.columns[key];
    const column = columns[index];
    const taskList = column.querySelector(".task-list");

    columnData.tasks.forEach(task => {
      taskList.appendChild(createTaskCard(task));
    });
  });
}

/* =========================================
   TASK CARD
========================================= */

function createTaskCard(task) {
  const card = document.createElement("div");
  card.className = "task-card";
  card.draggable = true;
  card.dataset.taskId = task.id;

  card.addEventListener("dragstart", dragStart);
  card.addEventListener("click", () => openTaskModal(task));

  const labelsHTML = task.labels.map(label =>
    `<span class="label ${label}">${capitalize(label)}</span>`
  ).join("");

  const usersHTML = task.users.map(u =>
    `<div class="mini-avatar">${u}</div>`
  ).join("");

  let progressHTML = "";
  if (task.subtasks.length) {
    const completed = task.subtasks.filter(s => s.completed).length;
    const percent = (completed / task.subtasks.length) * 100;

    progressHTML = `
      <div class="task-progress">
        <div>${completed}/${task.subtasks.length} subtasks</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${percent}%"></div>
        </div>
      </div>
    `;
  }

  const roleTag = isAdmin()
    ? `<small class="role-tag">Admin View</small>`
    : `<small class="role-tag">Member View</small>`;

  card.innerHTML = `
    <div class="task-labels">
      ${labelsHTML}
      <span class="priority ${task.priority}">
        ${task.priority.toUpperCase()}
      </span>
    </div>

    <h4 class="task-title">${task.title}</h4>

    ${progressHTML}

    <div class="task-footer">
      <div class="task-users">${usersHTML}</div>
      <div class="due-date">📅 ${task.dueDate}</div>
    </div>

    ${roleTag}
  `;

  return card;
}

/* =========================================
   DRAG & DROP
========================================= */

function dragStart(e) {
  state.draggedTask = e.target.dataset.taskId;
}

document.querySelectorAll(".task-list").forEach(list => {
  list.addEventListener("dragover", e => e.preventDefault());

  list.addEventListener("drop", e => {
    e.preventDefault();

    const card = document.querySelector(
      `[data-task-id="${state.draggedTask}"]`
    );

    e.currentTarget.appendChild(card);
  });
});

/* =========================================
   MODAL
========================================= */

function setupModal() {
  document.querySelector(".close-modal")
    .addEventListener("click", closeModal);

  document.querySelector(".modal-overlay")
    .addEventListener("click", closeModal);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
}

function openTaskModal(task) {
  modal.classList.remove("hidden");

  modal.querySelector(".modal-header h2").textContent = task.title;

  modalContent.innerHTML = `
    <div class="modal-section">
      <h3>Description</h3>
      <p>${task.description}</p>
    </div>
  `;
}

function closeModal() {
  modal.classList.add("hidden");
}

/* =========================================
   SEARCH
========================================= */

function setupSearch() {
  document.getElementById("search-input")
    .addEventListener("input", searchTasks);
}

function searchTasks(e) {
  const value = e.target.value.toLowerCase();

  document.querySelectorAll(".task-card").forEach(card => {
    const title = card.querySelector(".task-title").textContent.toLowerCase();
    card.style.display = title.includes(value) ? "block" : "none";
  });
}

/* =========================================
   UTIL
========================================= */

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/* =========================================
   BOARD / TASK ACTIONS (ROLE CHECKED)
========================================= */

document.querySelector(".new-board-btn")
  .addEventListener("click", () => {
    if (!isAdmin()) return alert("Admin only feature");

    const name = prompt("Board name:");
    if (!name) return;

    document.getElementById("boards-list")
      .innerHTML += `<button class="board-btn">${name}</button>`;
  });

document.querySelectorAll(".add-task-btn")
  .forEach(btn => btn.addEventListener("click", e => {
    if (getCurrentUser().role !== "Admin") {
      return alert("Only Admin can add tasks");
    }

    const title = prompt("Task title:");
    if (!title) return;

    const card = document.createElement("div");
    card.className = "task-card";
    card.innerHTML = `<h4>${title}</h4>`;
    e.target.closest(".kanban-column")
      .querySelector(".task-list")
      .appendChild(card);
  }));