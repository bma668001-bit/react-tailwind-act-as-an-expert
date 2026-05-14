# 阿里云 ECS 部署说明

本项目按 `Next.js + Node.js + PM2 + Nginx` 部署到阿里云 ECS。

## 1. 推荐服务器环境

- Alibaba Cloud ECS：Ubuntu 22.04 LTS 或 Alibaba Cloud Linux 3
- Node.js：20 LTS
- Nginx：1.20+
- PM2：用于守护 Next.js 服务
- 开放安全组端口：`80`、`443`、`22`

## 2. 第一次初始化服务器

SSH 登录服务器后执行：

```bash
sudo apt update
sudo apt install -y nginx curl git rsync
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
sudo mkdir -p /var/www/ma-bin-portfolio/{current,shared,logs}
sudo chown -R $USER:$USER /var/www/ma-bin-portfolio
```

也可以直接使用项目内脚本：

```bash
cd /var/www/ma-bin-portfolio/current
chmod +x scripts/aliyun/*.sh
sudo scripts/aliyun/install-deps.sh
```

如果是 Alibaba Cloud Linux / CentOS 系发行版，用：

```bash
sudo yum install -y nginx curl git rsync
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs
sudo npm install -g pm2
sudo mkdir -p /var/www/ma-bin-portfolio/{current,shared,logs}
sudo chown -R $USER:$USER /var/www/ma-bin-portfolio
```

## 3. 上传代码

在本地项目目录执行，替换 `root@YOUR_ECS_IP`：

```bash
rsync -avz --delete \
  --exclude node_modules \
  --exclude .next \
  --exclude .git \
  ./ root@YOUR_ECS_IP:/var/www/ma-bin-portfolio/current/
```

也可以直接把项目压缩上传到 `/var/www/ma-bin-portfolio/current`。

## 4. 配置环境变量

在服务器上：

```bash
cd /var/www/ma-bin-portfolio/current
cp .env.example .env.production
nano .env.production
```

至少修改：

```bash
NEXT_PUBLIC_SITE_URL=http://你的公网IP或域名
ADMIN_TOKEN=一个足够长的随机字符串
ADMIN_ALLOWED_ORIGINS=http://你的公网IP,https://你的域名
ADMIN_DATA_FILE=/var/www/ma-bin-portfolio/shared/admin-items.json
```

可以用下面的命令生成后台 token：

```bash
openssl rand -hex 32
```

初始化后台数据文件：

```bash
mkdir -p /var/www/ma-bin-portfolio/shared
test -f /var/www/ma-bin-portfolio/shared/admin-items.json || echo '{"items":[]}' > /var/www/ma-bin-portfolio/shared/admin-items.json
```

## 5. 安装依赖并构建

```bash
cd /var/www/ma-bin-portfolio/current
npm ci
npm run build
```

如果没有 `package-lock.json`，用：

```bash
npm install
npm run build
```

也可以使用项目内部署脚本，它会自动安装依赖、初始化后台数据文件、构建并重启 PM2：

```bash
cd /var/www/ma-bin-portfolio/current
chmod +x scripts/aliyun/*.sh
scripts/aliyun/deploy-on-server.sh
```

## 6. 启动 Next.js 服务

```bash
cd /var/www/ma-bin-portfolio/current
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

检查：

```bash
pm2 status
curl http://127.0.0.1:3000
scripts/aliyun/check-health.sh http://127.0.0.1:3000
```

## 7. 配置 Nginx 反向代理

复制配置：

```bash
sudo cp deploy/aliyun/nginx.ma-bin-portfolio.conf /etc/nginx/conf.d/ma-bin-portfolio.conf
sudo nano /etc/nginx/conf.d/ma-bin-portfolio.conf
```

把：

```nginx
server_name YOUR_ALIYUN_PUBLIC_IP_OR_DOMAIN;
```

改成你的公网 IP 或域名，例如：

```nginx
server_name 123.123.123.123;
```

测试并重启：

```bash
sudo nginx -t
sudo systemctl enable nginx
sudo systemctl restart nginx
```

访问：

```text
http://你的公网IP
```

## 8. 后台接口使用

所有接口前缀：

```text
/api/admin
```

请求头：

```http
Authorization: Bearer 你的_ADMIN_TOKEN
```

状态检查：

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" http://你的公网IP/api/admin/status
```

列表：

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" http://你的公网IP/api/admin/items
```

新增：

```bash
curl -X POST http://你的公网IP/api/admin/items \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"首页横幅","description":"后台测试数据","category":"homepage","status":"draft"}'
```

更新：

```bash
curl -X PATCH http://你的公网IP/api/admin/items/ITEM_ID \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"published"}'
```

删除：

```bash
curl -X DELETE http://你的公网IP/api/admin/items/ITEM_ID \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

## 9. 后续域名和 HTTPS

域名解析到 ECS 公网 IP 后，把 Nginx 的 `server_name` 改成域名。

安装 HTTPS：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

然后把 `.env.production` 的：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
ADMIN_ALLOWED_ORIGINS=https://your-domain.com
```

最后重启：

```bash
pm2 restart ma-bin-portfolio --update-env
sudo systemctl reload nginx
```
