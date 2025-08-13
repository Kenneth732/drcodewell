
import React, { useState } from 'react';
import styles from "../styles/Contact.module.css";
import { FiMapPin, FiPhone, FiMail, FiSend, FiCheck, FiArrowRight } from 'react-icons/fi';
import { FaLinkedinIn, FaTwitter, FaDribbble, FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle', 'submitting', 'success', 'error'
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields');
      setStatus('error');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address');
      setStatus('error');
      return;
    }

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setError('Submission failed. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className={styles.ContactPage}>
      {/* Contact Section */}
      <section className={styles.contactSection}>
        <div className={styles.contactContainer}>
          <motion.div 
            className={styles.contactContent}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className={styles.contactInfo}>
              <h2 className={styles.sectionTitle}>Get in Touch</h2>
              <p className={styles.sectionSubtitle}>
                Have a project in mind or want to discuss potential opportunities? Reach out—we'd love to hear from you.
              </p>

              <div className={styles.infoCards}>
                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <FiMapPin />
                  </div>
                  <div className={styles.infoText}>
                    <h3>Location</h3>
                    <p>San Francisco, CA</p>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <FiPhone />
                  </div>
                  <div className={styles.infoText}>
                    <h3>Phone</h3>
                    <p>+254 (742) 164-615</p>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <FiMail />
                  </div>
                  <div className={styles.infoText}>
                    <h3>Email</h3>
                    <p>kennnethmburu21@.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.contactForm}>
              {status === 'success' ? (
                <motion.div
                  className={styles.successMessage}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <FiCheck className={styles.successIcon} />
                  <div>
                    <h3>Thank You!</h3>
                    <p>Your message has been sent successfully.</p>
                  </div>
                </motion.div>
              ) : (
                <>
                  <h3 className={styles.formTitle}>Send Us a Message</h3>
                  <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className={styles.formInput}
                        disabled={status === 'submitting'}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your Email"
                        className={styles.formInput}
                        disabled={status === 'submitting'}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Your Message"
                        className={styles.formTextarea}
                        rows="5"
                        disabled={status === 'submitting'}
                        required
                      ></textarea>
                    </div>
                    {error && <p className={styles.errorMessage}>{error}</p>}
                    <button 
                      type="submit" 
                      className={styles.submitButton}
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        'Sending...'
                      ) : (
                        <>
                          Send Message <FiSend className={styles.sendIcon} />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerContent}>
            <div className={styles.footerBrand}>
              <h2 className={styles.footerLogo}>Dr.Codewell</h2>
              <p className={styles.footerTagline}>Crafting premium digital experiences</p>
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href="#" className={styles.socialLink} aria-label="Twitter">
                  <FaTwitter />
                </a>
                <a href="#" className={styles.socialLink} aria-label="Dribbble">
                  <FaDribbble />
                </a>
                <a href="#" className={styles.socialLink} aria-label="GitHub">
                  <FaGithub />
                </a>
              </div>
            </div>

            <div className={styles.footerLinks}>
              <div className={styles.linksColumn}>
                <h3 className={styles.linksTitle}>Explore</h3>
                <ul className={styles.linksList}>
                  <li><a href="#">Home</a></li>
                  <li><a href="#">Portfolio</a></li>
                  <li><a href="#">Services</a></li>
                  <li><a href="#">About</a></li>
                </ul>
              </div>

              <div className={styles.linksColumn}>
                <h3 className={styles.linksTitle}>Services</h3>
                <ul className={styles.linksList}>
                  <li><a href="#">Web Design</a></li>
                  <li><a href="#">Development</a></li>
                  <li><a href="#">UI/UX</a></li>
                  <li><a href="#">Consulting</a></li>
                </ul>
              </div>

              <div className={styles.linksColumn}>
                <h3 className={styles.linksTitle}>Legal</h3>
                <ul className={styles.linksList}>
                  <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Terms of Service</a></li>
                  <li><a href="#">Cookie Policy</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.copyright}>© {new Date().getFullYear()} Dr.Codewell. All rights reserved.</p>
            <div className={styles.legalLinks}>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;