
import "./Home.css";

function Home() {
    return (
        <section className="home" id="home">

            <div className="home-content">

                <p className="welcome-text">
                    Hello, I'm
                </p>

                <h1>
                    Malathi <span>Sreekumar</span>
                </h1>

                <h2>
                    Python Full Stack Developer
                </h2>

                <p className="home-description">
                    I enjoy building web applications and solving
                    real-world problems using Python and modern
                    web technologies. I am passionate about
                    learning and developing useful software solutions.
                </p>

                <div className="home-buttons">
                    <a href="#projects" className="btn-primary">
                        View My Projects
                    </a>

                    <a href="#contact" className="btn-secondary">
                        Contact Me
                    </a>
                </div>

            </div>

            <div className="home-image">
                <div className="profile-placeholder">
                    MS
                </div>
            </div>

        </section>
    );
}

export default Home;
