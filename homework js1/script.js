let phonePrice = 119.95;
let quantity = 30;
let taxRate = 0.05;

console.log("Phone price: $" + phonePrice);
console.log("Quantity: " + quantity);
console.log("Tax rate: " + taxRate);

let totalPrice = phonePrice * quantity;
let tax = totalPrice * taxRate;
let finalPrice = totalPrice + tax;

console.log("Total price: $" + totalPrice);
console.log("Tax: $" + tax);
console.log("Final price: $" + finalPrice);