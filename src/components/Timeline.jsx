

import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';
import styles from '../styles/Timeline.module.css';

const Timeline = ({ events }) => {
  return (
    <div className={styles.timelineContainer}>
      <div className={styles.timelineLine}></div>
      
      {events.map((event, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15 }}
          viewport={{ once: true, margin: "-50px" }}
          className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
        >
          <div className={styles.timelineContent}>
            {event.milestone && (
              <div className={styles.milestoneMarker}></div>
            )}
            <div className={styles.eventYear}>
              <FiCalendar className={styles.yearIcon} />
              <span>{event.year}</span>
            </div>
            <h3 className={styles.eventTitle}>{event.title}</h3>
            <p className={styles.eventDescription}>{event.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline


