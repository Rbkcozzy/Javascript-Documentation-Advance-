// const nama = `bomboclat`
// const umur = 19

// function eak (kalimat, ...values) {
//     *old school way
    
//     let result = ''
//     kalimat.forEach((str, i) => {
//         result += `${str}${values[i] || ''}`
//     })
//     return result

//     return kalimat.reduce((result, str, i) => `${result}${str}${values[i] || ``}`, ``)
// }

// const meow = eak`halo bujang inam dengan nama ${nama}, umurmu di sini ${umur} tahun.`;
// console.log(meow);


const nama = `bomboclat`
const umur = 19

function eak(kalimat, ...values) {
    let result = '';

    kalimat.forEach((str, i) => {

        if (i >= values.length) {
            values[i] = 'Akhir kalimat';
        }

        else if (i < values.length) {
            result += values[i];
        }

        console.log('--- ITERASI ---');
        console.log('str   :', str);
        console.log('value :', values[i]);

        result += str;

        console.log('result sekarang:', result);
    });

    return result;
}

const meow = eak`halo bujang inam dengan nama ${nama}, umurmu di sini ${umur} tahun.`;
console.log(meow);

