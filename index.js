// working CRUD CLI system in JavaScript.

let todo = [];

// infinite loop to keep app running until user quits
while(true){
    let request = prompt("What would you like to do? (list, add, delete, quit)").toLowerCase().trim();
    console.log(request);

    if(request === "quit"){
        console.log("quitting app");
        break;
    }

    else if(request === "list"){
        if(todo.length === 0){ // edge case: empty list
            console.log("no tasks found");
        }
        else{
            for(let task of todo){
                console.log(task); // print each task
            }
        }
    }

    else if(request === "add"){
        let task = prompt("Enter the task you want to add").trim();
        if(task.length === 0){ // prevent empty tasks
            console.log("empty task not allowed");
        }
        else{
            todo.push(task);
            console.log("task added successfully");
        }
    }

    // delete task by index
    else if(request === "delete"){
        let index = Number(prompt("Enter the index of the task you want to delete"));
        // validate index range        
        if(index>=0 && index<todo.length){
            todo.splice(index, 1);// deletes element at that index
            console.log("task deleted successfully");
        }
        else{
            console.log("invalid index");
        }
    }

    else{
        console.log("Invalid input");
    }
}