import React from 'react';
import clsx from 'clsx';
import ChapterCard from './ChapterCard';
import styles from './ChapterCards.module.css';

interface ChapterData {
  title: string;
  description: string;
  to: string;
  icon?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  imageUrl?: string;
}

const chapters: ChapterData[] = [
  {
    title: 'Physical AI Introduction',
    description: 'Learn the fundamentals of embodied artificial intelligence and its applications in robotics.',
    to: '/docs/chapter-01-physical-ai-intro/intro',
    icon: '🤖',
    difficulty: 'beginner',
    imageUrl: '/img/chapters/physical-ai.svg'
  },
  {
    title: 'ROS 2 Fundamentals',
    description: 'Master the Robot Operating System for building complex robotic applications.',
    to: '/docs/chapter-02-ros2-fundamentals/intro',
    icon: '⚙️',
    difficulty: 'intermediate',
    imageUrl: '/img/chapters/ros2.svg'
  },
  {
    title: 'Gazebo Simulation',
    description: 'Create realistic robotic simulations for testing and development.',
    to: '/docs/chapter-03-gazebo-simulation/intro',
    icon: '🎮',
    difficulty: 'intermediate',
    imageUrl: '/img/chapters/gazebo.svg'
  },
  {
    title: 'NVIDIA Isaac',
    description: 'Utilize NVIDIA\'s robotics platform for AI-powered robots.',
    to: '/docs/chapter-04-nvidia-isaac/intro',
    icon: '🧠',
    difficulty: 'advanced',
    imageUrl: '/img/chapters/nvidia-isaac.svg'
  },
  {
    title: 'Vision-Language-Action Models',
    description: 'Integrate perception, cognition, and action in robotic systems.',
    to: '/docs/chapter-05-vla-models/intro',
    icon: '👁️',
    difficulty: 'advanced',
    imageUrl: '/img/chapters/vla-models.svg'
  },
  {
    title: 'Humanoid Development',
    description: 'Design and develop humanoid robots with advanced capabilities.',
    to: '/docs/chapter-06-humanoid-development/intro',
    icon: '🦾',
    difficulty: 'advanced',
    imageUrl: '/img/chapters/humanoid.svg'
  },
  {
    title: 'Conversational Robotics',
    description: 'Build robots capable of natural human-robot interaction.',
    to: '/docs/chapter-07-conversational-robotics/intro',
    icon: '💬',
    difficulty: 'intermediate',
    imageUrl: '/img/chapters/conversational-robotics.svg'
  }
];

export default function ChapterCards(): React.ReactElement {
  return (
    <section className={clsx(styles.section, 'home-page-section')}>
      <div className="container">
        <div className={clsx(styles.titleSection)}>
          <h2 className={styles.title}>Chapters</h2>
          <p className={styles.subtitle}>Explore the comprehensive curriculum of Physical AI & Humanoid Robotics</p>
        </div>

        <div className={clsx(styles.cardsContainer)}>
          <div className="row">
            {chapters.map((chapter, index) => (
              <div key={index} className="col col--4 margin-bottom--lg">
                <ChapterCard
                  title={chapter.title}
                  description={chapter.description}
                  to={chapter.to}
                  icon={chapter.icon}
                  difficulty={chapter.difficulty}
                  imageUrl={chapter.imageUrl}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}