// function semuadata () {
//     return arguments.reduce((m, i) => m + i);

//     atau

//     let jumlah = 0;
//     return arguments.forEach(m => jumlah += m);
// }

// semuadata(1, 3, 5, 7, 8)

// Ini tidak bisa berjalan karena arguments (jika tidak memberikan parameter) merupakan objek khusus pada javascript lama


function semuadata () {

    let jumlah = 0

    for (const a of arguments) {
        jumlah += a;
    }

    return jumlah
}

console.log(semuadata(1, 2, 4, 6, 9))

//note : disarankan kedepannya untu menggunakan rest paramater --> (...args)