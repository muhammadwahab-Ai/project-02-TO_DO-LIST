const Display = document.querySelector("#Display");
const AddBtn = document.querySelector("#AddBtn");
const parent = document.querySelector("#parent");
const li = document.querySelector("#list");
const deleteBtn = document.querySelector("#delete");

AddBtn.addEventListener("click", function () {
  if (Display.value === "") {
    alert("please Enter some text🙏🙏");
  } else {
    let li = document.createElement("li");
    li.innerHTML = Display.value;
    parent.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
    span.classList.add("span");
  }
  Display.value = "";
});

parent.addEventListener("click", function (e) {
  e.target.tagName == "span";
  e.target.parentElement.remove();
});

Display.addEventListener("keyup", function (e) {
  if (e.key == "Enter") {
    let li = document.createElement("li");
    li.innerHTML = Display.value;
    parent.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
    span.classList.add("span");
   Display.value = ""; 
  } else if (e.key === "Delete") {
    Display.value= ""
  } 
});



//   function savedata() {
//      localStorage.setItem('data', list.innerHTML)
//   }

//   function showdata() {
//      list.innerHTML = localStorage.getItem('data')
//   }
//   showdata()
