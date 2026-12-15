const users = [
    {id: 1, name: "Martin", age: 18},
    {id: 2, name: "James", age: 21},
    {id: 3, name: "Juhoon", age: 18},
    {id: 4, name: "Seonghyeon", age: 17},
    {id: 5, name: "Keonho", age: 17},
];

//nama user yg usia nya diatas 18 thn
const adultNames = users
.filter((u) => u.age >= 18)
.map((u) => u.name);

//rata-rata umur
const averageAge = 
users.length > 0
? users.reduce((sum, u) => sum + u.age, 0) / users.length
: 0;

// User dengan id 3
const userById3 = users.find((u) => u.id === 3);

console.log("Nama user dewasa (>=18):", adultNames);
console.log("Rata-rata umur:", averageAge);
console.log("User id 3:", userById3);