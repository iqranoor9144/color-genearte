
let btn = document.querySelector(".changecolor");
let colorBox = document.querySelector(".colorcode");

btn.addEventListener("click", function () {

    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    // background color
    document.body.style.backgroundColor = color;

    // color code show
    colorBox.innerHTML = color;

    // button color change
    btn.style.backgroundColor = color;

    // button text color
    btn.style.color = "white";
});