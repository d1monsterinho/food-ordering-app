import {createContext, useState} from "react";

export const CartProgressContext = createContext({
    progress: '',
    showCart: () => {},
    closeCart: () => {},
    showCheckout: () => {},
    closeCheckout: () => {},
});

export function CartProgressContextProvider({children}) {
    const [cartProgress, setCartProgress] = useState('');

    function showCart() {
        setCartProgress('cart');
    }

    function closeCart() {
        setCartProgress('');
    }

    function showCheckout() {
        setCartProgress('checkout');
    }

    function closeCheckout() {
        setCartProgress('');
    }

    const cartProgressContext = {
        progress: cartProgress,
        showCart,
        closeCart,
        showCheckout,
        closeCheckout,
    }

    return (
        <CartProgressContext value={cartProgressContext}>
            {children}
        </CartProgressContext>
    );
}

