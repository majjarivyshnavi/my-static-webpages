function changeText() {
    document.getElementById("heading").innerHTML = "Thank you for visiting my website!";
}

function addNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let sum = a + b;

    document.getElementById("result").innerHTML = "Result: " + sum;
}