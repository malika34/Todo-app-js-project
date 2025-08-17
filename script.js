// hold important elements in variable
const inputField = document.getElementById("input-field");
const listContainer = document.getElementById("list-container");

// Add task function
let addTask = () => {
  if (inputField.value === "") {
    alert("Please enter something to add in your todo list");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputField.value;
    listContainer.appendChild(li);
    let spanEle = document.createElement("span");
    spanEle.innerHTML = "&#x274C";
    li.appendChild(spanEle);
  }
  inputField.value = "";
  saveData();
};

// show checkline and remove task
listContainer.addEventListener(
  "click",
  (e) => {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  },
  false
);

// function for store data in browsers local storage
let saveData = () => {
  localStorage.setItem("data", listContainer.innerHTML);
};

// function for get data in browsers local storage
let getData = () => {
  listContainer.innerHTML = localStorage.getItem("data");
};
getData();
