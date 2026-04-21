const kumpulan = {
    nama: `Zatoya`,
    jarak: `19`,
    status: 'lose'
}

const banyak = {
  nama: `Xin zhou`,
  bidang :`Mateimatika`,
  angka: ["a1", "b2", "c3", "d4"]
}
const cekdluygy = `<div class="kumpulan"> 
  peserta atas ${kumpulan.nama} 
  <br> dengan jarak lari ${kumpulan.jarak} 
  <br> 
  ${ kumpulan.status == "lose" ? `what a fucking ${kumpulan.status} you fucking loser` : `i am so proud son that you ${kumpulan.status} this game`}
  <br>
  <h1> Pengajar : ${banyak.nama} </h1>
  <h2> Bidang : ${banyak.bidang} </h2>
  <ul>
    ${banyak.angka.map((item) => `<li>${item}</li>`).join('')}
  </ul>
</div>
`

document.body.innerHTML = cekdluygy   