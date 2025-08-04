const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
function addTask(){
    if(inputBox.value === ''){
        // alert = built-in method
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");         // สร้าง list
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);                 // .appendChild = Add this element (li) to the end of another element's children

        let span = document.createElement("span");     // ทำขีดค่า X ชื่อ variable คือ span
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();                                        // when ever i addTask i call saveDate function and the task will be saved!!!
}

listContainer.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){                    // if click on LI
        e.target.classList.toggle("checked");         // add checked
        saveData();                                   // saveData when checked
    }
    else if(e.target.tagName === "SPAN"){             // if click on span หรือ x
        e.target.parentElement.remove();              // delete parent element
        saveData();                                   // addData when remove task
    }
}, false);


function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);    // save listContainer | .innerHTML reads or changes the HTML code inside the specific element you target in the DOM.
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");   // to display saveData
}
showTask();    // i call this function last cause i wait for All the HTML elements (like listContainer) are already loaded and ready in the DOM.

// saveData() → saves the current list to localStorage.

// showTask() → loads that saved list and displays it.

// You need both to keep your list persistent across page reloads.

