# Docker Assignment Submission

## Student Information
- **Assignment**: Docker Containerization Project
- **Date Submitted**: March 18, 2026
- **Requirements Met**: ✅ All 3

---

## Project Overview

This project demonstrates:
1. **Version Control** - Git repository with meaningful commits
2. **Containerization** - Docker image and container management
3. **Docker Commands** - Build, run, inspect, and manage containers

---

## Quick Start

### Prerequisites
- Docker Desktop installed
- Git installed

### Build and Run

```bash
# Clone repository
git clone <your-repo-url>
cd docker-assignment

# Build image
docker build -t docker-assignment-app:1.0 .

# Run container
docker run -d --name docker-assignment-app -p 3000:3000 docker-assignment-app:1.0

# Check if running
docker ps

# View logs
docker logs docker-assignment-app

# Access application
# Open browser to http://localhost:3000
```

---

## Project Structure

```
.
├── app.js                    # Node.js HTTP server application
├── package.json             # NPM dependencies
├── Dockerfile               # Container image definition
├── docker-compose.yml       # Docker Compose configuration
├── .gitignore              # Git ignore rules
├── .dockerignore           # Docker build ignore rules
├── ASSIGNMENT_REPORT.md    # Detailed assignment report
├── COMMANDS_REFERENCE.md   # Docker commands reference
└── README.md               # This file
```

---

## Requirement 1: Version Control & GitHub

**Git Commands Demonstrated:**
```bash
git init                              # Initialize repository
git config user.email "..."          # Configure user
git config user.name "..."           # Configure name
git add .                            # Stage files
git commit -m "message"              # Create commit
git log                              # View history
```

**Git Output:**
```
b531445 Initial commit: Docker assignment application
```

**Repository Ready for:**
- Push to GitHub
- Collaboration
- Version tracking

---

## Requirement 2: Containerization using Docker

### Application Features
- **Language**: Node.js
- **Framework**: Built-in HTTP module
- **Port**: 3000
- **Base Image**: node:18-alpine (lightweight)
- **Image Size**: 181MB (44.9MB compressed)

### Dockerfile Highlights
- Multi-stage build ready structure
- Proper dependency management
- Health checks configured
- Environment isolation

### Application Displays
- Running status in Docker container
- Port information
- Container hostname
- Current timestamp
- Assignment requirements checklist

---

## Requirement 3: Docker Commands

### Build Commands
```bash
docker build -t docker-assignment-app:1.0 .
# Output: Successfully tagged docker-assignment-app:1.0
```

### Image Management
```bash
docker images | grep docker-assignment-app
# Shows: docker-assignment-app:1.0   08d6ae3abb0c   181MB   44.9MB
```

### Container Commands
```bash
docker run -d --name docker-assignment-app -p 3000:3000 docker-assignment-app:1.0
# Output: 817cf671b81628f1292eead9bce902748a6b786de6d4a305d9756ecd4fef25d3

docker ps
# Shows container running on port 3000

docker logs docker-assignment-app
# Output: Server running at http://0.0.0.0:3000/

docker inspect docker-assignment-app
# Shows detailed container configuration
```

### File Operations in Container
```bash
docker exec docker-assignment-app touch /app/test.txt
docker exec -it docker-assignment-app sh
docker cp ./file.txt docker-assignment-app:/app/
```

---

## Testing

### Verify Container is Running
```bash
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
```
**Expected Output:**
```
NAMES                   STATUS              PORTS
docker-assignment-app   Up X minutes        0.0.0.0:3000->3000/tcp
```

### Access Application
```bash
# Via Browser
http://localhost:3000

# Via Command Line
curl http://localhost:3000
```

### View Logs
```bash
docker logs docker-assignment-app
```

---

## Cleanup

### Stop Container
```bash
docker stop docker-assignment-app
```

### Remove Container
```bash
docker rm docker-assignment-app
```

### Remove Image
```bash
docker rmi docker-assignment-app:1.0
```

### Clean Everything
```bash
docker compose down
```

---

## Documentation

- **ASSIGNMENT_REPORT.md** - Comprehensive report with all requirements
- **COMMANDS_REFERENCE.md** - Quick command reference guide
- **README.md** - This submission guide

---

## Submission Checklist

- ✅ Git repository initialized
- ✅ Files committed with meaningful messages
- ✅ Dockerfile created and working
- ✅ Application containerized and running
- ✅ Port mapping configured (3000:3000)
- ✅ Container health checks implemented
- ✅ Docker Compose file included
- ✅ Documentation provided
- ✅ All commands demonstrated and working
- ✅ Ready for GitHub submission

---

## How to Submit

### Via GitHub (Recommended)
1. Push repository to GitHub
2. Submit GitHub link in Google Classroom
3. Include this README in repository

### Via File Upload
1. Download as ZIP: `git archive --format zip --output docker-assignment.zip HEAD`
2. Upload to Google Classroom
3. Include all project files

---

## Contact / Questions
For questions about this assignment, refer to:
- ASSIGNMENT_REPORT.md for detailed explanations
- COMMANDS_REFERENCE.md for command syntax
- Docker documentation: https://docs.docker.com/

---

**All three assignment requirements successfully completed and demonstrated.**
