import React, { useState } from 'react';
import styles from "../styles/Newsletter.module.css";
import { FiMail, FiCheck, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); 
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      setStatus('error');
      return;
    }

  
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setError('Subscription failed. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section className={styles.newsletterSection}>
      <div className={styles.newsletterContainer}>
        <motion.div 
          className={styles.newsletterContent}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className={styles.textContent}>
            <FiMail className={styles.mailIcon} />
            <h2 className={styles.title}>Stay Updated</h2>
            <p className={styles.subtitle}>
              Join our exclusive newsletter for premium insights, early access, and special offers.
            </p>
          </div>

          {status === 'success' ? (
            <motion.div
              className={styles.successMessage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <FiCheck className={styles.successIcon} />
              <span>Thank you for subscribing!</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.newsletterForm}>
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className={styles.emailInput}
                  disabled={status === 'submitting'}
                  required
                />
                <button 
                  type="submit" 
                  className={styles.submitButton}
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    'Sending...'
                  ) : (
                    <>
                      Subscribe <FiArrowRight className={styles.arrowIcon} />
                    </>
                  )}
                </button>
              </div>
              {error && <p className={styles.errorMessage}>{error}</p>}
            </form>
          )}

          <p className={styles.privacyText}>
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>

        <div className={styles.decorationCircle}></div>
        <div className={styles.decorationLine}></div>
      </div>
    </section>
  );
};

export default Newsletter;