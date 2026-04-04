document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById("myInput");
    const addBtn = document.getElementById("addBtn");
    const ul = document.getElementById("myUL");

    // 1. Add Task Function
    function addTask() {
        const taskValue = input.value.trim();

        if (taskValue === "") {
            alert("Please write something first! ✍️");
            return;
        }

        // Create LI
        const li = document.createElement("li");
        li.textContent = taskValue;

        // Create Close Button
        const span = document.createElement("SPAN");
        span.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
        span.className = "close";
        
        li.appendChild(span);
        ul.appendChild(li);

        // Clear input
        input.value = "";

        // Delete Logic
        span.onclick = function(e) {
            e.stopPropagation(); // Prevents marking as done when deleting
            const div = this.parentElement;
            div.style.opacity = "0";
            setTimeout(() => div.remove(), 300);
        };
    }

    // 2. Click Event
    addBtn.onclick = addTask;

    // 3. Enter Key Support
    input.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    });

    // 4. Toggle Checked State
    ul.addEventListener('click', (ev) => {
        if (ev.target.tagName === 'LI') {
            ev.target.classList.toggle('checked');
        }
    }, false);
});
