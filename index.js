const DELAY = 0.04;
const glitchTexts = document.querySelectorAll('.glitch-text');
const originalTexts = Array.from(glitchTexts).map(el => el.dataset.text || '');

glitchTexts.forEach((glitchText, index) => {
    glitchText.classList.add('visible');
    glitchText.innerHTML = originalTexts[index];
});

function applyGlitchEffect() {
    glitchTexts.forEach((glitchText, index) => {
        const glitchedText = originalTexts[index]
            .split('')
            .map((char, i) => `<span class="glitch-char" style="animation-delay:${i * DELAY}s">${char}</span>`)
            .join('');

        glitchText.innerHTML = glitchedText;
    });
}

setTimeout(() => {
    applyGlitchEffect();
}, 450);
