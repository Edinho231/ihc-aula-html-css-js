function onButtonClick(){

const taskName = document.getElementById("input-task-name").value
const taskDescription = document.getElementById("input-task-descripton").value

const listTaskElement = document.getElementById("ul-tasks")


const  itemElement = document.createElement("li")
itemElement.innerText = taskName + " : " + taskDescription

listTaskElement.appendChild(itemElement) 










}