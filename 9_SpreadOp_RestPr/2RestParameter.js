// 1. Return the rest

// jawaban = "n"

// function Rspmtr (a, ...Sisanya) {
//     if (jawaban == "y") {
//         return a
//     }
//     else if (jawaban == "n") {
//         return Sisanya
//     } 
// }

// console.log(Rspmtr(1, 2, 3, 4, 5))

// - - - - - - - - + + + - - - - - - - - - -

// function hitung (...angka) {

//     return angka.reduce((a, b) => a + b) 
// }

// console.log(hitung(5,5,5,5))



// 2. Array destructuring

const team = ["Nigga", "Negro", "Teto", "Nasir"]
const [ketua, wakilketua, ...anggota] = team
console.log(anggota)




// 3. Object destructuring

const tim = {
    bos: "Toni",
    wakilbos: "Bagas",
    pegawai1: "Rozak",
    pegawai2: "Beno",
    pegawai3: "Yanto"
}

const {bos, wakilbos, ...sisanya} = tim
console.log(`Jabatan penting : ${bos} & ${wakilbos}\nPegawai : ${Object.values(sisanya).join(", ")}`)



// 4. Filtering

function prosesfilter (type, ...data) {
    return data.filter(v => typeof v === type)
}

console.log(prosesfilter("number", true, 10, 0.5, false, 'Yaudah'))
