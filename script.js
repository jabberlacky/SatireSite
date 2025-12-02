document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const resultContainer = document.getElementById('result-container');
    const resultImage = document.getElementById('result-image');

    generateBtn.addEventListener('click', () => {
        // A crudely drawn smiley face SVG
        const crudeArt = `
            <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="100" fill="#f0f0f0" />
                <circle cx="50" cy="50" r="40" stroke="black" stroke-width="2" fill="yellow" />
                <circle cx="35" cy="40" r="5" fill="black" />
                <circle cx="65" cy="40" r="5" fill="black" />
                <path d="M 30 65 A 20 20 0 0 0 70 65" stroke="black" stroke-width="2" fill="none" />
            </svg>
        `;

        // Encode the SVG to be used as a data URI
        const dataUri = 'data:image/svg+xml;base64,' + btoa(crudeArt);

        // Display the "masterpiece"
        resultImage.src = dataUri;
        resultContainer.classList.remove('hidden');
    });
});
