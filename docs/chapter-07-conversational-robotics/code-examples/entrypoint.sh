#!/bin/bash
# Entry point script for Physical AI Chapter 7 container

# Source ROS 2 environment
source /opt/ros/humble/setup.bash

# Source the workspace if it exists
if [ -f "/workspace/install/setup.bash" ]; then
    source /workspace/install/setup.bash
fi

# Set up audio environment
export PULSE_SERVER=unix:${XDG_RUNTIME_DIR}/pulse/native
export ALSA_PCM_CARD=0
export ALSA_PCM_DEVICE=0

# Execute the command passed to the container
exec "$@"