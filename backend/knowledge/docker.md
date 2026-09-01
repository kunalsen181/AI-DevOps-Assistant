Docker
Fundamentals

Docker packages an application and its dependencies into a container — a lightweight, isolated process that shares the host OS kernel but has its own filesystem, network stack, and process space. Unlike virtual machines, containers don't boot a full OS, so they start in milliseconds and use far less memory.

Key benefits:

Consistency: "works on my machine" becomes "works everywhere" because the environment ships with the app.
Isolation: each container has its own filesystem and process tree.
Density: many containers can run on one host since they share the kernel.
Images vs Containers
An image is a read-only template — a snapshot of a filesystem plus metadata (entrypoint, exposed ports, env vars).
A container is a running (or stopped) instance of an image, with a thin writable layer on top.

Analogy: an image is a class; a container is an object instantiated from it.

Dockerfile

A Dockerfile is a script of instructions used to build an image.

dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
ENV NODE_ENV=production
CMD ["node", "server.js"]

Common instructions: FROM (base image), WORKDIR (working directory for later instructions), COPY/ADD (copy files in — ADD also handles URLs/archives, but prefer COPY unless needed), RUN (executes a command at build time, creating a layer), CMD (default startup command, overridable at docker run), ENTRYPOINT (fixed executable; CMD becomes its default args), EXPOSE (documents the listening port, doesn't publish it), ENV (bakes environment variables into the image).

Layers and Caching

Each instruction creates a cached layer. Docker reuses layers from previous builds if the instruction and its context haven't changed. This is why COPY package*.json ./ followed by RUN npm ci is placed before COPY . . — dependency installation is cached even when only application code changes, drastically speeding up rebuilds.

Use multi-stage builds to keep final images small:

dockerfile
FROM golang:1.22 AS builder
WORKDIR /src
COPY . .
RUN go build -o app .

FROM alpine:3.19
COPY --from=builder /src/app /usr/local/bin/app
CMD ["app"]
Volumes

Containers are ephemeral — data written inside them disappears when the container is removed. Volumes persist data outside the container's writable layer.

Named volumes: managed by Docker, stored under /var/lib/docker/volumes/. docker volume create mydata
Bind mounts: map a host path directly into the container — useful for local development. -v $(pwd):/app
Use volumes for databases, uploads, and any state you can't afford to lose.
Networks

By default, containers on the same user-defined bridge network can reach each other by container name (Docker's built-in DNS). The default bridge network does not support name resolution — always create a custom network for multi-container setups:

bash
docker network create mynet
docker run --network mynet --name db postgres
docker run --network mynet --name api myapi   # can reach "db:5432"
Port Mapping

-p HOST_PORT:CONTAINER_PORT publishes a container port to the host.

bash
docker run -p 8080:80 nginx   # host:8080 -> container:80

Forgetting -p is a common mistake — the app runs fine inside the container but is unreachable from the host.

Environment Variables

Pass config at runtime instead of baking secrets into images:

bash
docker run -e DB_HOST=db -e DB_PASS=secret myapi
docker run --env-file .env myapi
Common Commands
Command	Purpose
docker build -t name:tag .	Build an image from a Dockerfile
docker run -d --name c1 image	Run a container in detached mode
docker ps / docker ps -a	List running / all containers
docker logs -f c1	Follow container logs
docker exec -it c1 sh	Open a shell inside a running container
docker stop c1 / docker rm c1	Stop / remove a container
docker images / docker rmi id	List / remove images
docker system prune -a	Remove unused images, containers, networks
docker inspect c1	View detailed JSON metadata
docker compose up -d	Start multi-container apps from docker-compose.yml
Troubleshooting
Container exits immediately: the main process finished. Check docker logs c1; a foreground process must keep running (don't run a shell script that just does setup and exits).
"port is already allocated": another process or container already uses that host port — change the host-side port or stop the conflicting container.
Changes to code not appearing: image wasn't rebuilt (docker build again) or a stale bind mount is shadowing the code.
"Cannot connect to the Docker daemon": the Docker service isn't running, or the user lacks permission (add user to the docker group).
Disk filling up: dangling images and stopped containers accumulate — run docker system prune.
Container can't resolve another container's name: they're not on the same user-defined network, or you're using the default bridge network.