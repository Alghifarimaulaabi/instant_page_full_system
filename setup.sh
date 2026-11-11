#!/bin/bash
# ============================================
# InstanPage - Setup Script
# Jalankan script ini di terminal dengan:
#   chmod +x setup.sh && ./setup.sh
# ============================================

set -e

YELLOW='\033[1;33m'
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_step() { echo -e "\n${BLUE}==>${NC} ${YELLOW}$1${NC}"; }
print_ok()   { echo -e "  ${GREEN}✓${NC} $1"; }
print_err()  { echo -e "  ${RED}✗${NC} $1"; }

echo -e "${GREEN}"
echo "  ___           _              ____"
echo " |_ _|_ __  ___| |_ __ _ _ __ |  _ \ __ _  __ _  ___"
echo "  | || '_ \/ __| __/ _\` | '_ \| |_) / _\` |/ _\` |/ _ \\"
echo "  | || | | \__ \ || (_| | | | |  __/ (_| | (_| |  __/"
echo " |___|_| |_|___/\__\__,_|_| |_|_|   \__,_|\__, |\___|"
echo "                                            |___/"
echo -e "${NC}"
echo "  Setup Script untuk Development Environment"
echo "=============================================="

# -----------------------------------------------
# 1. Cek Node.js
# -----------------------------------------------
print_step "Memeriksa Node.js..."
if command -v node &> /dev/null; then
  NODE_VERSION=$(node --version)
  print_ok "Node.js sudah terinstall: $NODE_VERSION"
else
  print_err "Node.js tidak ditemukan. Install dari https://nodejs.org atau gunakan nvm"
  exit 1
fi

# -----------------------------------------------
# 2. Cek pnpm
# -----------------------------------------------
print_step "Memeriksa pnpm..."
if command -v pnpm &> /dev/null; then
  PNPM_VERSION=$(pnpm --version)
  print_ok "pnpm sudah terinstall: $PNPM_VERSION"
else
  print_step "Menginstall pnpm..."
  npm install -g pnpm
  print_ok "pnpm berhasil diinstall"
fi

# -----------------------------------------------
# 3. Cek Docker
# -----------------------------------------------
print_step "Memeriksa Docker..."
if command -v docker &> /dev/null; then
  DOCKER_VERSION=$(docker --version)
  print_ok "Docker sudah terinstall: $DOCKER_VERSION"
else
  print_err "Docker tidak ditemukan. Install dari https://docs.docker.com/engine/install/ubuntu/"
  exit 1
fi

# -----------------------------------------------
# 4. Tambah user ke group docker (agar tidak perlu sudo)
# -----------------------------------------------
print_step "Memeriksa akses Docker (tanpa sudo)..."
if docker info &> /dev/null; then
  print_ok "Docker bisa digunakan tanpa sudo"
else
  echo -e "  ${YELLOW}Menambahkan user ke group docker (butuh password sudo)...${NC}"
  sudo usermod -aG docker "$USER"
  print_ok "User ditambahkan ke group docker"
  echo -e "  ${YELLOW}⚠ Jalankan ulang script ini setelah logout dan login kembali${NC}"
  echo -e "  ${YELLOW}  atau jalankan: newgrp docker${NC}"
  # Coba jalankan sisa dengan newgrp
  exec newgrp docker "$0" "$@"
fi

# -----------------------------------------------
# 5. Install dependencies npm
# -----------------------------------------------
print_step "Menginstall dependencies Node.js..."
cd /home/runnri/Documents/instanpage
pnpm install
print_ok "Dependencies berhasil diinstall"

# -----------------------------------------------
# 6. Jalankan Docker services (Postgres + MinIO)
# -----------------------------------------------
print_step "Menjalankan Docker services (PostgreSQL + MinIO)..."
docker compose up -d postgres minio
print_ok "Docker services berjalan"

# -----------------------------------------------
# 7. Tunggu Postgres siap
# -----------------------------------------------
print_step "Menunggu PostgreSQL siap..."
MAX_WAIT=60
WAITED=0
until docker compose exec -T postgres pg_isready -U postgres -d instanpage &> /dev/null; do
  if [ $WAITED -ge $MAX_WAIT ]; then
    print_err "PostgreSQL tidak siap setelah ${MAX_WAIT}s. Cek log: docker compose logs postgres"
    exit 1
  fi
  echo -n "."
  sleep 2
  WAITED=$((WAITED + 2))
done
echo ""
print_ok "PostgreSQL siap!"

# -----------------------------------------------
# 8. Run Prisma migrations
# -----------------------------------------------
print_step "Menjalankan Prisma DB push (sync schema ke database)..."
pnpm prisma db push
print_ok "Schema database berhasil disinkronkan"

# -----------------------------------------------
# 9. Generate Prisma Client
# -----------------------------------------------
print_step "Generate Prisma Client..."
pnpm prisma generate
print_ok "Prisma Client berhasil digenerate"

# -----------------------------------------------
# 10. Status akhir
# -----------------------------------------------
echo ""
echo -e "${GREEN}=============================================="
echo "  ✓ Setup selesai!"
echo "=============================================="
echo -e "${NC}"
echo "  Services yang berjalan:"
echo "  • PostgreSQL  → localhost:5433"
echo "  • MinIO API   → localhost:9000"
echo "  • MinIO UI    → http://localhost:9001  (admin / password123)"
echo ""
echo "  Untuk menjalankan dev server:"
echo -e "  ${YELLOW}  pnpm dev${NC}"
echo ""
echo "  Perintah berguna lainnya:"
echo "    pnpm prisma studio     → Buka database GUI"
echo "    docker compose down    → Matikan Docker services"
echo "    docker compose logs    → Lihat log Docker"
echo ""
