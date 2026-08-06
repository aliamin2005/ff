import React, { useState } from 'react';
import { C, F, R, S, TYPE, SPACE, btn } from '../styles/tokens';
import { Icon } from './Icons';
import { FAQS } from '../data/toursData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="reveal" style={{ padding: `${SPACE[16]} ${SPACE[4]}`, backgroundColor: C.white }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: SPACE[12] }}>
          <h2 style={{ fontFamily: F.heading, fontSize: TYPE.h2.fontSize, color: C.navy, marginBottom: SPACE[4] }}>Frequently Asked Questions</h2>
          <p style={{ fontFamily: F.body, fontSize: TYPE.lg.fontSize, color: C.gray600 }}>Everything you need to know about your Egyptian adventure.</p>
        </div>

        <style>
          {`
            .faq-item {
              border-bottom: 1px solid ${C.gray200};
              padding: ${SPACE[6]} 0;
            }
            .faq-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              cursor: pointer;
              background: transparent;
              border: none;
              width: 100%;
              text-align: left;
              padding: 0;
            }
            .faq-icon {
              transition: transform 0.3s ease;
              color: ${C.gold};
            }
            .faq-icon.open {
              transform: rotate(180deg);
            }
            .faq-answer-wrapper {
              display: grid;
              grid-template-rows: 0fr;
              transition: grid-template-rows 0.3s ease;
            }
            .faq-answer-wrapper.open {
              grid-template-rows: 1fr;
            }
            .faq-answer {
              overflow: hidden;
            }
            .faq-answer-inner {
              padding-top: ${SPACE[4]};
              padding-left: ${SPACE[12]};
              font-family: ${F.body};
              font-size: ${TYPE.base};
              color: ${C.gray600};
              line-height: 1.6;
            }
          `}
        </style>

        <div style={{ marginBottom: SPACE[12] }}>
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const num = (i + 1).toString().padStart(2, '0');
            return (
              <div key={i} className="faq-item">
                <button 
                  className="faq-header" 
                  onClick={() => toggleAccordion(i)} 
                  aria-expanded={isOpen} 
                  aria-controls={`faq-answer-${i}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[6] }}>
                    <span style={{ fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.gold, fontWeight: 'bold' }}>{num}</span>
                    <span style={{ fontFamily: F.heading, fontSize: TYPE.h4.fontSize, color: C.navy }}>{faq.question}</span>
                  </div>
                  <div className={`faq-icon ${isOpen ? 'open' : ''}`}>
                    <Icon.chevronDown size={24} />
                  </div>
                </button>
                <div id={`faq-answer-${i}`} className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
                  <div className="faq-answer">
                    <div className="faq-answer-inner">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', backgroundColor: C.gray50, padding: SPACE[8], borderRadius: R.lg }}>
          <h3 style={{ fontFamily: F.heading, fontSize: TYPE.h4.fontSize, color: C.navy, marginBottom: SPACE[2] }}>Still have questions?</h3>
          <p style={{ fontFamily: F.body, fontSize: TYPE.base.fontSize, color: C.gray600, marginBottom: SPACE[6] }}>Our travel experts are here to help you plan your perfect trip.</p>
          <button style={{ ...btn.primary('md'), display: 'inline-flex', alignItems: 'center', gap: SPACE[2] }} aria-label="Contact us">
            Contact Us <Icon.arrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
