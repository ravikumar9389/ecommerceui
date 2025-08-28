// swiper slide side bar

var swiper = new Swiper(".slider-swp", {
    pagination: {
        el: ".swiper-pagination",
        dynamicBullests: true,
        clickable: true
    },
    autoplay: {
        delay: 5000,
    },
    loop: true,
});


// swiper slide sale slider

var swiper = new Swiper(".sale-sec", {
 
    slidesPerView:4,
    spaceBetween:20,
    autoplay: {
        delay: 2500,
    },
    navigation:{
        nextEl:".swiper-button-next",
        prevEl:".swiper-button-prev"
    },
    loop: true,
    breakpoints:{
        1600:{
            slidesPerView:4,
        },

        1200:{
            slidesPerView:4,
        },

        800:{
            slidesPerView:3,
        },
        700:{
            slidesPerView:2,
        },

        550:{
            slidesPerView:2,
        },

        0:{
            slidesPerView:1,
        }

    }
   
});




var swiper = new Swiper(".product-swip", {
 
    slidesPerView:4,
    spaceBetween:20,
    autoplay: {
        delay: 2500,
    },
    navigation:{
        nextEl:".swiper-button-next",
        prevEl:".swiper-button-prev"
    },
    loop: true,
});

