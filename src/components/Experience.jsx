
import "./Experience.css";

function Experience() {
    return (
        <section className="experience" id="experience">

            {/* Section Heading */}
            <div className="experience-heading">
                <h2>
                    My <span>Experience</span>
                </h2>

                <p>My professional journey</p>
            </div>

            {/* Experience Cards */}
            <div className="experience-container">

                {/* IBIL Solutions */}
                <div className="experience-card">

                    <div className="experience-date">
                        November 27, 2026 – Present
                        <span className="status">Ongoing</span>
                    </div>

                    <h3>Technical Intern</h3>

                    <h4>IBIL Solutions Pvt. Ltd.</h4>

                    <p>
                        Currently gaining practical experience in
                        software development through backend
                        development, API creation, authentication
                        and application development tasks.
                    </p>

                    <div className="experience-tech">
                        <span>Python</span>
                        <span>Django REST Framework</span>
                        <span>PostgreSQL</span>
                        <span>React.js</span>
                        <span>Postman</span>
                    </div>

                </div>

                {/* Faith Infotech Academy */}
                <div className="experience-card">

                    <div className="experience-date">
                        June 2026 – November 2026
                        <span className="status">Completed</span>
                    </div>

                    <h3>
                        Python Full Stack Developer Trainee
                        (Data Science & Generative AI)
                    </h3>

                    <h4>
                        Faith Infotech Academy, Technopark
                    </h4>

                    <p>
                        Completed training in Python Full Stack
                        Development, Data Science and Generative AI.
                        Gained practical exposure to software
                        development technologies.
                    </p>

                    <div className="experience-tech">
                        <span>Python</span>
                        <span>Django</span>
                        <span>React.js</span>
                        <span>SQL</span>
                        <span>Data Science</span>
                        <span>Generative AI</span>
                    </div>

                </div>

                {/* KELTRON Advanced Studies */}
                <div className="experience-card">

                    <div className="experience-date">
                        July 2025
                        <span className="status">Completed</span>
                    </div>

                    <h3>Web Development Intern</h3>

                    <h4>KELTRON Advanced Studies</h4>

                    <p>
                        Developed a mini project simulating a
                        real-world application workflow.
                        Strengthened debugging and deployment
                        skills using local servers.
                    </p>

                    <div className="experience-tech">
                        <span>HTML5</span>
                        <span>CSS</span>
                        <span>Web Development</span>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Experience;
