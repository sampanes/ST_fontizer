const GLYPHS_BOOL = true;
let TRANSLATE_BOOL = false;
let BOLD_BOOL = false;

const disallowedChars = ['j', 'x', 'z'];

function isTextValid(text) {
    const invalidChars = disallowedChars.filter(char => text.toLowerCase().includes(char));
    const hasInvalidChars = invalidChars.length > 0;
    const isValid = !hasInvalidChars;

    if (text.length > 0) {
        if (isValid) {
            $('textarea#textInput').removeClass('error').addClass('correct');
            hideWarningMessage();
        } else {
            $('textarea#textInput').removeClass('correct').addClass('error');
            showWarningMessage();
        }
    }

    return {
        isValid,
        invalidChars: hasInvalidChars ? invalidChars.join(', ') : '',
    };
}

function showWarningMessage() {
    $('#warning-message').stop(true, true).animate({ opacity: 1 }, 250);
}

function hideWarningMessage() {
    $('#warning-message').stop(true, true).animate({ opacity: 0 }, 250);
}

function updateCounter() {
    const input = document.getElementById('textInput');
    const count = document.getElementById('charCount');
    if (!input || !count) {
        return;
    }
    count.textContent = `${input.value.length} chars`;
}

function writeText() {
    const text = document.getElementById('textInput').value;
    const validationResult = isTextValid(text);

    const warningMessage = document.getElementById('warning-message');
    warningMessage.style.display = 'none';

    if (!validationResult.isValid) {
        warningMessage.textContent = `Warning: The following characters are not yet known to worshippers: { ${validationResult.invalidChars} }`;
        warningMessage.style.display = 'block';
    }

    document.getElementById('output').innerHTML = '';
    const container = document.getElementById('output');

    const CHARS_PER_COLUMN = window.innerWidth < 800 ? 18 : 25;
    const characters = text.split('');
    const grid = [];

    let columnIndex = 0;
    let currentIndex = 0;

    characters.forEach(char => {
        if ((char === ' ' && currentIndex >= CHARS_PER_COLUMN) || char === '\n') {
            columnIndex += 1;
            currentIndex = 0;
        } else {
            if (!grid[columnIndex]) {
                grid[columnIndex] = [];
            }
            grid[columnIndex].push(char);
            currentIndex += 1;
        }
    });

    const table = document.createElement('table');
    table.classList.add('grid');

    if (BOLD_BOOL) {
        table.style.fontWeight = 'bold';
    }

    container.appendChild(table);

    for (let i = 0; i < CHARS_PER_COLUMN * 2; i++) {
        const row = document.createElement('tr');
        table.appendChild(row);

        for (let j = 0; j < grid.length; j++) {
            const cell = document.createElement('td');
            if (GLYPHS_BOOL) {
                cell.classList.add('character', 'glyphs');
            } else {
                cell.classList.add('character');
            }

            if (grid[j][i]) {
                const character = grid[j][i];
                const span = document.createElement('span');

                if (disallowedChars.includes(character.toLowerCase())) {
                    span.textContent = character.toUpperCase();
                    span.style.color = '#ff3d73';
                } else if (TRANSLATE_BOOL && /^[a-zA-Z]$/.test(character)) {
                    const originalSpan = document.createElement('span');
                    originalSpan.textContent = character;
                    span.appendChild(originalSpan);

                    const translationSpan = document.createElement('span');
                    translationSpan.textContent = ` = ${character}`;
                    translationSpan.style.fontFamily = 'Courier New';
                    translationSpan.style.fontWeight = 'normal';
                    span.appendChild(translationSpan);
                } else {
                    span.textContent = character;
                }

                span.style.display = 'inline-block';
                span.style.height = '16px';
                cell.appendChild(span);
            } else {
                cell.innerHTML = '&nbsp;';
            }

            row.appendChild(cell);
        }
    }
}

function toggleBold() {
    BOLD_BOOL = !BOLD_BOOL;
    writeText();
}

function toggleTranslate() {
    TRANSLATE_BOOL = !TRANSLATE_BOOL;
    writeText();
}

function copyPlainText() {
    const input = document.getElementById('textInput');
    if (!input) {
        return;
    }
    navigator.clipboard.writeText(input.value);
}

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('textInput');
    const copyBtn = document.getElementById('copyBtn');

    if (input) {
        input.addEventListener('input', () => {
            updateCounter();
            writeText();
        });
    }

    if (copyBtn) {
        copyBtn.addEventListener('click', copyPlainText);
    }

    updateCounter();
});
