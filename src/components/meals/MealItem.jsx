import {use} from "react";

import Button from "../ui/Button.jsx";
import {CartContext, cartReducer} from "../../store/CartContext.jsx";
import {formatNumberToEurCurrency} from "../../utils/formatting.js";

export default function MealItem({id, name, price, description, image}) {
    const cartContext = use(CartContext);

    const formattedPrice = formatNumberToEurCurrency(price);

    function handleAddToCartClick() {
        cartContext.addItem({
            id,
            name,
            price,
            description,
            image,
        });
    }

    return (
        <li className="meal-item">
            <article>
                <img src={`http://localhost:3000/${image}`} alt={`${name} logo`}/>

                <div>
                    <h3>{name}</h3>
                    <p className="meal-item-description">{description}</p>
                    <p className="meal-item-price">{formattedPrice}</p>
                </div>

                <p className="meal-item-actions">
                    <Button onClick={handleAddToCartClick}>Add to Cart</Button>
                </p>
            </article>
        </li>
    )
}