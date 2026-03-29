const passwordEl = document.getElementById('password');
const lengthEl = document.getElementById('length');
const lengthVal = document.getElementById('lengthVal');
const uppercaseEl = document.getElementById('uppercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');

// Uzunlik o'zgarganda ekranda yangilash
lengthEl.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
});

const randomFunc = {
    lower: () => String.fromCharCode(Math.floor(Math.random() * 26) + 97),
    upper: () => String.fromCharCode(Math.floor(Math.random() * 26) + 65),
    number: () => String.fromCharCode(Math.floor(Math.random() * 10) + 48),
    symbol: () => {
        const symbols = '!@#$%^&*(){}[]=<>/,.';
        return symbols[Math.floor(Math.random() * symbols.length)];
    }
};

generateBtn.addEventListener('click', () => {
    const length = +lengthEl.value;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    passwordEl.innerText = generatePassword(length, hasUpper, hasNumber, hasSymbol);
});

function generatePassword(length, upper, number, symbol) {
    let generatedPassword = '';
    const typesCount = 1 + upper + number + symbol; // Kichik harf doim bo'ladi
    const typesArr = [{ lower: true }, { upper }, { number }, { symbol }].filter(item => Object.values(item)[0]);

    if (typesCount === 0) return '';

    for (let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0];
            generatedPassword += randomFunc[funcName]();
        });
    }

    return generatedPassword.slice(0, length);
}

// Nusxa olish funksiyasi
copyBtn.addEventListener('click', () => {
    const password = passwordEl.innerText;
    if (!password) return;
    navigator.clipboard.writeText(password);
    alert('Parol nusxalandi!');
});