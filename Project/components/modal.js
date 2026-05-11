// modal.js

let currentTaskId = null;

// OPEN MODAL
function openTaskModal(taskId) {
  currentTaskId = taskId;

  const task = initialTasks[taskId];
  if (!task) return;

  document.getElementById("modal-title").innerText = task.title;
  document.getElementById("modal-description").innerText =
    task.description || "No description";

  document.getElementById("modal-priority").innerText = task.priority;
  document.getElementById("modal-status").innerText = task.status;
  document.getElementById("modal-due").innerText =
    task.dueDate || "No due date";

  renderSubtasks(task.subtasks);
  renderChecklist(task.checklist);
  renderComments(task.comments);

  document.getElementById("modal-overlay").style.display = "flex";
}

// CLOSE MODAL
function closeTaskModal() {
  document.getElementById("modal-overlay").style.display = "none";
  currentTaskId = null;
}

// ─────────────────────────────
// SUBTASKS
// ─────────────────────────────

function renderSubtasks(subtasks = []) {
  const container = document.getElementById("modal-subtasks");

  container.innerHTML = subtasks.length
    ? subtasks
        .map(
          (s) => `
      <div class="subtask">
        <input type="checkbox" ${
          s.status === "completed" ? "checked" : ""
        } onchange="toggleSubtask('${s.id}')"/>
        <span>${s.title}</span>
        <small>${s.status}</small>
      </div>
    `
        )
        .join("")
    : "<p>No subtasks</p>";
}

function toggleSubtask(subtaskId) {
  const task = initialTasks[currentTaskId];
  if (!task) return;

  task.subtasks = task.subtasks.map((s) =>
    s.id === subtaskId
      ? {
          ...s,
          status: s.status === "completed" ? "pending" : "completed",
        }
      : s
  );

  openTaskModal(currentTaskId);
}

// ─────────────────────────────
// CHECKLIST
// ─────────────────────────────

function renderChecklist(list = []) {
  const container = document.getElementById("modal-checklist");

  container.innerHTML = list.length
    ? list
        .map(
          (c) => `
      <div class="check-item">
        <input type="checkbox" ${
          c.done ? "checked" : ""
        } onchange="toggleCheck('${c.id}')"/>
        <span>${c.text}</span>
      </div>
    `
        )
        .join("")
    : "<p>No checklist</p>";
}

function toggleCheck(id) {
  const task = initialTasks[currentTaskId];

  task.checklist = task.checklist.map((c) =>
    c.id === id ? { ...c, done: !c.done } : c
  );

  openTaskModal(currentTaskId);
}

// ─────────────────────────────
// COMMENTS
// ─────────────────────────────

function renderComments(comments = []) {
  const container = document.getElementById("modal-comments");

  container.innerHTML = comments.length
    ? comments
        .map(
          (c) => `
      <div class="comment">
        <strong>${c.user}</strong>
        <p>${c.text}</p>
        <small>${c.ts}</small>
      </div>
    `
        )
        .join("")
    : "<p>No comments yet</p>";
}

function addComment() {
  const input = document.getElementById("comment-input");
  const text = input.value.trim();
  if (!text) return;

  const task = initialTasks[currentTaskId];

  task.comments.push({
    id: "c" + Math.random().toString(36).slice(2, 8),
    user: "You",
    text,
    ts: new Date().toISOString(),
  });

  input.value = "";
  openTaskModal(currentTaskId);
}