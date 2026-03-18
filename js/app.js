

let videoOpen = document.querySelector('.video-open');
let aboutVideo = document.querySelector('.videoMove');
let videoClose = document.querySelector('.videoMove__close');

let result = document.querySelector('.result-play');
let resultVideo = document.querySelector('.resultMove');
let resultClose = document.querySelector('.resultMove__close');

videoOpen.addEventListener('click', function () {
    aboutVideo.classList.add('active')
});
videoClose.addEventListener('click', function () {
    aboutVideo.classList.remove('active')
})
result.addEventListener('click', function () {
    resultVideo.classList.add('active')
})
resultClose.addEventListener('click', function () {
    resultVideo.classList.remove('active')
})

let pricesBtns = document.querySelectorAll('.prices__card-btns');
let priceBtn = document.querySelectorAll('.price-btn');
let pricesCards = document.querySelectorAll('.prices__cards');

for (let i = 0; i < pricesBtns.length; i++) {
    pricesBtns[i].addEventListener('click', function () {
        for (let k = 0; k < pricesBtns.length; k++) {
            pricesBtns[k].classList.remove('active')
            priceBtn[k].classList.remove('active')
            pricesCards[k].classList.remove('active')
        }
        pricesBtns[i].classList.add('active')
        priceBtn[i].classList.add('active')
        pricesCards[i].classList.add('active')
    })
}

let salary = document.querySelectorAll('.salary__salarys')
let salaryBtn = document.querySelectorAll('.salary__btn');

for (let i = 0; i < salaryBtn.length; i++) {
    salaryBtn[i].addEventListener('click', function () {
        for (let k = 0; k < salaryBtn.length; k++) {
            salaryBtn[k].classList.remove('active')
            salary[k].classList.remove('active')
        }
        salaryBtn[i].classList.add('active')
        salary[i].classList.add('active')
    })
}




let cardAside = document.querySelectorAll('.card__aside');

for (let i = 0; i < cardAside.length; i++) {
    cardAside[i].addEventListener('click', function () {
        for (let k = 0; k < cardAside.length; k++) {
            cardAside[k].classList.remove('active') 
        }
        cardAside[i].classList.add('active')
    })
}

let curriculumModul = document.querySelectorAll('.curriculum__modul');

for (let i = 0; i < curriculumModul.length; i++) {
    curriculumModul[i].addEventListener('click', function () {
        for (let k = 0; k < curriculumModul.length; k++) {
            curriculumModul[k].classList.remove('active')
        }
        curriculumModul[i].classList.add('active')
    })
}

