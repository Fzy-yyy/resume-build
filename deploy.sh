#!/bin/bash
set -e

APP_NAME="resume-builder"
PORT=3000

# ============================================================
# Install typst if not found
# ============================================================
install_typst() {
  if command -v typst &>/dev/null; then
    echo "typst already installed: $(typst --version)"
    return
  fi

  echo "Installing typst..."
  ARCH=$(uname -m)
  case "$ARCH" in
    x86_64)  TARGET="typst-x86_64-unknown-linux-musl" ;;
    aarch64) TARGET="typst-aarch64-unknown-linux-musl" ;;
    *) echo "Unsupported architecture: $ARCH"; exit 1 ;;
  esac

  LATEST_URL="https://github.com/typst/typst/releases/latest/download/${TARGET}.tar.xz"
  TMP_DIR=$(mktemp -d)
  curl -fsSL "$LATEST_URL" -o "$TMP_DIR/typst.tar.xz"
  tar -xf "$TMP_DIR/typst.tar.xz" -C "$TMP_DIR"
  sudo mv "$TMP_DIR/$TARGET/typst" /usr/local/bin/typst
  sudo chmod +x /usr/local/bin/typst
  rm -rf "$TMP_DIR"

  echo "typst installed: $(typst --version)"
}

# ============================================================
# Deploy with Docker
# ============================================================
deploy_docker() {
  echo "=== Deploy with Docker ==="

  echo "[1/3] Building Docker image..."
  docker build -t "$APP_NAME" .

  echo "[2/3] Stopping old container..."
  docker rm -f "$APP_NAME" 2>/dev/null || true

  echo "[3/3] Starting new container..."
  docker run -d \
    --name "$APP_NAME" \
    --restart unless-stopped \
    -p "$PORT:3000" \
    "$APP_NAME"

  echo ""
  echo "Done! Service is running at http://localhost:$PORT"
  echo "View logs: docker logs -f $APP_NAME"
}

# ============================================================
# Deploy without Docker (directly on host)
# ============================================================
deploy_host() {
  echo "=== Deploy on Host ==="

  # Check Node.js
  if ! command -v node &>/dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js 18+."
    exit 1
  fi
  echo "Node.js: $(node --version)"

  # Check / install pnpm
  if ! command -v pnpm &>/dev/null; then
    echo "Installing pnpm..."
    npm install -g pnpm
  fi

  # Install typst
  install_typst

  # Install dependencies & build
  echo "[1/3] Installing dependencies..."
  pnpm install --frozen-lockfile

  echo "[2/3] Building..."
  pnpm build

  # Stop old process
  echo "[3/3] Starting service..."
  if command -v pm2 &>/dev/null; then
    pm2 delete "$APP_NAME" 2>/dev/null || true
    pm2 start node --name "$APP_NAME" -- .next/standalone/server.js
    pm2 save
    echo ""
    echo "Done! Managed by pm2."
    echo "View logs: pm2 logs $APP_NAME"
  else
    echo "pm2 not found, starting with nohup..."
    echo "Tip: install pm2 for process management: npm install -g pm2"
    kill $(lsof -t -i:$PORT) 2>/dev/null || true
    PORT=$PORT nohup node .next/standalone/server.js > app.log 2>&1 &
    echo ""
    echo "Done! PID: $!"
    echo "View logs: tail -f app.log"
  fi

  echo "Service is running at http://localhost:$PORT"
}

# ============================================================
# Main
# ============================================================
echo "=== Resume Builder Deploy Script ==="
echo ""

if command -v docker &>/dev/null; then
  deploy_docker
else
  echo "Docker not found, deploying directly on host..."
  deploy_host
fi
