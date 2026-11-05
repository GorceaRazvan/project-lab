const images: string[] = [
    "../MEDIA/g1.jpg",
    "../MEDIA/g2.png",
    "../MEDIA/g3.jpg"
];

const mainImage = document.getElementById("carousel-image") as HTMLImageElement;

if (!mainImage) throw new Error("Imaginea principala nu a fost gasita!");

let currentIndex = 0;

function showNextImage() {
    mainImage.style.opacity = "0";
    mainImage.style.transform = "scale(0.95)";
    
    setTimeout(() => {
        currentIndex = (currentIndex + 1) % images.length;
        mainImage.src = images[currentIndex]!;
        
        mainImage.style.opacity = "1";
        mainImage.style.transform = "scale(1)";
    }, 500);
}

setInterval(showNextImage, 3000);