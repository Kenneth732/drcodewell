import React, { useState, useEffect, useRef } from 'react';
import {
  FiMapPin, FiGlobe, FiUsers, FiClock, FiAward, FiLayers, FiCode, FiExternalLink
} from 'react-icons/fi';
import { FaConnectdevelop, FaHandshake } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import * as d3 from 'd3';
import styles from "../styles/About.module.css";
import TeamMember from '../components/TeamMember';
import Timeline from '../components/Timeline';
import kenyaGeoJSON from '../assets/custom.geo.json';

const About = () => {
  const mapContainerRef = useRef(null);
  const [activeLocation, setActiveLocation] = useState(locations[0]);
  const [isRotating, setIsRotating] = useState(true);

  useEffect(() => {
    if (mapContainerRef.current && kenyaGeoJSON) {
      drawKenyaMap();
    }
  }, []);

const drawKenyaMap = () => {
  const container = mapContainerRef.current;
  const width = container.clientWidth;
  const height = container.clientHeight;

  d3.select(container).selectAll("*").remove();

  const svg = d3.select(container)
    .append("svg")
    .attr("width", "430%")
    .attr("height", "430%")
    .attr("viewBox", `260 30 ${width} ${height}`);

  const projection = d3.geoMercator()
    .fitSize([width, height], kenyaGeoJSON);

  const path = d3.geoPath().projection(projection);

  const graticule = d3.geoGraticule();
  svg.append("path")
    .datum(graticule)
    .attr("class", styles.graticule)
    .attr("d", path)
    .attr("fill", "none")
    .attr("stroke", "#3b82f6")
    .attr("stroke-width", 0.3)
    .attr("stroke-opacity", 0.5);

  // Draw counties
  svg.selectAll(".county")
    .data(kenyaGeoJSON.features)
    .enter()
    .append("path")
    .attr("class", styles.countyPath)
    .attr("d", path)
    .attr("fill", "#1e40af")
    .attr("stroke", "#3b82f6")
    .attr("stroke-width", 0.5)
    .on("mouseover", function() {
      d3.select(this).attr("fill", "#3b82f6");
    })
    .on("mouseout", function() {
      d3.select(this).attr("fill", "#1e40af");
    });

  // Add subtle animation to the map
  svg.selectAll(".county")
    .transition()
    .duration(1000)
    .attr("fill", "#1e40af")
    .transition()
    .duration(1000)
    .attr("fill", "#2563eb")
    .transition()
    .duration(1000)
    .attr("fill", "#1e40af");
};

  useEffect(() => {
    if (isRotating) {
      const interval = setInterval(() => {
        setActiveLocation(prev => {
          const currentIndex = locations.findIndex(loc => loc.city === prev?.city);
          const nextIndex = (currentIndex + 1) % locations.length;
          return locations[nextIndex];
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isRotating]);

  const handleLocationClick = (location) => {
    setActiveLocation(location);
    setIsRotating(false);
    setTimeout(() => setIsRotating(true), 10000);
  };

  return (
    <div className={styles.AboutPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBackground}></div>
        <div className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={styles.heroText}
          >
            <h1 className={styles.heroTitle}>
              <span className={styles.titleLine}>Redefining Digital</span>
              <span className={styles.titleLine}>Excellence in Kenya</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Where visionary design meets cutting-edge engineering to create transformative digital experiences across Kenya
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className={styles.heroStats}
          >
            <div className={styles.statPill}>
              <span>10+</span> Years in Kenya
            </div>
            <div className={styles.statPill}>
              <span>50+</span> Kenyan Projects
            </div>
            <div className={styles.statPill}>
              <span>98%</span> Client Retention
            </div>
          </motion.div>
        </div>

        <div className={styles.scrollIndicator}>
          <span>Explore Our Story</span>
          <div className={styles.scrollLine}></div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className={styles.philosophySection}>
        <div className={styles.sectionContainer}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className={styles.sectionHeader}
          >
            <span className={styles.sectionLabel}>Our Ethos</span>
            <h2 className={styles.sectionTitle}>The Principles That Guide Us</h2>
          </motion.div>

          <div className={styles.philosophyGrid}>
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={styles.principleCard}
              >
                <div className={styles.principleIcon}>
                  {principle.icon}
                </div>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleText}>{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className={styles.historySection}>
        <div className={styles.sectionContainer}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className={styles.sectionHeader}
          >
            <span className={styles.sectionLabel}>Our Journey</span>
            <h2 className={styles.sectionTitle}>Milestones & Achievements</h2>
          </motion.div>

          <Timeline events={companyTimeline} />
        </div>
      </section>

      {/* Kenya Presence Section */}
      <section className={styles.presenceSection}>
        <div className={styles.sectionContainer}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className={styles.sectionHeader}
          >
            <span className={styles.sectionLabel}>Our Kenyan Footprint</span>
            <h2 className={styles.sectionTitle}>Where We Create Impact in Kenya</h2>
            <p className={styles.sectionSubtitle}>
              Connecting with clients and partners across Kenya's vibrant regions
            </p>
          </motion.div>

          <div className={styles.presenceGrid}>
            <div className={styles.mapVisual}>
              <div className={styles.kenyaMapContainer} ref={mapContainerRef}></div>
              
              <div className={styles.locationPins}>
                {locations.map((loc, index) => (
                  <motion.div
                    key={index}
                    className={`${styles.locationPin} ${activeLocation?.city === loc.city ? styles.active : ''}`}
                    style={{ top: `${loc.top}%`, left: `${loc.left}%` }}
                    onClick={() => handleLocationClick(loc)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <div className={styles.pinBase}></div>
                    <FiMapPin className={styles.pinIcon} />
                    <div className={styles.pinPulse}></div>
                    <motion.div
                      className={styles.pinLabel}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: activeLocation?.city === loc.city ? 1 : 0.7, y: 0 }}
                    >
                      {loc.city}
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className={styles.locationDetails}>
              <AnimatePresence mode="wait">
                {activeLocation ? (
                  <motion.div
                    key={activeLocation.city}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className={styles.locationCard}
                  >
                    <div className={styles.locationHeader}>
                      <h3 className={styles.locationCity}>{activeLocation.city}</h3>
                      <p className={styles.locationCountry}>{activeLocation.country}</p>
                      <div className={styles.locationImage}
                        style={{ backgroundImage: `url(${activeLocation.image || '/images/default-city.jpg'})` }}>
                        <div className={styles.locationOverlay}></div>
                      </div>
                    </div>

                    <div className={styles.locationStats}>
                      <div className={styles.locationStat}>
                        <FiUsers className={styles.statIcon} />
                        <span>{activeLocation.clients}+ Clients</span>
                      </div>
                      <div className={styles.locationStat}>
                        <FiClock className={styles.statIcon} />
                        <span>Since {activeLocation.year}</span>
                      </div>
                      {activeLocation.metrics && (
                        <>
                          <div className={styles.locationStat}>
                            <FiAward className={styles.statIcon} />
                            <span>{activeLocation.metrics.growth} Growth</span>
                          </div>
                          <div className={styles.locationStat}>
                            <FiAward className={styles.statIcon} />
                            <span>{activeLocation.metrics.satisfaction} Satisfaction</span>
                          </div>
                        </>
                      )}
                    </div>

                    <motion.p
                      className={styles.locationDescription}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      {activeLocation.description}
                    </motion.p>

                    {activeLocation.projects && (
                      <motion.div
                        className={styles.projectsGrid}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h4 className={styles.projectsTitle}>Key Projects:</h4>
                        {activeLocation.projects.map((project, i) => (
                          <motion.div
                            key={i}
                            className={styles.projectBadge}
                            whileHover={{ scale: 1.05 }}
                          >
                            <FiExternalLink className={styles.projectIcon} />
                            {project}
                          </motion.div>
                        ))}
                      </motion.div>
                    )}

                    <motion.div
                      className={styles.locationChart}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className={styles.chartBar} style={{ width: `${Math.min(100, activeLocation.clients * 3)}%` }}>
                        <span>Client Growth</span>
                      </div>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={styles.locationPlaceholder}
                  >
                    <FiGlobe className={styles.placeholderIcon} />
                    <motion.p
                      animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.7, 1, 0.7]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity
                      }}
                    >
                      Select a location to explore
                    </motion.p>
                    <div className={styles.placeholderHint}>
                      <FiMapPin /> Click on any pin to view details
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className={styles.kenyaStats}>
                <div className={styles.statItem}>
                  <h3>4</h3>
                  <p>Major Cities</p>
                </div>
                <div className={styles.statItem}>
                  <h3>8+</h3>
                  <p>Counties Served</p>
                </div>
                <div className={styles.statItem}>
                  <h3>24/7</h3>
                  <p>Local Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className={styles.teamSection}>
        <div className={styles.sectionContainer}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className={styles.sectionHeader}
          >
            <span className={styles.sectionLabel}>The Minds Behind</span>
            <h2 className={styles.sectionTitle}>Meet Our Kenyan Team</h2>
            <p className={styles.sectionSubtitle}>
              A diverse team of Kenyan visionaries, engineers, and creative thinkers
            </p>
          </motion.div>

          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <TeamMember
                key={member.id}
                member={member}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={styles.ctaContent}
          >
            <h2 className={styles.ctaTitle}>Ready to Build Something Extraordinary?</h2>
            <p className={styles.ctaText}>
              Our Kenyan team is ready to transform your vision into a world-class digital experience.
              Let's start a conversation about your project.
            </p>
            <div className={styles.ctaButtons}>
              <button className={`${styles.ctaButton} ${styles.primary}`}>
                Schedule Consultation
              </button>
              <button className={`${styles.ctaButton} ${styles.secondary}`}>
                Meet Our Team
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Data
const principles = [
  {
    icon: <FaConnectdevelop />,
    title: "Technical Mastery",
    description: "We stay at the forefront of technology, mastering emerging tools to build future-proof solutions."
  },
  {
    icon: <FiLayers />,
    title: "Design Integrity",
    description: "Every pixel serves a purpose. We craft interfaces that are as intuitive as they are beautiful."
  },
  {
    icon: <FaHandshake />,
    title: "Partnership Approach",
    description: "We view every engagement as a long-term partnership, not just a transaction."
  },
  {
    icon: <FiCode />,
    title: "Clean Architecture",
    description: "Our code is meticulously structured for performance, scalability and maintainability."
  }
];

const companyTimeline = [
  {
    year: "2012",
    title: "Company Founded",
    description: "Launched from a small office in Nairobi with 3 team members",
    milestone: true
  },
  {
    year: "2014",
    title: "First Major Client",
    description: "Secured our first enterprise client, establishing our capabilities"
  },
  {
    year: "2016",
    title: "Regional Expansion",
    description: "Opened our Mombasa office to serve the coastal region",
    milestone: true
  },
  {
    year: "2018",
    title: "Mobile Division Launched",
    description: "Invested in mobile development capabilities to serve growing demand"
  },
  {
    year: "2020",
    title: "Remote Transition",
    description: "Successfully transitioned to hybrid team model",
    milestone: true
  },
  {
    year: "2022",
    title: "Digital Inclusion Initiative",
    description: "Committed to training 1000 youth in digital skills"
  }
];

const locations = [
  {
    city: "Nairobi",
    country: "Kenya",
    top: 55,
    left: 50,
    clients: 28,
    year: 2013,
    description: "Our headquarters and innovation hub, serving clients across East Africa with cutting-edge digital solutions.",
    projects: ["SafariPay", "Nairobi Digital Hub"],
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    metrics: {
      growth: "82%",
      satisfaction: "96%"
    }
  },
  {
    city: "Mombasa",
    country: "Kenya",
    top: 85,
    left: 70,
    clients: 15,
    year: 2015,
    description: "Coastal operations center specializing in maritime logistics, tourism tech, and port management systems.",
    projects: ["PortLink", "Swahili Guide"],
    image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    metrics: {
      growth: "65%",
      satisfaction: "92%"
    }
  },
  {
    city: "Kisumu",
    country: "Kenya",
    top: 45,
    left: 10,
    clients: 12,
    year: 2017,
    description: "Lake Victoria regional office focusing on healthcare, education, and fishing industry technologies.",
    projects: ["MediLake", "EduFish"],
    image: "https://images.unsplash.com/photo-1581434682611-2b9a3badc814?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    metrics: {
      growth: "58%",
      satisfaction: "90%"
    }
  },
  {
    city: "Nakuru",
    country: "Kenya",
    top: 35,
    left: 30,
    clients: 18,
    year: 2016,
    description: "Agricultural tech hub serving farming cooperatives across the Great Rift Valley with IoT solutions.",
    projects: ["AgriConnect", "EcoHarvest"],
    image: "https://images.unsplash.com/photo-1590845947676-fa2576f401d2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    metrics: {
      growth: "72%",
      satisfaction: "94%"
    }
  }
];

const teamMembers = [
  {
    id: 1,
    name: "Alexandra Chen",
    role: "Founder & CEO",
    expertise: "Digital Strategy, UX Vision",
    bio: "15+ years leading digital transformations for African brands. Holds MSc in Computer Science from University of Nairobi.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#"
    }
  },
  {
    id: 2,
    name: "James Mwangi",
    role: "CTO",
    expertise: "Cloud Architecture, Scalability",
    bio: "Full-stack architect specializing in scalable cloud infrastructure with 12 years of experience across East Africa.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#"
    }
  },
  {
    id: 3,
    name: "Sarah Atieno",
    role: "Creative Director",
    expertise: "UI/UX Design, Brand Strategy",
    bio: "Design strategist passionate about human-centered interfaces and African brand storytelling.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#"
    }
  },
  {
    id: 4,
    name: "Kenneth Mburu",
    role: "Lead Developer",
    expertise: "React, Performance Optimization",
    bio: "Frontend specialist focused on creating performant, accessible web applications for Kenyan businesses.",
    image: "https://avatars.githubusercontent.com/u/81636030?v=4",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#"
    }
  }
];

export default About;