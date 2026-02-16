const track = document.getElementById('projectTrack');
let scrollPos = 0;
const speed = 1; // Ajuste la vitesse ici (0.5 lent, 2 rapide)

function animate() {
    scrollPos -= speed;
    
    // Si on a fait défiler la moitié du contenu (les doublons)
    // On réinitialise à 0 pour l'effet infini invisible
    if (Math.abs(scrollPos) >= track.scrollWidth / 2) {
        scrollPos = 0;
    }
    
    track.style.transform = `translateX(${scrollPos}px)`;
    
    // Demande au navigateur de rejouer l'animation à la prochaine image
    requestAnimationFrame(animate);
}

// Lancement de l'animation
animate();
const modal = document.getElementById("aboutModal");
const btn = document.getElementById("openAbout");
const span = document.querySelector(".close-btn");

// Ouvrir la modale
btn.onclick = function() {
    modal.style.display = "block";
}

// Fermer avec la croix
span.onclick = function() {
    modal.style.display = "none";
}

// Fermer si on clique n'importe où en dehors de la fenêtre
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}