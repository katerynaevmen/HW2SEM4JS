const sliderRef = document.querySelector(".slider");
const sliderInpRef = document.querySelector(".slider__input");
const sliderImgRef = document.querySelector(".slider__image");
const boxRef = document.querySelector("#box");

sliderInpRef.addEventListener("input", _.debounce(onInput, 150));

function onInput (event) {
const inputRange = event.target.value;

sliderImgRef.style.width = inputRange + "px";
}

window.addEventListener("mousemove", _.debounce(onBoxMove, 100));

function onBoxMove (event) {
    console.log(event);
    
    boxRef.style.top = event.clientY + "px";
    boxRef.style.left = event.clientX + "px";
}