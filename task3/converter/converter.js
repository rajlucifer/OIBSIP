document.getElementById("convertBtn").addEventListener("click", function() {
    let tempValue = document.getElementById("tempInput").value;
    let unit = document.getElementById("unitSelect").value;
    let resultDiv = document.getElementById("result");

    if (tempValue === "" || isNaN(tempValue)) {
        resultDiv.innerText = "Please enter a valid number";
        return;
    }

    tempValue = parseFloat(tempValue);
    let convertedValue;

    if (unit === "C") {
        convertedValue = (tempValue * 9/5) + 32;
        resultDiv.innerText = convertedValue.toFixed(2) + " °F";
    } else {
        convertedValue = (tempValue - 32) * 5/9;
        resultDiv.innerText = convertedValue.toFixed(2) + " °C";
    }
});
