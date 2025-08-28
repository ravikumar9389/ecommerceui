var filter = document.querySelector(".filter");

function open_close_filter(){
  filter.classList.toggle("active")

};



fetch('js/items.json')
  .then(response => response.json())
  .then(data => {
    const swiperItemsSale = document.getElementById('swiper-items-sale'); // Corrected element ID access
    data.forEach(product => {
      if (product.oldPrice) { // Correct variable names to camelCase
        const percentDisc = Math.floor((product.oldPrice - product.price) / product.oldPrice * 100); // Correct Math function and variable names

        swiperItemsSale.innerHTML += `
          <div class="product swiper-slide">
            <div class="icons">
              <span><i class="fa-solid fa-share-from-square"></i></span>
              <span><i class="fa-solid fa-cart-plus"></i></span>
              <span><i class="fa-solid fa-heart"></i></span>
              <span></span>
            </div>
            <span class="sale-percent">%${percentDisc}</span>

            <div class="img-product">
              <img src="${product.img}" alt="">
              <img class="image-hover" src="${product.imgHover}" alt=""> <!-- img-hover variable corrected to camelCase -->
            </div>
            <h3 class="name-product">
              <a href="#">${product.name}</a>
            </h3>
            <div class="stars">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>
            <div class="price">
              <p><span>$${product.price}</span></p>
              <p class="old-price">$${product.oldPrice}</p> <!-- oldPrice variable corrected -->
            </div>
          </div>
        `;
      }
    });
  })
  .catch(error => {
    console.error("Error fetching data:", error);
  });
