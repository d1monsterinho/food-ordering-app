import {formatNumberToEurCurrency} from "../../utils/formatting.js";
import {CartContext} from "../../store/CartContext.jsx";
import {use} from "react";

export default function CartItem({item}) {
    const cartContext = use(CartContext);

    const formattedPrice = formatNumberToEurCurrency(item.price);

    function handleAddItemClick() {
        cartContext.addItem(item);
    }

    function handleRemoveItemClick() {
        cartContext.removeItem(item.id);
    }

    return (
        <li className="cart-item">
            <p>{item.name} - {item.quantitiy} x {formattedPrice}</p>
            <p className="cart-item-actions">
                <button onClick={handleRemoveItemClick}>-</button>
                <span>{item.quantity}</span>
                <button onClick={handleAddItemClick}>+</button>
            </p>
        </li>
    );
}