#!/bin/bash/env bash

set -e
git pull https://github.com/naveen924611/deployment-learning
docker compose up -d --build
# curl -fs --retry 10 --retry-delay 2 --retry-connrefused http://localhost/health   # fails if app isn't healthy
docker image prune -f   
echo "done"
exit 0
