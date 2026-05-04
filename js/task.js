//задание 1
const p1 = document.querySelector(".test-text");
// p1.textContent = "Привет, Мир! Меня зовут Бъёрн"
p1.innerHTML = "Привет, <strong>Мир!</strong> Меня зовут <i>Бъёрн"
console.log(p1)
p1.style.background = "lightblue"
p1.style.color = "blue"
p1.style.border = "2px solid blue"

//задание 2

const f1 = document.querySelector("#email");
console.log(f1);
f1.setAttribute('placeholder', 'mail@mail.ru')
f1.setAttribute("disabled", true)
const f2 = document.querySelector('#remember')
f2.setAttribute('checked', true)
const f3 = document.querySelector('#btn')
f3.setAttribute('value', 'АкакВойти')

//задание 3 

const container = document.querySelector('.container');
const aElem = document.createElement('a')
const aElemHover = document.querySelector('a:hover')
console.log(aElemHover)
aElem.classList.add('elem')
const h2a = document.querySelector('.here')
aElem.innerText = "ССЫЛКА НА САЙТ МИДИС"
aElem.setAttribute("href", "https://midis.ru/")
aElem.setAttribute('target', '_blank')
h2a.after(aElem)
