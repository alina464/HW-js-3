const result = 5 + 5 + "5";
console.log(result);
console.log(typeof(result));

const email = "chudnetsovaalina@gmail.com";
const symvol = "@";
console.log(email.indexOf(symvol), email.length);

const my = "My";
const name = "name";
const is = "is";
const fullName = `${my} ${name} ${is}`;
console.log(fullName + " Viktor");

const userName = prompt("Ваше ім'я:");
const  payment = prompt("Сума до оплати:");
alert(`Дякуємо, ${userName}! До сплати ${payment} гривень`);