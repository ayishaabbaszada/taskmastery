let tasks=[
        {id:1, text:"JavaScript Funksiyalarını Öyrən",priority:"high",completed: true},
        {id:2, text:"Array Metodlarını Master Et",priority:"high",completed: false},
        {id:3, text:"DOM Manipulyasiyasını Anla",priority:"medium",completed: false}
];
let currentFilter=`all`;
let searchQuery=``;

const taskList=document.getElementById(`taksList`);
const taskInput=document.getElementById(`taskInput`);
const prioritySelect=document.getElementById(`prioritySelect`);
const addBtn=document.getElementById(`addBtn`);
const searchInput=document.getElementById(`searchInput`);
const filterBtns=document.querySelectorAll(`.filter-btn`);
const totalCount=document.getElementById(`totalCount`);
const highCount=document.getElementById(`highCount`);
const clearComletedBtn=document.getElementById(`clearCompleted`);
function renderTasks(){
    let filteredTasks=tasks.filter(task=> {
        if(currentFiler===`high`)return task.priority===`high`;
        if(currentFilter===`completed`)return task.completed;
        return true;
    })
    if(searchQuery){
        filteredTasks=filteredTasks.filter(task=>
        task.text.toLowerCase().includes(searchQuery.toLocaleLowerCase())
    )

    }
    taskList.innerHTML=``;
    filteredTasks.forEach(task=>{
        const item=document.createElement(`div`);
        item.className=`task-item ${task.comleted?`completed`:``}`;
        item.innerHTML=`
        <input type="checkbox" class="task-checkbox"${task.completed?`checked`:``}>
        <span class="priority-badge priority-${task.priority}">Ş{task.priority}</span>
        <span class="task-text">${task.text}</span>
        <button class="delete-btn" titlr="Sil">
        <svg width="20"heighy="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0
        1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg></button>
        `;
        item.querySelector(`.task-chechbox`).addEventListener(`change`,()=>{
            toggleTask(task.id);
        });
        item.querySelector(`delete-btn`).addEventListener(`click`,()=>{
            deleteTask(task.id);
            });
            taskList.appendChild(item);    
    });
    updateStats();
}
function updateStats(){
    totalCount.textContent=tasks.length;
    const highPriorityTasks=tasks.filter(t=>t.priority===`high`);
    highCount.textContent=highPriorityTasks.length;
}

function addTask(){
    const text=taskInput.value.trim();
    if(!text) return;
    const newTask={
        id: Date.now(),
        text:text,
        priority:prioritySelect.valune,
        comleted:false
    };
    tasks.push(newTask);
    taskInput.value=``;
    renderTasks();
}
function deleteTask(id){
    tasks=tasks.filter(t=>t.id !==id);
    renderTasks();
}
function toggleTask(id){
    tasks=tasks.map(t=>{
        if(t.id===id) return{...t,completed:!t.completed};
        return t;
    });
    renderTasks();
}
addBtn.addEventListener(`click`,addTask);
taskInput.addEventListener(`keypress`,(e)=>{
    if(e.key===`Enter`)addTask();
});
searchInput.addEventListener(`input`,(e)=>{
    searchQuery=e.target.value;
    renderTasks();
});
filterBtns.forEach(btn=>{
    btn.addEventListener(`click`,()=>{
    filterBtns.forEach(b=>b.classList.remove(`active`));
    btn.classList.add(`active`);
    currentFilter=btn.dataset.filter;
    renderTasks();
    });
});
clearComletedBtn.addEventListener(`click`,()=>{
    tasks=tasks.filter(t=>!t.completed);
    renderTasks();
});

renderTasks();