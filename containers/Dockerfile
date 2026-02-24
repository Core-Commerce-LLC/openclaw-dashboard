# Dockerfile for OpenClaw Dashboard

# Use official Node.js 18 image as base
FROM node:18-alpine AS base

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
RUN chown -R nextjs:nodejs /app
USER nextjs

# Copy application files
COPY --chown=nextjs:nodejs . .

# Expose port (using higher port as requested)
EXPOSE 3001

# Run the application
CMD ["npm", "run", "start"]