// function nambahlagi/*high order function*/ (n,  action/* callback*/) {
//     for ( let i = 0; i <= n; i++)
//     action(i)
// }
// nambahlagi(10, console.log)
// nambahlagi(3, alert)


const angka = [-1, 8, 9, 1, 4, -5, -4, 3, 2, 9]

const newangaka = angka
.map(a => a * 2)
.filter(a => a <= 3)
.reduce((ygsatu, ygdua) => ygsatu + ygdua)

// const newangka = []

// for(let i = 0; i <= (angka.length); i++) {
//     if (angka[i] >= 3) {
//         newangaka.push(angka[i])
//     }
// }



console.log(newangaka)