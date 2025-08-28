var cart =document.querySelector('.cart');

function open_cart(){
    cart.classList.add("active")
}

function close_cart(){
    cart.classList.remove("active")
}



var menu =document.querySelector('#menu');

function open_menu(){
    menu.classList.add("active")
}

function close_menu(){
    menu.classList.remove("active")
}


// change images//

document.addEventListener("DOMContentLoaded", function() {
    let bigImage = document.getElementById("bigImg");

    // Function to change the big image's src attribute
    window.ChangeItemImage = function(imgSrc) {
        if (bigImage) {
            bigImage.src = imgSrc;
        }
    };
});



//back-to-top.js scroll///

let back_to_top = document.querySelector(".back-to-top")
back_to_top.addEventListener("click", function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
})