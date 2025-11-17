var swiper = new Swiper(".slider_swp", {
    pagination: {
      el: ".swiper-pagination",
      dynamicBulletsts:true,
      clickable:true,
    },
   autoplay:{
      delay:2000
   },
    loop:true
  });

  var swiper = new Swiper(".slide_product", {
    slidesPerView:5,
    spaceBetween:20,
    navigation:{
      nextEl:".swiper-button-next",
      prevEl:".swiper-button-prev"
    },
   autoplay:{
       delay:2000
   },
    loop:true,
    breakpoints:{
      1200:{
        slidesPerView:5,
        spaceBetween:20
      },
      1000:{
        slidesPerView:4,
        spaceBetween:20
      },
      700:{
        slidesPerView:3,
        spaceBetween:15
      },
      0:{
        slidesPerView:2,
        spaceBetween:10
      }
    }
  });