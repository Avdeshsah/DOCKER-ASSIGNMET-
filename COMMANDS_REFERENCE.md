# Docker Assignment - Quick Command Reference

## Git Commands
| Command | Description |
|---------|-------------|
| `git init` | Initialize Git repository |
| `git add .` | Stage all files |
| `git commit -m "message"` | Create commit |
| `git log` | View commit history |
| `git status` | Check repository status |

## Docker Build & Image Commands
| Command | Description |
|---------|-------------|
| `docker build -t name:tag .` | Build image from Dockerfile |
| `docker images` | List all images |
| `docker images | grep name` | Filter images |
| `docker history image:tag` | View image layers |
| `docker rmi image:tag` | Remove image |
| `docker inspect image:tag` | Inspect image details |

## Docker Container Commands
| Command | Description |
|---------|-------------|
| `docker run -d --name container -p 3000:3000 image:tag` | Run container |
| `docker ps` | List running containers |
| `docker ps -a` | List all containers |
| `docker stop container` | Stop container |
| `docker start container` | Start container |
| `docker restart container` | Restart container |
| `docker rm container` | Remove container |
| `docker logs container` | View container logs |
| `docker logs -f container` | Follow logs (real-time) |
| `docker stats container` | View resource usage |

## Docker File Operations
| Command | Description |
|---------|-------------|
| `docker exec container touch /path/file.txt` | Create file in container |
| `docker exec -it container sh` | Open shell in container |
| `docker exec container cat /path/file` | View file contents |
| `docker cp host:/path container:/path` | Copy to container |
| `docker cp container:/path host:/path` | Copy from container |

## Docker Compose Commands
| Command | Description |
|---------|-------------|
| `docker compose up -d` | Start services |
| `docker compose down` | Stop services |
| `docker compose ps` | List services |
| `docker compose logs -f` | Follow logs |
| `docker compose restart` | Restart services |

## Docker Network & System
| Command | Description |
|---------|-------------|
| `docker network ls` | List networks |
| `docker network inspect bridge` | Inspect network |
| `docker system df` | Disk usage |
| `docker system prune` | Clean up unused resources |
| `docker version` | Docker version info |

## Assignment Commands Used
```bash
# 1. Initialize Repository
git init
git config user.email "student@university.edu"
git config user.name "Student"

# 2. Create Files
# app.js, package.json, Dockerfile, docker-compose.yml, .gitignore, .dockerignore

# 3. Add to Git
git add .
git commit -m "Initial commit: Docker assignment application"

# 4. Build Image
docker build -t docker-assignment-app:1.0 .

# 5. List Images
docker images | grep docker-assignment-app

# 6. Run Container
docker run -d --name docker-assignment-app -p 3000:3000 docker-assignment-app:1.0

# 7. Check Running Containers
docker ps

# 8. View Logs
docker logs docker-assignment-app

# 9. Create File in Container
docker exec docker-assignment-app touch /app/assignment.txt

# 10. Access Application
curl http://localhost:3000
```

---
Generated for Docker Assignment | All three requirements completed ✅
