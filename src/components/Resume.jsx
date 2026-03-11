import React from 'react';
import { Download, FileText } from 'lucide-react';
import './Resume.css';

const Resume = () => {
    return (
        <section id="resume" className="resume section-padding">
            <div className="section-title-container">
                <h2 className="section-title">Resume</h2>
                <div className="title-underline"></div>
            </div>

            <div className="resume-container glass">
                <div className="resume-content">
                    <div className="resume-icon gradient-text">
                        <FileText size={80} />
                    </div>
                    <h3 className="resume-heading">Ready to collaborate?</h3>
                    <p className="resume-text">
                        Download my full resume to see my detailed academic background,
                        technical projects, and professional certifications.
                    </p>
                    <a href="/resume.html" target="_blank" className="btn primary-btn resume-download-btn">
                        <FileText size={20} />
                        <span>View / Print Resume</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Resume;
