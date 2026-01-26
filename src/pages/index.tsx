import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import ChapterCards from '@site/src/components/ChapterCards/ChapterCards';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container hero-inner">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/intro">
            Start Learning Physical AI & Robotics
          </Link>
          <Link
            className="button button--secondary button--lg margin-left--md"
            to="/docs/chapter-01-physical-ai-intro/intro">
            Explore Chapter 1
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Physical AI & Humanoid Robotics Textbook`}
      description="Comprehensive guide to embodied artificial intelligence and humanoid robotics using ROS 2, Gazebo, NVIDIA Isaac, and Vision-Language-Action models">
      <HomepageHeader />
      <main className={styles.mainWrapper}>
        <section className={clsx(styles.sectionSpacing, styles.featuresSection, styles.fadeInSection)}>
          <HomepageFeatures />
        </section>
        <section className={clsx(styles.sectionSpacing, styles.chaptersSection, styles.fadeInSection)}>
          <ChapterCards />
        </section>
      </main>
    </Layout>
  );
}
