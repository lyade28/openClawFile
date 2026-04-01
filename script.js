const taskList = document.getElementById('task-list');
const newTaskInput = document.getElementById('new-task-input');
const addTaskButton = document.getElementById('add-task-button');

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

addTaskButton.addEventListener('click', () => {
  const taskText = newTaskInput.value;
  if (taskText) {
    const taskElement = document.createElement('div');
    taskElement.classList.add('task');
    taskElement.textContent = taskText;
    taskList.appendChild(taskElement);
    newTaskInput.value = '';

    // Animations chaos maximaliste
    taskElement.style.backgroundColor = getRandomColor();
    taskElement.style.transform = `rotate(${Math.random() * 360}deg)`;
    taskElement.style.transition = 'all 0.5s ease-in-out';

    taskElement.addEventListener('mouseover', () => {
      taskElement.style.transform = `scale(${Math.random() * 0.5 + 1})`;
      taskElement.style.backgroundColor = getRandomColor();
    });
  }
});