
// Array containing the three photos
const photos = [
    "Rachel.jpeg",
    "Ayuen.jpeg",
    "A'level.jpeg"
];

// Start with the first photo
let currentImage = 0;

const photoPositions = ["35% 50%", "50% 25%", "50% 25%"];

function updatePhoto() {
    const photo = document.getElementById("myPhoto");
    photo.src = photos[currentImage];
    photo.style.objectPosition = photoPositions[currentImage];
}

// Function to display next image
function nextImage() {

    currentImage++;

    if (currentImage >= photos.length) {
        currentImage = 0;
    }

    updatePhoto();
}

// Function to display previous image
function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = photos.length - 1;
    }

    updatePhoto();
}
