const sliderRef = document.querySelector(".slider");
const sliderInpRef = document.querySelector(".slider__input");
const sliderImgRef = document.querySelector(".slider__image");
const buttonRef = document.querySelector(".btn");
const boxRef = document.querySelector("#box");

sliderInpRef.addEventListener("input", _.debounce(onInput, 150));

function onInput (event) {
    event.preventDefault()
const inputRange = event.target.value;

sliderImgRef.style.width = inputRange + "%";
}

buttonRef.addEventListener("click", () => {
    window.addEventListener("mousemove", _.debounce(onBoxMove, 100));

function onBoxMove (event) {
    console.log(event);
    event.preventDefault()
    
    boxRef.style.top = event.clientY + "px";
    boxRef.style.left = event.clientX + "px";
}
})
