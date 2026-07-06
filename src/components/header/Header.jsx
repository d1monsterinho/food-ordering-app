import {use} from 'react';

import logoImg from '../../assets/logo.jpg'
import Button from "../ui/Button.jsx";
import {CartContext} from "../../store/CartContext.jsx";
import Cart from "../cart/Cart.jsx";
import {CartProgressContext} from "../../store/CartProgressContext.jsx";
import Checkout from "../checkout/Checkout.jsx";

export default function Header() {
    const cartContext = use(CartContext);
    const cartProgressContext = use(CartProgressContext);

    const totalItemsQuantity
        = cartContext.items.reduce((accumulatedQuantity, item) => accumulatedQuantity + item.quantity, 0);

    function handleCartClick() {
        cartProgressContext.showCart();
    }

    return (
        <>
            <Cart />
            <Checkout />
            <header id="main-header">
                <div id="title">
                    <img src={logoImg} alt="Ordering app logo image"/>
                    <h1>Reactive Food</h1>
                </div>
                <nav>
                    <Button onClick={handleCartClick} textOnly>Cart ({totalItemsQuantity})</Button>
                </nav>
            </header>
        </>
    );
}