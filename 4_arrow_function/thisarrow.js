// const ngetes = function () {
//     this.nama = `Joko`;
//     this.umur = `19`;
//     this.perkenalan = () => {console.log(`Halo nama saya ${this.nama}, umur saya ${this.umur} tahun.`)};
// }

// const joko = new ngetes();

let sodok = 'guk guk'

const ngetes = function () {
    // sodok = `meow` // <===== jika diaktifkan, ini akan mengubah variabel di scope luar (global/parent scope)
    mobil = 'toot toot' // tanpa let/const/var → otomatis jadi global (window)
    motor = 'peep peep' // tanpa deklarasi → global juga
    this.campur = function () {
        console.log(`Suara mobil itu ${mobil}, kalau suara motor itu ${motor}`)
        // mobil & motor diambil dari global scope (bukan dari this)
    } 
    this.cobadeh = function () {
        console.log(sodok)
        // sodok diambil dari lexical scope (parent scope terdekat)
    } 
}

const kalimat = new ngetes();

function sebut () {
    console.log(`Suara mobil itu ${mobil}, kalau suara motor itu ${motor}`)
    // mobil & motor bisa diakses karena merupakan global variable
}

const ngetes2 = function () {
    this.nama = `Joko`;
    this.umur = 19;

    setInterval(() => {
        console.log(this.umur++);
        // arrow function tidak membuat this sendiri
        // this di sini mengambil dari parent (yaitu instance ngetes2)
    }, 400);
}

kalimat.campur()

console.log(mobil)


// nb : 
// object TIDAK membuat scope baru
// scope hanya dibuat oleh function dan block ({})


// kesimpulan :

// - arrow function tetap memiliki this, tetapi tidak membuat this sendiri
//   melainkan mengambil this dari parent scope terdekat (lexical this)

// - semua jenis function (declaration, expression, arrow) mencari variabel
//   menggunakan mekanisme lexical scope:
//   local → parent → global

// - function biasa (declaration & expression) memiliki this yang ditentukan
//   dari cara pemanggilannya (bukan dari tempat dia ditulis)

// - variabel yang tidak dideklarasikan dengan let/const/var akan masuk ke global scope (window)
//   ini bukan karena function tertentu, tapi karena cara penulisan variabelnya