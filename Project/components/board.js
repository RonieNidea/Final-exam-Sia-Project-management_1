// board.js

let currentBoardId = "b1";
let draggedTaskId = null;

// ─────────────────────────────────────────
// RENDER BOARD
// ─────────────────────────────────────────
function renderBoard() {
  const boardContainer = document.getElementById("board-container");

  if (!boardContainer) return;

  const board = initialBoards[currentBoardId];

  boardContainer.innerHTML = "";

  board.listOrder.forEach((listId) => {
    const list = board.lists[listId];

    const column = document.createElement("div");
    column.className = "board-column";

    column.dataset.list = listId;

    column.innerHTML = `
      <div class="column-header">
        <h3>${list.name}</h3>
        <span>${list.taskIds.length}</span>
      </div>

      <div class="task-list" id="${listId}">
      </div>

      <div class="add-task-box">
        <input 
          type="text" 
          placeholder="New task..." 
          id="input-${listId}"
        />

        <button onclick="addTask('${listId}')">
          + Add Task
        </button>
      </div>
    `;

    boardContainer.appendChild(column);

    const taskList = column.querySelector(".task-list");

    list.taskIds.forEach((taskId) => {
      const task = initialTasks[taskId];

      if (task) {
        const taskCard = createTaskCard(task);

        taskList.appendChild(taskCard);
      }
    });

    // Drag events
    taskList.addEventListener("dragover", dragOver);
    taskList.addEventListener("drop", dropTask);
  });
}

// ─────────────────────────────────────────
// CREATE TASK CARD
// ─────────────────────────────────────────
function createTaskCard(task) {
  const card = document.createElement("div");

  card.className = "task-card";

  card.draggable = true;

  card.dataset.id = task.id;

  const priorityColor =
    PRIORITY_COLORS[task.priority]?.border || "#ccc";

  card.innerHTML = `
    <div class="task-top">
      <span 
        class="priority-badge"
        style="
          background:${priorityColor}22;
          border:2px solid ${priorityColor};
          color:${priorityColor};
        "
      >
        ${task.priority.toUpperCase()}
      </span>
    </div>

    <h4>${task.title}</h4>

    <p>${task.description || ""}</p>

    <div class="task-footer">
      <span>📅 ${task.dueDate || "No date"}</span>
    </div>
  `;

  // open modal
  card.addEventListener("click", () => {
    openTaskModal(task.id);
  });

  // drag
  card.addEventListener("dragstart", dragStart);

  return card;
}

// ─────────────────────────────────────────
// ADD TASK
// ─────────────────────────────────────────
function addTask(listId) {
  const input = document.getElementById(`input-${listId}`);

  const title = input.value.trim();

  if (!title) return;

  const taskId =
    "t" + Math.random().toString(36).substring(2, 9);

  const task = {
    id: taskId,
    title,
    description: "",
    priority: "medium",
    status: listId,
    assignees: [],
    labels: [],
    dueDate: "",
    subtasks: [],
    comments: [],
  };

  initialTasks[taskId] = task;

  initialBoards[currentBoardId]
    .lists[listId]
    .taskIds.push(taskId);

  input.value = "";

  renderBoard();
}

// ─────────────────────────────────────────
// DRAG START
// ─────────────────────────────────────────
function dragStart(e) {
  draggedTaskId = e.target.dataset.id;

  e.dataTransfer.effectAllowed = "move";
}

// ─────────────────────────────────────────
// DRAG OVER
// ─────────────────────────────────────────
function dragOver(e) {
  e.preventDefault();
}

// ─────────────────────────────────────────
// DROP TASK
// ─────────────────────────────────────────
function dropTask(e) {
  e.preventDefault();

  const targetListId =
    e.currentTarget.id;

  const board =
    initialBoards[currentBoardId];

  // remove from all lists
  board.listOrder.forEach((listId) => {
    const tasks =
      board.lists[listId].taskIds;

    board.lists[listId].taskIds =
      tasks.filter(
        (id) => id !== draggedTaskId
      );
  });

  // add to new list
  board.lists[targetListId]
    .taskIds.push(draggedTaskId);

  // update task status
  initialTasks[draggedTaskId].status =
    targetListId;

  renderBoard();
}

// ─────────────────────────────────────────
// TASK MODAL
// ─────────────────────────────────────────
function openTaskModal(taskId) {
  const task = initialTasks[taskId];

  const modal = document.getElementById("task-modal");

  const modalBody =
    document.getElementById("modal-body");

  modal.style.display = "flex";

  modalBody.innerHTML = `
    <div class="modal-task">

      <h2>${task.title}</h2>

      <p>${task.description || "No description."}</p>

      <div class="task-meta">
        <div>
          <strong>Status:</strong>
          ${task.status}
        </div>

        <div>
          <strong>Priority:</strong>
          ${task.priority}
        </div>

        <div>
          <strong>Due:</strong>
          ${task.dueDate || "None"}
        </div>
      </div>

      <hr />

      <h3>Subtasks</h3>

      <div class="subtasks">
        ${
          task.subtasks.length
            ? task.subtasks
                .map(
                  (sub) => `
              <div class="subtask-item">
                <span>
                  ${
                    sub.status === "completed"
                      ? "✅"
                      : "⬜"
                  }
                </span>

                <span>${sub.title}</span>
              </div>
            `
                )
                .join("")
            : "<p>No subtasks yet.</p>"
        }
      </div>

      <hr />

      <h3>Comments</h3>

      <div class="comments">
        ${
          task.comments.length
            ? task.comments
                .map((comment) => {
                  const user =
                    SEED_USERS.find(
                      (u) =>
                        u.id === comment.user
                    );

                  return `
                    <div class="comment">
                      <strong>
                        ${user?.name || "User"}
                      </strong>

                      <p>${comment.text}</p>
                    </div>
                  `;
                })
                .join("")
            : "<p>No comments.</p>"
        }
      </div>
    </div>
  `;
}

// ─────────────────────────────────────────
// CLOSE MODAL
// ─────────────────────────────────────────
function closeTaskModal() {
  document.getElementById(
    "task-modal"
  ).style.display = "none";
}

// ─────────────────────────────────────────
// SWITCH BOARD
// ─────────────────────────────────────────
function switchBoard(boardId) {
  currentBoardId = boardId;

  renderBoard();
}

// ─────────────────────────────────────────
// INITIALIZE
// ─────────────────────────────────────────
document.addEventListener(
  "DOMContentLoaded",
  () => {
    renderBoard();

    // close modal button
    const closeBtn =
      document.getElementById(
        "close-modal"
      );

    if (closeBtn) {
      closeBtn.addEventListener(
        "click",
        closeTaskModal
      );
    }

    // click outside modal
    const modal =
      document.getElementById(
        "task-modal"
      );

    if (modal) {
      modal.addEventListener(
        "click",
        (e) => {
          if (e.target === modal) {
            closeTaskModal();
          }
        }
      );
    }
  }
);