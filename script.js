var display = document.getElementById("display");
var historyList = document.getElementById("history");
var resetNext = false; 


window.onload = function() {
    loadHistory();
};

function appendNumber(num) {
    if (resetNext) {
        display.value = "";
        resetNext = false;
    }
    display.value += num;
}

function appendOperator(op) {
    resetNext = false; // no limpiar si agrego operador
    if (display.value !== "") {
        display.value += " " + op + " ";
    }
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        var result = eval(display.value); 
        addToHistory(display.value + " = " + result);
        display.value = result;
        resetNext = true; // si escribo número después de "=", se limpia
    } catch (e) {
        display.value = "Error";
    }
}


function addToHistory(operation) {
    var li = document.createElement("li");
    li.textContent = operation;
    historyList.appendChild(li);

    
    var history = JSON.parse(localStorage.getItem("historialWeb")) || [];
    history.push(operation);
    localStorage.setItem("historialWeb", JSON.stringify(history));
}

function loadHistory() {
    var history = JSON.parse(localStorage.getItem("historialWeb")) || [];
    historyList.innerHTML = "";
    for (var i = 0; i < history.length; i++) {
        var li = document.createElement("li");
        li.textContent = history[i];
        historyList.appendChild(li);
    }
}

document.getElementById("clearHistory").onclick = function() {
    localStorage.removeItem("historialWeb");
    historyList.innerHTML = "";
};