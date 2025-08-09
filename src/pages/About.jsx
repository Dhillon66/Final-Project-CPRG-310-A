import './About.css';

function About() {
    return (
        <div className="about-container">
            <h1>About Roy Watches</h1>
            <p>
                Welcome to Roy Watches — your premier destination for timeless and elegant timepieces. 
                Since our founding, we have been committed to crafting watches that blend classic design 
                with modern technology.
            </p>
            <p>
                Our mission is to provide quality watches that not only tell time but also tell your story.
                Whether you're a collector or a first-time buyer, Roy Watches offers a selection crafted 
                with precision and passion.
            </p>
            <img 
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80" 
                alt="Elegant watch" 
                className="about-image"
            />
            <p>
                Thank you for choosing Roy Watches. Explore our collections and find the perfect watch that suits your style.
            </p>
        </div>
    );
}

export default About;
