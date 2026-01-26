# Use NVIDIA Isaac ROS 2 Humble image as base
FROM nvcr.io/nvidia/isaac-ros:ros-humble-isaac-ros2-latest

# Set environment variables
ENV DEBIAN_FRONTEND=noninteractive
ENV NVIDIA_VISIBLE_DEVICES=all
ENV NVIDIA_DRIVER_CAPABILITIES=graphics,utility,compute

# Install additional dependencies for Chapter 4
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
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /workspace

# Create source directory
RUN mkdir -p src

# Copy package files for Chapter 4
COPY . /workspace/src/chapter4_examples

# Install Python dependencies
RUN pip3 install --upgrade pip && \
    cd /workspace/src/chapter4_examples && \
    pip3 install -r requirements.txt

# Install ROS dependencies
RUN source /opt/ros/humble/setup.bash && \
    rosdep install --from-paths src --ignore-src -r -y

# Build the workspace
RUN source /opt/ros/humble/setup.bash && \
    colcon build --symlink-install

# Source the workspace
RUN echo "source /workspace/install/setup.bash" >> ~/.bashrc
RUN echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc

# Expose ports for visualization (if needed)
EXPOSE 8080

# Set up entrypoint
COPY entrypoint.sh /
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
CMD ["bash"]