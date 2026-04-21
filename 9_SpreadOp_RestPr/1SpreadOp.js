
// Spread operator --> penggunaan "..." di luar function

const kata = "Dimana"
const huruf = function () {
    return [...kata]
}

console.log(huruf())

// 1. Copy array
const a = ["Orang1", "Orang2", "Orang3"]
const b = [...a, "Orang4"]

console.log(a)
console.log(b)

// 2. Menggabungkan Array
const c = ["Orang1", "Orang2"]
const d = ["Orang3", "Orang4"]
const e = [...c, ...d]

console.log(e)

// 3. copy dan menambahkan objek baru
const user = { name: "Chiggas"}
const addAge = {...user, age: 33}
console.log(addAge)

// 4. Menimpa objek baru
const already = { name: "Chigger", age: 33}
const fixing = {...already, age : 25}
console.log(fixing)