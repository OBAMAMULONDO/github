#!/usr/bin/env bash
set -e
echo "==> Installing backend deps"; (cd backend && npm install)
echo "==> Installing frontend deps"; (cd frontend && npm install)
echo "==> Done. Run 'docker-compose up' or start each service manually."
