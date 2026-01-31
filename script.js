// 1. Configuración de la fecha objetivo
const eventDate = new Date("October 24, 2026 19:00:00").getTime();

// 2. Función para abrir el libro y activar música
function openBook() {
    const book = document.getElementById("book");
    const music = document.getElementById("bgMusic");

    // Abrir el libro
    book.classList.add("open");

    // Reproducir música (el navegador permite esto porque es acción del usuario al hacer clic)
    if (music) {
        music.volume = 0.5;
        music.play().catch(error => {
            console.log("Error al reproducir audio:", error);
        });
    }
}

// 3. Lógica del Cronómetro
const countdownFunction = setInterval(() => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    // Si la fecha ya pasó
    if (distance < 0) {
        clearInterval(countdownFunction);
        document.querySelector(".countdown-grid").innerHTML = "<h3>¡ES HOY!</h3>";
        return;
    }

    // Cálculos de tiempo
    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    // Actualizar elementos en el HTML (padStart añade el '0' si es un solo número)
    document.getElementById("days").innerText = d.toString().padStart(2, '0');
    document.getElementById("hours").innerText = h.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = m.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = s.toString().padStart(2, '0');
}, 1000);

function openLeaf(leafNumber) {
    const leaf = document.getElementById('leaf' + leafNumber);
    
    if (leaf.classList.contains('open')) {
        leaf.classList.remove('open');
    } else {
        leaf.classList.add('open');
        
        // Activar música al abrir la portada
        if(leafNumber === 1) {
            const music = document.getElementById("bgMusic");
            if (music && music.paused) {
                music.play().catch(e => console.log("Audio activo"));
            }
        }
    }
}