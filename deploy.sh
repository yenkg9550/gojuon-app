#!/usr/bin/env sh

# 發生錯誤時執行終止
set -e

# 打包編譯
npm run build

# 進入打包後的資料夾
cd dist

# 建立 git 倉庫並提交
git init
git add -A
git commit -m 'deploy: 貓咪老師發布新版本 🐾'

# 部署到 GitHub 的 gh-pages 分支
# 這裡已經換成你的 HTTPS 路徑
git push -f https://github.com/yenkg9550/gojuon-app.git master:gh-pages

cd -