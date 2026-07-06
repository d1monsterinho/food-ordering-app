import {use} from 'react';

import logoImg from '../../assets/logo.jpg'
import Button from "../ui/Button.jsx";
import {CartContext} from "../../store/CartContext.jsx";
import Cart from "../cart/Cart.jsx";

export default function Header() {
    const cartContext = use(CartContext);

    const totalItemsQuantity
        = cartContext.items.reduce((accumulatedQuantity, item) => accumulatedQuantity + item.quantity, 0);

    return (
        <>
            <Cart />
            <header id="main-header">
                <div id="title">
                    <img src={logoImg} alt="Ordering app logo image"/>
                    <h1>Reactive Food</h1>
                </div>
                <nav>
                    <Button textOnly>Cart ({totalItemsQuantity})</Button>
                </nav>
            </header>
        </>
    );
}