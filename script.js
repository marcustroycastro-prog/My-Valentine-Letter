const PASSWORD = "061024"; // ← change this to your password

function checkPassword() {
    const input = document.getElementById("passInput").value;
    const error = document.getElementById("error");

    if (input === PASSWORD) {
        showLetter();
        document.getElementById("bgmusic").play();
        error.innerText = "";
    } else {
        error.innerText = "DI NAMAN NATIN MONTHSARY YAN AH!!";
    }
}

function showLetter() {
    const letterBox = document.getElementById("letter");
    letterBox.style.display = "block";

    letterBox.innerText =
`My Valentine,

Put your full letter here.

Make it sweet, honest, and from the heart.

Happy Valentine’s Day ❤️`;
}