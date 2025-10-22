const mainTodoElem = document.querySelector(".todo-lists-elem");
const inputValue = document.getElementById("inputvalue");



const getTodoListFromLocal = () => {
    return JSON.parse(localStorage.getItem("youtubeTodoList"));
}

const addTodoListLocalStorage = (localTodoLists) => {
    return localStorage.setItem("youtubeTodoList",JSON.stringify(localTodoLists));
}

let localTodoLists = getTodoListFromLocal() || [] ;

const addTodoDynamicElement = (curElem) => {
    const div = document.createElement("div");
    div.classList.add("main_todo_div");
    div.innerHTML = `<li>${curElem}</li> <button class="deletebtn">Delete</button>`;
    mainTodoElem.append(div);

}

const addTodoList = (e) => {
    e.preventDefault();
    const todoListValue = inputValue.value.trim();

    inputValue.value = "";
    
    if(todoListValue != "" && !localTodoLists.includes(todoListValue)){ 
    localTodoLists.push(todoListValue);
    localTodoLists = [... new Set(localTodoLists)];
    console.log(localTodoLists);
    localStorage.setItem("youtubeTodoList",JSON.stringify(localTodoLists));


    addTodoDynamicElement(todoListValue);
    }
}

const showTodoList = () => {
    localTodoLists.forEach((curElem) => {
        addTodoDynamicElement(curElem);
    });
}

showTodoList();

const removeTodoElem = (e) => {

    const todoToRemove = e.target;
    let todoListContent = todoToRemove.previousElementSibling.innerText;
    let parentElem = todoToRemove.parentElement;
    localTodoLists = localTodoLists.filter((curTodo) =>{
        return curTodo != todoListContent;
    });

    addTodoListLocalStorage(localTodoLists);
    parentElem.remove();
}

mainTodoElem.addEventListener("click" , (e) => {
    e.preventDefault();

    if(e.target.classList.contains("deletebtn")){
        removeTodoElem(e);
    }
})
document.querySelector(".btn").addEventListener("click" , (e) => {
    addTodoList(e);
})
