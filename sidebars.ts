import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: ['intro'],
    },
    {
      type: 'category',
      label: 'Chapter 1: Physical AI Introduction',
      items: [
        'chapter-01-physical-ai-intro/intro',
        'chapter-01-physical-ai-intro/learning-objectives',
        'chapter-01-physical-ai-intro/prerequisites',
        'chapter-01-physical-ai-intro/core-concepts',
        'chapter-01-physical-ai-intro/tutorial',
        'chapter-01-physical-ai-intro/advanced-topics',
        'chapter-01-physical-ai-intro/exercises',
        'chapter-01-physical-ai-intro/summary',
        'chapter-01-physical-ai-intro/further-reading',
        'chapter-01-physical-ai-intro/diagrams',
        'chapter-01-physical-ai-intro/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 2: ROS 2 Fundamentals',
      items: [
        'chapter-02-ros2-fundamentals/intro',
        'chapter-02-ros2-fundamentals/learning-objectives',
        'chapter-02-ros2-fundamentals/prerequisites',
        'chapter-02-ros2-fundamentals/core-concepts',
        'chapter-02-ros2-fundamentals/tutorial',
        'chapter-02-ros2-fundamentals/advanced-topics',
        'chapter-02-ros2-fundamentals/exercises',
        'chapter-02-ros2-fundamentals/summary',
        'chapter-02-ros2-fundamentals/further-reading',
        'chapter-02-ros2-fundamentals/diagrams',
        'chapter-02-ros2-fundamentals/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 3: Gazebo Simulation',
      items: [
        'chapter-03-gazebo-simulation/intro',
        'chapter-03-gazebo-simulation/learning-objectives',
        'chapter-03-gazebo-simulation/prerequisites',
        'chapter-03-gazebo-simulation/core-concepts',
        'chapter-03-gazebo-simulation/tutorial',
        'chapter-03-gazebo-simulation/advanced-topics',
        'chapter-03-gazebo-simulation/exercises',
        'chapter-03-gazebo-simulation/summary',
        'chapter-03-gazebo-simulation/further-reading',
        'chapter-03-gazebo-simulation/diagrams',
        'chapter-03-gazebo-simulation/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 4: NVIDIA Isaac',
      items: [
        'chapter-04-nvidia-isaac/intro',
        'chapter-04-nvidia-isaac/learning-objectives',
        'chapter-04-nvidia-isaac/prerequisites',
        'chapter-04-nvidia-isaac/core-concepts',
        'chapter-04-nvidia-isaac/tutorial',
        'chapter-04-nvidia-isaac/advanced-topics',
        'chapter-04-nvidia-isaac/exercises',
        'chapter-04-nvidia-isaac/summary',
        'chapter-04-nvidia-isaac/further-reading',
        'chapter-04-nvidia-isaac/diagrams',
        'chapter-04-nvidia-isaac/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 5: Vision-Language-Action Models',
      items: [
        'chapter-05-vla-models/intro',
        'chapter-05-vla-models/learning-objectives',
        'chapter-05-vla-models/prerequisites',
        'chapter-05-vla-models/core-concepts',
        'chapter-05-vla-models/tutorial',
        'chapter-05-vla-models/advanced-topics',
        'chapter-05-vla-models/exercises',
        'chapter-05-vla-models/summary',
        'chapter-05-vla-models/further-reading',
        'chapter-05-vla-models/diagrams',
        'chapter-05-vla-models/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 6: Humanoid Development',
      items: [
        'chapter-06-humanoid-development/intro',
        'chapter-06-humanoid-development/learning-objectives',
        'chapter-06-humanoid-development/prerequisites',
        'chapter-06-humanoid-development/core-concepts',
        'chapter-06-humanoid-development/tutorial',
        'chapter-06-humanoid-development/advanced-topics',
        'chapter-06-humanoid-development/exercises',
        'chapter-06-humanoid-development/summary',
        'chapter-06-humanoid-development/further-reading',
        'chapter-06-humanoid-development/diagrams',
        'chapter-06-humanoid-development/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 7: Conversational Robotics',
      items: [
        'chapter-07-conversational-robotics/intro',
        'chapter-07-conversational-robotics/learning-objectives',
        'chapter-07-conversational-robotics/prerequisites',
        'chapter-07-conversational-robotics/core-concepts',
        'chapter-07-conversational-robotics/tutorial',
        'chapter-07-conversational-robotics/advanced-topics',
        'chapter-07-conversational-robotics/exercises',
        'chapter-07-conversational-robotics/summary',
        'chapter-07-conversational-robotics/further-reading',
        'chapter-07-conversational-robotics/diagrams',
        'chapter-07-conversational-robotics/troubleshooting',
      ],
    },
  ],
};

export default sidebars;
