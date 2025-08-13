import React from 'react';
import styles from "../styles/AboutPage.module.css";
import { FiAward, FiUsers, FiCode, FiLayers } from 'react-icons/fi';
import { MdOutlineDesignServices, MdOutlineSecurity } from 'react-icons/md';
import { RiCustomerService2Line } from 'react-icons/ri';

const AboutPage = () => {
  return (
    <div className={styles.AboutPage}>
      <section className={styles.aboutHero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Crafting Digital Excellence</h1>
          <p className={styles.heroSubtitle}>
            With a decade of experience transforming ideas into exceptional digital experiences, 
            we combine technical expertise with creative vision to deliver results that matter.
          </p>
        </div>
      </section>

      <section className={styles.statsSection}>
        <div className={styles.statsContainer}>
          <div className={styles.statCard}>
            <h2 className={styles.statNumber}>500+</h2>
            <div className={styles.statContent}>
              <FiCode className={styles.statIcon} />
              <h3 className={styles.statTitle}>React Components</h3>
              <p className={styles.statDescription}>
                Beautifully crafted, performant UI elements built with React
              </p>
            </div>
          </div>

          <div className={styles.statCard}>
            <h2 className={styles.statNumber}>100+</h2>
            <div className={styles.statContent}>
              <FiUsers className={styles.statIcon} />
              <h3 className={styles.statTitle}>Satisfied Clients</h3>
              <p className={styles.statDescription}>
                Global clients who trust us with their digital transformation
              </p>
            </div>
          </div>

          <div className={styles.statCard}>
            <h2 className={styles.statNumber}>41+</h2>
            <div className={styles.statContent}>
              <FiLayers className={styles.statIcon} />
              <h3 className={styles.statTitle}>Premium Templates</h3>
              <p className={styles.statDescription}>
                Carefully designed page templates for every business need
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.expertiseSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Core Expertise</h2>
          <p className={styles.sectionSubtitle}>
            The pillars that define our approach to digital excellence
          </p>
        </div>

        <div className={styles.expertiseGrid}>
          <div className={styles.expertiseCard}>
            <div className={styles.cardIcon}>
              <MdOutlineDesignServices />
            </div>
            <h3 className={styles.cardTitle}>UI/UX Design</h3>
            <p className={styles.cardText}>
              Human-centered design that balances aesthetics with intuitive functionality, 
              creating experiences users love.
            </p>
          </div>

          <div className={styles.expertiseCard}>
            <div className={styles.cardIcon}>
              <FiCode />
            </div>
            <h3 className={styles.cardTitle}>Frontend Development</h3>
            <p className={styles.cardText}>
              Pixel-perfect implementation using React, Next.js and modern CSS 
              for flawless performance.
            </p>
          </div>

          <div className={styles.expertiseCard}>
            <div className={styles.cardIcon}>
              <MdOutlineSecurity />
            </div>
            <h3 className={styles.cardTitle}>Security Focus</h3>
            <p className={styles.cardText}>
              Enterprise-grade security practices built into every layer of 
              our development process.
            </p>
          </div>

          <div className={styles.expertiseCard}>
            <div className={styles.cardIcon}>
              <RiCustomerService2Line />
            </div>
            <h3 className={styles.cardTitle}>Ongoing Support</h3>
            <p className={styles.cardText}>
              Dedicated support and maintenance to keep your digital products 
              performing at their peak.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.teamSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Philosophy</h2>
          <p className={styles.sectionSubtitle}>
            The principles that guide our work and relationships
          </p>
        </div>

        <div className={styles.philosophyGrid}>
          <div className={styles.philosophyCard}>
            <div className={styles.philosophyNumber}>01</div>
            <h3 className={styles.philosophyTitle}>Quality Over Quantity</h3>
            <p className={styles.philosophyText}>
              We believe in doing fewer projects but doing them exceptionally well, 
              with attention to every detail.
            </p>
          </div>

          <div className={styles.philosophyCard}>
            <div className={styles.philosophyNumber}>02</div>
            <h3 className={styles.philosophyTitle}>Transparent Processes</h3>
            <p className={styles.philosophyText}>
              Clear communication and visible workflows ensure you're always 
              informed and in control.
            </p>
          </div>

          <div className={styles.philosophyCard}>
            <div className={styles.philosophyNumber}>03</div>
            <h3 className={styles.philosophyTitle}>Continuous Innovation</h3>
            <p className={styles.philosophyText}>
              We stay at the forefront of technology to deliver solutions that 
              stand the test of time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;