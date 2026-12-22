import React from "react";
import "./App.css";

function App() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio using React.",
      link: "#contact"
    },
    {
      title: "Student Management",
      description: "A college Managment System Helps Faculty to co-ordinate with students, Keep track of their Attendance and look at their Overall Performance.",
      link: "#contact"
    },
    {
      title: "Weather Application",
      description: "An Application Built in order to avoid accidengts due to drowsiness it helps in sensing if a person is feeling drowsy and and alarms them. If the maximum alarm count is reached it gives us Beep Sound to take a side and wash up.",
      link: "#contact"
    }
  ];

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>My Portfolio</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section id="home" className="home">
        <h1>Hi, I'm Shiva Kumar</h1>
        <p>Backend Developer | CSE-AIML Student</p>
        <a href="https://github.com/shivakumarvallamdasu-rgb?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub  </a>
          | 
        <a href="https://www.linkedin.com/in/vallamdasu-shiva-kumar-b32272382/" target="_blank" rel="noopener noreferrer">  LinkedIn</a>
          | <a href="25011cseai0361@aiml.suh.edu.in" target="_blank" rel="noopener noreferrer"> Email</a>
      
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Hello! I am a Computer Science Engineering student passionate about web development ,Machine Learning and programming. I enjoy creating websites and learning new technologies. My goal is to become a successful Full-Stack Developer and develop innovative applications. I intested to learn the Machine Learning and it's applications.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>My Skills</h2>
        <p>HTML | CSS | JavaScript | React JS | Python | Java</p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="project-container">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} className="btn">
                View Project
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you for contacting me!");
        }}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required />
          <button type="submit">Send Message</button>
        </form>
      </section>

      <footer>
        <p>© 2026 My Portfolio | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
