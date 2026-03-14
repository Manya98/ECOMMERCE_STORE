from django.shortcuts import render
from django.shortcuts import redirect
from products.models import Product

def add_to_cart(request, product_id):

    cart = request.session.get('cart', {})

    if product_id in cart:
        cart[product_id] += 1
    else:
        cart[product_id] = 1

    request.session['cart'] = cart

    return redirect('/')
