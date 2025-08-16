// Setup ALL existing tasks (not just the first one)
document.querySelectorAll(".task").forEach(setupTask);
updateTaskNumbers();

// Add new task on button click
document.querySelector(".new").addEventListener("click", () => {
  const task = document.createElement("div");
  task.className = "task";

  task.innerHTML = `
    <div class="add-numbers">
      <h3 class="task-num"></h3>
      <input type="checkbox" class="big-checkbox" />
    </div>
    <button class="delete-btn">Delete</button>
    <p class="task-heading" contenteditable="true">Heading</p>
    <p class="task-desc" contenteditable="true">Description</p>
  `;

  document.querySelector(".new").before(task);
  setupTask(task);
  updateTaskNumbers();
});
function setupTask(task) {
  task.querySelector(".delete-btn").onclick = () => {
    task.remove();
    updateTaskNumbers();
  if (document.querySelectorAll(".task").length === 0 && document.querySelector(".add-numbers")) {
  document.querySelector(".add-numbers").remove();
}

  };
}
// Update all task numbers (TASK 1, 2, ...)
function updateTaskNumbers() {
  const tasks = document.querySelectorAll(".task");
  tasks.forEach((task, index) => {
    const num = task.querySelector(".task-num");
    if (num) num.textContent = `TASK ${index + 1}`;
  });
}
