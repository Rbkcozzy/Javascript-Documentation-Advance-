// function satu() {  
//     var nama = 'Akbar'; 
//     console.log(nama);
// } 
    
// function dua(nama) { 
//     console.log(nama); 
// }  

// console.log(nama); 
// var nama = 'nick';  
// satu();  
// dua('Bobby');  
// console.log(nama);



// var x = "global";

// function foo(x) {
//     console.log(x);
//     x = "local";
//     console.log(x);
// }

// console.log(x);
// foo("parameter");
// console.log(x);

// // output :

// // global
// // parameter
// // local
// // global




var a = 1;

function luar() {
    var a = 2;

    function dalam() {
        var a = 3;
        console.log(a);
    }

    console.log(a);
    dalam();
}

console.log(a);
luar();

// // output :
// // 1
// // 2
// // 3