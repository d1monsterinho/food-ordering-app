import Button from "../ui/Button.jsx";

export default function MealItem({name, price, description, image}) {
    const formattedPrice = new Intl.NumberFormat("de-DE", {
        style: "currency", currency: "EUR" })
        .format(price);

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
                    <Button>Add to Cart</Button>
                </p>
            </article>
        </li>
    )
}