function orang (nama, energi) {

    this.nama = nama;
    this.energi = energi;
}

let Akbar = new orang ('akbar', 20);


orang.prototype.makan = function (porsi) {
        this.energi += porsi * 2;
        console.log(`Kamu makan sebanyak ${porsi} porsi, ${this.nama}`);
    },

orang.prototype.minum = function (gelas) {
        this.energi += gelas;
        console.log(`Kamu minum sebanyak ${porsi} gelas, ${this.nama}`);
    }