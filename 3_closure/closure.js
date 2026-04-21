// function ucapsalam (waktu){
//     return function (nama){
//         console.log(`selamat ${waktu}, ${nama} !`);
//     }
// }

// let selamatpagi = ucapsalam(`pagi`)
// let selamatsiang = ucapsalam(`siang`)
// let selamatmalam = ucapsalam(`malam`)

// selamatsiang(`Nigga`)





      

let nambah = (
    function hitung () {
     let counter = 0;
      return function () {
       return ++counter 
   }
 }
)
()

console.log(nambah())
console.log(nambah())
console.log(nambah())
console.log(nambah())
console.log(nambah())
console.log(nambah())
