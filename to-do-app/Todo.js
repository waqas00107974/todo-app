
let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to display tasks
function showTasks(){
    list.innerHTML = "";

    tasks.forEach(function(task, index){
        let li = document.createElement("li");
        li.innerHTML = task + " <button>Delete</button>";

        // Delete button
        li.querySelector("button").addEventListener("click", function(){
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        });

        // Mark complete
        li.addEventListener("click", function(){
            li.style.textDecoration = "line-through";
        });

        list.appendChild(li);
    });
}

// Add task
button.addEventListener("click", function(){
    let task = input.value;

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    showTasks();
});

// Initial load
showTasks();


