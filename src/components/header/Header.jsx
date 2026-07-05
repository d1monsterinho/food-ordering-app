import logoImg from '../../assets/logo.jpg'
import Button from "../ui/Button.jsx";

export default function Header() {
    return (
        <header id="main-header">
            <div id="title">
                <img src={logoImg} alt="Ordering app logo image"/>
                <h1>Reactive Food</h1>
            </div>
            <nav>
                <Button textOnly>Cart (0)</Button>
            </nav>
        </header>
    );
}