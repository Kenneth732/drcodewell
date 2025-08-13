import React, { useState } from 'react';
import styles from "../styles/NewsPage.module.css";
import { FiCalendar, FiClock, FiArrowRight, FiSearch, FiTag } from 'react-icons/fi';
import { motion } from 'framer-motion';

const NewsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

const newsItems = [
  {
    id: 1,
    title: "Introducing Our New Design System",
    excerpt: "Discover how our new design system is revolutionizing client projects with consistent, beautiful interfaces.",
    date: "2023-06-15",
    readTime: "4 min",
    category: "Product",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    featured: true
  },
  {
    id: 2,
    title: "Winning the 2023 Design Excellence Award",
    excerpt: "We're honored to receive this prestigious recognition for our work with global financial clients.",
    date: "2023-05-22",
    readTime: "3 min",
    category: "Awards",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 3,
    title: "The Future of React in Enterprise Applications",
    excerpt: "Our CTO shares insights on React's growing role in large-scale business solutions.",
    date: "2023-05-10",
    readTime: "6 min",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 4,
    title: "Expanding Our Team to Three New Countries",
    excerpt: "We're growing our global presence with new offices in Berlin, Singapore, and Toronto.",
    date: "2023-04-28",
    readTime: "2 min",
    category: "Company",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 5,
    title: "Case Study: Luxury E-Commerce Platform",
    excerpt: "How we helped a premium fashion brand increase conversions by 150%.",
    date: "2023-04-15",
    readTime: "5 min",
    category: "Case Studies",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 6,
    title: "Sustainability in Digital Product Design",
    excerpt: "Our approach to reducing environmental impact through efficient design practices.",
    date: "2023-03-30",
    readTime: "4 min",
    category: "Design",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 7,
    title: "AI Integration in Customer Experience",
    excerpt: "Exploring how we implemented AI chatbots to improve client customer support.",
    date: "2023-03-18",
    readTime: "7 min",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1655720828013-fb9d47b1f3d1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 8,
    title: "Our New Partnership with Tech Foundation",
    excerpt: "Announcing our strategic alliance to bring innovative solutions to non-profits.",
    date: "2023-03-05",
    readTime: "3 min",
    category: "Partnerships",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 9,
    title: "Employee Spotlight: Senior UX Designer",
    excerpt: "Get to know Maria Rodriguez and her journey in creating impactful user experiences.",
    date: "2023-02-20",
    readTime: "5 min",
    category: "Team",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 10,
    title: "Mobile First: Why It Still Matters",
    excerpt: "Our design lead explains why mobile-first approach remains crucial in 2023.",
    date: "2023-02-10",
    readTime: "4 min",
    category: "Design",
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 11,
    title: "Annual Hackathon Results",
    excerpt: "Celebrating the innovative projects from our 48-hour coding marathon.",
    date: "2023-01-28",
    readTime: "3 min",
    category: "Events",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 12,
    title: "The Psychology of Color in Web Design",
    excerpt: "How we use color theory to influence user behavior and emotions.",
    date: "2023-01-15",
    readTime: "6 min",
    category: "Design",
    image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 13,
    title: "2023 Digital Trends Report Released",
    excerpt: "Our comprehensive analysis of emerging technologies and design approaches.",
    date: "2023-01-05",
    readTime: "8 min",
    category: "Research",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 14,
    title: "Remote Work Best Practices",
    excerpt: "Lessons learned from three years of distributed team success.",
    date: "2022-12-20",
    readTime: "5 min",
    category: "Company",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 15,
    title: "Case Study: Government Portal Redesign",
    excerpt: "How we improved accessibility and usability for a major public service website.",
    date: "2022-12-10",
    readTime: "7 min",
    category: "Case Studies",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 16,
    title: "Introducing Our New Mentorship Program",
    excerpt: "Supporting the next generation of designers and developers through structured guidance.",
    date: "2022-11-30",
    readTime: "3 min",
    category: "Team",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 17,
    title: "The Evolution of Microinteractions",
    excerpt: "Tracing how subtle animations have transformed user engagement over the decade.",
    date: "2022-11-15",
    readTime: "6 min",
    category: "Design",
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  },
  {
    id: 18,
    title: "Our Commitment to Open Source",
    excerpt: "Announcing five new open source projects we're contributing to this year.",
    date: "2022-11-01",
    readTime: "4 min",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  }
];

  const categories = ['All', 'Product', 'Awards', 'Technology', 'Company', 'Case Studies', 'Design'];

  const filteredNews = newsItems
    .filter(item => activeCategory === 'All' || item.category === activeCategory)
    .filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                   item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()));

  const featuredArticle = newsItems.find(item => item.featured);

  return (
    <div className={styles.NewsPage}>
    
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroTitle}
          >
            News & Insights
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroSubtitle}
          >
            Stay updated with our latest achievements, innovations, and industry perspectives
          </motion.p>
        </div>
      </section>

      {featuredArticle && (
        <section className={styles.featuredSection}>
          <div className={styles.featuredContainer}>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={styles.featuredContent}
            >
              <span className={styles.featuredBadge}>Featured</span>
              <span className={styles.featuredCategory}>{featuredArticle.category}</span>
              <h2 className={styles.featuredTitle}>{featuredArticle.title}</h2>
              <p className={styles.featuredExcerpt}>{featuredArticle.excerpt}</p>
              <div className={styles.featuredMeta}>
                <span className={styles.metaItem}><FiCalendar /> {new Date(featuredArticle.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span className={styles.metaItem}><FiClock /> {featuredArticle.readTime} read</span>
              </div>
              <button className={styles.featuredButton}>
                Read Article <FiArrowRight />
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={styles.featuredImage}
              style={{ backgroundImage: `url(${featuredArticle.image})` }}
            />
          </div>
        </section>
      )}

      {/* News Grid */}
      <section className={styles.newsSection}>
        <div className={styles.newsContainer}>
          <div className={styles.newsHeader}>
            <div className={styles.searchContainer}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search news..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className={styles.categoryFilters}>
              {categories.map(category => (
                <button
                  key={category}
                  className={`${styles.categoryButton} ${activeCategory === category ? styles.active : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.newsGrid}>
            {filteredNews.filter(item => !item.featured).map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={styles.newsCard}
              >
                <div className={styles.cardImage} style={{ backgroundImage: `url(${item.image})` }} />
                <div className={styles.cardContent}>
                  <div className={styles.cardMeta}>
                    <span className={styles.metaItem}><FiCalendar /> {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className={styles.metaItem}><FiClock /> {item.readTime}</span>
                  </div>
                  <span className={styles.cardCategory}><FiTag /> {item.category}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardExcerpt}>{item.excerpt}</p>
                  <button className={styles.cardButton}>
                    Read More <FiArrowRight />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className={styles.noResults}>
              <h3>No articles found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletterSection}>
        <div className={styles.newsletterContainer}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={styles.newsletterContent}
          >
            <h2 className={styles.newsletterTitle}>Stay Updated</h2>
            <p className={styles.newsletterText}>
              Subscribe to our newsletter for the latest news, insights, and company updates delivered to your inbox.
            </p>
            <form className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Your email address"
                className={styles.newsletterInput}
                required
              />
              <button type="submit" className={styles.newsletterButton}>
                Subscribe
              </button>
            </form>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={styles.newsletterImage}
          />
        </div>
      </section>
    </div>
  );
};

export default NewsPage;