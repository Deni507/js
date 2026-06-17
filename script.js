"use strict";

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
let getAllServicePrices = function (price1, price2) {
  return price1 + price2;
};
let allServicePrices = getAllServicePrices(servicePrice1, servicePrice2);

function getFullPrice(screenPrice, allServicePrices) {
  return screenPrice + allServicePrices;
}
fullPrice = getFullPrice(screenPrice, allServicePrices);

let getTitle = function (title) {
  title = title.trim();
  if (title === "") {
    return "Название не указано";
  }
  return title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
};
let fullPriceRoll = fullPrice * (rollback / 100);
let getServicePercentPrices = function (fullPrice, fullPriceRoll) {
  return fullPrice - fullPriceRoll;
};
servicePercentPrice = getServicePercentPrices(fullPrice, fullPriceRoll);

const showTypeOf = function (variable) {
  console.log(variable, typeof variable);
};


const getRollBackMessage = function (price) {
  if (price >= 30000) {
    return "Даем скидку 10%";
  } else if (price >= 15000 && price < 30000) {
    return "Даем скидку 5%";
  } else if (price < 15000 && price >= 0) {
    return "Скидка не предусмотрена";
  } else {
    return "Что то пошло не так";
  }
};



showTypeOf(getTitle(title));
showTypeOf(screenPrice);
showTypeOf(adaptive);
console.log(servicePercentPrice);
console.log(getRollBackMessage(fullPrice));