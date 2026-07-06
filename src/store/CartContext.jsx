import {createContext, useReducer, useState} from "react";
import {formatNumberToEurCurrency} from "../utils/formatting.js";

const ADD_ITEM_TYPE = 'ADD_ITEM';
const REMOVE_ITEM_TYPE = 'REMOVE_ITEM';

export const CartContext = createContext({
    items: [],
    getFormattedTotalPrice: () => {
    }, //currently only EUR currency support is considered
    addItem: item => {
    },
    removeItem: item => {
    },
});

export function cartReducer(state, action) {
    if (action.type === ADD_ITEM_TYPE) {
        const updatedItems = [...state.items];
        const newItem = action.item;
        const existingItem = state.items.find(item => item.id === newItem.id);

        if (existingItem) {
            const updatedItem = {
                ...existingItem,
            };

            updatedItem.quantity += 1;

            const updatedItemIndex = updatedItems.findIndex(item => item.id === updatedItem.id);
            updatedItems[updatedItemIndex] = updatedItem;
        } else {
            updatedItems.push({
                ...newItem,
                quantity: 1,
            });
        }

        return {
            ...state,
            items: updatedItems,
        };
    }

    if (action.type === REMOVE_ITEM_TYPE) {
        let updatedItems = [...state.items];
        const itemIdToRemove = action.id;
        const existingItem = state.items.find(item => item.id === itemIdToRemove);

        if (existingItem.quantity === 1) {
            updatedItems = updatedItems.filter(item => item.id !== itemIdToRemove);
        } else {
            const updatedItem = {
                ...existingItem,
            }

            updatedItem.quantity -= 1;

            const updatedItemIndex = updatedItems.findIndex(item => item.id === updatedItem.id);
            updatedItems[updatedItemIndex] = updatedItem;
        }

        return {
            ...state,
            items: updatedItems,
        }
    }

    return state;
}

export function CartContextProvider({children}) {
    const [cart, dispatchCartAction] = useReducer(cartReducer, {
        items: [],
    });

    function getFormattedTotalPrice() {
        return formatNumberToEurCurrency(
            cart.items.reduce((prevTotalPrice, item) => prevTotalPrice + item.price * item.quantity, 0)
        );
    }

    function addItem(item) {
        dispatchCartAction({
            type: ADD_ITEM_TYPE,
            item,
        });
    }

    function removeItem(id) {
        dispatchCartAction({
            type: REMOVE_ITEM_TYPE,
            id,
        });
    }

    const cartContext = {
        items: cart.items,
        getFormattedTotalPrice,
        addItem,
        removeItem,
    }

    return (
        <CartContext value={cartContext}>
            {children}
        </CartContext>
    );
}