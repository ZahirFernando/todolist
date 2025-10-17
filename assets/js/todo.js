let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

	function updateList() {
  		const list = document.getElementById("taskList");
  		list.innerHTML = "";

  	tasks.forEach((task, i) => {
    	const li = document.createElement("li");
			li.className = task.done ? "completed" : "";
			li.innerHTML = `
			<span onclick="toggleTask(${i})">${task.name}</span>
			<button onclick="deleteTask(${i})">🗑️</button>
			`;
			list.appendChild(li);
		});

		localStorage.setItem("tasks", JSON.stringify(tasks));
		}

	function addTask() {
		const input = document.getElementById("taskInput");
		const name = input.value.trim();
		if (name === "") return false;

		tasks.push({ name, done: false });
		input.value = "";
		updateList();
		return false;
		}

	function toggleTask(i) {
		tasks[i].done = !tasks[i].done;
		updateList();
		}

	function deleteTask(i) {
  tasks.splice(i, 1);
  updateList();
}

updateList();
