const methodorang = {
    makan: function (porsi) {
        this.kesehatan += porsi * 2;
        return (`Kamu makan sebanyak ${porsi} porsi, ${this.nama}`);
    },

    minum: function (gelas) {
        this.kesehatan += gelas;
        return (`Kamu minum sebanyak ${gelas} gelas, ${this.nama}`);
    }
}

function orang (nama, kesehatan) {

    let orang = Object.create(methodorang);// menyambungkan dengan objek dengan nama variabel methodorang
    orang.nama = nama;
    orang.kesehatan = kesehatan;

    return orang; // mengembalikan nilai objek orang
}

let Akbar = orang ('akbar', 20);
let akbarmakan = Akbar.makan;
// this = akbar, karena this itulah cara bagaimana object dipanggil dengan berdasarkan struktur factory 




