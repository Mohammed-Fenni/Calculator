function add(){
    if (!verifierChamps()) {
        return;
    }

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = num1 + num2;
}

function minus(){
    if (!verifierChamps()) {
        return;
    }
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = num1 - num2;
}

function multiply(){
    if (!verifierChamps()) {
        return;
    }
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = num1 * num2;
}

function divide(){
    if (!verifierChamps()) {
        return;
    }
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = num1 / num2;
}

document.getElementById("clearBtn").addEventListener("click", function(){
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
})

 function verifierChamps() {
    let num1 = (document.getElementById("num1").value)
    let num2 = (document.getElementById("num2").value)
    if(num1 === "" || num2 === "") {
       Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Veuillez remplir tous les champs",
       })
        return false;

   return true;
}

 }
