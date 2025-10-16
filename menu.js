const prompt = require("prompt-sync")();
const { tambah, kurang, kali, bagi } = require("./rumus");

console.log("=== Kalkulator Sederhana ===");
console.log("Pilih operasi: ");
console.log("1. Tambah (+)");
console.log("2. Kurang (-)");
console.log("3. Kali (*)");
console.log("4. Bagi (/)");

const pilihan = prompt("Masukkan pilihan (1-4): ");
const a = parseFloat(prompt("Masukkan angka pertama: "));
const b = parseFloat(prompt("Masukkan angka kedua: "));

let hasil;

switch (pilihan) {
  case "1":
    hasil = tambah(a, b);
    break;
  case "2":
    hasil = kurang(a, b);
    break;
  case "3":
    hasil = kali(a, b);
    break;
  case "4":
    hasil = bagi(a, b);
    break;
  default:
    hasil = "Pilihan tidak valid!";
}

console.log(`Hasil: ${hasil}`);
