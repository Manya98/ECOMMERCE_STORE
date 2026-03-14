// Show alert when item is added to cart
function addToCart(productId){

    fetch(`/cart/add/${productId}/`)
    .then(response => response.json())
    .then(data => {

        alert("Product added to cart!");

        // Update cart count if element exists
        let cartCount = document.getElementById("cart-count");

        if(cartCount){
            cartCount.innerText = data.cart_total;
        }

    })
    .catch(error => console.log(error));

}


// Increase quantity
function increaseQty(id){

    let qty = document.getElementById("qty-"+id);

    qty.value = parseInt(qty.value) + 1;

}


// Decrease quantity
function decreaseQty(id){

    let qty = document.getElementById("qty-"+id);

    if(qty.value > 1){
        qty.value = parseInt(qty.value) - 1;
    }

}


// Confirm order before checkout
function confirmOrder(){

    let confirmCheckout = confirm("Do you want to place this order?");

    if(confirmCheckout){
        document.getElementById("checkout-form").submit();
    }

}