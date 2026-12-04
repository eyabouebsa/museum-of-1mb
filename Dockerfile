# ==========================================
# ÉTAPE 1 : Build du Frontend React
# ==========================================
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

# Copie des fichiers de dépendances
COPY frontend/package*.json ./

# Installation des dépendances (mode production pour gagner de la place)
RUN npm install

# Copie du reste du code source du frontend
COPY frontend/ ./

# Build de production (grâce au vite.config.js, le résultat va dans /app/backend/dist)
RUN npm run build

# ==========================================
# ÉTAPE 2 : Build du Backend Go
# ==========================================
FROM golang:1.22-alpine AS backend-builder
WORKDIR /app/backend

# Copie des fichiers Go
COPY backend/go.mod ./
COPY backend/*.go ./

# Copie du build React généré à l'étape 1
COPY --from=frontend-builder /app/backend/dist ./dist

# Compilation statique
# -ldflags="-s -w" supprime les informations de debug (binaire plus petit)
# CGO_ENABLED=0 assure un binaire 100% statique
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o server .

# ==========================================
# ÉTAPE 3 : Image Finale (Scratch)
# ==========================================
# On part d'une image vide (0 Mo)
FROM scratch

# Copie des certificats SSL (utile si ton app fait des requêtes HTTPS plus tard)
COPY --from=backend-builder /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/

# Copie du binaire ultra-compilé
COPY --from=backend-builder /app/backend/server /server

# Exposition du port
EXPOSE 8080

# Utilisateur non-root (sécurité)
USER 1000:1000

# Lancement du serveur
ENTRYPOINT ["/server"]