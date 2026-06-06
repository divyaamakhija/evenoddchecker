function checkNumber() {

    let number = document.getElementById("numberInput").value;
    let result = document.getElementById("result");

    if(number === ""){
        result.innerHTML = "⚠ Please enter a number";
        result.className = "";
        return;
    }

    number = Number(number);

    if(number % 2 === 0){
        result.innerHTML = "✅ " + number + " is EVEN";
        result.className = "even";
    }
    else{
        result.innerHTML = "🔥 " + number + " is ODD";
        result.className = "odd";
    }

    console.log("Checked Number:", number);
}