import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './ChapterCard.module.css';

interface ChapterCardProps {
  title: string;
  description: string;
  to: string;
  icon?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  imageUrl?: string;
}

const difficultyColors = {
  beginner: 'linear-gradient(135deg, #10b981, #059669)', // emerald
  intermediate: 'linear-gradient(135deg, #f59e0b, #d97706)', // amber
  advanced: 'linear-gradient(135deg, #ef4444, #dc2626)', // red
};

const defaultImages = {
  'Physical AI Introduction': '/img/chapters/physical-ai.svg',
  'ROS 2 Fundamentals': '/img/chapters/ros2.svg',
  'Gazebo Simulation': '/img/chapters/gazebo.svg',
  'NVIDIA Isaac': '/img/chapters/nvidia-isaac.svg',
  'Vision-Language-Action Models': '/img/chapters/vla-models.svg',
  'Humanoid Development': '/img/chapters/humanoid.svg',
  'Conversational Robotics': '/img/chapters/conversational-robotics.svg',
};

export default function ChapterCard({
  title,
  description,
  to,
  icon = '🤖',
  difficulty = 'intermediate',
  imageUrl
}: ChapterCardProps): React.ReactElement {
  const [imageLoaded, setImageLoaded] = useState(true);
  const [imageError, setImageError] = useState(false);

  const imageSrc = imageUrl || defaultImages[title as keyof typeof defaultImages] || '/img/logo.svg';

  const handleImageError = () => {
    setImageLoaded(false);
    setImageError(true);
  };

  return (
    <Link to={to} className={clsx(styles.chapterCard, 'chapter-card')}>
      <div className={styles.chapterCardInner}>
        <div className={styles.imageContainer}>
          {imageLoaded && !imageError ? (
            <img
              src={imageSrc}
              alt={title}
              className={styles.cardImage}
              onError={handleImageError}
              onLoad={() => setImageLoaded(true)}
            />
          ) : (
            <div className={styles.placeholderImage}>
              <div className={styles.placeholderContent}>
                <span className={styles.placeholderIcon}>{icon}</span>
                <p className={styles.placeholderText}>{title.substring(0, 2)}</p>
              </div>
            </div>
          )}
          <div className={styles.overlay}></div>
          <div
            className={styles.difficultyBadge}
            style={{
              backgroundImage: difficultyColors[difficulty],
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </div>
        </div>
        <div className={styles.body}>
          <div className={styles.iconTitleContainer}>
            <span className={styles.icon}>{icon}</span>
            <h3 className={styles.title}>{title}</h3>
          </div>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.footer}>
          <span className={styles.readMore}>Continue Reading →</span>
        </div>
      </div>
    </Link>
  );
}