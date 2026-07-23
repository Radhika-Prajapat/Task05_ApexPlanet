function addTask(){

    let task = document.getElementById("taskInput").value;

    let date = document.getElementById("taskDate").value;

    let start = document.getElementById("startTime").value;

    let end = document.getElementById("endTime").value;

    if(task.trim()==""){

        alert("Enter Your Task !!");

        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({

        task,
        date,
        start,
        end
    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

    alert( "Task Added Successfully");

    document.getElementById("taskInput").value="";

}

function openTasks(){

    window.location.href =
    "yourtasks.html";

}


