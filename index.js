let mainDiv = createMainDiv();
let editingDiv = null;
document.body.appendChild(mainDiv);
loadTasksFromLocalStorage();
function createMainDiv() {
let mainDiv = document.createElement('div');
mainDiv.id = 'main-div';
mainDiv.style.display = 'flex';
let leftDiv = createLeftDiv();
let rightDiv = createRightDiv();
mainDiv.appendChild(leftDiv);
mainDiv.appendChild(rightDiv);
mainDiv.style.border = '2px solid black';
mainDiv.style.height = '800px';
mainDiv.style.width = '1280px';
return mainDiv;
}
function createLeftDiv() {
let leftDiv = document.createElement('div');
leftDiv.style.border = '2px solid black';
leftDiv.id = 'left-div';
leftDiv.style.width = '50%';
leftDiv.style.backgroundColor = 'lightblue';
leftDiv.style.padding = '20px';
let b1 = createaddbutton();
leftDiv.appendChild(b1);
let div1 = createform();
leftDiv.appendChild(div1);
b1.onclick = () => {
div1.style.display = 'block';
}
return leftDiv;
}
function createRightDiv() {
let rightDiv = document.createElement('div');
rightDiv.style.border = '2px solid black';
rightDiv.id = 'right-div';
rightDiv.style.width = '50%';
rightDiv.style.backgroundColor = 'pink';
return rightDiv;
}
function createaddbutton() {
let b1 = document.createElement('button');
b1.id = 'b1';
b1.innerText = 'Show Form';
b1.style.margin = '20px 220px';
b1.style.width = '200px';
b1.style.height = '50px';
return b1;
}
function createform() {
let div1 = document.createElement('div');
div1.id = 'div1';
div1.style.display = 'none';
div1.style.border = '2px solid black';
div1.style.height = '500px';
div1.style.width = '600px';
div1.style.margin = 'auto auto';
div1.style.backgroundColor = 'lightgreen';
let input = createinput();
input.id = 'title';
div1.appendChild(input);
let text = createtext();
text.id = 'text';
div1.appendChild(text);
let b2 = createtaskbutton();
b2.onclick = () => {
let inputValue = document.getElementById('title').value.trim();
let textValue = document.getElementById('text').value.trim();
if (inputValue === '' || textValue === '') {
alert("Title and Description is empty");
} 
else {
if (editingDiv) {
editingDiv.querySelector('.task-title').innerText = inputValue;
editingDiv.querySelector('.task-desc').innerText = textValue;
editingDiv = null;
document.getElementById('b2').innerText = 'Add Task';
saveTasksToLocalStorage();
} else {
let d = createsmalltasks(inputValue, textValue);
document.getElementById('right-div').appendChild(d);
saveTasksToLocalStorage();
}
document.getElementById('div1').style.display = 'none';
document.getElementById('title').value = '';
document.getElementById('text').value = '';
}
}
div1.appendChild(b2);
return div1;
}
function createinput() {
let input = document.createElement('input');
input.style.margin = '20px 170px';
input.style.height = '50px';
input.style.width = '300px';
input.placeholder = 'Enter title';
return input;
}
function createtext() {
let text = document.createElement('textarea');
text.style.margin = '20px 170px';
text.style.height = '100px';
text.style.width = '300px';
text.placeholder = 'Enter description';
return text;
}
function createtaskbutton() {
let b2 = document.createElement('button');
b2.id = 'b2';
b2.innerText = 'Add Task';
b2.style.margin = '20px 220px';
b2.style.width = '200px';
b2.style.height = '50px';
return b2;
}
function createsmalltasks(title, desc) {
let div2 = document.createElement('div');
div2.style.backgroundColor = "lightgreen";
div2.style.marginLeft = "10%";
div2.style.marginRight = "10%";
div2.style.border = "2px solid black";
div2.style.margin = '20px 20px';
let titleDiv = document.createElement('div');
titleDiv.className = 'task-title';
titleDiv.innerText = title;
let descDiv = document.createElement('div');
descDiv.className = 'task-desc';
descDiv.innerText = desc;
div2.appendChild(titleDiv);
div2.appendChild(document.createElement('br'));
div2.appendChild(descDiv);
div2.appendChild(document.createElement('br'));
let b3 = createeditbtn();
let b4 = createdltbtn();
b3.onclick = () => {
document.getElementById('title').value = titleDiv.innerText;
document.getElementById('text').value = descDiv.innerText;
editingDiv = div2;
document.getElementById('div1').style.display = 'block';
document.getElementById('b2').innerText = 'Update Task';
}
b4.onclick = () => {
div2.remove();
saveTasksToLocalStorage();
}
div2.appendChild(b3);
div2.appendChild(b4);
return div2;
}
function createeditbtn() {
let b3 = document.createElement('button');
b3.innerText = 'Edit';
b3.style.margin = 'auto auto';
b3.style.width = '50px';
b3.style.height = '20px';
return b3;
}
function createdltbtn() {
let b4 = document.createElement('button');
b4.innerText = 'Delete';
b4.style.margin = 'auto auto';
b4.style.width = '50px';
b4.style.height = '20px';
return b4;
}
function saveTasksToLocalStorage() {
let tasks = [];
let taskDivs = document.querySelectorAll('#right-div > div');
taskDivs.forEach(div => {
let title = div.querySelector('.task-title').innerText;
let desc = div.querySelector('.task-desc').innerText;
tasks.push({ title, desc });
});
localStorage.setItem('tasks', JSON.stringify(tasks));
}
function loadTasksFromLocalStorage() {
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(task => {
let d = createsmalltasks(task.title, task.desc);
document.getElementById('right-div').appendChild(d);
});
}
