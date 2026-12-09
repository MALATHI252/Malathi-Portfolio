
import "./About.css";

function About() {
    return (
        <section className="about" id="about">

            <div className="about-heading">
                <h2>About <span>Me</span></h2>
                <p>Get to know more about me</p>
            </div>

            <div className="about-content">

                <div className="about-text">
                    <h3>I'm Malathi Sreekumar</h3>

                    <p>
                        I am an Electronics and Communication Engineering
                        graduate with an interest in software development.
                        I enjoy working with Python and developing
                        full-stack web applications.
                    </p>

                    <p>
                        I am interested in learning new technologies,
                        solving programming problems and building
                        practical applications that solve real-world
                        challenges.
                    </p>

                    <p>
                        My goal is to grow as a software developer
                        and contribute to meaningful technology projects.
                    </p>
                </div>

                <div className="about-details">

                    <div className="detail-card">
                        <h4>Education</h4>
                        <p>B.E. Electronics and Communication Engineering</p>
                        <span>University College of Engineering Nagercoil</span>
                        <span>2022 – 2026</span>
                    </div>

                    <div className="detail-card">
                        <h4>CGPA</h4>
                        <p>8.6</p>
                    </div>

                    <div className="detail-card">
                        <h4>Career Interest</h4>
                        <p>Python Full Stack Development</p>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default About;
