# 💀 Programmer Cemetery

> 🪦 每一个删除的commit，都是一段逝去的青春

[![npm](https://img.shields.io/npm/v/programmer-cemetery)](https://npmjs.com/package/programmer-cemetery)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🎭 是什么？

**程序员墓地** 是一个纪念"死掉的代码"的开源项目。

当你删掉一个项目、重构一段代码、放弃一个技术栈时——它们不是消失了，它们只是去了墓地。

这个项目收集这些墓碑，分享背后的故事，让逝去的代码在记忆中永存。

## ✨ 特性

- 💀 **墓碑创建** - 为死掉的代码建立墓碑
- 📖 **墓地浏览** - 参观其他程序员的墓地
- 📊 **统计分析** - 看看什么死因最常见
- 🎲 **随机墓地** - 每天学一个新死法
- 🤖 **CLI工具** - 终端也能逛墓地

## 🚀 快速开始

### 方式一：命令行

```bash
# 安装CLI
npm install -g programmer-cemetery

# 添加新墓碑
npx programmer-cemetery add

# 列出所有墓碑
npx programmer-cemetery list

# 查看统计
npx programmer-cemetery stats

# 随机墓地
npx programmer-cemetery random
```

### 方式二：在线体验

访问 **[cemetery.stbz.me](https://cemetery.stbz.me)** (即将上线)

## 📖 示例墓碑

### 🪦 jQuery-Mobile-Todo

> **存活**: 8个月 | **语言**: JavaScript | **凶手**: 产品决定

```
RIP jQuery Mobile，2015年的移动端梦想

"下辈子我要投胎成React"
```

### 🪦 Cron-Job-Monitor

> **存活**: 3年2个月 | **语言**: Shell | **凶手**: 被重写

```
200行Bash vs 5000行Go，我输了

"grep awk sed，永远的神"
```

### 🪦 AngularJS-Admin

> **存活**: 1年3个月 | **语言**: TypeScript | **凶手**: Angular 2

```
Angular 2发布会当天，我的Angular 1代码也跟着去世了

"我再也不追新版本了"
```

## 🏗️ 项目结构

```
programmer-cemetery/
├── src/
│   └── index.ts           # 核心引擎
├── bin/
│   └── cli.ts             # CLI工具
├── database.json          # 墓地数据库
├── package.json
├── tsconfig.json
└── README.md
```

## 🎯 死亡原因分类

| 死因 | 描述 | 示例 |
|------|------|------|
| 🔄 被重写 | 技术升级/架构重构 | Bash → Go, jQuery → React |
| ⏳ 被废弃 | 版本停止维护 | Angular 1.x, Python 2 |
| 🔒 安全问题 | 漏洞/后门 | 古老的密码存储 |
| 🐌 性能瓶颈 | 太慢/资源占用 | O(n²) 的算法 |
| 📦 产品决定 | 产品线调整 | 整个功能被砍 |
| 🔀 业务转型 | 业务方向变更 | 从Web到Mobile |
| 🏚️ 技术债 | 欠债太多 | 那个没人敢动的模块 |

## 🤝 贡献墓碑

欢迎贡献你团队的墓碑！最简单的方

```bash
# 方式1: CLI添加
npx programmer-cemetery add

# 方式2: GitHub PR
# 1. Fork 本仓库
# 2. 编辑 database.json
# 3. 提交 PR
```

## 📊 墓地统计

```
总墓碑数: 3
死亡代码: 11,508 行

主要死因:
  1. 🔄 被重写 (1)
  2. 📦 产品决定 (1)
  3. 🔀 业务转型 (1)
```

## 💡 初衷

```
每一个删除的commit，都是一段逝去的青春
每一个废弃的功能，都是一次理想主义的死亡
每一个重构的决定，都是向现实的妥协

但请记住：
它们曾经工作过（大概）
它们曾经被测试过（可能）
它们曾经被交付过（好像）
```

## 🎃 路线图

- [x] CLI 工具
- [x] 墓碑数据库
- [ ] Web 界面
- [ ] 墓地地图可视化
- [ ] 每年清明节活动
- [ ] GitHub Action 自动发现死代码

## 📝 License

MIT - 愿所有代码都能被温柔以待

## 🕯️ RIP

*Every code deserves a funeral.*

---

**项目地址**: [github.com/stbz/programmer-cemetery](https://github.com/stbz/programmer-cemetery)
