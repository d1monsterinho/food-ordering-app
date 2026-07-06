import {use} from "react";
import {CartContext} from "../../store/CartContext.jsx";
import {formatNumberToEurCurrency} from "../../utils/formatting.js";
import GenericModal from "../ui/GenericModal.jsx";
import {CartProgressContext} from "../../store/CartProgressContext.jsx";

export default function Checkout() {
    const cartContext = use(CartContext);
    const cartProgressContext = use(CartProgressContext);

    const formattedTotalAmount = cartContext.getFormattedTotalPrice();

    return (
        <GenericModal open={cartProgressContext.progress === 'checkout'}>
            <form>
                <h2>Checkout</h2>
                <p>Total amount: {formattedTotalAmount}</p>
            </form>
        </GenericModal>
    );
}