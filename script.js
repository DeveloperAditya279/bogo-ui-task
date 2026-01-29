const boxes = document.querySelectorAll(".box");
const radios = document.querySelectorAll("input[type='radio']");

/* Set second box active by default */
window.addEventListener("load", () => {
    boxes[1].classList.add("active");
    radios[1].checked = true;
});

/* Handle box click */
boxes.forEach((box, index) => {

    box.addEventListener("click", () => {

        // Remove active from all boxes
        boxes.forEach(b => {
            b.classList.remove("active");
        });

        // Uncheck all radios
        radios.forEach(radio => {
            radio.checked = false;
        });

        // Activate clicked box
        box.classList.add("active");
        radios[index].checked = true;

    });

});
