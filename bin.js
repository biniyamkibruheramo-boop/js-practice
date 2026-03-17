// Top-right menu (3 dots)
const addbtn = document.getElementById('addbtn');
const menu = document.getElementById('menu');

addbtn.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.toggle('show');
});
window.addEventListener('click', () => {
    menu.classList.remove('show');
});
// Dropdown (All lists)
const dropdown = document.querySelector('.dropdown');
const dropBtn = document.querySelector('.dropbtn');
const dropdownContent = document.querySelector('.dropdown-content');
const display = document.getElementById('display');
dropBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('show');
});
window.addEventListener('click', () => {
    dropdown.classList.remove('show');
});

dropdownContent.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        display.textContent = e.target.dataset.text;
        display.style.color = e.target.dataset.color;
        dropdown.classList.remove('show');
    }
});

// Search nav open/close
const mainNav = document.getElementById('nav');
const searchNav = document.getElementById('search-nav');
const searchIconBtn = document.getElementById('search-icon-btn');
const backArrow = document.getElementById('back-arrow');

searchIconBtn.addEventListener('click', () => {
    mainNav.classList.add('hide');
    searchNav.classList.add('show');
});

backArrow.addEventListener('click', () => {
    searchNav.classList.remove('show');
    mainNav.classList.remove('hide');
});

// Add task panel toggle
const addTaskBtn = document.getElementById('add-task-btn');
const taskArea = document.getElementById('task-area');
const content = document.getElementById('content');

addTaskBtn.addEventListener('click', () => {
    taskArea.classList.toggle('show');
    content.classList.toggle('hide');
});
// Submit task -> show on main page
const submitBtn = document.getElementById('submit-btn');
const taskInput = document.getElementById('task');
const dateInput = document.getElementById('date');
const mainTaskList = document.getElementById('main-task-list');

submitBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    const dateValue = dateInput.value;

    if (!taskText) return;

    const li = document.createElement('li');

    let formattedDate = '';
    if (dateValue) {
        const date = new Date(dateValue);
        formattedDate = date.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <span class="task-date">${formattedDate}</span>
        <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
    `;

    mainTaskList.appendChild(li);

    taskInput.value = '';
    dateInput.value = '';

    taskArea.classList.remove('show');
    content.classList.remove('hide');
});

// Delete task from main page
mainTaskList.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.delete-btn');
    if (deleteBtn) {
        deleteBtn.closest('li').remove();
    }
});