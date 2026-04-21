/*
═════════════════════════════════════════════════════════════════════════════
                 PRIORITAS DESTRUCTURING ASSIGNMENT
═════════════════════════════════════════════════════════════════════════════

LEVEL 1: PENTING / URGENT (Gunakan setiap saat)
-----------
1. Object Destructuring
   → Ekstrak properties dari object dengan syntax ringkas
   → Gunakan: Selalu ketika perlu ambil nilai dari object
   
2. Rest Parameter (spread operator)
   → Kumpulkan sisa elemen array/object dalam 1 variabel
   → Gunakan: Ketika perlu ambil beberapa elemen dan sisa data lainnya
   
3. Default Values
   → Berikan nilai default jika property tidak ada
   → Gunakan: Untuk handle undefined values dan set fallback values
   
4. Function Parameter Destructuring
   → Destructure object langsung di parameter function
   → Gunakan: Ketika function menerima object sebagai argument

LEVEL 2: SITUASIONAL (Gunakan saat dibutuhkan)
-----------
5. Return Value Dari Function
   → Destructure nilai kembalian dari function
   → Gunakan: Saat function return array atau multiple values

LEVEL 3: JARANG (Gunakan jika benar-benar perlu)
-----------
6. Skipping Items
   → Skip beberapa elemen array saat destructuring
   → Gunakan: Ketika hanya butuh elemen tertentu dari array
   
7. Swap Variables
   → Tukar nilai dua variabel dengan satu line
   → Gunakan: Hanya untuk operasi swap yang jarang diperlukan
   
8. Renaming Variables
   → Assign property ke nama variabel yang berbeda
   → Gunakan: Jika nama property tidak sesuai naming convention
   
9. Assignment Tanpa Deklarasi
   → Destructure langsung ke variabel yang sudah ada
   → Gunakan: Very rare, prefer const/let untuk clarity

═════════════════════════════════════════════════════════════════════════════
*/

// ═══════════════════════════════════════════════════════════════════════════
// LEVEL 1 - PENTING / URGENT (Gunakan setiap saat)
// ═══════════════════════════════════════════════════════════════════════════

//Kode 1 Object Destructuring
//Penting !
const datanya = {
    nama: "ijom",
    alamat: "Suki"
}

const {nama, alamat} = datanya;
console.log(nama + " dan " +  alamat)




//Kode 2 Rest Parameter
//Penting !
const [iniarray, ...SisaValue] = [1, 2, 3, 4, 5]

console.log(iniarray + " dari iniarray")
console.log(SisaValue + " rest parameternya")




//Kode 3 Memberikan nilai default 
//Penting !

const obj2 = {
    namanya: "Faisal",
    umur: 11,
}
const {namanya, umur, email = "SigmaGoon18@gmail.com" } = obj2
console.log(email)




//Kode 4 Memberikan nilai default + assign ke variabel baru
//Penting !

const obj1 = {
    Inputnama: "Bagas",
    Inputusia: 19, 
    alamat: "JL. Wowok"
}

const {Inputnama : j, Inputusia: k, alamat: l = "JL. Batakan" } = obj1
console.log(k)
console.log(l)




//Kode 5 Mengambil field pada objek dikirim setelah dijadikan parameter pada function
// Penting !
objekdeh = {
    id : 12933,
    NamaInput : "Agus" 
}

function ambildata ( {id} ) {
    return id
}

console.log(ambildata(objekdeh))



// ═══════════════════════════════════════════════════════════════════════════
// LEVEL 2 - SITUASIONAL (Gunakan saat dibutuhkan)
// ═══════════════════════════════════════════════════════════════════════════

//Kode 6 Return value dari function
//Situasional
function KeluarDefault () {
    return [8, 9];
}

const [ke_1, ke_2] = KeluarDefault();
console.log(ke_1)
console.log(ke_2)



// ═══════════════════════════════════════════════════════════════════════════
// LEVEL 3 - JARANG (Gunakan jika benar-benar perlu)
// ═══════════════════════════════════════════════════════════════════════════

//Kode 7 Skipping item
//Jarang
const Abjad = ["A","B","C","D"];

const [Huruf, , , ItemYgDiskip] = Abjad;
console.log(Huruf)
console.log(ItemYgDiskip)



//Kode 8 Swap item
//Jarang
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a);
console.log(b);




//Kode 9 Assign ke variabel baru (Renaming Variables)
//Jarang

const kucing = {
    tekstur: "Halus",
    lebar: "Pendek"
}

const {tekstur: T, lebar: L} = kucing
console.log(T)
console.log(L)




//Kode 10 Assignment tanpa deklarasi function
//Jarang (walaupun sama dengan destructuring object, namun kurang jelas manfaatnya)
const { Name, Age } = { Name: "Sahrul", Age: "11" };
console.log(Name)

