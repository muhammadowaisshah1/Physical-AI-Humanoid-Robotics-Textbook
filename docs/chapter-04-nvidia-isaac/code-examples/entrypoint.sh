#!/bin/bash
# Entry point script for Physical AI Chapter 4 container

# Source ROS 2 environment
source /opt/ros/humble/setup.bash

# Source the workspace if it exists
if [ -f "/workspace/install/setup.bash" ]; then
    source /workspace/install/setup.bash
fi

# Set Isaac Sim paths if available
if [ -d "/opt/ros/humble/lib/python3.10/site-packages/omni" ]; then
    export ISAAC_ROS_WS=/workspace
    export PYTHONPATH=/opt/ros/humble/lib/python3.10/site-packages:$PYTHONPATH
fi

# Execute the command passed to the container
exec "$@"