const cardsContainer = document.getElementById('plants_container')



const card = document.createElement('article')
card.classList.add("bg-white", "border", "border-gray-200", "rounded-xl", "overflow-hidden")


const image = document.createElement('img')
image.alt = "Plant";
image.src = "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=500"
image.classList.add("w-full", "h-44", "object-cover")
card.append(image)

const span = document.createElement('span')
span.textContent = "Aromatique"
span.classList.add("text-xs", "bg-green-100", "text-green-700", "px-3", "py-1", "rounded-full")

const h3 = document.createElement('h3')
h3.textContent = "Menthe Verte"
h3.classList.add("font-bold", "text-lg",  "mt-3")

const p = document.createElement('p')
p.textContent = "Mentha spicata"
p.classList.add("text-sm", "text-gray-500", "italic")

const div1 = document.createElement('div')
div1.classList.add("flex", "justify-between", "items-center", "mt-4")
const span2 = document.createElement('span')
span2.textContent = "Stock: 46"
span2.classList.add("text-sm")

const span3 = document.createElement('span')
span3.textContent = "15 DH"
span3.classList.add('font-bold')

div1.append(span2, span3)

const div2 = document.createElement('div')
div2.classList.add("flex", "gap-2", "mt-4")
const btn1 = document.createElement('button')
btn1.classList.add("flex-1", "border", "border-green-700", "text-green-700", "py-2", "rounded-lg")
btn1.textContent = "Edit"
const btn2 = document.createElement('button')
btn2.classList.add("flex-1", "border", "border-green-700", "text-green-700", "py-2", "rounded-lg")
btn2.textContent = "Delete"


div2.append(btn1, btn2)





card.append(image, span, h3, p, div1, div2)
cardsContainer.appendChild(card)


