document.getElementbyId("calculate").addEventListener("click", calculate);

function calculate() {
var notes = document.getElementById("notes").value;
var counts = document.getElementById("counts").value;

var result = notes / counts;

document.getElementById("result").innerHTML = formatResult(result);

 
}
function formatResult(value) {
    return value.toFixed(2);
 }