# Physical AI & Humanoid Robotics Textbook

A comprehensive textbook on embodied artificial intelligence and humanoid robotics using ROS 2, Gazebo, NVIDIA Isaac, and Vision-Language-Action models.

## Table of Contents
- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Overview

This textbook provides a comprehensive guide to Physical AI and Humanoid Robotics, covering:
- ROS 2 fundamentals and robot control
- Simulation environments (Gazebo)
- NVIDIA Isaac platform integration
- Vision-Language-Action models
- Humanoid robot development
- Conversational robotics
- Hardware requirements and best practices

The content is designed for computer science students, AI practitioners, and robotics engineers with Python knowledge and basic programming skills.

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- Git version control system
- Python 3.8+ (for code examples)
- Docker (for consistent environments)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/physical-ai-textbook/physical-ai-textbook.git
cd physical-ai-textbook
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

## Running Locally

1. Start the development server:
```bash
npm run start
# or
yarn start
```

2. Open your browser to [http://localhost:3000](http://localhost:3000) to view the textbook

3. The site will automatically reload when you make changes to the content

## Project Structure

```
physical-ai-textbook/
├── docs/                 # Textbook content by chapter
│   ├── chapter-01-physical-ai-intro/
│   ├── chapter-02-ros2-fundamentals/
│   ├── chapter-03-gazebo-simulation/
│   ├── chapter-04-nvidia-isaac/
│   ├── chapter-05-vla-models/
│   ├── chapter-06-humanoid-development/
│   └── chapter-07-conversational-robotics/
├── src/                  # Custom React components and styles
├── static/               # Static assets (images, videos, etc.)
├── docusaurus.config.ts  # Docusaurus configuration
├── sidebars.ts           # Navigation sidebar configuration
└── package.json          # Project dependencies
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- The Docusaurus team for the excellent documentation framework
- The ROS 2 community for their extensive resources
- NVIDIA for Isaac Sim and related tools
- The Gazebo team for the simulation environment