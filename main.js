
let categoryList = document.querySelector(".category-list");
let categoryNav = document.querySelector(".category-nav");
let close_cart = document.querySelector(".close_cart");
let shopi = document.getElementById("shopi");
let cart =document.querySelector(".cart");
let trans_bg = document.querySelector(".trans_bg");
let close_menu = document.querySelector(".close_menu");
let list = document.querySelector(".list");
let open_menu = document.querySelector(".open_menu");

shopi.addEventListener(("click") , ()=>{
    cart.classList.add("show1")
})

close_cart.addEventListener(("click") , ()=>{
    cart.classList.remove("show1")
})

trans_bg.addEventListener(("click") , ()=>{
    cart.classList.remove("show1")
})

categoryNav.addEventListener(("click") , ()=>{
    categoryList.classList.toggle("show")
})

open_menu.addEventListener(("click") , ()=>{
    list.classList.add("active");
})

close_menu.addEventListener(("click") , ()=>{
    list.classList.remove("active");
})


// function showCategoryList(){
//     categoryList.classList.toggle("show");
// }



fetch(`./Ecommerce Website/products.json`).then(responsove => responsove.json())
.then(data => {
    let cart = JSON.parse(localStorage.getItem(`cart`)) || []
    let swiper_items = document.getElementById("swiper_items");
    let swiper_electronics = document.getElementById("swiper_electronics");
    let swiper_appliances = document.getElementById("swiper_appliances");
    let swiper_mobiles = document.getElementById("swiper_mobiles");
    data.forEach(product =>{
        let prasent = Math.floor((product.old_price - product.price) / product.old_price * 100);
        if(product.old_price){
            let cartItem = cart.some((cartIn)=> cartIn.id === product.id)
            swiper_items.innerHTML+=`
            <div class="swiper-slide product">
                        <span class="sale parsent">${prasent}%</span>

                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>
                        
                        <p class="p-pro"><a href="#">${product.name}</a></p>
                        
                        <div class="price">
                            <span class="p_price"><p>$${product.price}<p></span>
                            <span class="oldprice">${product.old_price}</span>
                        </div>
        
                        <div class="icons">
                            <span class="btnm ${cartItem ? `atcive` : ``}" data-id="${product.id}">

                                <i  class="fa fa-shopping-cart" aria-hidden="true"></i> ${cartItem ? `item in cart` : `add to cart`}
                                
                            </span>
                            <span class="fav"><i class="fa fa-heart" aria-hidden="true"></i></span>
                        </div>
            </div>`
            
        };
    });

    data.forEach(product =>{
        if(product.catetory == "electronics"){
            let old_price_p = product.old_price ?  `<span class="oldprice">${product.old_price}</span>` : "";
            let prasent_div = product.old_price ?  `<span class="sale parsent">${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>` : "";
            let cartItem = cart.some((cartIn)=> cartIn.id === product.id)
            swiper_electronics.innerHTML+=`
            <div class="swiper-slide product">
                    ${prasent_div}
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>
                        
                        <p class="p-pro"><a href="#">${product.name}</a></p>
                        
                        <div class="price">
                            <span class="p_price"><p>$${product.price}<p></span>
                            ${old_price_p}
                        </div>
        
                        <div class="icons">
                            <span class="btnm ${cartItem ? `atcive` : ``}" data-id="${product.id}">
                                <i class="fa fa-shopping-cart" aria-hidden="true"></i> ${cartItem ? `item in cart` : `add to cart`}
                                
                            </span>
                            <span class="fav"><i class="fa fa-heart" aria-hidden="true"></i></span>
                        </div>
            </div>`
        };
        });


    data.forEach(product =>{
        if(product.catetory == "appliances"){
            let old_price_p = product.old_price ?  `<span class="oldprice">${product.old_price}</span>` : "";
            let prasent_div = product.old_price ?  `<span class="sale parsent">${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>` : "";
            let cartItem = cart.some((cartIn)=> cartIn.id === product.id)
            swiper_appliances.innerHTML+=`
            <div class="swiper-slide product">
                    ${prasent_div}
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>
                        
                        <p class="p-pro"><a href="#">${product.name}</a></p>
                    
                        <div class="price">
                            <span class="p_price"><p>$${product.price}<p>${old_price_p}</span>
                        </div>
        
                        <div class="icons">
                            <span class="btnm ${cartItem ? `atcive` : ``}" data-id="${product.id}">
                                <i class="fa fa-shopping-cart" aria-hidden="true"></i> ${cartItem ? `item in cart` : `add to cart`}
                                
                            </span>
                            <span class="fav"><i class="fa fa-heart" aria-hidden="true"></i></span>
                        </div>
            </div>`
        }
    });

    data.forEach(product =>{
        if(product.catetory == "mobiles"){
            let old_price_p = product.old_price ?  `<span class="oldprice">${product.old_price}</span>` : "";
            let prasent_div = product.old_price ?  `<span class="sale parsent">${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>` : "";
            let cartItem = cart.some((cartIn)=> cartIn.id === product.id)
            swiper_mobiles.innerHTML+=`
            <div class="swiper-slide product">
                    ${prasent_div}
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>
                        
                        <p class="p-pro"><a href="#">${product.name}</a></p>
                        
                        <div class="price">
                            <span class="p_price"><p>$${product.price}<p>${old_price_p}</span>
                        
                        </div>
        
                        <div class="icons">
                            <span class="btnm ${cartItem ? `atcive` : ``}" data-id="${product.id}">
                                <i class="fa fa-shopping-cart" aria-hidden="true"></i> ${cartItem ? `item in cart` : `add to cart`}
                                
                            </span>
                            <span class="fav"><i class="fa fa-heart" aria-hidden="true"></i></span>
                        </div>
            </div>`
        }
    });
    
});



fetch(`./Ecommerce Website/products.json`).then(responsove => responsove.json())
.then(data => {
    let btnm = document.querySelectorAll(".btnm")
    btnm.forEach(button =>{
        button.addEventListener("click" , (e)=>{
        let ProductId = e.target.getAttribute(`data-id`);
        let selcstedProduct = data.find(product => product.id == ProductId)

        addToCurd(selcstedProduct)

        // add active click btn
        let allMatch = document.querySelectorAll(`.btnm[data-id="${ProductId}"]`)
        allMatch.forEach(btn =>{
            btn.classList.add("atcive");
            btn.innerHTML=`<i class="fa fa-shopping-cart" aria-hidden="true"></i> item in cart`
        })
    });
    })

})

function addToCurd(product){
    let cart = JSON.parse(localStorage.getItem(`cart`)) || []
    cart.push({... product , quantity: 1})
    localStorage.setItem(`cart` , JSON.stringify(cart))
    updateCart();
}

function updateCart(){
    let cart_items = document.getElementById("cart_items");
    let cart = JSON.parse(localStorage.getItem(`cart`)) || []
    let items_checkout = document.getElementById("items_checkout");

    //checkout sheet data
    let items_input = document.getElementById("items");
    let total_price_item = document.getElementById("total_price");
    let count_ite = document.getElementById("count");

    if(items_checkout){
        items_checkout.innerHTML="";

        items_input.value="";
        total_price_item.value="";
        count_ite.value="";
    }

    let total_price=0;
    let count =0;
    cart_items.innerHTML=``;

    cart.forEach((value , id) =>{

        let totalPrice = value.quantity * value.price;
        total_price += totalPrice;
        count += value.quantity;

        // checkout input
        if(items_checkout){
        items_input.value += value.name + " --- " + "price : " + totalPrice + " --- " + "Count : " + value.quantity + "\n";


        total_price_item.value = totalPrice + 20 ;
    
        count_ite.value = count;
        }

        // add prouct to cart
        cart_items.innerHTML+=`
            <div class="item_cart">
                    <img src="${value.img}" alt="">
                    <div class="contant">
                    <h4>${value.name}</h4>
                    <p class="price_cart">$${totalPrice}</p>
                    
                    <div class="quantity_control">
                        <button class="decrease" data-index="${id}">-</button>
                        <span class="quantity">${value.quantity}</span>
                        <button class="increase" data-index="${id}">+</button>
                    </div>

                </div>
                <button class="delete_item" id_cart="${id}"><i class="fa-solid fa-trash-can"></i></button>
            </div>`

        // add product to checkouut
            if(items_checkout){
                items_checkout.innerHTML+=`
                        <div class="item_cart">

                            <div class="img_name">
                                <img src="${value.img}" alt="">

                                <div class="content">
                                    <h4>${value.name}</h4>
                                    <p class="price_cart">$${totalPrice}<p>

                                    <div class="quantity_contral">
                                        <button class="decrease" data-index="${id}">-</button>
                                        <span class="quntity">${value.quantity}</span>
                                        <button class="increase" data-index="${id}">+</button>
                                    </div>
                                </div>
                            </div>

                            <button class="delete_item" id_cart="${id}"> <i class="fa-solid fa-trash-can"></i> </button>
                        </div>`
            }
    })

    //quantity
    let count_item = document.querySelector(".count_item");
    let count_item_header = document.querySelector(".ount-item-header");
    let price_cart_total = document.querySelector(".price_cart_total");
    let count_favourite = document.querySelector(".count-favourite");

    price_cart_total.innerHTML= `$ ${total_price}`;
    count_item_header.innerHTML=count;
    count_item.innerHTML=count;


    //quantity checkout
    if(items_checkout){
        let subtotal_checkout = document.querySelector(".subtotal_checkout");
        let totalCheck = document.querySelector(".totalCheck");

        subtotal_checkout.innerHTML=`$ ${total_price}`;
        totalCheck.innerHTML=`$ ${total_price + 20}`;
    }


    let decrease = document.querySelectorAll(".decrease");
    let increase = document.querySelectorAll(".increase");

    //delete item min in cart
    decrease.forEach(button =>{
        button.addEventListener("click" , (e)=>{
            let min = e.target.getAttribute(`data-index`);
            decreaseMin(min)
        })
    })

    //add item max in cart
    increase.forEach(button =>{
        button.addEventListener("click" , (e)=>{
            let max = e.target.getAttribute(`data-index`);
            increaseMax(max)
        })
    })



    //delete item

    let delete_item = document.querySelectorAll(".delete_item");

    delete_item.forEach(button => {
        button.addEventListener("click" , (e)=> {
            let itemRemove = e.target.closest(`button`).getAttribute(`id_cart`)
            removeItemInCart(itemRemove)
        })
    })

}

//delete item min in cart
function decreaseMin(id){
    let cart = JSON.parse(localStorage.getItem(`cart`)) || []

    if(cart[id].quantity > 1){
        cart[id].quantity -=1;
    }
    
    localStorage.setItem(`cart` , JSON.stringify(cart))
    updateCart()
}

//add item max in cart
function increaseMax(id){
    let cart = JSON.parse(localStorage.getItem(`cart`)) || []
    cart[id].quantity +=1;
    localStorage.setItem(`cart` , JSON.stringify(cart))
    updateCart()
}

//delete item
function removeItemInCart(id){
    let cart = JSON.parse(localStorage.getItem(`cart`)) || []
    let spliceItem = cart.splice(id , 1) [0]
    localStorage.setItem(`cart` , JSON.stringify(cart))
    updateCart()
    itemState(spliceItem.id);
}

// remove active in button
function itemState(ProductId){
    let allMatch = document.querySelectorAll(`.btnm[data-id="${ProductId}"]`)
    allMatch.forEach(button =>{
        button.classList.remove("atcive")
        button.innerHTML=`<i class="fa fa-shopping-cart" aria-hidden="true"></i> add to cart`
        updateCart()
    })
}

function getDataSearch(value){
    let cart = JSON.parse(localStorage.getItem(`cart`)) || []
    let read = ``;

    for(let i =0; i < cart.length ; i++){

        if(cart[i].name.includes(value)){
            read += `
            <p class="p-pro"><a href="#">${value.name}</a></p>
            <span class="p_price"><p>$${value.price}<p></span>`
        }
    }
    "/Ecommerce Website/products.json".innerHTML=read;
}

updateCart();