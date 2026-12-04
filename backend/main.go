package main

import (
	"embed"
	"io/fs"
	"log"
	"net/http"
	"os"
	"strings"
	"time"
)

// On intègre le dossier dist généré par le build de React.
// Le chemin "all:dist" est relatif à l'emplacement de ce fichier main.go
//go:embed all:dist
var frontendFS embed.FS

func main() {
	// 1. Extraire le sous-dossier "dist" du système de fichiers embarqué
	distFS, err := fs.Sub(frontendFS, "dist")
	if err != nil {
		log.Fatal("Erreur lors du chargement des fichiers embarqués : ", err)
	}

	// 2. Créer le serveur de fichiers statiques
	fileServer := http.FileServer(http.FS(distFS))

	// 3. Créer le routeur
	mux := http.NewServeMux()

	// 4. Gérer toutes les requêtes
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		path := r.URL.Path

		// Si le fichier demandé existe (ex: /assets/index.js ou /favicon.svg)
		if path != "/" {
			// On vérifie si le fichier existe vraiment dans le dossier dist
			if _, err := fs.Stat(distFS, strings.TrimPrefix(path, "/")); err == nil {
				fileServer.ServeHTTP(w, r)
				return
			}
		}

		// Sinon, c'est une route gérée par React (ex: /musee, /defi).
		// On renvoie l'index.html pour que React prenne le relais.
		r.URL.Path = "/"
		fileServer.ServeHTTP(w, r)
	})

	// 5. Ajouter des en-têtes de sécurité et de cache (Optimisation Docker)
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Cache très long pour les assets immuables (JS, CSS, images)
		if strings.HasPrefix(r.URL.Path, "/assets/") {
			w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
		} else {
			// Pas de cache pour l'index.html (pour avoir les mises à jour)
			w.Header().Set("Cache-Control", "no-cache")
		}
		
		// Sécurité de base
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		
		mux.ServeHTTP(w, r)
	})

	// 6. Lancer le serveur sur le port 8080
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	server := &http.Server{
		Addr:         ":" + port,
		Handler:      handler,
		ReadTimeout:  5 * time.Second,
		WriteTimeout: 10 * time.Second,
		IdleTimeout:  15 * time.Second,
	}

	log.Printf("🚀 The Museum of 1 MB est ouvert sur le port %s", port)
	if err := server.ListenAndServe(); err != nil {
		log.Fatal(err)
	}
}