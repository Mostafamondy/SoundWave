// start check
var mainColor = localStorage.getItem("color_option")
console.log(mainColor)
if (mainColor !== null) {
    document.documentElement.style.setProperty('--main_color', mainColor)

    // remove active class
    document.querySelectorAll(".color-list li").forEach(element => {
        element.classList.remove("active")
        if (element.dataset.color === mainColor) {
            element.classList.add("active")
        }
    })



}
//End check

// toggle spin class on Icon


document.querySelector(".toggle-settings .gear").onclick = function () {
    this.classList.toggle("fa-spin")
    document.querySelector(".settings-box").classList.toggle("open")
}
// switch colors

const colorLi = document.querySelectorAll('.color-list li')

colorLi.forEach(li => {
    li.addEventListener("click", (e) => {

        // set color on root
        document.documentElement.style.setProperty('--main_color', e.target.dataset.color)
        localStorage.setItem('color_option', e.target.dataset.color)
        // remove active class
        e.target.parentElement.querySelectorAll(".active").forEach(element => {
            element.classList.remove("active")

        })
        //ADD active class
        e.target.classList.add("active")
    })
})

let backOption = true
let backInt

// check local stolege
let backLocalItem = localStorage.getItem("back_option")

if (backLocalItem !== null) {

    if (backLocalItem === 'true') {
        backOption = true
    } else {
        backOption = false
    }
    // remove classe active
    document.querySelectorAll(".random-background span").forEach(element => {
        element.classList.remove('active')
    })
    if (backLocalItem === 'true') {
        document.querySelector('.random-background .yes').classList.add("active")
    } else {
        document.querySelector('.random-background .no').classList.add("active")

    }
}


// swich background random
const backLi = document.querySelectorAll('.random-background span')

backLi.forEach(span => {
    span.addEventListener("click", (e) => {

        // remove active class
        e.target.parentElement.querySelectorAll(".active").forEach(element => {
            element.classList.remove("active")

        })
        //ADD active class
        e.target.classList.add("active")
        if (e.target.dataset.back === 'yes') {
            backOption = true
            random()
            localStorage.setItem("back_option", true)
        } else {
            backOption = false
            clearInterval(backInt)
            localStorage.setItem("back_option", false)

        }

    })
})



/// start select All boll

const allBolls = document.querySelectorAll(".nav-boll .boll")

allBolls.forEach(boll => {
    boll.addEventListener("click", (e) => {
        document.querySelector(e.target.dataset.section).scrollIntoView({
            behavior: 'smooth'
        })
    })
})
/// End

/// start select All links

const allLinks = document.querySelectorAll(".links a")

allLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault()
        document.querySelector(e.target.dataset.section).scrollIntoView({
            behavior: 'smooth'
        })
    })
})
/// End

// show / hidden Bullets

let bulltsSpan = document.querySelectorAll(".show-bullets span")

let bulletsContanier = document.querySelector(".nav-boll")

let bullLacItem = localStorage.getItem("bullet_option")

if (bullLacItem !== null) {
    bulltsSpan.forEach(span => {
        span.classList.remove("active")
    })
    if (bullLacItem === 'block') {
        bulletsContanier.style.display = 'block'
        document.querySelector(".show-bullets .yes").classList.add("active")
    } else {
        bulletsContanier.style.display = 'none'
        document.querySelector(".show-bullets .no").classList.add("active")

    }
}

bulltsSpan.forEach(span => {
    span.addEventListener("click", (e) => {
        if (span.dataset.display === 'show') {
            bulletsContanier.style.display = 'block'
            localStorage.setItem("bullet_option", 'block')
        } else {
            bulletsContanier.style.display = 'none'
            localStorage.setItem("bullet_option", 'none')
        }
        handleActive(e)
    })
})

/*
/// Function to this methods
const allBolls = document.querySelectorAll(".nav-boll .boll"),
const allLinks = document.querySelectorAll(".links a")

function scrollToAnyWhere (elements) {
    element.forEach(ele =>{
        ele.addEventListener("click" , (e) =>{
            e.preventDefault()
            document.querySelector(e.target.dataset.section).scrollIntoView({
                behavior: 'smooth'
            })
        })
    })
}
scrollToAnyWhere(allBolls)
scrollToAnyWhere(allLinks)*/

// start select landing page element
let landingPage = document.querySelector(".landing-page")
let imgArray = [
    "800007101.jpg",
    "800003824.jpg",
    "800062732.jpg",
    "800040244.jpg",
    "800013064.jpg"
]


function random() {
    if (backOption === true) {

        backInt = setInterval(function () {

            // get random numb
            let numberRandom = Math.floor(Math.random() * imgArray.length)

            // change background img page 
            landingPage.style.backgroundImage = 'url("img/' + imgArray[numberRandom] + '")'

        }, 1000)
    } else {

    }
}
// End landing- page

// start select progress
let ourSkills = document.querySelector(".our-skills")

window.onscroll = function () {

    //skills offset top
    let skillsTop = ourSkills.offsetTop
    console.log(skillsTop)

    // skills outer height
    let skillsOuter = ourSkills.offsetHeight
    console.log(skillsOuter)

    //Window Height
    let windowHeight = window.innerHeight
    console.log(windowHeight)

    //window scroll Top
    let scrollTop = window.pageYOffset
    console.log(scrollTop)


    if (scrollTop < (skillsTop + skillsOuter - windowHeight)) {
        this.console.log("skill")

        let allSkills = document.querySelectorAll(".skills-box .skill-progress span")

        allSkills.forEach(skill => {
            skill.style.width = skill.dataset.pro
        })
    }
}

// End select progress

// start creat pop up with img

let ourGallery = document.querySelectorAll(".gallery img")

ourGallery.forEach(img => {

    img.addEventListener('click', (e) => {

        //creat overly
        let overly = document.createElement("div")

        //add class to overly
        overly.className = 'popup'

        //append overly
        document.body.appendChild(overly)

        //creat popup box
        let popUp = document.createElement("div")

        //Add class to popup
        popUp.className = "pop"

        if (img.alt !== null) {

            // creat Heading
            let imgHeading = document.createElement("h3")

            //creat text for heading
            let imgText = document.createTextNode(img.alt)

            //append text to heading
            imgHeading.appendChild(imgText)

            //append heading to popup
            popUp.appendChild(imgHeading)
        }

        //creat img
        let popupImg = document.createElement("img")

        //set img src
        popupImg.src = img.src

        //Add img to popup box
        popUp.appendChild(popupImg)

        //add popup to body
        document.body.appendChild(popUp)

        //creat close span
        let closeButton = document.createElement("span")

        //creat the close button text
        let closeButtonText = document.createTextNode("X")

        //append text 
        closeButton.appendChild(closeButtonText)

        //add class to close button
        closeButton.className = 'close-button'

        //add close button to popup 
        popUp.appendChild(closeButton)



    })
})

//close popup
document.addEventListener("click", function (e) {
    if (e.target.className == 'close-button') {

        //remove popup
        e.target.parentNode.remove()

        //remove overly
        document.querySelector(".popup").remove()
    }
})


// End creat pop up with img


// Handle Active stit
function handleActive(ev) {
    // remove active class
    ev.target.parentElement.querySelectorAll(".active").forEach(element => {
        element.classList.remove("active")

    })
    //ADD active class
    ev.target.classList.add("active")
}


// reset button

document.querySelector('.reset-options').onclick = function () {
    localStorage.clear()
    // localStorage.removeItem(element)
    window.location.reload()
}


// Start toggle menu
let buttonToggle = document.querySelector('.toggle-menu')
let links = document.querySelector(".links")

buttonToggle.onclick = function (e) {
    e.stopPropagation()
    this.classList.toggle('menu-active')
    links.classList.toggle('open')
}

//click anyWhere to close button
document.addEventListener("click", (e) => {
    if (e.target !== buttonToggle && e.target !== links) {
        //Check if menu is open
        if (links.classList.contains("open")) {
            buttonToggle.classList.toggle('menu-active')
            links.classList.toggle('open')
        }
    }
})

//stop propagation
links.onclick = function (e) {
    e.stopPropagation()
}

// End toggle menu

