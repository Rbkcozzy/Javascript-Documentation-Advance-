const contohobj = {
    nama: `Kumar`,
    hero: `Baxia`
}

// html-fragments
const woila = `<div class="contohobj">${contohobj.hero} adalah hero kesukaan ${contohobj.nama}</div>`

// Multiline
const apacoba = `meow 
yo` // enter 

const satu = 1
const dua = 2

// template literals menggunakan  backticks (di samping tombol angka 1)

console.log(`${woila}\n ini manusia tembus pandang, dia harus disiram dengan lilin\n \n ini dia . . . Namanya ${contohobj.nama} dan hero kesukaannya adalah ${contohobj.hero} `)
console.log(apacoba)

// expression interpolation
console.log(`Hasil dari pertambahan ${satu} + ${dua} adalah = ` + (satu + dua) + ` bukan =` + (satu + dua * 2))