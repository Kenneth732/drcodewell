import React, { useState } from 'react';
import styles from "../styles/JoinUs.module.css";
import { FiBriefcase, FiDollarSign, FiUsers, FiClock, FiMapPin, FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';
import { motion } from 'framer-motion';

const JoinUs = () => {
  const [activeTab, setActiveTab] = useState('benefits');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    message: '',
    resume: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      resume: e.target.files[0]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic here
    console.log('Form submitted:', formData);
  };

  const positions = [
    {
      title: "Senior React Developer",
      type: "Full-time",
      location: "Remote",
      department: "Engineering",
      description: "Lead complex React projects and mentor junior developers in our growing team."
    },
    {
      title: "UX/UI Designer",
      type: "Full-time",
      location: "New York",
      department: "Design",
      description: "Create stunning interfaces for our premium client portfolio."
    },
    {
      title: "DevOps Engineer",
      type: "Contract",
      location: "Remote",
      department: "Engineering",
      description: "Optimize our cloud infrastructure and CI/CD pipelines."
    },
    {
      title: "Digital Marketing Specialist",
      type: "Full-time",
      location: "San Francisco",
      department: "Marketing",
      description: "Develop and execute high-impact digital marketing strategies."
    }
  ];

  const benefits = [
    {
      icon: <FiBriefcase />,
      title: "Challenging Projects",
      description: "Work with Fortune 500 clients on cutting-edge digital products"
    },
    {
      icon: <FiDollarSign />,
      title: "Competitive Compensation",
      description: "Top-tier salaries and performance bonuses"
    },
    {
      icon: <FiUsers />,
      title: "World-Class Team",
      description: "Collaborate with industry leaders and experts"
    },
    {
      icon: <FiClock />,
      title: "Flexible Schedule",
      description: "Remote options and flexible working hours"
    },
    {
      icon: <FiMapPin />,
      title: "Global Opportunities",
      description: "Work from our offices worldwide or remotely"
    }
  ];

  return (
    <div className={styles.JoinUsPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroTitle}
          >
            Join Our Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroSubtitle}
          >
            Build the future with a team that values excellence and innovation
          </motion.p>
        </div>
      </section>

      <div className={styles.tabsContainer}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tabButton} ${activeTab === 'benefits' ? styles.active : ''}`}
            onClick={() => setActiveTab('benefits')}
          >
            Why Join Us
          </button>
          <button
            className={`${styles.tabButton} ${activeTab === 'positions' ? styles.active : ''}`}
            onClick={() => setActiveTab('positions')}
          >
            Open Positions
          </button>
          <button
            className={`${styles.tabButton} ${activeTab === 'apply' ? styles.active : ''}`}
            onClick={() => setActiveTab('apply')}
          >
            How to Apply
          </button>
        </div>
      </div>

      {/* Benefits Section */}
      {activeTab === 'benefits' && (
        <section className={styles.benefitsSection}>
          <div className={styles.sectionContainer}>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={styles.sectionTitle}
            >
              Why You'll Love Working With Us
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={styles.sectionSubtitle}
            >
              We invest in our team's growth and well-being
            </motion.p>

            <div className={styles.benefitsGrid}>
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={styles.benefitCard}
                >
                  <div className={styles.benefitIcon}>
                    {benefit.icon}
                  </div>
                  <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                  <p className={styles.benefitDescription}>{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            <div className={styles.cultureSection}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={styles.cultureContent}
              >
                <h3 className={styles.cultureTitle}>Our Culture</h3>
                <p className={styles.cultureText}>
                  We foster an environment of collaboration, continuous learning, and professional growth. 
                  Our team members enjoy autonomy with responsibility, working on projects that challenge 
                  and inspire them.
                </p>
                <p className={styles.cultureText}>
                  We celebrate diversity and believe that different perspectives lead to better solutions. 
                  Our flat hierarchy ensures everyone's voice is heard and valued.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={styles.cultureImage}
              />
            </div>
          </div>
        </section>
      )}

      {/* Positions Section */}
      {activeTab === 'positions' && (
        <section className={styles.positionsSection}>
          <div className={styles.sectionContainer}>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={styles.sectionTitle}
            >
              Current Openings
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={styles.sectionSubtitle}
            >
              Join our team of industry leaders and innovators
            </motion.p>

            <div className={styles.positionsList}>
              {positions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={styles.positionCard}
                >
                  <div className={styles.positionHeader}>
                    <h3 className={styles.positionTitle}>{position.title}</h3>
                    <div className={styles.positionMeta}>
                      <span className={styles.positionType}>{position.type}</span>
                      <span className={styles.positionLocation}>{position.location}</span>
                      <span className={styles.positionDepartment}>{position.department}</span>
                    </div>
                  </div>
                  <p className={styles.positionDescription}>{position.description}</p>
                  <button 
                    className={styles.positionButton}
                    onClick={() => setActiveTab('apply')}
                  >
                    Apply Now
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Apply Section */}
      {activeTab === 'apply' && (
        <section className={styles.applySection}>
          <div className={styles.sectionContainer}>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={styles.sectionTitle}
            >
              Apply Now
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={styles.sectionSubtitle}
            >
              Start your journey with us today
            </motion.p>

            <div className={styles.applyContent}>
              <motion.form
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className={styles.applyForm}
              >
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.formInput}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.formInput}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="position" className={styles.formLabel}>Position</label>
                  <input
                    type="text"
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    className={styles.formInput}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>Cover Letter</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={styles.formTextarea}
                    rows="5"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="resume" className={styles.formLabel}>Resume/CV</label>
                  <input
                    type="file"
                    id="resume"
                    name="resume"
                    onChange={handleFileChange}
                    className={styles.formFile}
                    accept=".pdf,.doc,.docx"
                    required
                  />
                </div>

                <button type="submit" className={styles.submitButton}>
                  Submit Application
                </button>
              </motion.form>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={styles.applyInfo}
              >
                <h3 className={styles.infoTitle}>Application Process</h3>
                <div className={styles.processSteps}>
                  <div className={styles.processStep}>
                    <div className={styles.stepNumber}>1</div>
                    <div className={styles.stepContent}>
                      <h4>Initial Review</h4>
                      <p>Our team reviews your application materials</p>
                    </div>
                  </div>
                  <div className={styles.processStep}>
                    <div className={styles.stepNumber}>2</div>
                    <div className={styles.stepContent}>
                      <h4>Screening Call</h4>
                      <p>30-minute call with our HR team</p>
                    </div>
                  </div>
                  <div className={styles.processStep}>
                    <div className={styles.stepNumber}>3</div>
                    <div className={styles.stepContent}>
                      <h4>Technical Assessment</h4>
                      <p>Role-specific skills evaluation</p>
                    </div>
                  </div>
                  <div className={styles.processStep}>
                    <div className={styles.stepNumber}>4</div>
                    <div className={styles.stepContent}>
                      <h4>Final Interview</h4>
                      <p>Meeting with team leads and executives</p>
                    </div>
                  </div>
                  <div className={styles.processStep}>
                    <div className={styles.stepNumber}>5</div>
                    <div className={styles.stepContent}>
                      <h4>Offer</h4>
                      <p>Welcome to the team!</p>
                    </div>
                  </div>
                </div>

                <div className={styles.contactInfo}>
                  <h3 className={styles.infoTitle}>Have Questions?</h3>
                  <div className={styles.contactItem}>
                    <FiMail className={styles.contactIcon} />
                    <span>careers@drcodewell.com</span>
                  </div>
                  <div className={styles.contactItem}>
                    <FiLinkedin className={styles.contactIcon} />
                    <span>linkedin.com/company/drcodewell</span>
                  </div>
                  <div className={styles.contactItem}>
                    <FiGithub className={styles.contactIcon} />
                    <span>github.com/drcodewell</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default JoinUs;