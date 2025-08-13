

import React from 'react';
import { motion } from 'framer-motion';
import { FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';
import styles from '../styles/TeamMember.module.css';

const TeamMember = ({ member, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true, margin: "-50px" }}
      className={styles.teamMember}
    >
      <div className={styles.memberMedia}>
        <div className={styles.imageContainer}>
          <img 
            src={member.image} 
            alt={member.name} 
            className={styles.memberImage}
          />
          <div className={styles.imageOverlay}></div>
        </div>
        
        <div className={styles.socialLinks}>
          {member.social.linkedin && (
            <a href={member.social.linkedin} className={styles.socialLink} target="_blank" rel="noopener noreferrer">
              <FiLinkedin />
            </a>
          )}
          {member.social.twitter && (
            <a href={member.social.twitter} className={styles.socialLink} target="_blank" rel="noopener noreferrer">
              <FiTwitter />
            </a>
          )}
          {member.social.github && (
            <a href={member.social.github} className={styles.socialLink} target="_blank" rel="noopener noreferrer">
              <FiGithub />
            </a>
          )}
        </div>
      </div>
      
      <div className={styles.memberInfo}>
        <h3 className={styles.memberName}>{member.name}</h3>
        <p className={styles.memberRole}>{member.role}</p>
        <p className={styles.memberExpertise}>{member.expertise}</p>
        <p className={styles.memberBio}>{member.bio}</p>
      </div>
    </motion.div>
  );
};

export default TeamMember;