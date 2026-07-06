import Header from "./components/header/Header.jsx";
import Meals from "./components/meals/Meals.jsx";
import {CartContextProvider} from "./store/CartContext.jsx";
import {CartProgressContextProvider} from "./store/CartProgressContext.jsx";

function App() {
    return (
        <>
            <CartProgressContextProvider>
                <CartContextProvider>
                    <Header/>
                    <Meals/>
                </CartContextProvider>
            </CartProgressContextProvider>
        </>
    );
}

export default App;
