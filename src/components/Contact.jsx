import React from 'react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact section-padding">
            <div className="section-title-container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="title-underline"></div>
            </div>

            <div className="contact-grid">
                <div className="contact-info">
                    <h3>Let's talk about your next project</h3>
                    <p>
                        I'm currently looking for new opportunities and collaborations.
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="contact-methods">
                        <a href="mailto:karimubi@example.com" className="contact-method glass">
                            <Mail size={24} className="gradient-text" />
                            <span>karimubi@example.com</span>
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-method glass">
                            <Github size={24} className="gradient-text" />
                            <span>github.com/karimubi</span>
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-method glass">
                            <Linkedin size={24} className="gradient-text" />
                            <span>linkedin.com/in/karimubi</span>
                        </a>
                    </div>
                </div>

                <form className="contact-form glass" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="subject">Subject</label>
                        <input type="text" id="subject" placeholder="Project Inquiry" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                    </div>
                    <button type="submit" className="btn primary-btn submit-btn">
                        <span>Send Message</span>
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
