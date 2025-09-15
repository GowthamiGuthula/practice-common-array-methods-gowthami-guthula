//task -1
let orders = [
    ["Latte", "Tea", "Espresso"],     // Drinks
    ["Croissant", "Muffin", "Bagel"]  // Pastries
]

//task -2

console.log(`Number of drinks: 3`);
console.log(`Number of pastries: 3`);


//task -3
console.log(`First drink: ${orders[0][0]}`);            
console.log(`Last pastry: ${orders[1][2]}`);  
console.log(`Second drink: ${orders[0][1]}`);           
console.log(`Second pastry: ${orders[1][1]}`);          
console.log(`Third drink: ${orders[0][2]}`);            

//task -4
let row = 1;
let col = 1;
console.log(`Third drink: ${orders[row][col]}`);  

//task -5
for (let index = 0; index < orders[0].length; index++) {
    var orderindex = orders[0][index];
    console.log(orderindex);     
}
//task -6
orders[0].push("flat white");
 row = 0;
 col = 3;
console.log(orders[row][col]);