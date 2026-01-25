#!/usr/bin/env bash
# File: start-mealtual.sh
# Usage:  ./start-mealtual.sh

set -u    # error on unset variables
set -e    # exit on error

# ────────────────────────────────────────────────
#  Configuration
# ────────────────────────────────────────────────

NVM_DIR="$HOME/.nvm"
NODE_VERSION="v18"

API_DIR="$HOME/workspace/mealtual/api"
APP_DIR="$HOME/workspace/mealtual/app"

# ────────────────────────────────────────────────
#  Helpers
# ────────────────────────────────────────────────

load_nvm() {
    # Load nvm if it exists
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
    [ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
}

run_with_nvm() {
    local dir="$1"
    local cmd="$2"

    cd "$dir" || { echo "Cannot cd to $dir"; exit 1; }
    load_nvm
    nvm use "$NODE_VERSION" >/dev/null || { echo "nvm use $NODE_VERSION failed in $dir"; exit 1; }
    echo "→ Running in $dir :  $cmd"
    $cmd &
}

# ────────────────────────────────────────────────
#  Trap Ctrl+C → kill both background jobs
# ────────────────────────────────────────────────

trap 'echo ""; echo "Ctrl+C received — stopping services..."; kill $(jobs -p) 2>/dev/null; wait; echo "Done."; exit 130' INT

# ────────────────────────────────────────────────
#  Start both services
# ────────────────────────────────────────────────

echo "Starting Mealtual services..."
echo ""

run_with_nvm "$API_DIR" "node index.js"
API_PID=$!

run_with_nvm "$APP_DIR" "npm run start"
APP_PID=$!

echo ""
echo "Both services are running. Please go to Webpage ==> http://localhost:3001"
echo "  API  →  $(basename "$API_DIR")"
echo "  APP  →  $(basename "$APP_DIR")"
echo ""
echo "Press Ctrl+C to stop both"
echo ""

# Wait for any process to exit (or both killed via trap)
wait