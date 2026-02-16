function iniciarArrastre(event) {
    const cuerda = document.getElementById('cuerda-completa');
    const startY = event.type === 'touchstart' ? event.touches[0].clientY : event.clientY;

    const mover = (e) => {
        const currentY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
        const deltaY = currentY - startY;
        
        if (deltaY > 0) {
            cuerda.style.transform = `translateX(-50%) translateY(${deltaY}px)`;
        }

        if (deltaY > 150) {
            finalizarTiron();
        }
    };

    const finalizarTiron = () => {
        cuerda.style.transition = 'transform 0.5s ease-in';
        cuerda.style.transform = 'translateX(-50%) translateY(800px)';
        
        setTimeout(() => {
            document.getElementById('pantalla-cuerda').classList.add('hidden');
            document.getElementById('pantalla-pregunta').classList.remove('hidden');
        }, 300);

        window.removeEventListener('mousemove', mover);
        window.removeEventListener('touchmove', mover);
    };

    window.addEventListener('mousemove', mover);
    window.addEventListener('touchmove', mover);
}

const btnNo = document.getElementById('btn-no');

btnNo.tabIndex = -1;

function moverBotonNo() {
    const contenedor = document.querySelector('.area-botones');
    
    const maxX = contenedor.clientWidth - btnNo.offsetWidth;
    const maxY = contenedor.clientHeight - btnNo.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    btnNo.style.left = x + "px";
    btnNo.style.top = y + "px";
}

btnNo.addEventListener('mouseenter', moverBotonNo);
btnNo.addEventListener('mouseover', moverBotonNo);
btnNo.addEventListener('mousemove', moverBotonNo);
btnNo.addEventListener('focusin', (e) => {
    moverBotonNo();
    btnNo.blur(); 
});
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault(); 
    moverBotonNo();
});
btnNo.addEventListener('click', (e) => {
    e.preventDefault();
    moverBotonNo();
});

function mostrarFinal() {
    document.getElementById('pantalla-pregunta').classList.add('hidden');
    document.getElementById('pantalla-final').classList.remove('hidden');

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
}