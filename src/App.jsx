import Header from "./components/header/Header.jsx";
import Meals from "./components/meals/Meals.jsx";
import {CartContextProvider} from "./store/CartContext.jsx";

function App() {
    return (
        <>
            <CartContextProvider>
                <Header/>
                <Meals/>
            </CartContextProvider>
        </>
    );
}

export default App;
