import Layout from '@theme/Layout';
import React from 'react';

export default function AccessibilityStatement(): React.ReactElement {
  return (
    <Layout
      title="Accessibility Statement"
      description="Accessibility commitment and statement for the Physical AI & Humanoid Robotics textbook">
      <div className="container margin-vert--lg padding-vert--lg">
        <div className="row">
          <div className="col col--8 col--offset-2">
            <header className="postHeader">
              <h1>Accessibility Statement</h1>
            </header>
            
            <p><em>Last updated: January 21, 2026</em></p>
            
            <h2>Our Commitment to Accessibility</h2>
            <p>
              The Physical AI & Humanoid Robotics textbook is committed to ensuring digital accessibility for all users. 
              We are continually improving the user experience for everyone and applying the relevant accessibility 
              standards as we develop our content.
            </p>
            
            <h2>Measures We Take to Ensure Accessibility</h2>
            <p>
              The textbook team takes the following measures to ensure accessibility:
            </p>
            <ul>
              <li>Include accessibility as part of our design and development process</li>
              <li>Regularly train our content creators on accessibility best practices</li>
              <li>Engage with people with disabilities as part of our user experience team</li>
              <li>Continuously evaluate our content for accessibility issues</li>
              <li>Provide multiple ways to consume content (text, diagrams, code examples)</li>
            </ul>
            
            <h2>Conformance Status</h2>
            <p>
              The textbook aims to conform to the <strong>Web Content Accessibility Guidelines (WCAG) 2.1</strong>, 
              Level AA conformance. The textbook is partially conformant with WCAG 2.1 level AA. 
              Parts of the content do not fully conform to the accessibility standard.
            </p>
            
            <h2>Technical Specifications</h2>
            <p>
              Accessibility of the textbook relies on the following technologies to work properly:
            </p>
            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>WAI-ARIA</li>
            </ul>
            
            <h2>Feedback</h2>
            <p>
              We welcome your feedback on the accessibility of the Physical AI & Humanoid Robotics textbook. 
              Please let us know if you encounter accessibility barriers:
            </p>
            <ul>
              <li>Email us at: accessibility@example.com</li>
              <li>Visit our GitHub repository and open an issue</li>
            </ul>
            
            <p>
              We try to respond to feedback within 5 business days.
            </p>
            
            <h2>Compatibility with Browsers and Assistive Technology</h2>
            <p>
              The textbook is designed to be compatible with modern browsers and assistive technologies.
              We recommend using the latest versions of popular browsers for the best experience.
            </p>
            
            <h2>Limitations and Alternatives</h2>
            <p>
              Despite our best efforts to ensure accessibility, there may be some limitations. 
              We provide alternative text for images and diagrams where possible. 
              For complex diagrams, we provide detailed descriptions in accompanying text.
            </p>
            
            <h2>Assessment Approach</h2>
            <p>
              The textbook was assessed for accessibility by the development team using:
            </p>
            <ul>
              <li>Automated testing tools</li>
              <li>Manual keyboard navigation testing</li>
              <li>Screen reader testing</li>
              <li>Color contrast analysis</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}