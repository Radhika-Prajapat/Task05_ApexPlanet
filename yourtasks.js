let tasks =JSON.parse(localStorage.getItem("tasks")) || [];

let container = document.getElementById("taskContainer");

let grouped = {};

tasks.sort((a,b)=>{
    return a.start.localeCompare(
    b.start);
});

tasks.forEach(task=>{
    if(!grouped[task.date]){
        grouped[task.date]=[];
    }
    grouped[task.date].push(task);
});

for(let date in grouped){

    let box =document.createElement("div");

    box.className ="date-box";

    let html =`<h2>📅 ${date}</h2>`;

    grouped[date].forEach((item,index)=>{

        html +=`<div class="task-card ${item.completed ?"done":item.pending?"pending":""}">
        <h3>
        ${item.task}
        </h3>
        <p>
        ⏰
        ${item.start}
        -
        ${item.end}
        </p>

        <button onclick="completeTask('${date}',${index})">
          Completed
        </button>

        <button onclick="pendingTask('${date}',${index})">
           Pending
        </button>

        <button onclick="deleteTask('${date}',${index})">
             Delete
        </button>

        </div>
        `;

    });

    box.innerHTML = html;

    container.appendChild(box);

}

function completeTask(date,index){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    );

    let count = -1;

    tasks.forEach(item=>{

        if(item.date == date){

            count++;

            if(count == index){

                item.completed =
                !item.completed;

                item.pending =
                false;

            }
        }

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    location.reload();
}



function deleteTask(date,index){

    let tasks =JSON.parse(localStorage.getItem("tasks"));

    let count=-1;

    tasks = tasks.filter(item=>
        {
             if(item.date==date){
                count++;

             if(count==index){
                 return false;
            }
        }
        return true;
    });

    localStorage.setItem("tasks",JSON.stringify(tasks));
    location.reload();
}


function pendingTask(date,index){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    );

    let count = -1;

    tasks.forEach(item=>{

        if(item.date == date){

            count++;

            if(count == index){

                item.pending =
                !item.pending;

                item.completed =
                false;

            }
        }

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    location.reload();
}