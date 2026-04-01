// Ensure script runs after DOM is ready
document.addEventListener('DOMContentLoaded', function () {
  const myUL = document.getElementById('myUL');

  // 1) Add close buttons to existing list items and attach delete handler
  const existingItems = Array.from(myUL.getElementsByTagName('li'));
  existingItems.forEach(item => {
    addCloseButton(item);
  });

  // 2) Toggle checked using event delegation on the UL
  myUL.addEventListener('click', function (ev) {
    if (ev.target.tagName === 'LI') {
      ev.target.classList.toggle('checked');
    }
  });
});

function addCloseButton(liElement) {
  const span = document.createElement('SPAN');
  const txt = document.createTextNode('\u00D7');
  span.className = 'close';
  span.appendChild(txt);

  // delete handler
  span.onclick = function () {
    const parent = this.parentElement;
    parent.style.display = 'none';
  };

  liElement.appendChild(span);
}

function newElement() {
  const input = document.getElementById('myInput');
  const inputValue = input.value.trim(); // trim to ignore whitespace
  if (inputValue === '') {
    alert('You must write something!');
    return;
  }

  const li = document.createElement('li');
  li.appendChild(document.createTextNode(inputValue));

  // append to list and add close button
  const ul = document.getElementById('myUL');
  ul.appendChild(li);
  addCloseButton(li);

  // clear input
  input.value = '';
}
