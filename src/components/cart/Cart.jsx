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
    const formattedTotalPrice = cartContext.getFormattedTotalPrice();
    const isCheckoutDisabled = cartContext.items.length === 0;

    function handleCloseClick() {
        if (cartProgressContext.progress === 'cart') {
            cartProgressContext.closeCart();
        }
    }

    function handleCheckoutClick() {
        cartProgressContext.showCheckout();
    }

    return (
        <GenericModal
            className="cart"
            open={cartProgressContext.progress === 'cart'}
            onClose={handleCloseClick}
        >
            <h2>Cart</h2>
            <ul>
                {items.map(item => <CartItem key={item.id} item={item} />)}
            </ul>
            <p className="cart-total">{formattedTotalPrice}</p>
            <p className="modal-actions">
                <Button onClick={handleCloseClick} textOnly>Close</Button>
                <Button onClick={handleCheckoutClick} disabled={isCheckoutDisabled}>Checkout</Button>
            </p>
        </GenericModal>
    )
}