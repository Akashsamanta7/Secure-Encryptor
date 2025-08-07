// Encryption algorithms
const encryptionAlgorithms = {
    A: (text) => {
        // Basic numeric mapping
        const map = {
            'a': '01', 'b': '02', 'c': '03', 'd': '04', 'e': '05',
            'f': '06', 'g': '07', 'h': '08', 'i': '09', 'j': '10',
            'k': '11', 'l': '12', 'm': '13', 'n': '14', 'o': '15',
            'p': '16', 'q': '17', 'r': '18', 's': '19', 't': '20',
            'u': '21', 'v': '22', 'w': '23', 'x': '24', 'y': '25',
            'z': '26', ' ': '00'
        };
        
        return text.toLowerCase().split('').map(char => map[char] || char).join(' ');
    },
    
    B: (text) => {
        // Position shift encoding
        return text.toLowerCase().split('').map((char, index) => {
            if (char === ' ') return '00';
            const code = char.charCodeAt(0) - 96;
            if (code < 1 || code > 26) return char;
            const shifted = (code + index) % 26 || 26;
            return shifted.toString().padStart(2, '0');
        }).join(' ');
    },
    
    C: (text) => {
        // Reverse mapping
        const map = {
            'a': '26', 'b': '25', 'c': '24', 'd': '23', 'e': '22',
            'f': '21', 'g': '20', 'h': '19', 'i': '18', 'j': '17',
            'k': '16', 'l': '15', 'm': '14', 'n': '13', 'o': '12',
            'p': '11', 'q': '10', 'r': '09', 's': '08', 't': '07',
            'u': '06', 'v': '05', 'w': '04', 'x': '03', 'y': '02',
            'z': '01', ' ': '00'
        };
        
        return text.toLowerCase().split('').map(char => map[char] || char).join(' ');
    },
    
    D: (text) => {
        // Double encoding (first letter position, then reverse)
        const firstPass = encryptionAlgorithms.A(text);
        return encryptionAlgorithms.C(firstPass.split(' ').map(num => String.fromCharCode(96 + parseInt(num))).join(''));
    },
    
    E: (text) => {
        // Enhanced randomized encoding 
        const randomMap = {
            'a': ['10', '20', '30', '40'], 'b': ['11', '21', '31', '41'], 
            'c': ['12', '22', '32', '42'], 'd': ['13', '23', '33', '43'], 
            'e': ['14', '24', '34', '44'], 'f': ['15', '25', '35', '45'], 
            'g': ['16', '26', '36', '46'], 'h': ['17', '27', '37', '47'], 
            'i': ['18', '28', '38', '48'], 'j': ['19', '29', '39', '49'], 
            'k': ['50', '60', '70', '80'], 'l': ['51', '61', '71', '81'], 
            'm': ['52', '62', '72', '82'], 'n': ['53', '63', '73', '83'], 
            'o': ['54', '64', '74', '84'], 'p': ['55', '65', '75', '85'], 
            'q': ['56', '66', '76'], // 3 codes for q
            'r': ['57', '67', '77', '87'], 's': ['58', '68', '78', '88'], 
            't': ['59', '69', '79', '89'], 'u': ['90', '91', '92', '93'], 
            'v': ['94', '95', '96', '97'], 'w': ['98', '99', '01'], // 3 codes for w
            'x': ['02', '03', '04'], // 3 codes for x
            'y': ['05', '06', '07', '08'], 'z': ['09', '86'],
            ' ': ['00'] // space always 00
        };
        
        return text.toLowerCase().split('').map(char => {
            const options = randomMap[char];
            if (!options) return char;
            // For '00' we need to handle z and space differently
            if (char === 'z') {
                return Math.random() < 0.5 ? '09' : '00';
            }
            return options[Math.floor(Math.random() * options.length)];
        }).join(' ');
    }
};

function encrypt() {
    const plainText = document.getElementById('plainText').value;
    const encryptionType = document.getElementById('encryptionType').value;
    
    if (!plainText.trim()) {
        alert('Please enter some text to encrypt');
        return;
    }
    
    const encryptedText = encryptionAlgorithms[encryptionType](plainText);
    document.getElementById('encryptedText').value = encryptedText;
}

function copyResult() {
    const encryptedText = document.getElementById('encryptedText');
    encryptedText.select();
    document.execCommand('copy');
    
    const copyStatus = document.getElementById('copyStatus');
    copyStatus.textContent = 'Copied to clipboard!';
    copyStatus.style.opacity = '1';
    
    setTimeout(() => {
        copyStatus.style.opacity = '0';
    }, 2000);
}