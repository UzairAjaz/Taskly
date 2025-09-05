document.addEventListener("DOMContentLoaded", () => {
    const addtask = document.getElementsByClassName("addtaskbtn")[0];
    const container = document.querySelector(".taskcontainer")
    const input = document.getElementsByClassName("taskInput")[0];
    let updateTaskId = null;

    addtask.addEventListener("click", () => {
        const taskdesc = input.value.trim();
        input.focus();
        
        if (taskdesc !== "") {
            const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

            if (updateTaskId) {
                const taskToEdit = tasks.find(t => t.id == updateTaskId);
                if (taskToEdit) {
                    taskToEdit.taskdesc = taskdesc;
                    taskToEdit.status = "Pending";
                    taskToEdit.completed = false;
                }
                updateTaskId = null;
                addtask.innerHTML = "+";
                addtask.style.color = "white";
            }
            else {
                input.focus();
                const taskcreated = {
                    id: Date.now(),
                    taskdesc: taskdesc,
                    status: "Pending",
                    completed: false
                };
                tasks.push(taskcreated);
            }
            localStorage.setItem("tasks", JSON.stringify(tasks));
            input.value = "";
            loadtask();
        }
    });
    
    document.getElementsByClassName("taskInput")[0].addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addtask.click();
        }
    });
    function loadtask() {
        const savedtask = JSON.parse(localStorage.getItem("tasks")) || [];
        container.innerHTML = "";

        savedtask.forEach(taskobj => {
            const _taskContainer = document.createElement("div");
            _taskContainer.classList.add("taskdiv");
            _taskContainer.setAttribute("data-id", taskobj.id);

            const textcheckcontainer = document.createElement("div");
            textcheckcontainer.classList.add("options")

            const taskcheck = document.createElement("input");
            taskcheck.type = "checkbox";
            taskcheck.classList.add("checkbox")
            taskcheck.checked = taskobj.completed;

            const _li = document.createElement("li");
            _li.classList.add("taskli");
            _li.textContent = taskobj.taskdesc;

            const buttonContainer = document.createElement("div");
            buttonContainer.classList.add("options")

            const statusbar = document.createElement("span");
            statusbar.textContent = taskobj.status;
            statusbar.classList.add("statusbar");

            const editBtn = document.createElement("button");
            editBtn.innerHTML = "Edit";
            editBtn.classList.add("editbutton", "rounded")

            const delbtn = document.createElement("button");
            delbtn.classList.add("deletebtn", "rounded");
            delbtn.innerHTML = "&times;";

            _taskContainer.appendChild(textcheckcontainer);
            textcheckcontainer.appendChild(taskcheck);
            textcheckcontainer.appendChild(_li);
            _taskContainer.appendChild(buttonContainer);
            buttonContainer.appendChild(statusbar);
            buttonContainer.appendChild(editBtn);
            buttonContainer.appendChild(delbtn);
            container.appendChild(_taskContainer);
            if (taskobj.status === "Completed") {
                _li.style.textDecoration = "line-through";
                statusbar.style.backgroundColor = "rgb(45, 202, 45)";
            } else {
                statusbar.style.backgroundColor = "#566fd4";
            }
        });
    }

    function deletion(task_id) {
        let taskToBeDeleted = JSON.parse(localStorage.getItem("tasks")) || [];

        taskToBeDeleted = taskToBeDeleted.filter(task => task.id != task_id)

        localStorage.setItem("tasks", JSON.stringify(taskToBeDeleted));
        loadtask();
    }

    function edit_task(taskid) {
        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        const taskToEdit = tasks.find(t => t.id == taskid);

        if (taskToEdit) {
            input.value = taskToEdit.taskdesc;
            input.focus();
            addtask.innerHTML = "SAVE";
            updateTaskId = taskid;
        }
    }
    function togglestatus(taskid, iscompleted) {
        let tasksToBeToggled = JSON.parse(localStorage.getItem("tasks")) || [];
        const toggletask = tasksToBeToggled.find(t => t.id == taskid);

        if (toggletask) {
            toggletask.completed = iscompleted;
            if (iscompleted) {
                toggletask.status = "Completed";
            }
            else {
                toggletask.status = "Pending"
            }
            localStorage.setItem("tasks", JSON.stringify(tasksToBeToggled));
        }
        loadtask();
    }
    container.addEventListener("click", function (e) {

        const taskitem = e.target.closest(".taskdiv");
        const dataId = taskitem.getAttribute("data-id");

        if (e.target.classList.contains("deletebtn") && taskitem) {
            deletion(dataId);
        }
        else if (e.target.classList.contains("checkbox") && taskitem) {
            togglestatus(dataId, e.target.checked);
        }
        else if (e.target.classList.contains("editbutton") && taskitem) {
            edit_task(dataId);
        }
    })
    loadtask();
});