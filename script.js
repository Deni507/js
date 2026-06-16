let title = prompt("Как называется ваш проект?");
let screens = prompt("Какие типы экранов нужно разработать?");
let screenPrice = +prompt("Сколько будет стоить данная работа?");
let rollback = 10;

let adaptive = confirm("Нужен ли адаптив на сайте?");
let service1 = prompt("Какой дополнительный тип услуги нужен? первая услуга");
let servicePrice1 = +prompt("Сколько это будет стоить? первая услуга");
let service2 = prompt("Какой дополнительный тип услуги нужен? вторая услуга");
let servicePrice2 = +prompt("Сколько это будет стоить? вторая услуга");
let fullPrice = screenPrice + servicePrice1 + servicePrice2;
let servicePercentPrice = Math.ceil(fullPrice - fullPrice * (rollback / 100));

console.log(title);
console.log(fullPrice);
console.log(adaptive);
console.log(screens.length);
console.log("Стоимость верстки экранов " + screenPrice + " рублей");
console.log("Стоимость разработки сайта " + fullPrice + " рублей");
console.log(screens.toLowerCase().split(", "));
console.log(fullPrice * (rollback / 100));

if (fullPrice >= 30000) {
  console.log("Даем скидку 10%");
} else if (fullPrice >= 15000 && fullPrice < 30000) {
  console.log("Даем скидку 5%");
} else if (fullPrice < 15000 && fullPrice >= 0) {
  console.log("Скидка не предусмотрена");
} else {
  console.log("Что то пошло не так");
}
