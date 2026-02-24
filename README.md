# OpenClaw Dashboard

A dashboard for visualizing OpenClaw system metrics, micro-learning content, and usage analytics.

## Overview

This dashboard provides a historical archive and analysis tool for the OpenClaw system, focusing on:

- Morning briefs
- Micro-learning topics
- Usage metrics and costs
- System health

## Features

- **Historical Archive**: Complete record of all interactions
- **Search & Retrieval**: Find past content by date, topic, or keyword
- **Usage Ledger**: Track token usage and costs against budget
- **Analysis Tools**: Identify patterns and trends over time

## Architecture

- **Frontend**: Next.js with React
- **Visualization**: Chart.js
- **Containerization**: Docker with docker-compose
- **Deployment**: Container runs on port 3001

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Start with Docker: `docker-compose -f containers/docker-compose.yml up --build`

## Data Sources

- OpenClaw logs: `~/.openclaw/logs`
- Micro-learning posts: `~/Projects/micro-learning/posts`
- Usage data: Collected from OpenClaw API

## Development

The dashboard is designed as a read-only historical archive for retrospective analysis and recall.

## License

MIT