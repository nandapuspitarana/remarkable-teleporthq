# syntax=docker/dockerfile:1
# Multi-stage build: build Next.js static site, then serve with nginx

FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy source and build static export to /app/out
COPY . .
RUN npm run build

FROM nginx:1.25-alpine AS runner
# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy exported static site
COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

