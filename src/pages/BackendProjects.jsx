import React from 'react';
import styles from "../styles/BackendProjects.module.css";
import { FiServer, FiDatabase, FiCloud, FiCode, FiExternalLink } from 'react-icons/fi';
import { motion } from 'framer-motion';

const BackendProjects = () => {
  const projects = [
    {
      title: "Microservices Architecture",
      description: "Scalable e-commerce platform built with 12 microservices handling 50k RPM with 99.99% uptime",
      tags: ["Kubernetes", "Node.js", "gRPC", "Redis"],
      metrics: [
        { name: "Throughput", value: "50k RPM" },
        { name: "Latency", value: "<50ms" },
        { name: "Uptime", value: "99.99%" }
      ],
      icon: <FiServer />
    },
    {
      title: "Real-time Analytics Engine",
      description: "High-performance analytics processing 2M events/sec with sub-second latency for financial data",
      tags: ["Kafka", "Flink", "TimescaleDB", "Go"],
      metrics: [
        { name: "Events/sec", value: "2M" },
        { name: "Latency", value: "200ms" },
        { name: "Storage", value: "50TB" }
      ],
      icon: <FiDatabase />
    },
    {
      title: "Serverless API Platform",
      description: "Fully managed API gateway handling authentication, rate limiting and transformations",
      tags: ["AWS Lambda", "API Gateway", "JWT", "Terraform"],
      metrics: [
        { name: "Requests", value: "100M/mo" },
        { name: "Scale", value: "0-to-1k" },
        { name: "Cost", value: "$0.03/1k" }
      ],
      icon: <FiCloud />
    },
    {
      title: "Distributed Task Queue",
      description: "Reliable job processing system with exactly-once delivery semantics and dead letter queues",
      tags: ["RabbitMQ", "Celery", "PostgreSQL", "Prometheus"],
      metrics: [
        { name: "Jobs/day", value: "15M" },
        { name: "Failures", value: "<0.001%" },
        { name: "Recovery", value: "<1min" }
      ],
      icon: <FiCode />
    }
  ];

  const categories = [
    { name: "All", count: 8 },
    { name: "Microservices", count: 3 },
    { name: "Data Pipelines", count: 2 },
    { name: "Serverless", count: 1 },
    { name: "Distributed Systems", count: 2 }
  ];

  return (
    <div className={styles.BackendProjectsPage}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroTitle}
          >
            Backend Engineering
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroSubtitle}
          >
            Scalable, resilient architectures powering exceptional digital experiences
          </motion.p>
        </div>
      </section>

      <section className={styles.projectsSection}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <FiServer className={styles.filterIcon} />
            <h3 className={styles.sidebarTitle}>Architecture Types</h3>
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
            <h4 className={styles.sidebarSubtitle}>System Metrics</h4>
            <div className={styles.statsItem}>
              <span>Total Services</span>
              <span>42</span>
            </div>
            <div className={styles.statsItem}>
              <span>Peak Load</span>
              <span>250k RPM</span>
            </div>
            <div className={styles.statsItem}>
              <span>Avg Latency</span>
              <span>68ms</span>
            </div>
          </div>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.contentHeader}>
            <h2 className={styles.sectionTitle}>Architecture Portfolio</h2>
            <p className={styles.sectionSubtitle}>
              Engineered systems delivering performance at scale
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
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>
                    {project.icon}
                  </div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <a href="#" className={styles.cardLink}>
                    <FiExternalLink />
                  </a>
                </div>
                
                <p className={styles.cardDescription}>{project.description}</p>
                
                <div className={styles.metricsGrid}>
                  {project.metrics.map((metric, i) => (
                    <div key={i} className={styles.metricItem}>
                      <span className={styles.metricName}>{metric.name}</span>
                      <span className={styles.metricValue}>{metric.value}</span>
                    </div>
                  ))}
                </div>
                
                <div className={styles.cardTags}>
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Need Robust Backend Solutions?</h2>
          <p className={styles.ctaText}>
            Let's architect systems that scale with your business needs.
          </p>
          <button className={styles.ctaButton}>
            Discuss Your Project
          </button>
        </div>
      </section>
    </div>
  );
};

export default BackendProjects;