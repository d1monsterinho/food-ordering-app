import GenericModal from "../ui/GenericModal.jsx";
import {use} from "react";
import {CartContext} from "../../store/CartContext.jsx";
import {formatNumberToEurCurrency} from "../../utils/formatting.js";
import Button from "../ui/Button.jsx";
import {CartProgressContext} from "../../store/CartProgressContext.jsx";
import CartItem from "./CartItem.jsx";

export default function Cart() {
    const cartContext = use(CartContext);
    const cartProgressContext = use(CartProgressContext);

    const items = cartContext.items;
    const totalPrice = items.reduce((prevTotalPrice, item) => prevTotalPrice + item.price * item.quantity, 0);
    const formattedTotalPrice = formatNumberToEurCurrency(totalPrice);

    function handleCloseClick() {
        cartProgressContext.closeCart();
    }

    return (
        <GenericModal className="cart" open={cartProgressContext.progress === 'cart'}>
            <h2>Cart</h2>
            <ul>
                {items.map(item => <CartItem key={item.id} item={item} />)}
            </ul>
            <p className="cart-total">{formattedTotalPrice}</p>
            <p className="modal-actions">
                <Button onClick={handleCloseClick} textOnly>Close</Button>
                <Button>Checkout</Button>
            </p>
        </GenericModal>
    )
}