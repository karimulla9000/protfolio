import React from 'react';
import {
    Code2,
    Database,
    Github,
    Terminal,
    Globe,
    Layers,
    Cpu,
    GitBranch
} from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const skills = [
        { name: 'Java', icon: <Terminal size={40} />, desc: 'Backend Logic & Architecture' },
        { name: 'SQL', icon: <Database size={40} />, desc: 'Complex Queries & DB Design' },
        { name: 'HTML5', icon: <Globe size={40} />, desc: 'Semantic Web Structure' },
        { name: 'CSS3', icon: <Layers size={40} />, desc: 'Modern Styling & Layouts' },
        { name: 'JavaScript', icon: <Code2 size={40} />, desc: 'Dynamic Interactivity' },
        { name: 'Database Management', icon: <Cpu size={40} />, desc: 'Performance Optimization' },
        { name: 'Git & GitHub', icon: <GitBranch size={40} />, desc: 'Version Control & Collaboration' },
    ];

    return (
        <section id="skills" className="skills section-padding">
            <div className="section-title-container">
                <h2 className="section-title">Technical Skills</h2>
                <div className="title-underline"></div>
            </div>

            <div className="skills-grid">
                {skills.map((skill, index) => (
                    <div key={index} className="skill-card glass">
                        <div className="skill-icon gradient-text">{skill.icon}</div>
                        <h3 className="skill-name">{skill.name}</h3>
                        <p className="skill-desc">{skill.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
