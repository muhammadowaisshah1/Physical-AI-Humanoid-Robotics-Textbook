# Use ROS 2 Humble with Gazebo Harmonic
FROM osrf/ros:humble-desktop-full

# Set environment variables
ENV DEBIAN_FRONTEND=noninteractive
ENV NVIDIA_VISIBLE_DEVICES=all
ENV NVIDIA_DRIVER_CAPABILITIES=graphics,utility,compute

# Install additional dependencies for Chapter 6
RUN apt-get update && apt-get install -y \
    python3-pip \
    python3-colcon-common-extensions \
    python3-rosdep \
    git \
    wget \
    curl \
    gnupg \
    lsb-release \
    build-essential \
    cmake \
    libgazebo-dev \
    gz-harmonic \
    ros-humble-gazebo-ros-pkgs \
    ros-humble-gazebo-ros2-control \
    ros-humble-ros2-control \
    ros-humble-ros2-controllers \
    ros-humble-joint-state-publisher \
    ros-humble-robot-state-publisher \
    ros-humble-xacro \
    && rm -rf /var/lib/apt/lists/*

# Create workspace for Chapter 6 examples
WORKDIR /workspace
RUN mkdir -p src

# Copy package files for Chapter 6
COPY . /workspace/src/chapter6_examples

# Install Python dependencies
RUN pip3 install --upgrade pip && \
    cd /workspace/src/chapter6_examples && \
    pip3 install -r requirements.txt

# Install ROS dependencies
RUN source /opt/ros/humble/setup.bash && \
    rosdep install --from-paths src --ignore-src -r -y

# Build the workspace
RUN source /opt/ros/humble/setup.bash && \
    colcon build --packages-select humanoid_examples

# Source the workspace
RUN echo "source /workspace/install/setup.bash" >> ~/.bashrc
RUN echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc

# Set up entrypoint
COPY entrypoint.sh /
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
CMD ["bash"]