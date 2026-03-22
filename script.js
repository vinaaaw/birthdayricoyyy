const textElement = document.getElementById("typing-text");
const textToType = "LEVEL 19 UNLOCKED."; // Kamu bisa ganti umurnya di sini
let index = 0;

function typeEffect() {
    if (index < textToType.length) {
        textElement.innerHTML += textToType.charAt(index);
        index++;
        setTimeout(typeEffect, 100); // Kecepatan mengetik (100ms)
    }
}

// Jalankan fungsi saat halaman selesai dimuat
window.onload = typeEffect;