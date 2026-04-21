
// Destructuring function

function operasi (a, b){
    return {
        tambah: a + b,
        kurang: a - b,
        kali: a * b,
        bagi: a / b
    }
}

const {kurang, tambah, bagi, kali} = operasi (2, 3)
console.log(kali)


//2.

const datalengkap = {
    nama: "John Pork",
    umur: 33,
    alamat: "JL. Sawit",
    hasil: {
        nilai1 : 80,
        nilai2 : 75
    } 
}


function cetakprofil ({ nama, umur, hasil : {nilai1, nilai2}}) {
    return `Atas nama ${nama} dengan umur ${umur}. mendapatkan hasil ujian kedua dengan nilai ${nilai2}`
}

console.log(cetakprofil(datalengkap))
