#!/bin/bash
# Entry point script for Physical AI Chapter 2 container

# Source ROS 2 environment
source /opt/ros/humble/setup.bash

# Source the workspace if it exists
if [ -f "/workspace/install/setup.bash" ]; then
    source /workspace/install/setup.bash
fi

# Execute the command passed to the container
exec "$@"