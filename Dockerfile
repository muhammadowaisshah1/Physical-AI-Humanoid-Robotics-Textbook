# Use the official Node.js image as the base image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and yarn.lock (if available) to the container
COPY package.json yarn.lock* ./

# Install dependencies using yarn
RUN yarn install --frozen-lockfile

# Copy the rest of the application code to the container
COPY . .

# Build the Docusaurus site
RUN yarn build

# Expose port 3000 to allow communication to/from the Docusaurus site
EXPOSE 3000

# Start the Docusaurus site
CMD ["yarn", "serve", "-p", "3000", "--host", "0.0.0.0"]