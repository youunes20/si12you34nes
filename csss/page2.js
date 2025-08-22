document.addEventListener('DOMContentLoaded', () => {
    const instagramLink = document.getElementById('instagram-link');
    const countdownElement = instagramLink.querySelector('.countdown');
    
    // Ndirou l'prevent dyal l'redirection l'awwal, bach maymchich l'user direct
    instagramLink.addEventListener('click', (event) => {
        event.preventDefault();

        // Nkhfiw l'icône w n'affichiw l'compteur
        instagramLink.querySelector('i').style.display = 'none';
        countdownElement.classList.add('visible');

        let count = 3;
        countdownElement.textContent = count;

        const countdownInterval = setInterval(() => {
            count--;
            countdownElement.textContent = count;

            if (count === 0) {
                clearInterval(countdownInterval);
                window.location.href = 'https://www.instagram.com/y__younes__s_/';
            }
        }, 1000); // 1000ms = 1s
    });
});
<script src="page1.html"></script>