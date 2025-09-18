alert("Welcome to the Rare animals world")
let color = true;

function changeColor() {
    if (color) {
        document.body.style.backgroundImage = "url('../image/lovely.jpg')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundRepeat = "no-repeat";
        color=false
    } else {
        document.body.style.backgroundImage = "none"; 
        document.body.style.backgroundColor = "rgba(39, 109, 64, 0.914)"; 
        color = true;
    }
}


