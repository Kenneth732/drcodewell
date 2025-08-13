import React from 'react';
import styles from "../styles/BackendPage.module.css";
import { FiServer, FiDatabase, FiCloud, FiLock, FiCpu, FiCode } from 'react-icons/fi';
import { motion } from 'framer-motion';

const BackendPage = () => {
  const services = [
    {
      icon: <FiServer className={styles.serviceIcon} />,
      title: "API Development",
      description: "RESTful & GraphQL APIs built with Node.js, Django, or Spring Boot for seamless frontend integration",
      tags: ["Node.js", "GraphQL", "REST"]
    },
    {
      icon: <FiDatabase className={styles.serviceIcon} />,
      title: "Database Architecture",
      description: "Optimized database designs with PostgreSQL, MongoDB or Firebase for performance at scale",
      tags: ["PostgreSQL", "MongoDB", "Redis"]
    },
    {
      icon: <FiCloud className={styles.serviceIcon} />,
      title: "Cloud Deployment",
      description: "AWS, GCP & Azure solutions with containerization and serverless architectures",
      tags: ["AWS", "Docker", "Kubernetes"]
    },
    {
      icon: <FiLock className={styles.serviceIcon} />,
      title: "Security Solutions",
      description: "End-to-end encryption, authentication and authorization implementations",
      tags: ["JWT", "OAuth", "SSL"]
    },
    {
      icon: <FiCpu className={styles.serviceIcon} />,
      title: "Microservices",
      description: "Distributed systems designed for scalability and independent deployment",
      tags: ["gRPC", "RabbitMQ", "Kafka"]
    },
    {
      icon: <FiCode className={styles.serviceIcon} />,
      title: "DevOps Automation",
      description: "CI/CD pipelines and infrastructure as code for streamlined workflows",
      tags: ["GitHub Actions", "Terraform", "Ansible"]
    }
  ];

  const caseStudies = [
    {
      title: "E-commerce Platform Scaling",
      description: "Scaled backend to handle 10,000+ concurrent users during peak sales",
      result: "300% performance improvement"
    },
    {
      title: "Financial Data Processing",
      description: "Built real-time transaction processing system for fintech startup",
      result: "99.99% uptime achieved"
    },
    {
      title: "Healthcare API Integration",
      description: "Integrated multiple EHR systems with custom middleware solution",
      result: "Reduced data latency by 80%"
    }
  ];

  return (
    <div className={styles.BackendPage}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroTitle}
          >
            Backend Engineering Excellence
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroSubtitle}
          >
            Robust, scalable backend solutions powering your digital experiences
          </motion.p>
        </div>
      </section>

      <section className={styles.servicesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Core Services</h2>
          <p className={styles.sectionSubtitle}>
            Comprehensive backend solutions tailored to your technical requirements
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className={styles.serviceCard}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className={styles.serviceIconContainer}>
                {service.icon}
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
              <div className={styles.serviceTags}>
                {service.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className={styles.performanceSection}>
        <div className={styles.performanceContent}>
          <div className={styles.performanceText}>
            <h2 className={styles.performanceTitle}>Performance Metrics</h2>
            <p className={styles.performanceSubtitle}>
              Our backend solutions deliver measurable results
            </p>
            
            <div className={styles.metricsGrid}>
              <div className={styles.metricItem}>
                <h3 className={styles.metricValue}>99.99%</h3>
                <p className={styles.metricLabel}>Uptime</p>
              </div>
              <div className={styles.metricItem}>
                <h3 className={styles.metricValue}>≤50ms</h3>
                <p className={styles.metricLabel}>API Response</p>
              </div>
              <div className={styles.metricItem}>
                <h3 className={styles.metricValue}>10K+</h3>
                <p className={styles.metricLabel}>RPS Capacity</p>
              </div>
            </div>
          </div>
          
          <div className={styles.performanceImage}>
            <div className={styles.gradientOverlay}></div>
          </div>
        </div>
      </section>

      <section className={styles.caseStudiesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Case Studies</h2>
          <p className={styles.sectionSubtitle}>
            Real-world implementations delivering business value
          </p>
        </div>

        <div className={styles.caseStudiesGrid}>
          {caseStudies.map((study, index) => (
            <motion.div 
              key={index}
              className={styles.caseStudyCard}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h3 className={styles.caseStudyTitle}>{study.title}</h3>
              <p className={styles.caseStudyDescription}>{study.description}</p>
              <div className={styles.caseStudyResult}>
                <span className={styles.resultLabel}>Result:</span>
                <span className={styles.resultValue}>{study.result}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Architect Your Backend?</h2>
          <p className={styles.ctaText}>
            Let's build the robust foundation your application deserves
          </p>
          <button className={styles.ctaButton}>
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default BackendPage;