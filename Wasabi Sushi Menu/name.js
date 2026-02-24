const img = document.getElementById("firstImage");
function toggleZoom() {
    img.classList.toggle("zoomed");
}

let red = Math.floor(Math.random() * 256)
let green = Math.floor(Math.random() * 256)
let blue = Math.floor(Math.random() * 256)

window.onload = (event) => {
  document.body.style = "background-color: " + "rgb(" + red + "," + green + "," + blue + ")"
}

