import {use, useState, useActionState} from "react";
import {CartContext} from "../../store/CartContext.jsx";
import GenericModal from "../ui/GenericModal.jsx";
import {CartProgressContext} from "../../store/CartProgressContext.jsx";
import Input from "../ui/Input.jsx";
import Button from "../ui/Button.jsx";
import {isEmail, isFullName, isNotEmpty, isPostalCode} from "../../utils/validation.js";
import {httpSubmitOrder} from "../../utils/http.js";
import useHttp from "../../hooks/useHttp.jsx";

export default function Checkout() {
    const [enteredValues, setEnteredValues] = useState({});
    const [validationErrors, setValidationErrors] = useState({});
    const [isCheckoutSuccessful, setIsCheckoutSuccessful] = useState(false);

    const cartContext = use(CartContext);
    const cartProgressContext = use(CartProgressContext);

    const [formState, checkoutFormAction, isLoading] = useActionState(handleCheckoutSubmitAction, null);

    const {
        sendRequest,
        data: responseData,
    } = useHttp(httpSubmitOrder, {});

    const formattedTotalAmount = cartContext.getFormattedTotalPrice();

    function handleCloseClick() {
        if (cartProgressContext.progress === 'checkout') {
            cartProgressContext.closeCheckout();
        }
    }

    async function handleCheckoutSubmitAction(prevFormState, formData) {
        const fullName = formData.get('full-name');
        const email = formData.get('email');
        const street = formData.get('street');
        const postalCode = formData.get('postal-code');
        const city = formData.get('city');

        const enteredValues = {
            fullName,
            email,
            street,
            postalCode,
            city,
        };

        const validationErrors = {
            fullName: null,
            email: null,
            street: null,
            postalCode: null,
            city: null,
        };

        if (!isFullName(fullName)) {
            validationErrors.fullName = 'Please, enter a valid full name';
            enteredValues.fullName = '';
        }

        if (!isEmail(email)) {
            validationErrors.email = 'Please, enter a valid email';
            enteredValues.email = '';
        }

        if (!isNotEmpty(street)) {
            validationErrors.street = 'Street value must not be empty';
            enteredValues.street = '';
        }

        if (!isPostalCode(postalCode)) {
            validationErrors.postalCode = 'Postal code must consist of 6 digits';
            enteredValues.postalCode = '';
        }

        if (!isNotEmpty(city)) {
            validationErrors.city = 'City value must not be empty';
            enteredValues.city = '';
        }

        if (Object.values(validationErrors).some(error => error !== null)) {
            setEnteredValues(enteredValues);
            setValidationErrors(validationErrors);
            return;
        } else {
            setValidationErrors({});
        }

        await sendRequest({
            order: {
                name: fullName,
                email,
                street,
                'postal-code': postalCode,
                city,
            },
            items: cartContext.items,
        });

        cartContext.items = [];
        setIsCheckoutSuccessful(true);
    }

    const successfulCheckout = (
        <>
            <p>Your order has been successfully submitted!</p>
            <p className="modal-actions">
                <Button textOnly type="button" onClick={handleCloseClick}>Close</Button>
            </p>
        </>
    );

    return (
        <GenericModal
            open={cartProgressContext.progress === 'checkout'}
            onClose={handleCloseClick}
        >
            {isCheckoutSuccessful && successfulCheckout}
            {!isCheckoutSuccessful && (
                <form action={checkoutFormAction}>
                    <h2>Checkout</h2>
                    <p>Total amount: {formattedTotalAmount}</p>
                    <Input id="full-name" label="Full Name" type="text" defaultValue={enteredValues.fullName} />
                    {validationErrors.fullName && (
                        <p className="invalid-input">{validationErrors.fullName}</p>
                    )}

                    <Input id="email" label="Email" type="email" defaultValue={enteredValues.email} />
                    {validationErrors.email && (
                        <p className="invalid-input">{validationErrors.email}</p>
                    )}

                    <Input id="street" label="Street" type="text" defaultValue={enteredValues.street} />
                    {validationErrors.street && (
                        <p className="invalid-input">{validationErrors.street}</p>
                    )}

                    <div className="control-row">
                        <Input id="postal-code" label="Postal Code" type="text" defaultValue={enteredValues.postalCode} />
                        {validationErrors.postalCode && (
                            <p className="invalid-input">{validationErrors.postalCode}</p>
                        )}

                        <Input id="city" label="City" type="text" defaultValue={enteredValues.city} />
                        {validationErrors.city && (
                            <p className="invalid-input">{validationErrors.city}</p>
                        )}
                    </div>
                    <p className="modal-actions">
                        <Button textOnly type="button" onClick={handleCloseClick}>Close</Button>
                        <Button disabled={isLoading}>
                            {isLoading ? 'Submitting...' : 'Submit Order'}
                        </Button>
                    </p>
                </form>
            )}
        </GenericModal>
    );
}