
//задание 4

const ballon = document.querySelector('.ball');
console.log(ballon)
const btn = document.querySelector('.btn')
ballon.anim
btn.addEventListener('click', function (event) {
    event.preventDefault();//отменяем поведение по умолчанию(обновление странички)
    ballon.classList.add('ballon')
});