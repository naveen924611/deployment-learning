#!/bin/bash/env bash

set -e
git pull origin main
docker compose up -d --build
curl -fs --retry 10 --retry-delay 2 --retry-connrefused http://localhost/health   # fails if app isn't healthy
docker image prune -f   