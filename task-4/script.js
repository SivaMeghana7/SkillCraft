function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskTime = document.getElementById("taskTime");

  let taskText = taskInput.value.trim();
  let time = taskTime.value;

  if (taskText === "") {
    alert("Enter a task!");
    return;
  }

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = taskText + (time ? " | " + time : "");

  // Buttons
  let btnDiv = document.createElement("div");
  btnDiv.className = "task-buttons";

  // Complete
  let completeBtn = document.createElement("button");
  completeBtn.innerText = "✔";
  completeBtn.onclick = () => {
    span.classList.toggle("completed");
  };

  // Edit
  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.onclick = () => {
    let newTask = prompt("Edit task:", span.innerText);
    if (newTask) span.innerText = newTask;
  };

  // Delete
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = () => {
    li.remove();
  };

  btnDiv.appendChild(completeBtn);
  btnDiv.appendChild(editBtn);
  btnDiv.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(btnDiv);

  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
  taskTime.value = "";
}