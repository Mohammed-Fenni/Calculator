// دالة التحقق من الحقول
function verifierChamps() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    if (num1 === "" || num2 === "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Veuillez remplir tous les champs"
        });
        return false;
    }
    return true;
}

// دالة الجمع
function add() {
    if (verifierChamps() === false) return;

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    
    document.getElementById("result").innerHTML = (num1 + num2);
}

// دالة الطرح
function minus() {
    if (verifierChamps() === false) return;

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = (num1 - num2);
}

// دالة الضرب
function multiply() {
    if (verifierChamps() === false) return;

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = (num1 * num2);
}

// دالة القسمة
function divide() {
    if (verifierChamps() === false) return;

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    if (num2 === 0) {
        Swal.fire({
            icon: "error",
            title: "Erreur",
            text: "Impossible de diviser par zéro!"
        });
        return;
    }

    document.getElementById("result").innerHTML = (num1 / num2);
}

// دالة زر المسح
document.getElementById("clearBtn").addEventListener("click", function() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerHTML = "Result : 0";
});