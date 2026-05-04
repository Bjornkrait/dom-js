/* 1 - выбирать элементы на страничке */
//      1.1 - выбрать элемент по id
let header = document.getElementById("title");
console.log(header);
//      1.2 - выбрать ОДИН элемент по селектору
const container = document.querySelector(".container");
console.log(container);
//      1.3 - выбрать НЕСКОЛЬКО элеемнтов по селектору
const paragraphs = document.querySelectorAll("p");
console.log(paragraphs);

/* 2 - Работа с контентом(с содержимым) */
console.log(header.textContent); //основной, только текст без тегов
console.log(header.innerHTML); //основной, извлекаем текст с тегом
console.log(header.outerHTML); //основной, извлекаем сам элемент + текст с тегами 
console.log(header.innerText); //только текст без тегов
console.log(header.outerText); //только текст без тегов

//изменить текст (теги воспринимаются как текст)
header.textContent = 'Новый заголовок <i class="bi bi-valentine"></i>'
//меняем html (теги воспринимаются как теги)
header.innerHTML = 'Новый заголовок <i class="bi bi-valentine"></i>'
// полностью перезапивываем и содержимое и сам тег
header.outerHTML = '<h3>Новый заголовок <i class="bi bi-valentine"></i></h3>'

/* 3 - Работа с классами (с абрибутом class) */
const h2 = document.querySelector("h2");
// добавление классов
h2.classList.add('big')
h2.classList.add('lightblue')
//удаление классов
h2.classList.remove("big");
//прверить усть ли класс у элемента

console.log(h2.classList.contains('lightblue'));

//"перереключатель" классов
for (let elem of paragraphs) {
    elem.classList.toggle('text'); //РАВНОЗНАЧНО ТОМУ ЧТО СНИЗУ
    // if(elem.classList.contains('text'))
    //     elem.classList.remove("text")
    // else
    //     elem.classList.add("text")
}
/* 4 - Работа со стилями (атрибут style) */
const btn = document.querySelector("input[type=submit]");
console.log(btn); //проверка - тот ли элемент взяли
//добавление стилей
btn.style.color = "red";
btn.style.background = "yellow";
btn.style.fontSize = '150px';
btn.style.border = "100px solid lightblue"
/* 5 - Работа с атрибутаим */
let link = document.querySelector('li:nth-child(2) a')
console.log(link)
//считываем атрибут
console.log(link.getAttribute('href'));
//установить / изменить атирбут
link.setAttribute("href", "https://www.nexusmods.com/")
link.setAttribute("target", "_blank")
//удалит атрибут
btn.removeAttribute("style")

/* 6 - создание нового элемента (тега) */
const block = document.createElement('div');
block.classList.add('block');
block.innerText = "НОВЫЙ БЛОКУС C МИШАНЕЙ"
container.append(block);

const image = document.createElement('img');
image.setAttribute('src', 'img/3.jpg')
image.alt = "мибиб"
image.style.width = "200px"
// container.append(image); //добавить элемент в конец контейнера
//container.prepend(image); //добавить элемент в начало контейнера
//container.before(image); // добавить элемент перед контейниром
container.after(image); //добавить элемент после контейнера

/* 7 - Работа или выбор потомков элементов */
//ВЫБИРАЕМ ВСЕ ПАРАГРАФЫ
const lorems = document.querySelectorAll('p')
console.log(lorems)
//ВЫБИРАЕМ ТОЛЬКО ДОЧЕРНИЕ ПАРАГРАФЫ
const content = document.querySelector(".content");
const loremsInContent = content.querySelectorAll('p');
console.log(loremsInContent);

/* 8 - Выбор предков */
let form = btn.closest('form'); //поиск ближайшего предка по селектору
form.style.border = "10px dotted orange"

/* 9 - Обработка событий (клик по кнопке, но событий много) */

const body = document.querySelector('body');
body.style.background = 'darkblue';
body.style.color = 'white'
btn.addEventListener('click', function (event) {
    event.preventDefault();//отменяем поведение по умолчанию(обновление странички)
    //console.log("Далеко на западе есть земля, прекрасная земля. Имя ей - Винланд.")
    const body = document.querySelector('body');
    if (body.style.background == 'darkblue')
        body.style.background = 'red'
    else
        body.style.background = 'darkblue'

    const pass = document.querySelector('input[type=password]').value;
    console.log(pass);

});

/* 10 - удаление тегов */
//"Живая" коллекция
const texts = document.querySelector('.content').childNodes();
console.log(texts);
const p1 = document.querySelector('p'); //выбираю первый параграф в документе
p1.outerHTML = ""; //удаляем тег
console.log(paragraphs);