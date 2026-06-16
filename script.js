let title = "js";
let screens = "Простые, Сложные, Интерактивные";
let screenPrice = 1000;
let rollback = 10;
let fullPrice = 150000;
let adaptive = true;

console.log(title);
console.log(fullPrice);
console.log(adaptive);
console.log(screens.length);
console.log("Стоимость верстки экранов " + screenPrice + " рублей");
console.log("Стоимость разработки экранов " + fullPrice + " рублей");
console.log(screens.toLowerCase().split(", "));
console.log(fullPrice * (rollback / 100));
