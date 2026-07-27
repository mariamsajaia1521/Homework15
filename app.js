let myString = "ტექსტი";
console.log(myString, typeof myString);

let myNumber = 2024;
console.log(myNumber, typeof myNumber);

let myBoolean = true;
console.log(myBoolean, typeof myBoolean);

let myUndefined;
console.log(myUndefined, typeof myUndefined);

let myNull = null;
console.log(myNull, typeof myNull);

const myBigInt = 999888777666555n;
console.log(myBigInt, typeof myBigInt);

const mySymbol = Symbol("id");
console.log(typeof mySymbol);


const productName = "PlayStation 5";
let price = 1500;
let quantity = 2;
let isAvailable = true;

let totalPrice = price * quantity;


let syntaxFirst = "პროდუქტი: " + productName + " | რაოდენობა: " + quantity + " | სულ გადასახდელი: " + totalPrice + " ლარი. ხელმისაწვდომია: " + isAvailable + ".";
console.log(syntaxFirst);

let syntaxSecond = `პროდუქტი: ${productName} | რაოდენობა: ${quantity} | სულ გადასახდელი: ${totalPrice} ლარი. ხელმისაწვდომია: ${isAvailable}.`;
console.log(syntaxSecond);