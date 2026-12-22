// Step 1: Select HTML elements

const taskInput = document.querySelector("#taskInput");

const addBtn = document.querySelector("#addBtn");

const taskList = document.querySelector("#taskList");

const total = document.querySelector("#total");

const completed = document.querySelector("#completed");


// Step 2: Add task

addBtn.addEventListener("click", function() {

    let task = taskInput.value.trim();

    // Step 3: Prevent empty task

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    // Step 4: Create list item

    let li = document.createElement("li");

    // Step 5: Create checkbox

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Step 6: Create task text

    let span = document.createElement("span");
    span.innerText = task;

    // Step 7: Create delete button

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.classList.add("deleteBtn");

    // Step 8: Add elements inside li

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Step 9: Display task

    taskList.appendChild(li);

    // Step 10: Complete task

    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            li.classList.add("done");
        }
        else {
            li.classList.remove("done");
        }

        updateCount();
    });

    // Step 11: Delete task

    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCount();
    });

    // Step 12: Clear input

    taskInput.value = "";

    updateCount();
});


// Step 13: Update task count

function updateCount() {

    let allTasks = document.querySelectorAll("#taskList li");

    let doneTasks = document.querySelectorAll(
        "#taskList input:checked"
    );

    total.innerText = allTasks.length;

    completed.innerText = doneTasks.length;
}