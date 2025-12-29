const fruits = ["Apel", "Anggur", "Jeruk"];
const animals = Array('Kucing', 'Singa', 'Elang');


// fruits.push("Mangga"); //nambah dari blkng
// animals.unshift("Kambing"); //nambah dari depan

// fruits.forEach((fruit) => {
//     console.log(fruit);
// });

// for (const animal of animals) {
//     console.log(animal);
// }

// fruits.shift(); // hapus dari depan
// animals.pop(); //hapus dari belakang

const fruitsUpper = fruits.map((fruit) => fruit.toUpperCase());
console.log(fruitsUpper);

const longNameFruits = fruits.filter((fruit) => 
    fruit.length > 5
);
console.log(longNameFruits);

const combine = [...fruits, ...animals];
const foundItems = combine.find((item) => item == "Apel");
console.log(foundItems);


console.log(combine.includes("Singa"));
