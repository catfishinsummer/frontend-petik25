const user1 = { name: "Ucup", age: 18, address: "Depok"};

const user2 = new Object();

user2.name = "Udin";
user2.age = 17;
user2.address = "Boggor";

for (const key in user1) {
    console.log(user1[key]);
};