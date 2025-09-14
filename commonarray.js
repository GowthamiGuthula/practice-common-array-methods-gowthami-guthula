//task -1
let orders = [
    ["Latte", "Tea", "Espresso"],     // Drinks
    ["Croissant", "Muffin", "Bagel"]  // Pastries
]

//task -2

console.log(`Number of drinks: ${orders[0].length}`);
console.log(`Number of pastries: ${orders[1].length}`);


//task -3
console.log(`First drink: ${orders[0][0]}`);            // First drink
console.log(`Last pastry: ${orders[1][orders[1].length - 1]}`);  // Last pastry
console.log(`Second drink: ${orders[0][1]}`);           // Second drink
console.log(`Second pastry: ${orders[1][1]}`);          // Second pastry
console.log(`Third drink: ${orders[0][2]}`);            // Third drink

//task -4
let row = 1;
let col = 1;
console.log(`Third drink: ${orders[row][col]}`);  

//task -5
for (let index = 0; index < orders[0].length; index++) {
    console.log(orders[0][index]);     
}
//task -6
orders[0].push("flat white");
 row = 0;
 col = 3;
console.log(orders[row][col]);