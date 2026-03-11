import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about section-padding">
            <div className="section-title-container">
                <h2 className="section-title">About Me</h2>
                <div className="title-underline"></div>
            </div>

            <div className="about-grid">
                <div className="about-text glass">
                    <p>
                        I am a dedicated <strong>Computer Science Student</strong> (B.Tech 2nd Year) at <strong>Kalasalingam University</strong> with a strong passion for building innovative software solutions that address real-world challenges. My journey in technology is driven by a curiosity for how systems work and a desire to contribute to <strong>sustainable development</strong> through technology.
                    </p>
                    <p>
                        With a solid foundation in <strong>Java</strong> and <strong>Database Management</strong>, I enjoy architectural design and backend logic. I am also a <strong>Web Enthusiast</strong>, constantly exploring modern frontend frameworks and UI/UX principles to create seamless digital experiences.
                    </p>
                    <p>
                        When I'm not coding, I'm often researching sustainable energy projects or exploring the latest trends in retail technology and data analytics.
                    </p>
                </div>

                <div className="about-stats">
                    <div className="stat-card glass">
                        <h3>Problem Solver</h3>
                        <p>Analytical thinking and algorithmic approach.</p>
                    </div>
                    <div className="stat-card glass">
                        <h3>Sustainability</h3>
                        <p>Integrating green tech in digital solutions.</p>
                    </div>
                    <div className="stat-card glass">
                        <h3>Team Player</h3>
                        <p>Collaborative spirit and version control expert.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
