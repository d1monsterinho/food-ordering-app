import {use} from "react";
import {CartContext} from "../../store/CartContext.jsx";
import {formatNumberToEurCurrency} from "../../utils/formatting.js";
import GenericModal from "../ui/GenericModal.jsx";
import {CartProgressContext} from "../../store/CartProgressContext.jsx";
import Input from "../ui/Input.jsx";
import Button from "../ui/Button.jsx";
import {isEmail, isFullName, isNotEmpty, isPostalCode} from "../../utils/validation.js";
import {httpSubmitOrder} from "../../utils/http.js";

export default function Checkout() {
    const cartContext = use(CartContext);
    const cartProgressContext = use(CartProgressContext);

    const formattedTotalAmount = cartContext.getFormattedTotalPrice();

    function handleCloseClick() {
        if (cartProgressContext.progress === 'checkout') {
            cartProgressContext.closeCheckout();
        }
    }

    async function handleCheckoutSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.target);

        const fullName = formData.get('full-name');
        const email = formData.get('email');
        const street = formData.get('street');
        const postalCode = formData.get('postal-code');
        const city = formData.get('city');

        const errors = {
            fullName: null,
            email: null,
            street: null,
            postalCode: null,
            city: null,
        }

        if (!isFullName(fullName)) {
            errors.fullName = 'Please, enter a valid full name';
        }

        if (!isEmail(email)) {
            errors.email = 'Please, enter a valid email';
        }

        if (!isNotEmpty(street)) {
            errors.street = 'Street value must not be empty';
        }

        if (!isPostalCode(postalCode)) {
            errors.postalCode = 'Postal code must consist of 6 digits';
        }

        if (!isNotEmpty(city)) {
            errors.city = 'City value must not be empty';
        }

        const responseStatus = await httpSubmitOrder({
            name: fullName,
            email,
            street,
            'postal-code': postalCode,
            city,
        }, cartContext.items);


            console.log("Order successfully submitted");

    }

    return (
        <GenericModal
            open={cartProgressContext.progress === 'checkout'}
            onClose={handleCloseClick}
        >
            <form onSubmit={handleCheckoutSubmit}>
                <h2>Checkout</h2>
                <p>Total amount: {formattedTotalAmount}</p>
                <Input id="full-name" label="Full Name" type="text" />
                <Input id="email" label="Email" type="email" />
                <Input id="street" label="Street" type="text" />
                <div className="control-row">
                    <Input id="postal-code" label="Postal Code" type="text" />
                    <Input id="city" label="City" type="text" />
                </div>
                <p className="modal-actions">
                    <Button textOnly type="button" onClick={handleCloseClick}>Close</Button>
                    <Button>Submit Order</Button>
                </p>
            </form>
        </GenericModal>
    );
}