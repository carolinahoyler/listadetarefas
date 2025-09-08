
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>${taskText}</span>
            <div>
                <button class="editButton" onclick="editTask(this)">Editar</button>
                <button class="deleteButton" onclick="deleteTask(this)">Remover</button>
            </div>
        `;
        
        taskList.appendChild(li);
        
        taskInput.value = "";
    }
}

function editTask(button) {
    const li = button.parentElement.parentElement;
    const span = li.querySelector("span");
    
    const newText = prompt("Editar Tarefa:", span.textContent);
    
    if (newText !== null && newText.trim() !== "") {
        span.textContent = newText.trim();
    }
}

function deleteTask(button) {
    const li = button.parentElement.parentElement;
    
    taskList.removeChild(li);
}