// Decryption algorithms
const decryptionAlgorithms = {
    A: (code) => {
        // Basic numeric mapping
        const map = {
            '01': 'a', '02': 'b', '03': 'c', '04': 'd', '05': 'e',
            '06': 'f', '07': 'g', '08': 'h', '09': 'i', '10': 'j',
            '11': 'k', '12': 'l', '13': 'm', '14': 'n', '15': 'o',
            '16': 'p', '17': 'q', '18': 'r', '19': 's', '20': 't',
            '21': 'u', '22': 'v', '23': 'w', '24': 'x', '25': 'y',
            '26': 'z', '00': ' '
        };
        
        return code.split(' ').map(num => map[num] || num).join('');
    },
    
     B: (code) => {
        // Fixed position shift decoding
        return code.split(' ').map((num, index) => {
            if (num === '00') return ' ';
            const shifted = parseInt(num);
            // Handle negative values correctly
            let original = (shifted - index) % 26;
            original = original <= 0 ? original + 26 : original;
            if (original < 1 || original > 26) return num;
            return String.fromCharCode(original + 96);
        }).join('');
    },
    
    C: (code) => {
        // Reverse mapping
        const map = {
            '26': 'a', '25': 'b', '24': 'c', '23': 'd', '22': 'e',
            '21': 'f', '20': 'g', '19': 'h', '18': 'i', '17': 'j',
            '16': 'k', '15': 'l', '14': 'm', '13': 'n', '12': 'o',
            '11': 'p', '10': 'q', '09': 'r', '08': 's', '07': 't',
            '06': 'u', '05': 'v', '04': 'w', '03': 'x', '02': 'y',
            '01': 'z', '00': ' '
        };
        
        return code.split(' ').map(num => map[num] || num).join('');
    },
    
    D: (code) => {
        // Double decoding (first reverse, then letter position)
        const firstPass = decryptionAlgorithms.C(code);
        return decryptionAlgorithms.A(firstPass.split('').map(char => {
            const code = char.charCodeAt(0) - 96;
            return code.toString().padStart(2, '0');
        }).join(' '));
    },
    
E: (code) => {
        // Updated randomized decoding with all unique mappings
        const map = {
            '10': 'a', '20': 'a', '30': 'a', '40': 'a',
            '11': 'b', '21': 'b', '31': 'b', '41': 'b',
            '12': 'c', '22': 'c', '32': 'c', '42': 'c',
            '13': 'd', '23': 'd', '33': 'd', '43': 'd',
            '14': 'e', '24': 'e', '34': 'e', '44': 'e',
            '15': 'f', '25': 'f', '35': 'f', '45': 'f',
            '16': 'g', '26': 'g', '36': 'g', '46': 'g',
            '17': 'h', '27': 'h', '37': 'h', '47': 'h',
            '18': 'i', '28': 'i', '38': 'i', '48': 'i',
            '19': 'j', '29': 'j', '39': 'j', '49': 'j',
            '50': 'k', '60': 'k', '70': 'k', '80': 'k',
            '51': 'l', '61': 'l', '71': 'l', '81': 'l',
            '52': 'm', '62': 'm', '72': 'm', '82': 'm',
            '53': 'n', '63': 'n', '73': 'n', '83': 'n',
            '54': 'o', '64': 'o', '74': 'o', '84': 'o',
            '55': 'p', '65': 'p', '75': 'p', '85': 'p',
            '56': 'q', '66': 'q', '76': 'q',
            '57': 'r', '67': 'r', '77': 'r', '87': 'r',
            '58': 's', '68': 's', '78': 's', '88': 's',
            '59': 't', '69': 't', '79': 't', '89': 't',
            '90': 'u', '91': 'u', '92': 'u', '93': 'u',
            '94': 'v', '95': 'v', '96': 'v', '97': 'v',
            '98': 'w', '99': 'w', '01': 'w',
            '02': 'x', '03': 'x', '04': 'x',
            '05': 'y', '06': 'y', '07': 'y', '08': 'y',
            '09': 'z', '86': 'z',
	    '00': ' ' 
        };
        
        return code.split(' ').map(num => map[num] || num).join('');
    }
};


function decrypt() {
    const encryptedText = document.getElementById('encryptedText').value;
    const encryptionType = document.getElementById('encryptionType').value;
    
    if (!encryptedText.trim()) {
        alert('Please enter some code to decrypt');
        return;
    }
    
    const plainText = decryptionAlgorithms[encryptionType](encryptedText);
    document.getElementById('plainText').value = plainText;
}

function copyResult() {
    const plainText = document.getElementById('plainText');
    plainText.select();
    document.execCommand('copy');
    
    const copyStatus = document.getElementById('copyStatus');
    copyStatus.textContent = 'Copied to clipboard!';
    copyStatus.style.opacity = '1';
    
    setTimeout(() => {
        copyStatus.style.opacity = '0';
    }, 2000);
}