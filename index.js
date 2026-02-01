
// // -----------------Array methods map filter find forEach---------------
// const product=[
//     { name:"lano", brand:"lanovo", price: "20000", color:"selver", id:"345654"},
//     { name:"Galaxy S23", brand:"Samsung", price: "40000", color:"Phantom Black", id:"345654"},
//     { name:"iPhone 14", brand:"Apple", price: "70000", color:"Midnight", id:""},
//     { name:"iPhone 14", brand:"Apple", price: "70000", color:"Midnight", id:"345654"},
//     { name:"Redmi Note 12 Pro", brand:"Apple", price: "50000", color:"Sky Blue", id:"345654"},
//     { name:"OnePlus 11R", brand:"OnePlus", price: "30000", color:"Sonic Black", id:"345654"},
//     { name:"Realme C55", brand:"Realme", price: "60000", color:"Rainforest", id:"345654"}

// ]

// // const result = product.map(produc => produc.color);
// // console.log(result);

// // const result = product.forEach(p => console.log(p.price))
// // console.log(result);

// // const result = product.filter(p=>p.brand==="Apple")
// // console.log(result);

// // const result = product.find(p=>p.brand=== "Apple")
// // console.log(result);

// const result = product.filter(p => p.brand ==="Apple")
// console.log(result);



// ----------------------------End---------------------------------
// ---------------Array and object Destructuring--------------
// let friend = ["Arafat", "Tarak", "Aman", "Rafi","Shakib"];
// let element1 = friend[0];
// let element2 = friend[1];
// let element3= friend[2];

// console.log(element1,element2,element3);

// ------------------Array Destructuring------------------

// let friend = ["Arafat", "Tarak", "Aman", "Rafi","Shakib"];
// let [element1, element2, element3] = friend

// console.log(element1);

// ------------------- Object Destructuring-----------------
let parson = {
    name:"Arafat Bhuiyan",
    age:22,
    country:"Bangladesh",
    id:"345677"
}

let {name, age, country, id} =parson
console.log(name);
// console.log(age);
// console.log(country);

// ----------------------End--------------------------
