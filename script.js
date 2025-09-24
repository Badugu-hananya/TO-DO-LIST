document.addEventListener('DOMContentLoaded',()=>{
const taskinput=document.getElementById('taskinput');
const addTasKButton=document.getElementById('addTaskButton');
const tasklist=document.getElementById('tasklist');

//function to add a new task
function addTasK(){
    const taskText=taskinput.value.trim();
    if (taskText!==''){
const li=document.createElement('li');

const span =document.createElement ('span');
span.textContent=taskText;

const actions=document.createElement('div');
actions.className='actions';


const editButton=document.createElement('button');
editButton.className='edit-btn';
editButton.textContent='Edit';
editButton.addEventListener('click',() => editTask(li));


const completeButton=document.createElement('button');
completeButton.className='complete-btn';
completeButton.textContent='complete';
completeButton.addEventListener('click',() => togglecompleteTask(li));



const deleteButton=document.createElement('button');
deleteButton.textContent='delete';
deleteButton.addEventListener('click',() =>removeTask(li));

actions.appendChild(editButton);
actions.appendChild(completeButton);
actions.appendChild(deleteButton);

li.appendChild(span);
li.appendChild(actions);

 tasklist.appendChild(li);
 taskinput.value='';

    }

}
//function to edit a task
function editTask(tasKElement){
    const span=tasKElement.querySelector('span');
    const newTaskText=prompt('Edit your task: ',span.textContent);
    if(newTaskText!== null&&newTaskText.trim()!==''){
        span.textContent= newTaskText.trim();
    }
}
//function to toggle then completion of a task
function togglecompleteTask (tasKElement) {
    tasKElement.classList.toggle('completed');
}

//function to remove a task
function removeTask(tasKElement) {
    tasklist.removeChild(tasKElement);
}

 

//event listener for the add task button
     addTasKButton.addEventListener('click',addTasK);

//allow adding tasks by passing enter key
taskinput.addEventListener('keydown',(event)=>{
    if(event.key=='Enter'){
    addTasK();

    }
    



});
});













    