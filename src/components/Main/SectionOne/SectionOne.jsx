import './SectionOne.css';

const SectionOne = () => {
    return (
        <section className="hero-section">
            <div className="hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        How to <span className="highlight-pink">level up</span> <br />
                        your business
                    </h1>
                    <p className="hero-description">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Est faucibus
                        tellus leo non pellentesque lorem vel. Arcu magna eros, potenti duis.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary">How we work</button>
                        <button className="btn-secondary">
                            Let's talk <span className="arrow">→</span>
                        </button>
                    </div>
                </div>
                <div className="hero-image">
                    <img src='https://png.pngtree.com/png-vector/20240906/ourmid/pngtree-construction-site-clipart-building-a-house-3d-illustration-png-image_13773306.png' alt="Build Your Business" />
                </div>

            </div>
        </section>
    );
};

export default SectionOne;