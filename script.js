let back = 0;
let middle = 0;
let front = 0;

function loop() {
    back -= 1;
    middle -= 1.5;
    front -= 1.8;

    document.getElementById("back").style.backgroundPositionX = back + "px";
    document.getElementById("middle").style.backgroundPositionX = middle + "px";
    document.getElementById("front").style.backgroundPositionX = front + "px";

    requestAnimationFrame(loop);
}

loop();