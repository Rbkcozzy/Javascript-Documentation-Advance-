


let panggilaku = nama => `Selamat datang, ${nama}`;
console.log(panggilaku(`joko`))



//-----------------------------------------
let panggilaku2 = function (nama2) {
     return `yes. you are a ${nama2}`;
}
console.log(panggilaku2(`Joko`))




//-----------------------------------------

const memanggildengannamadanumur =  (Namanya, Umur) => 
`Nama anda adalah ${Namanya} dan anda berusia ${Umur} tahun.`;




//------------------------------------------

console.log(memanggildengannamadanumur(`Joko`, `19`))

kumpulannama = [`Orang1`, `Orangtwo`, `Orangthree`]

const jumlahhuruf = kumpulannama.map(nama => ({nama, totalhuruf : nama.length}));

console.table(jumlahhuruf)

