import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpeg';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero section-padding">
            <div className="hero-content">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="hero-greeting"
                >
                    Hi, my name is
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="hero-name"
                >
                    DUTTALURI KARIMULLA.
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="hero-title gradient-text"
                >
                    B.TECH 2ND YEAR CSE | KALASALINGAM UNIVERSITY
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="hero-tagline"
                >
                    Passionate about building innovative software and sustainable technology solutions.
                    I specialize in Java development, database management, and creating modern web experiences.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="hero-actions"
                >
                    <a href="#projects" className="btn primary-btn">View Projects</a>
                    <a href="#contact" className="btn secondary-btn">Contact Me</a>
                </motion.div>
            </div>

            <div className="hero-visual">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="profile-container"
                >
                    <div className="profile-glow"></div>
                    <img src={profileImg} alt="DUTTALURI KARIMULLA" className="profile-img" />
                    <div className="profile-frame"></div>
                </motion.div>

                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="floating-elements">
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            className={`element element-${i}`}
                            animate={{
                                y: [0, -20, 0],
                                rotate: [0, 10, 0],
                            }}
                            transition={{
                                duration: 5 + i,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
