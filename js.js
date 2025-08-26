let il = document.querySelector('#ilon')
let chapBtn = document.querySelector('#chap')
let pasBtn = document.querySelector('#pas')
let ongBtn = document.querySelector('#ong')
let tepaBtn = document.querySelector('#tepa')

// ongBtn.addEventListener('click', () => {
//     il.classList.add("translate-x-[1000px]", "transform", "duration-[10s]")
//     il.classList.add("rotate-[90deg]")

// })
let x = 0;
let y = 0;



let food = document.querySelector("#food")

function tekshirTegish() {
    let ilonRect = ilon.getBoundingClientRect()
    let foodRect = food.getBoundingClientRect()

    if (
        ilonRect.left < foodRect.right &&
        ilonRect.right > foodRect.left &&
        ilonRect.top < foodRect.bottom &&
        ilonRect.bottom > foodRect.top
    ) {
        kattalashtirIlon()
        joylashFood()
    }
}
function kattalashtirIlon() {
    let width = ilon.offsetWidth
    let height = ilon.offsetHeight

    ilon.style.width = (width + 10) + "px"
    ilon.style.height = (height + 10) + "px"
}
kattalashtirIlon()
function joylashFood() {
    let x = Math.floor(Math.random() * window.innerWidth - 50)
    let y = Math.floor(Math.random() * window.innerHeight - 50)

    food.style.left = x + "px"
    food.style.top = y + "px"
}
joylashFood()
ongBtn.addEventListener('click', () => {
    x += 50
    ilon.style.transform = `translate(${x}px, ${y}px)`
    tekshirTegish()
})
chapBtn.addEventListener('click', () => {
    x -= 50
    ilon.style.transform = `translate(${x}px, ${y}px)`
    tekshirTegish()
})
pasBtn.addEventListener('click', () => {
    y += 50
    ilon.style.transform = `translate(${x}px, ${y}px)`
    tekshirTegish()
})
tepaBtn.addEventListener('click', () => {
    y -= 50
    ilon.style.transform = `translate(${x}px, ${y}px)`
    tekshirTegish()
})


  