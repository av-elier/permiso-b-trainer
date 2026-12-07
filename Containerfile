# ==========================================
# Stage 1: Build & Pre-compress static assets
# ==========================================
FROM docker.io/library/node:20-alpine AS builder

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Copy frontend source files and build script
COPY index.html app.css app.js canvas_simulator.js telemetry.js data.js favicon.ico favicon.svg ./
COPY scripts/build_prod.js ./scripts/

# Run production build (validates and outputs dist/ with gzip_static files)
RUN node scripts/build_prod.js

# ==========================================
# Stage 2: Production Nginx Web Server
# ==========================================
FROM docker.io/library/nginx:alpine

LABEL maintainer="DGT Conductor Pro Team" \
      org.opencontainers.image.title="DGT Permiso B — Gamified Conductor Pro" \
      org.opencontainers.image.description="Production container for DGT Permiso B gamified learning platform" \
      org.opencontainers.image.version="1.0.0"

# Apply custom production Nginx configuration and security headers
COPY security-headers.conf /etc/nginx/security-headers.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy production assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose standard web port
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -qO- http://localhost/healthz || exit 1

STOPSIGNAL SIGQUIT

CMD ["nginx", "-g", "daemon off;"]
