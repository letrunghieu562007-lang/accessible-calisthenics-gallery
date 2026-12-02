// Keep track of both interaction methods so one does not cancel the other.
let hoveredImage = null;
let focusedImage = null;

function initializeGallery() {
    console.log("Gallery initialization started");
    const images = document.querySelectorAll(".preview");
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
    console.log("Tabindex added to " + images.length + " images");
}

function displayPreview(previewPic) {
    document.getElementById("image-caption").textContent = previewPic.alt;
    document.getElementById("image").style.backgroundImage =
        'url("' + previewPic.src + '")';
}

function upDate(previewPic, event) {
    console.log("Preview event triggered: " + (event ? event.type : "manual"));
    console.log("Alt: " + previewPic.alt);
    console.log("Source: " + previewPic.src);
    if (event && event.type === "focus") {
        focusedImage = previewPic;
    } else if (event && event.type === "mouseover") {
        hoveredImage = previewPic;
    }
    displayPreview(previewPic);
}

function unDo(previewPic, event) {
    if (event && event.type === "mouseout" && hoveredImage === previewPic) {
        hoveredImage = null;
    } else if (event && event.type === "blur" && focusedImage === previewPic) {
        focusedImage = null;
    } else if (!event) {
        hoveredImage = null;
        focusedImage = null;
    }

    // If the other interaction remains active, keep its preview available.
    const remainingImage = focusedImage || hoveredImage;
    if (remainingImage) {
        displayPreview(remainingImage);
        return;
    }

    document.getElementById("image").style.backgroundImage = 'url("")';
    document.getElementById("image-caption").textContent =
        "Hover over an image below to display here.";
}
