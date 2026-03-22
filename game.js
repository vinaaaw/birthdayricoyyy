/* --- CONFIGURATION --- */
const questions = [
    { 
        q: "KAPAN KITA JADIAN CENGG?", 
        options: ["7 Feb", "21 April", "10 Mar", "20 Desember"], 
        answer: "7 Feb" 
    },
    { 
        q: "KAMU SAYANG AKU GAAAA?", 
        options: ["Iyaaa", "Mungkinn", "Yakalii", "Enggaaa"], 
        answer: "Iyaaa" 
    },
    { 
        q: "SEKARANG UMUR BERAPA CII", 
        options: ["8 Tahun", "19 Tahun", "10 tahun", "40 Tahun"], 
        answer: "19 Tahun" 
    }
];

let currentLevel = 0;

/* --- AUDIO ASSETS --- */
const sfxCorrect = new Audio('correct.mp3.mp3');
const sfxWrong = new Audio('wrong.mp3.mp3');

/* --- CORE FUNCTIONS --- */

function loadQuestion() {
    const currentQ = questions[currentLevel];
    
    // Update Lap Counter dan Progress Bar
    document.getElementById('lap-counter').innerText = `${currentLevel + 1}/${questions.length}`;
    document.getElementById('progress-bar').style.width = `${(currentLevel / questions.length) * 100}%`;
    
    // Efek Animasi Muncul
    const container = document.getElementById('game-container');
    container.classList.remove('animate-slide');
    void container.offsetWidth; // Trigger reflow
    container.classList.add('animate-slide');

    // Tampilkan Teks Soal
    document.getElementById('question-text').innerText = currentQ.q;
    
    // Tampilkan Pilihan Jawaban
    const optionsEl = document.getElementById('options-container');
    optionsEl.innerHTML = "";

    currentQ.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.classList.add('btn-option');
        btn.onclick = () => checkAnswer(opt, btn);
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(selected, btn) {
    if (selected === questions[currentLevel].answer) {
        // JAWABAN BENAR
        sfxCorrect.play();
        btn.style.background = "#00ff00"; // Berubah hijau
        btn.style.borderColor = "#00ff00";
        
        currentLevel++;
        
        // Delay sebentar sebelum lanjut atau selesai
        setTimeout(() => {
            if (currentLevel < questions.length) {
                loadQuestion();
            } else {
                showRecap(); // Pindah ke halaman Wish
            }
        }, 800);
    } else {
        // JAWABAN SALAH
        sfxWrong.play();
        btn.classList.add('error-shake'); // Animasi getar merah
        
        setTimeout(() => {
            btn.classList.remove('error-shake');
        }, 300);
    }
}

// FUNGSI NAVIGASI KE HALAMAN LILIN
function showRecap() {
    // Perintah untuk pindah halaman
    window.location.href = "wish.html"; 
}

/* --- INITIALIZE --- */
// Jalankan fungsi kuis pertama kali saat halaman dibuka
loadQuestion();