const agendarButtons = document.querySelectorAll('.btn');

agendarButtons.forEach((button) => {
    button.addEventListener('click', () => {
        window.location.href = "#contacto";
    });
});