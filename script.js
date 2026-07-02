"use strict";

let title;
let screens;
let screenPrice;
let adaptive;
let rollback = 10;
let allServicePrices;
let fullPrice;
let servicePercentPrice;
let fullPriceRoll;
let service1;
let service2;

const isNumber = function (num) {
  return !isNaN(parseFloat(num)) && isFinite(num);
};

const asking = function () {
  title = prompt("Как называется ваш проект?");
  while(title === null || title.trim() === "") {
  title = prompt("Как называется ваш проект?");

  } 
  screens = prompt("Какие типы экранов нужно разработать?");
  screenPrice = prompt("Сколько будет стоить данная работа?");
  while (!isNumber(screenPrice)) {
    screenPrice = prompt("Сколько будет стоить данная работа?");
  }

  screenPrice = +screenPrice;
  adaptive = confirm("Нужен ли адаптив на сайте?");
};

let getServicePercentPrice = function () {
  return Math.ceil(fullPrice - fullPrice * (rollback / 100));
};

let getAllServicePrices = function () {
  let sum = 0;
  for (let i = 0; i < 2; i++) {
    if (i === 0) {
      service1 = prompt("Какой дополнительный тип услуги нужен? первый тип");
    } else if (i === 1) {
      service2 = prompt("Какой дополнительный тип услуги нужен? второй тип");
    }

    sum += +prompt("Сколько это будет стоить?");
  }
  return sum;
};

let getFullPrice = function () {
  return screenPrice + allServicePrices;
};

let getTitle = function () {
  if (title === "") {
    return "Название не указано";
  }
  return title.trim()[0].toUpperCase() + title.slice(1).toLowerCase();
};

let getServicePercentPrices = function () {
  return fullPrice - fullPriceRoll;
};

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
asking();
allServicePrices = getAllServicePrices();
fullPrice = getFullPrice();
servicePercentPrice = getServicePercentPrice();
title = getTitle();
fullPriceRoll = fullPrice * (rollback / 100);

showTypeOf(title);
showTypeOf(screenPrice);
showTypeOf(adaptive);

console.log(getRollBackMessage(fullPrice));
console.log(typeof title);
console.log(typeof screenPrice);
console.log(typeof adaptive);

console.log(screens.length);
console.log(servicePercentPrice);
console.log(allServicePrices);

console.log(
  "Стоимость вертски экранов " +
    screenPrice +
    " рублей и Стоимость разработки сайта " +
    fullPrice +
    " рублей",
);
