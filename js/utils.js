function redrawXkcdCartoon(showDownFacing, showRightFacing, showCartoon) {
    var downFacing    = document.getElementById("xkcd_down_facing_triangle");
    var rightFacing   = document.getElementById("xkcd_right_facing_triangle");
    var cartoonHolder = document.getElementById("xkcd_cartoon_holder");
    if (showDownFacing) downFacing.style.display = "inline";
    else                downFacing.style.display = "none";
    if (showRightFacing) rightFacing.style.display = "inline";
    else                 rightFacing.style.display = "none";
    if (showCartoon) cartoonHolder.style.display = "block";
    else             cartoonHolder.style.display = "none";
}

function showXkcdCartoon() {
    redrawXkcdCartoon(true,false,true);
}

function hideXkcdCartoon() {
    redrawXkcdCartoon(false,true,false);
}

window.addEventListener("load", () => {
    hideXkcdCartoon();
});
