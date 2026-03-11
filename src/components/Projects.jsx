import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Solar Energy / Sustainable Development',
            desc: 'An innovative project focused on analyzing and optimizing solar energy systems for sustainable urban development.',
            tags: ['Environmental Tech', 'Data Analysis', 'Sustainability'],
            github: '#',
            link: '#'
        },
        {
            title: 'Retail Database Management System',
            desc: 'A comprehensive DBMS for retail operations, handling inventory, sales, and employee data with optimized SQL queries.',
            tags: ['Java', 'SQL', 'Database Design'],
            github: '#',
            link: '#'
        },
        {
            title: 'Discount Combination Generator',
            desc: 'Algorithmic solution to calculate the best possible shopping discount combinations to maximize customer savings.',
            tags: ['Java', 'Algorithms', 'Logic'],
            github: '#',
            link: '#'
        },
        {
            title: 'Academic Projects Portal',
            desc: 'A collection of various academic projects ranging from small utilities to full-scale applications.',
            tags: ['Academic', 'Versatile', 'Development'],
            github: '#',
            link: '#'
        }
    ];

    return (
        <section id="projects" className="projects section-padding">
            <div className="section-title-container">
                <h2 className="section-title">My Projects</h2>
                <div className="title-underline"></div>
            </div>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div key={index} className="project-card glass">
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.desc}</p>
                            <div className="project-tags">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="tag">{tag}</span>
                                ))}
                            </div>
                            <div className="project-links">
                                <a href={project.github} className="project-link-icon" title="View Code">
                                    <Github size={20} />
                                </a>
                                <a href={project.link} className="project-link-icon" title="Live Demo">
                                    <ExternalLink size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
