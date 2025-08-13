


import React, { useState, useEffect, useMemo } from 'react';
import styles from "../styles/Hero.module.css";
import { Link } from 'react-router-dom';

const Hero = () => {
  const [displayedCode, setDisplayedCode] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentPosition, setCurrentPosition] = useState({ line: 0, char: 0 });

  // Full code to display
  const fullCode = useMemo(() => [
    "// Premium Engineering Solutions",
    "import { elegance } from '@luxury/design';",
    "import { performance } from '@enterprise/scale';",
    "",
  "class DigitalMasterpiece {",
  "  constructor() {",
          "this.craftsmanship = 'impeccable';",
          "this.performance = 'flawless';",
          "this.design = 'timeless';",
    "  }",
    "",
    "  deploy() {",
    "    return new Promise((resolve) => {",
    "      setTimeout(() => resolve({",
    "        uptime: '99.999%',",
    "        latency: '<10ms',",
    "        security: 'zero-trust'",
    "      }), 0);",
    "    });",
    "  }",
    "}",
    "",
    "export default new DigitalMasterpiece();"
  ], []);

  // Typewriter effect for code animation
useEffect(() => {
  if (!isTyping) return;

  const typingSpeed = Math.random() * 30 + 20;
  const timeout = setTimeout(() => {
    if (currentPosition.line < fullCode.length) {
      const targetLine = fullCode[currentPosition.line];
      
      if (currentPosition.char < targetLine.length) {
        setDisplayedCode(prev => prev + targetLine[currentPosition.char]);
        setCurrentPosition(prev => ({ ...prev, char: prev.char + 1 }));
      } else {
        setDisplayedCode(prev => prev + '\n');
        setCurrentPosition({ line: currentPosition.line + 1, char: 0 });
      }
    } else {
      setIsTyping(false);
    }
  }, typingSpeed);

  return () => clearTimeout(timeout);
}, [displayedCode, currentPosition, isTyping, fullCode]);

  // Restart animation after delay
// Restart animation after delay
useEffect(() => {
  if (!isTyping) {
    const restartTimeout = setTimeout(() => {
      setDisplayedCode('');
      setCurrentPosition({ line: 0, char: 0 });
      setIsTyping(true);
    }, 5000);
    return () => clearTimeout(restartTimeout);
  }
}, [isTyping]);

  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            <span className={styles.titleLine1}>Elevate Your</span>
            <span className={styles.titleLine2}>Digital Presence</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Crafting exceptional digital experiences with precision and artistry for discerning clients worldwide.
          </p>
          <div className={styles.heroButtons}>
            <Link to="/portfolio" className={styles.primaryButton}>
              View Our Work
              <span className={styles.buttonHover}></span>
            </Link>
            <Link to="/about" className={styles.secondaryButton}>
              Learn More
            </Link>
          </div>
        </div>
        
        <div className={styles.codeDisplayContainer}>
          <div className={styles.codeHeader}>
            <div className={styles.codeDots}>
              <span className={styles.codeDotRed}></span>
              <span className={styles.codeDotYellow}></span>
              <span className={styles.codeDotGreen}></span>
            </div>
            <div className={styles.codeTitle}>digitalMasterpiece.js</div>
          </div>
          <div className={styles.codeWindow}>
            <pre className={styles.codeContent}>
              <code>
                {displayedCode.split('\n').map((line, i) => (
                  <div key={i} className={styles.codeLine}>
                    {line.startsWith('//') ? (
                      <span className={styles.comment}>{line}</span>
                    ) : line.includes('import') ? (
                      <>
                        <span className={styles.keyword}>import</span>
                        {line.split('import')[1]}
                      </>
                    ) : line.includes('class') ? (
                      <>
                        <span className={styles.keyword}>class</span>
                        <span className={styles.className}> {line.split('class')[1].trim()}</span>
                      </>
                    ) : line.includes('constructor') || line.includes('deploy') ? (
                      <span className={styles.method}>{line}</span>
                    ) : line.includes('this.') ? (
                      <>
                        <span className={styles.keyword}>this</span>
                        <span className={styles.property}>{line.split('this')[1]}</span>
                      </>
                    ) : line.includes('new') ? (
                      <>
                        <span className={styles.keyword}>new</span>
                        <span className={styles.className}>{line.split('new')[1]}</span>
                      </>
                    ) : line.includes('export') ? (
                      <>
                        <span className={styles.export}>export default</span>
                        {line.split('export default')[1]}
                      </>
                    ) : line.includes("'") ? (
                      <>
                        {line.split("'")[0]}
                        <span className={styles.string}>'{line.split("'")[1]}'</span>
                        {line.split("'")[2]}
                      </>
                    ) : (
                      line
                    )}
                  </div>
                ))}
              </code>
            </pre>
          </div>
          <div className={styles.codeFooter}>
            <div className={styles.codeStatus}>
              <span className={styles.codeLanguage}>JavaScript</span>
              <span className={styles.codeLines}>{currentLine}/{fullCode.length} lines</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.heroDecoration}>
        <div className={styles.decorationCircle1}></div>
        <div className={styles.decorationCircle2}></div>
        <div className={styles.decorationLine}></div>
      </div>
    </section>
  );
};

export default Hero;


