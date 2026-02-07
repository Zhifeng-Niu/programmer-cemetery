#!/bin/bash
# 🚀 推送程序员墓地到GitHub

# 1. 首先设置你的GitHub Token
# export GH_TOKEN=ghp_xxxxxxxxxxxx

# 2. 运行此脚本
# bash push-to-github.sh

# 如果还没有GitHub仓库，此脚本会自动创建

REPO_NAME="programmer-cemetery"
REPO_DESC="🪦 程序员墓地 - 纪念所有死掉的代码"

echo "🚀 准备推送 $REPO_NAME 到GitHub..."

# 检查是否有token
if [ -z "$GH_TOKEN" ]; then
    echo "❌ 请先设置GitHub Token:"
    echo '   export GH_TOKEN=ghp_your_token_here'
    echo ""
    echo "💡 获取Token: https://github.com/settings/tokens"
    echo "   需要权限: repo"
    exit 1
fi

# 尝试创建仓库
echo "📦 创建GitHub仓库..."
RESPONSE=$(curl -s -X POST \
  -H "Authorization: token $GH_TOKEN" \
  -d "{\"name\":\"$REPO_NAME\",\"description\":\"$REPO_DESC\",\"public\":true}" \
  "https://api.github.com/user/repos")

# 检查是否创建成功
if echo "$RESPONSE" | grep -q "full_name"; then
    echo "✅ 仓库创建成功!"
else
    # 可能仓库已存在，忽略错误
    if echo "$RESPONSE" | grep -q "already exists"; then
        echo "✅ 仓库已存在"
    else
        echo "⚠️  创建仓库遇到问题，但继续尝试推送..."
    fi
fi

# 添加远程仓库
git remote add origin https://github.com/stbz/$REPO_NAME.git 2>/dev/null || true

# 推送
echo "📤 推送到GitHub..."
git push -u origin main

echo ""
echo "🎉 完成！访问: https://github.com/stbz/$REPO_NAME"
