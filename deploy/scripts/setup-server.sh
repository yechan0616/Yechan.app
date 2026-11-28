#!/usr/bin/env bash
# One-time setup for a fresh Ubuntu 24.04 LTS server. Run as root:
#   curl -fsSL <raw url> | bash -s -- "<ssh public key>" "<repo ssh url>"
set -euo pipefail

SSH_KEY="${1:?SSH public key for the deploy user}"
REPO="${2:?Repository SSH URL (read-only deploy key)}"
APP_DIR=/srv/yechan
BACKUP_DIR=/srv/yechan-backups

export DEBIAN_FRONTEND=noninteractive

apt-get update
apt-get -y upgrade
apt-get -y install ca-certificates curl git ufw fail2ban unattended-upgrades
dpkg-reconfigure -f noninteractive unattended-upgrades

timedatectl set-timezone Asia/Seoul

if ! id deploy >/dev/null 2>&1; then
  adduser --disabled-password --gecos '' deploy
fi
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
echo "$SSH_KEY" > /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys

cat > /etc/ssh/sshd_config.d/99-yechan.conf <<'SSHD'
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
SSHD
systemctl reload ssh

ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
ufw --force enable

systemctl enable --now fail2ban

install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list
apt-get update
apt-get -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
usermod -aG docker deploy

MEM_KB=$(awk '/MemTotal/ {print $2}' /proc/meminfo)
if [ "$MEM_KB" -lt 4000000 ] && [ ! -f /swapfile ]; then
  fallocate -l 2G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

install -d -o deploy -g deploy "$APP_DIR" "$BACKUP_DIR"
if [ ! -d "$APP_DIR/.git" ]; then
  sudo -u deploy git clone "$REPO" "$APP_DIR"
fi

echo "0 4 * * * deploy $APP_DIR/deploy/scripts/backup.sh >> /var/log/yechan-backup.log 2>&1" \
  > /etc/cron.d/yechan-backup
touch /var/log/yechan-backup.log
chown deploy:deploy /var/log/yechan-backup.log

cat <<'DONE'

Server setup complete. Next, as the deploy user:
  1. Add a read-only deploy key to GitHub if the clone above failed, then clone again.
  2. cp /srv/yechan/deploy/.env.example /srv/yechan/deploy/.env and fill in real values.
  3. echo <token with read:packages> | docker login ghcr.io -u <github user> --password-stdin
  4. Point DNS (yechan.app, www, studio) to this server, then run deploy/scripts/deploy.sh.
DONE
