
import "./Projects.css";

function Projects() {
    return (
        <section className="projects" id="projects">

            {/* Section Heading */}
            <div className="projects-heading">
                <h2>My <span>Projects</span></h2>
                <p>Some things I've built</p>
            </div>

            {/* Project Cards */}
            <div className="projects-container">

                {/* Project 1: Clinic Management System */}
                <div className="project-card">

                    <h3>Clinic Management System</h3>

                    <p>
                        A full-stack web application designed to manage
                        clinic operations and patient-related information.
                        It provides a user-friendly interface and backend
                        API functionality.
                    </p>

                    <div className="project-tech">
                        <span>React.js</span>
                        <span>Python</span>
                        <span>Django REST Framework</span>
                        <span>MySQL</span>
                        <span>Postman</span>
                    </div>

                </div>

                {/* Project 2: Library Management System */}
                <div className="project-card">

                    <h3>Library Management System</h3>

                    <p>
                        A full-stack library application developed to
                        manage books and library-related operations
                        using a React frontend and Django REST API.
                    </p>

                    <div className="project-tech">
                        <span>React.js</span>
                        <span>Python</span>
                        <span>Django REST Framework</span>
                        <span>PostgreSQL</span>
                        <span>Postman</span>
                    </div>

                </div>

                {/* Project 3: Coffee Haven */}
                <div className="project-card">

                    <h3>Coffee Haven</h3>

                    <p>
                        A coffee shop web application that allows users
                        to explore coffee products, browse the menu
                        and manage their shopping cart.
                    </p>

                    <div className="project-tech">
                        <span>React.js</span>
                        <span>JavaScript</span>
                        <span>Django</span>
                        <span>SQLite</span>
                    </div>

                </div>

                {/* Project 4: Smart Defect Monitoring System */}
                <div className="project-card">

                    <h3>Smart Defect Monitoring System</h3>

                    <p>
                        A Python-based project that uses image processing
                        techniques to identify defects and support
                        automated monitoring.
                    </p>

                    <div className="project-tech">
                        <span>Python</span>
                        <span>Image Processing</span>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Projects;
