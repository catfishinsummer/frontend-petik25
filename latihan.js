// Buat program sederhana perulangan dari angka 1-100
//  dimana kalo bisa dibagi 3 jadi fizz
// kalo bisa dibagi 5 jadi buzz
// kalo bisa dibagi 3 dan 5 jadi fizzbuzz
function ambuzzing() {
    for (let i = 0; i <= 100; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            console.log(`${i} fizzbuzz`);
        } else if (i % 3 === 0) {
            console.log(`${i} fizz`);
        } else if (i % 5 === 0) {
            console.log(`${i} buzz`);
        } else {
            console.log(i);
            
        }
    }
}
ambuzzing();