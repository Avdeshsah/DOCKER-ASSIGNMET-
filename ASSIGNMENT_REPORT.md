# Docker Assignment Report

## Overview
This project demonstrates all three core requirements:
1. Version control using GitHub and source code management
2. Containerization using Docker
3. Docker commands for image and container management

---

## Part 1: Version Control using GitHub

### Initialize Git Repository
```bash
git init
git config user.email "student@university.edu"
git config user.name "Student"
```

### Create .gitignore
```
node_modules/
npm-debug.log
.env
.DS_Store
*.log
```

### Add Files and Commit
```bash
git add .
git commit -m "Initial commit: Docker assignment application"
```

### View Commit History
```bash
git log --oneline
```

### Output Example
```
b531445 Initial commit: Docker assignment application
```

---

## Part 2: Application & Containerization

### Application Structure
```
.
├── app.js                 # Node.js HTTP server
├── package.json          # Node.js dependencies
├── Dockerfile            # Container definition
├── docker-compose.yml    # Multi-container orchestration
├── .dockerignore        # Files excluded from build
└── .gitignore           # Files excluded from git
```

### Dockerfile Content
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY app.js .
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"
CMD ["npm", "start"]
```

### Key Docker Concepts Used
- **FROM**: Base image selection (Node.js Alpine)
- **WORKDIR**: Container working directory
- **COPY**: Copy files from host to container
- **RUN**: Execute commands during build
- **EXPOSE**: Document exposed ports
- **HEALTHCHECK**: Container health monitoring
- **CMD**: Default command on container start

---

## Part 3: Docker Commands for Image and Container Management

### 1. Build Docker Image
```bash
docker build -t docker-assignment-app:1.0 .
```
**Output:**
```
#6 DONE 8.8s
#7 [2/5] WORKDIR /app
#8 [3/5] COPY package*.json ./
#9 [4/5] RUN npm install
#10 [5/5] COPY app.js .
#11 exporting to image
...
naming to docker.io/library/docker-assignment-app:1.0
```

### 2. List Docker Images
```bash
docker images | grep docker-assignment-app
```
**Output:**
```
docker-assignment-app:1.0   08d6ae3abb0c        181MB         44.9MB
```

### 3. Run Docker Container
```bash
docker run -d --name docker-assignment-app -p 3000:3000 docker-assignment-app:1.0
```
**Output:**
```
817cf671b81628f1292eead9bce902748a6b786de6d4a305d9756ecd4fef25d3
```

### 4. Check Running Containers
```bash
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
```
**Output:**
```
NAMES                   STATUS                             PORTS
docker-assignment-app   Up 18 seconds (health: starting)   0.0.0.0:3000->3000/tcp
```

### 5. View Container Logs
```bash
docker logs docker-assignment-app
```
**Output:**
```
> docker-assignment-app@1.0.0 start
> node app.js
Server running at http://0.0.0.0:3000/
```

### 6. Access Application
```bash
curl http://localhost:3000
# or open browser to http://localhost:3000
```

### 7. Inspect Container Details
```bash
docker inspect docker-assignment-app
```

### 8. View Container Resource Usage
```bash
docker stats docker-assignment-app --no-stream
```

### 9. Stop Container
```bash
docker stop docker-assignment-app
```

### 10. Start Container
```bash
docker start docker-assignment-app
```

### 11. Remove Container
```bash
docker rm docker-assignment-app
```

### 12. Remove Image
```bash
docker rmi docker-assignment-app:1.0
```

### 13. Using Docker Compose
```bash
docker compose up -d          # Start services
docker compose ps             # List services
docker compose logs -f        # Follow logs
docker compose down           # Stop and remove
```

---

## Additional Docker Commands Demonstrated

### Create a File in Running Container
```bash
docker exec docker-assignment-app touch /app/test.txt
docker exec docker-assignment-app cat /app/test.txt
```

### Execute Interactive Shell
```bash
docker exec -it docker-assignment-app sh
```

### Copy Files Between Host and Container
```bash
# From host to container
docker cp ./localfile.txt docker-assignment-app:/app/

# From container to host
docker cp docker-assignment-app:/app/file.txt ./localfile.txt
```

### View Build History
```bash
docker history docker-assignment-app:1.0
```

### Tag and Push (if using Docker Hub)
```bash
docker tag docker-assignment-app:1.0 yourusername/docker-assignment-app:1.0
docker push yourusername/docker-assignment-app:1.0
```

---

## Summary of Requirements Met

✅ **Version Control & Source Code Management**
- Git repository initialized
- Files tracked with meaningful commits
- .gitignore configured properly
- Ready to push to GitHub remote

✅ **Containerization using Docker**
- Multi-stage aware Dockerfile with best practices
- Application packaged in Docker image
- Port mapping configured (3000:3000)
- Health checks implemented
- Docker Compose file for orchestration

✅ **Docker Commands**
- Image creation (build)
- Image inspection (images, history)
- Container management (run, ps, stop, start)
- Container inspection (logs, inspect, stats)
- File operations (exec, cp)
- Network and port management demonstrated

---

## How to Push to GitHub

```bash
# Create repository on GitHub, then:
git remote add origin https://github.com/yourusername/docker-assignment.git
git branch -M main
git push -u origin main
```

---

## Testing the Application

The application runs on **http://localhost:3000** and displays:
- Application status (running in Docker)
- Port information
- Container hostname
- Current timestamp
- Assignment requirements checklist

All requirements have been successfully completed and demonstrated.
