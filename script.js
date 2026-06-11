// --- Core Logic ---

const alphabet = "abcdefghijklmnopqrstuvwxyz";

function caesarCipher(text, shift, encrypt = true) {
    if (!encrypt) shift = -shift;
    
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        let lowerChar = char.toLowerCase();
        
        if (alphabet.includes(lowerChar)) {
            let isUpper = (char === char.toUpperCase());
            let baseIndex = alphabet.indexOf(lowerChar);
            
            // Handle negative shifts
            let shiftedIndex = (baseIndex + shift) % 26;
            if (shiftedIndex < 0) shiftedIndex += 26;
            
            let shiftedChar = alphabet[shiftedIndex];
            result += isUpper ? shiftedChar.toUpperCase() : shiftedChar;
        } else {
            result += char;
        }
    }
    return result;
}

function bruteForce(text) {
    let results = [];
    for (let shift = 1; shift < 26; shift++) {
        results.push(`Shift ${shift.toString().padStart(2, '0')}: ${caesarCipher(text, shift, false)}`);
    }
    return results.join('\n');
}

function frequencyAnalysis(text) {
    let cleanText = text.toLowerCase().replace(/[^a-z]/g, '');
    if (cleanText.length === 0) return "Not enough text to analyze.";
    
    let counts = {};
    for (let char of cleanText) {
        counts[char] = (counts[char] || 0) + 1;
    }
    
    let sortedChars = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    let mostCommon = sortedChars[0];
    
    // Assume most common maps to 'e'
    let shift = (mostCommon.charCodeAt(0) - 'e'.charCodeAt(0)) % 26;
    if (shift < 0) shift += 26;
    
    let output = `Most common letter: '${mostCommon.toUpperCase()}'\n`;
    output += `In English, 'E' is the most common letter.\n`;
    output += `Suggested Shift: ${shift}\n\n`;
    output += `Decrypted Snippet:\n${caesarCipher(text, shift, false)}`;
    
    return output;
}

// --- UI Interaction ---

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Login Handling
    const loginOverlay = document.getElementById('login-overlay');
    const appWrapper = document.getElementById('app-wrapper');
    const pwdInput = document.getElementById('password-input');
    const loginBtn = document.getElementById('login-btn');
    const loginError = document.getElementById('login-error');

    function attemptLogin() {
        if (pwdInput.value === 'admin123') {
            loginOverlay.classList.remove('active');
            setTimeout(() => {
                loginOverlay.classList.add('hidden');
                appWrapper.classList.remove('hidden');
                logAction('System', 'User logged in successfully.');
                drawWheel(); // Initialize wheel
            }, 500);
        } else {
            loginError.textContent = 'Invalid Password! Try "admin123"';
        }
    }

    loginBtn.addEventListener('click', attemptLogin);
    pwdInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') attemptLogin(); });

    // 2. Theme Toggling
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-theme');
        if (isDark) {
            document.body.classList.replace('dark-theme', 'light-theme');
            themeToggle.textContent = '🌙';
        } else {
            document.body.classList.replace('light-theme', 'dark-theme');
            themeToggle.textContent = '☀️';
        }
    });

    // 3. Navigation Sync
    const scrollContainer = document.querySelector('.scroll-container');
    const dots = document.querySelectorAll('.dot');
    
    scrollContainer.addEventListener('scroll', () => {
        const index = Math.round(scrollContainer.scrollLeft / window.innerWidth);
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const target = parseInt(dot.getAttribute('data-target'));
            scrollContainer.scrollTo({
                left: target * window.innerWidth,
                behavior: 'smooth'
            });
        });
    });

    // 4. Real-time Cipher
    const textInput = document.getElementById('text-input');
    const textOutput = document.getElementById('text-output');
    const shiftInput = document.getElementById('shift-input');
    const modeToggle = document.getElementById('mode-toggle');
    const wheelShiftVal = document.getElementById('wheel-shift-val');

    function updateRealTime() {
        const text = textInput.value;
        const shift = parseInt(shiftInput.value) || 0;
        const encrypt = !modeToggle.checked; // false = encrypt (left side of switch), true = decrypt (right)
        
        textOutput.value = caesarCipher(text, shift, encrypt);
        wheelShiftVal.textContent = shift;
        updateWheelRotation(shift);
    }

    textInput.addEventListener('input', updateRealTime);
    shiftInput.addEventListener('input', updateRealTime);
    modeToggle.addEventListener('change', updateRealTime);

    document.getElementById('copy-btn').addEventListener('click', () => {
        navigator.clipboard.writeText(textOutput.value);
        logAction('Clipboard', 'Output text copied.');
    });

    // 5. Cipher Wheel
    const outerWheel = document.getElementById('outer-wheel');
    const innerWheel = document.getElementById('inner-wheel');
    
    function drawWheel() {
        outerWheel.innerHTML = '';
        innerWheel.innerHTML = '';
        
        const rOuter = outerWheel.clientWidth / 2 - 15;
        const rInner = innerWheel.clientWidth / 2 - 15;
        
        for (let i = 0; i < 26; i++) {
            const angle = (i * (360 / 26) - 90) * (Math.PI / 180);
            const letter = alphabet[i].toUpperCase();
            
            // Outer
            let spanO = document.createElement('span');
            spanO.className = 'wheel-letter';
            spanO.textContent = letter;
            spanO.style.left = `calc(50% + ${rOuter * Math.cos(angle)}px)`;
            spanO.style.top = `calc(50% + ${rOuter * Math.sin(angle)}px)`;
            spanO.style.transform = `translate(-50%, -50%) rotate(${i * (360/26)}deg)`;
            outerWheel.appendChild(spanO);

            // Inner
            let spanI = document.createElement('span');
            spanI.className = 'wheel-letter';
            spanI.textContent = letter;
            spanI.style.left = `calc(50% + ${rInner * Math.cos(angle)}px)`;
            spanI.style.top = `calc(50% + ${rInner * Math.sin(angle)}px)`;
            spanI.style.transform = `translate(-50%, -50%) rotate(${i * (360/26)}deg)`;
            innerWheel.appendChild(spanI);
        }
    }

    function updateWheelRotation(shift) {
        const angle = -(shift * (360 / 26));
        innerWheel.style.transform = `rotate(${angle}deg)`;
    }

    // 6. Advanced Tools
    const advInput = document.getElementById('adv-input');
    const advResults = document.getElementById('adv-results');
    
    document.getElementById('brute-force-btn').addEventListener('click', () => {
        if (!advInput.value.trim()) return;
        advResults.textContent = bruteForce(advInput.value);
        logAction('Analysis', 'Executed Brute Force on text.');
    });

    document.getElementById('freq-analysis-btn').addEventListener('click', () => {
        if (!advInput.value.trim()) return;
        advResults.textContent = frequencyAnalysis(advInput.value);
        logAction('Analysis', 'Executed Frequency Analysis on text.');
    });

    // 7. File Processing
    const fileInput = document.getElementById('file-input');
    const browseBtn = document.getElementById('browse-btn');
    const fileDropZone = document.getElementById('file-drop-zone');
    const fileInfo = document.getElementById('file-info');
    const fileName = document.getElementById('fileName'); // Fixed case typo below
    const processFileBtn = document.getElementById('process-file-btn');
    let currentFile = null;

    browseBtn.addEventListener('click', () => fileInput.click());
    
    fileDropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileDropZone.classList.add('dragover');
    });
    
    fileDropZone.addEventListener('dragleave', () => fileDropZone.classList.remove('dragover'));
    
    fileDropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        fileDropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleFile(e.target.files[0]);
    });

    function handleFile(file) {
        if (!file.name.endsWith('.txt')) {
            alert('Please select a .txt file.');
            return;
        }
        currentFile = file;
        document.getElementById('file-name').textContent = file.name;
        fileInfo.classList.remove('hidden');
        logAction('File', `Loaded file: ${file.name}`);
    }

    processFileBtn.addEventListener('click', () => {
        if (!currentFile) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const shift = parseInt(shiftInput.value) || 3;
            const encrypt = !modeToggle.checked;
            const result = caesarCipher(e.target.result, shift, encrypt);
            
            // Download mechanism
            const blob = new Blob([result], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `processed_${currentFile.name}`;
            a.click();
            URL.revokeObjectURL(url);
            
            logAction('File', `Processed and downloaded: ${currentFile.name}`);
        };
        reader.readAsText(currentFile);
    });

    // 8. History Logger
    const historyLog = document.getElementById('history-log');
    
    function logAction(type, message) {
        const time = new Date().toLocaleTimeString();
        const div = document.createElement('div');
        div.className = 'log-item';
        div.innerHTML = `<div class="log-time">${time} [${type}]</div><div>${message}</div>`;
        historyLog.prepend(div);
    }
});
