// Task add karne ka function
function newElement() {
    let inputValue = document.getElementById("myInput").value;
    
    // Spelling aur spaces handle karna
    if (inputValue.trim() === '') {
        alert("Pehle kuch likhein toh sahi! 😊");
        return;
    }

    let li = document.createElement("li");
    let t = document.createTextNode(inputValue);
    li.appendChild(t);
    document.getElementById("myUL").appendChild(li);
    
    // Delete Button (Cross) add karna
    let span = document.createElement("SPAN");
    span.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    span.className = "close";
    li.appendChild(span);

    // Input clear karna
    document.getElementById("myInput").value = "";

    // Delete karne ka logic for new items
    span.onclick = function() {
        this.parentElement.style.display = "none";
    }
}

// Click par "Checked" mark karna
let list = document.querySelector('ul');
list.addEventListener('click', function(ev) {
    if (ev.target.tagName === 'LI') {
        ev.target.classList.toggle('checked');
    }
}, false);

// Pehle se mojood items ke delete buttons ko activate karna
let close = document.getElementsByClassName("close");
for (let i = 0; i < close.length; i++) {
    close[i].onclick = function() {
        this.parentElement.style.display = "none";
    }
}
