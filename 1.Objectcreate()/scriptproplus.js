class orang {
    constructor (nama, energi) {
        this.nama = nama
        this.energi = energi
    }

    makan(porsi) {
        this.energi += porsi * 2;
        console.log(`Kamu makan sebanyak ${porsi} porsi, ${this.nama}`);
    }

    minum(gelas) {
        this.energi += gelas;
        console.log(`Kamu minum sebanyak ${porsi} gelas, ${this.nama}`);
    }

}

let Akbar = new orang ('Akbar', 10)