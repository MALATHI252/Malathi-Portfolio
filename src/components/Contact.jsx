
import "./Contact.css";
import {
    FaEnvelope,
    FaLinkedin,
    FaGithub,
    FaFileDownload
} from "react-icons/fa";

function Contact() {
    return (
        <section className="contact" id="contact">

            <div className="contact-heading">
                <h2>Get In <span>Touch</span></h2>
                <p>Let's connect and build something meaningful.</p>
            </div>

            <div className="contact-container">

                <div className="contact-info">

                    <h3>Let's Connect</h3>

                    <p>
                        I am interested in software development
                        opportunities and collaborating on
                        meaningful projects.
                    </p>

                    <a href="mailto:sreemalathisreekumar@gmail.com">
                        <FaEnvelope />
                      sreemalathisreekumar@gmail.com
                    </a>

                    <a
                        href="https://www.linkedin.com/in/malathi-sreekumar/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaLinkedin />
                        LinkedIn
                    </a>

                    <a
                        href="https://github.com/MALATHI252"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaGithub />
                        GitHub
                    </a>

                    
                   <a href="/Malathi_S_Resume.pdf" download="Malathi_S_Resume.pdf">
                       <FaFileDownload />
                         Download My Resume
                   </a>


                </div>

            </div>

        </section>
    );
}

export default Contact;
