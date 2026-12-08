// ==========================================================
// js/app.js: small interactive features for the starter page
// ==========================================================

// Wait until the HTML is fully loaded before touching elements
document.addEventListener("DOMContentLoaded", () => {

  // ---------- 1. Footer year ----------
  // new Date().getFullYear() returns the current year
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- 2. Click counter ----------
  const clickBtn = document.getElementById("click-btn");
  const clickCount = document.getElementById("click-count");
  let clicks = 0; // a variable that remembers the number

  clickBtn.addEventListener("click", () => {
    clicks++;                          // add one
    clickCount.textContent = clicks;   // show it on the page
  });

  // ---------- 3. To-do list ----------
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");
  const doneCount = document.getElementById("done-count");

  // Count how many tasks are marked done and show it
  function updateDoneCount() {
    const done = todoList.querySelectorAll("li.done").length;
    doneCount.textContent = done;
  }

  // Create a list item for a new task
  function addTask(text) {
    const li = document.createElement("li");

    // Clicking the text toggles "done"
    const span = document.createElement("span");
    span.textContent = text;
    span.style.cursor = "pointer";
    span.addEventListener("click", () => {
      li.classList.toggle("done");
      updateDoneCount();
    });

    // Delete button removes the item
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => {
      li.remove();
      updateDoneCount();
    });

    li.append(span, delBtn);
    todoList.appendChild(li);
    updateDoneCount();
  }

  // Handle the form submit
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();            // stop the page from reloading
    const text = todoInput.value.trim();
    if (text === "") return;           // ignore empty input
    addTask(text);
    todoInput.value = "";              // clear the input
    todoInput.focus();
  });

  // ---------- 4. Contact form (demo only) ----------
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    formStatus.textContent = `Thanks, ${name}! Your message was received (demo only).`;
    contactForm.reset();
  });
});