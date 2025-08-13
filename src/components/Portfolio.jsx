

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from "../styles/Portfolio.module.css";
import { FiFilter, FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const projects = [
    {
      id: 1,
      title: "Luxe Fashion Platform",
      category: "Web Design",
      description: "Premium e-commerce experience for high-end fashion brands with AR try-on features",
      tags: ["React", "Three.js", "Node.js", "MongoDB"],
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      id: 2,
      title: "Financial Dashboard",
      category: "Web App",
      description: "Real-time analytics dashboard for investment portfolios with custom data visualization",
      tags: ["React", "D3.js", "Python", "AWS"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      id: 3,
      title: "Architecture Studio",
      category: "Web Design",
      description: "Portfolio website for award-winning architecture firm with 3D project showcases",
      tags: ["WebGL", "GSAP", "React", "Contentful"],
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      id: 4,
      title: "Health & Wellness App",
      category: "Mobile",
      description: "AI-powered personal wellness coach with habit tracking and progress analytics",
      tags: ["React Native", "Firebase", "TensorFlow", "Node.js"],
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      id: 5,
      title: "Restaurant Management",
      category: "Web App",
      description: "Complete POS and inventory management system for high-volume restaurants",
      tags: ["React", "GraphQL", "PostgreSQL", "Docker"],
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      id: 6,
      title: "Travel Experience",
      category: "Web Design",
      description: "Immersive travel booking platform with interactive destination exploration",
      tags: ["Next.js", "Mapbox", "Tailwind", "Stripe"],
      image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    }
  ];

  const categories = ['All', 'Web Design', 'Web App', 'Mobile'];
  
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className={styles.PortfolioPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroTitle}
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroSubtitle}
          >
            A curated selection of our finest work, showcasing innovation and craftsmanship
          </motion.p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className={styles.portfolioSection}>
        <div className={styles.portfolioHeader}>
          <div className={styles.filterControls}>
            <FiFilter className={styles.filterIcon} />
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.filterButton} ${activeFilter === category ? styles.active : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.portfolioGrid}>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className={styles.portfolioItem}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              layout
            >
              <div className={styles.itemImageContainer}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className={styles.itemImage}
                />
                <div className={styles.imageOverlay} />
              </div>
              
              <div className={styles.itemContent}>
                <span className={styles.itemCategory}>{project.category}</span>
                <h3 className={styles.itemTitle}>{project.title}</h3>
                <p className={styles.itemDescription}>{project.description}</p>
                
                <div className={styles.itemFooter}>
                  <div className={styles.itemTags}>
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                  
                  <div className={styles.itemLinks}>
                    <a href={project.liveUrl} className={styles.itemLink}>
                      <FiExternalLink />
                    </a>
                    <a href={project.codeUrl} className={styles.itemLink}>
                      <FiGithub />
                    </a>
                    <Link to={`/portfolio/${project.id}`} className={styles.detailsLink}>
                      Details <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to start your project?</h2>
          <p className={styles.ctaText}>
            Let's create something extraordinary together. Get in touch to discuss your vision.
          </p>
          <Link to="/contact" className={styles.ctaButton}>
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;