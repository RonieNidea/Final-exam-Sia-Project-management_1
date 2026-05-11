// taskcard.js

function createTaskCard(task) {
  const div = document.createElement("div");
  div.className = "task-card";
  div.draggable = true;

  // ─────────────────────────────
  // Drag support
  // ─────────────────────────────
  div.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", task.id);
    div.classList.add("dragging");
  });

  div.addEventListener("dragend", () => {
    div.classList.remove("dragging");
  });

  // ─────────────────────────────
  // Open modal on click
  // ─────────────────────────────
  div.addEventListener("click", () => {
    openTaskModal(task.id);
  });

  // ─────────────────────────────
  // Subtask progress
  // ─────────────────────────────
  const done = task.subtasks.filter(s => s.status === "completed").length;
  const total = task.subtasks.length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  // ─────────────────────────────
  // Labels
  // ─────────────────────────────
  const labelsHTML = (task.labels || [])
    .map(labelId => {
      const label = SEED_LABELS.find(l => l.id === labelId);
      if (!label) return "";
      return `
        <span class="task-label" style="background:${label.color}22; color:${label.color}; border:1px solid ${label.color}">
          ${label.name}
        </span>
      `;
    })
    .join("");

  // ─────────────────────────────
  // Priority color
  // ─────────────────────────────
  const priorityColors = {
    low: "#6BCB77",
    medium: "#FFA552",
    high: "#FF6B6B",
    urgent: "#A78BFA"
  };

  // ─────────────────────────────
  // Card UI
  // ─────────────────────────────
  div.innerHTML = `
    <div class="task-header">
      <div class="task-labels">
        ${labelsHTML}
      </div>

      <span class="task-priority" style="border-color:${priorityColors[task.priority]}">
        ${task.priority.toUpperCase()}
      </span>
    </div>

    <div class="task-title">
      ${task.title}
    </div>

    ${
      total > 0
        ? `
      <div class="task-progress">
        <small>${done}/${total} subtasks</small>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${percent}%"></div>
        </div>
      </div>
    `
        : ""
    }

    <div class="task-footer">
      <div class="assignees">
        ${(task.assignees || [])
          .map(id => {
            const user = SEED_USERS.find(u => u.id === id);
            return user
              ? `<div class="avatar" title="${user.name}">${user.avatar}</div>`
              : "";
          })
          .join("")}
      </div>

      ${
        task.dueDate
          ? `<div class="due-date">📅 ${task.dueDate}</div>`
          : ""
      }
    </div>
  `;

  return div;
}