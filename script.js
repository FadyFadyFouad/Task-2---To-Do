class Task{
    constructor(title, priority){
        this.title = title;
        this.priority = priority;
    }
}

let pendingTasks = [];
pendingTasks[0] = new Task("Superset of JS",1);
pendingTasks[1] = new Task("Base types & primitives",2);
pendingTasks[2] = new Task("Typing arrays & objects",3);
pendingTasks[3] = new Task("Generics",1);
pendingTasks[4] = new Task("Casting",2);
pendingTasks[5] = new Task("Advance type composition",3);

let completedTasks = [];
completedTasks[0] = new Task("Spread/rest operators",1);
completedTasks[1] = new Task("Symbols",2);
completedTasks[2] = new Task("Literals and destructuring",3);
completedTasks[3] = new Task("Modules",1);
completedTasks[4] = new Task("Enhanced for loops",2);
completedTasks[5] = new Task("Arrow functions",3);

rerenderTasks();

document.getElementById("addTaskForm").addEventListener("submit", function(event){
    event.preventDefault();
    let title = document.getElementById('title').value;
    let priority = document.getElementById('priority').value;
    pendingTasks.push(new Task(title, priority));
    rerenderTasks();
});

function completeTask(i){
    let task = pendingTasks.splice(i,1);
    completedTasks.push(task[0]);
    rerenderTasks();
}

function rerenderTasks(){
    document.getElementById("pendingTasks").innerHTML = "";
    document.getElementById("completedTasks").innerHTML = "";
    for(let i = 0; i < pendingTasks.length; i++){
        document.getElementById("pendingTasks").innerHTML += "<li class='list-group-item' id='pendingTask" + i + "'><div class='row justify-content-center'><div class='col-10'>"
        + pendingTasks[i].title 
        + "</div><div class='col-2'><button class='btn btn-primary justify-content-end' type='submit' onclick='completeTask(" + i + ")'><i class='fa-solid fa-circle-check'></i></button></div></div></li>";
    }

    for(let i = 0; i < completedTasks.length; i++){
        document.getElementById("completedTasks").innerHTML += "<li class='list-group-item' id='completedTask" + i + "'>" + completedTasks[i].title + "</li>";
    }
}

document.getElementById("filterPendingTasks").addEventListener("submit", function(event){
    event.preventDefault();
    let pendingFilterPriority = document.getElementById("pendingFilterPriority").value; 
    if(pendingFilterPriority == 0){
        rerenderTasks();
    }
    else{
        document.getElementById("pendingTasks").innerHTML = "";
        for(let i = 0; i < pendingTasks.length; i++){
            if(pendingTasks[i].priority == pendingFilterPriority){
                document.getElementById("pendingTasks").innerHTML += "<li class='list-group-item' id='pendingTask" + i + "'><div class='row justify-content-center'><div class='col-10'>"
                + pendingTasks[i].title 
                + "</div><div class='col-2'><button class='btn btn-primary justify-content-end' type='submit' onclick='completeTask(" + i + ")'><i class='fa-solid fa-circle-check'></i></button></div></div></li>";
            }
        }
    }
});

document.getElementById("filterCompletedTasks").addEventListener("submit", function(event){
    event.preventDefault();
    let completedFilterPriority = document.getElementById("completedFilterPriority").value; 
    if(completedFilterPriority == 0){
        rerenderTasks();
    }
    else{
        document.getElementById("completedTasks").innerHTML = "";
        for(let i = 0; i < completedTasks.length; i++){
            if(completedTasks[i].priority == completedFilterPriority){
                document.getElementById("completedTasks").innerHTML += "<li class='list-group-item' id='completedTask" + i + "'>" + completedTasks[i].title + "</li>";
            }
        }
    }
});

document.getElementById("searchPendingTasks").addEventListener("submit", function(event){
    event.preventDefault();
    let pendingSearch = document.getElementById("pendingSearch").value; 
    document.getElementById("pendingTasks").innerHTML = "";
    for(let i = 0; i < pendingTasks.length; i++){
        if (pendingTasks[i].title.toLowerCase().includes(pendingSearch)){
            document.getElementById("pendingTasks").innerHTML += "<li class='list-group-item' id='pendingTask" + i + "'><div class='row justify-content-center'><div class='col-10'>"
            + pendingTasks[i].title 
            + "</div><div class='col-2'><button class='btn btn-primary justify-content-end' type='submit' onclick='completeTask(" + i + ")'><i class='fa-solid fa-circle-check'></i></button></div></div></li>";
        }
    }
});

document.getElementById("searchCompletedTasks").addEventListener("submit", function(event){
    event.preventDefault();
    let completedSearch = document.getElementById("completedSearch").value; 
    document.getElementById("completedTasks").innerHTML = "";
    for(let i = 0; i < completedTasks.length; i++){
        if (completedTasks[i].title.toLowerCase().includes(completedSearch)){
            document.getElementById("completedTasks").innerHTML += "<li class='list-group-item' id='completedTask" + i + "'>" + completedTasks[i].title + "</li>";
        }
    }
});