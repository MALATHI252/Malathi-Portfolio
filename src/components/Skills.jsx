
import "./Skills.css";
import {
    FaPython,
    FaDatabase,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaServer,
    FaTools
} from "react-icons/fa";

function Skills() {
    return (
        <section className="skills" id="skills">

            <div className="skills-heading">
                <h2>My <span>Skills</span></h2>
                <p>Technologies I work with</p>
            </div>

            <div className="skills-container">

                <div className="skill-card">
                    <FaPython />
                    <h3>Python</h3>
                </div>

                <div className="skill-card">
                    <FaDatabase />
                    <h3>MySQL</h3>
                </div>

                <div className="skill-card">
                    <FaHtml5 />
                    <h3>HTML</h3>
                </div>

                <div className="skill-card">
                    <FaCss3Alt />
                    <h3>CSS</h3>
                </div>

                <div className="skill-card">
                    <FaJs />
                    <h3>JavaScript</h3>
                </div>

                <div className="skill-card">
                    <FaServer />
                    <h3>Django REST Framework</h3>
                </div>

                <div className="skill-card">
                    <FaReact />
                    <h3>React.js</h3>
                </div>

                <div className="skill-card">
                    <FaDatabase />
                    <h3>PostgreSQL</h3>
                </div>

                <div className="skill-card">
                    <FaTools />
                    <h3>Postman</h3>
                </div>

            </div>

        </section>
    );
}

export default Skills;
