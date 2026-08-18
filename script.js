let controls = document.querySelectorAll(".ctrl");

function update(){
    let suffix = this.dataset.sizing || "";
    document.documentElement.style.setProperty(`--${this.name}`,this.value+suffix);

}
controls.forEach((control) => control.addEventListener("input", update))
// controls.forEach((control) => control.addEventListener("mousemove", update))