import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container">
                <div className="logo">
                    <span className="logo-arrow">↑</span>
                    <span className="logo-text">UP BUSINESS</span>
                </div>
                <nav className="nav-menu">
                    <a href="#home">Home</a>
                    <a href="#how">How we work</a>
                    <a href="#team">Our team</a>
                    <a href="#pricing">Pricing</a>
                </nav>
                <div className="header-action">
                    <button className="book-btn">Book a call</button>
                </div>
            </div>
        </header>
    );
};

export default Header;