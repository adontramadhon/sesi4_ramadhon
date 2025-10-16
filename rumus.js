function tambah(a, b) {
    return a + b;
}

function kurang(a, b) {
    return a - b;
}

function kali(a, b) {
    return a * b;
}

function bagi(a, b) {
    if (b === 0) {
        return "Tidak bisa dibagi 0!";
    }
    return a / b;
}

// Agar bisa dipakai di file lain
module.exports = { tambah, kurang, kali, bagi };