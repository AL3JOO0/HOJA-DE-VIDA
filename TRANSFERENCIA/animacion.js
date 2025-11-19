document.addEventListener('DOMContentLoaded', () => {
    const headers = document.querySelectorAll('.desplegar-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.desplegar-item');
            const content = item.querySelector('.desplegar-content');
            
            // Alternar la clase 'is-active'
            item.classList.toggle('is-active');

            // Lógica para expandir/plegar el contenido con animación
            if (item.classList.contains('is-active')) {
                // Expandir: establecer max-height a la altura real del contenido
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                // Plegar: establecer max-height a 0
                content.style.maxHeight = '0';
            }
        });
    });
});