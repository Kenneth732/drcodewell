import React from 'react';
import styles from "../styles/Projects.module.css";
import { FiExternalLink, FiGithub, FiFilter } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: "Design Blocks",
      description: "A curated collection of 45 modular page sections that combine seamlessly for any layout",
      tags: ["React", "Framer Motion", "Tailwind"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Luxe Dashboard",
      description: "Premium admin dashboard with data visualization and customizable components",
      tags: ["React", "D3.js", "Styled Components"],
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "E-Commerce Suite",
      description: "Complete online store solution with product configurator and AR preview",
      tags: ["Next.js", "Three.js", "Stripe"],
      image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Portfolio System",
      description: "Elegant portfolio builder for creatives with CMS integration",
      tags: ["Gatsby", "GraphQL", "Contentful"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "UI Component Library",
      description: "Comprehensive design system with 100+ accessible components",
      tags: ["Storybook", "TypeScript", "Sass"],
      image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Interactive WebGL Experience",
      description: "Immersive 3D website with smooth transitions and animations",
      tags: ["WebGL", "GSAP", "React Three Fiber"],
      image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      liveUrl: "#",
      codeUrl: "#"
    }
  ];

  const categories = [
    { name: "All", count: 12 },
    { name: "Web Design", count: 5 },
    { name: "Mobile Apps", count: 3 },
    { name: "E-Commerce", count: 2 },
    { name: "Dashboards", count: 2 }
  ];

  return (
    <div className={styles.ProjectsPage}>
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
            Carefully crafted digital experiences that blend innovative technology with elegant design
          </motion.p>
        </div>
      </section>

      <section className={styles.projectsSection}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <FiFilter className={styles.filterIcon} />
            <h3 className={styles.sidebarTitle}>Filter Projects</h3>
          </div>
          
          <ul className={styles.categoryList}>
            {categories.map((category, index) => (
              <motion.li 
                key={index}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={styles.categoryItem}
              >
                <button className={styles.categoryButton}>
                  <span className={styles.categoryName}>{category.name}</span>
                  <span className={styles.categoryCount}>{category.count}</span>
                </button>
              </motion.li>
            ))}
          </ul>

          <div className={styles.sidebarFooter}>
            <h4 className={styles.sidebarSubtitle}>Project Stats</h4>
            <div className={styles.statsItem}>
              <span>Completed</span>
              <span>42</span>
            </div>
            <div className={styles.statsItem}>
              <span>Ongoing</span>
              <span>3</span>
            </div>
            <div className={styles.statsItem}>
              <span>Satisfaction</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.contentHeader}>
            <h2 className={styles.sectionTitle}>Featured Work</h2>
            <p className={styles.sectionSubtitle}>
              A selection of our most impactful projects
            </p>
          </div>

          <div className={styles.projectsGrid}>
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className={styles.cardImageContainer}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className={styles.cardImage}
                  />
                  <div className={styles.imageOverlay}></div>
                </div>
                
                <div className={styles.cardContent}>
                  <div className={styles.cardHeader}>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <div className={styles.cardLinks}>
                      <a href={project.liveUrl} className={styles.cardLink}>
                        <FiExternalLink />
                      </a>
                      <a href={project.codeUrl} className={styles.cardLink}>
                        <FiGithub />
                      </a>
                    </div>
                  </div>
                  
                  <p className={styles.cardDescription}>{project.description}</p>
                  
                  <div className={styles.cardTags}>
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to start your project?</h2>
          <p className={styles.ctaText}>
            Let's create something extraordinary together. Get in touch to discuss your vision.
          </p>
          <button className={styles.ctaButton}>
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default Projects;