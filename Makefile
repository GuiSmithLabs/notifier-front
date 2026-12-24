-include .env
export

.PHONY: dev-up dev-restart build push up restart down

# Desenvolvimento
dev-up:
	docker container stop notifier-web || true
	([ -d node_modules ] || npm ci) && docker compose up notifier-web-dev -d --wait
dev-restart:
	docker container restart notifier-web-dev

# Produção
build:
	docker build --no-cache -t guismith/notifier-web:latest .
push:
	docker push guismith/notifier-web:latest
up:
	docker container stop notifier-web-dev || true
	docker compose pull notifier-web
	docker compose up notifier-web -d --wait
restart:
	docker container restart notifier-web

# Derrubar containers
down:
	docker compose down
