import GenericModal from "../ui/GenericModal.jsx";
import {use} from "react";
import {CartContext} from "../../store/CartContext.jsx";
import {formatNumberToEurCurrency} from "../../utils/formatting.js";
import Button from "../ui/Button.jsx";

export default function Cart() {
    const cartContext = use(CartContext);

    const items = cartContext.items;
    const totalPrice = items.reduce((prevTotalPrice, item) => prevTotalPrice + item.price * item.quantity, 0);
    const formattedTotalPrice = formatNumberToEurCurrency(totalPrice);

    return (
        <GenericModal className="cart">
            <h2>Cart</h2>
            <ul>
                {items.map(item => (
                    <li key={item.id}>
                        {`${item.name} - ${item.price}`}
                    </li>
                ))}
            </ul>
            <p className="cart-total">{formattedTotalPrice}</p>
            <p className="modal-actions">
                <Button textOnly>Close</Button>
                <Button>Checkout</Button>
            </p>
        </GenericModal>
    )
}