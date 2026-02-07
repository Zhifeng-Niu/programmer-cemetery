# 🪦 程序员墓地 Programmer Cemetery

> 纪念所有"死掉"的代码、被废弃的功能、成为技术债的历史

## 🎭 项目介绍

这是一个纯纯的快乐项目——收集和纪念程序员们曾经写过、后来删掉/废弃/重构/重写的代码。

每一个被delete的commit、每一个"我们不用这个了"、每一次技术栈迁移，都是一座墓碑。

## 📁 项目结构

```
programmer-cemetery/
├── programmer-cemetery.ts   # 墓地入口 - 收录所有墓碑
├── quantum-speed-reader.ts  # 量子波动速读生成器 - 纯纯的无用代码
└── README.md
```

## 🚀 快速开始

```bash
# 克隆墓地
git clone https://github.com/yourusername/programmer-cemetery.git

# 访问墓地
cd programmer-cemetery
npx ts-node programmer-cemetery.ts

# 输出示例：
# 🪦 欢迎来到程序员墓地
# ==================================================
# 
# 1. RegEx 验证码解析器
#    死因: 被产品改成了滑块验证
#    享年: 2周
#    墓志铭: "它曾经能识别99%的验证码，直到验证码学会了自我进化"
#    ...
```

## 🪦 已收录墓碑

| 项目 | 享年 | 墓志铭 |
|------|------|--------|
| Vue 2.0 管理系统 | 8个月 | "RIP Composition API，Options API永不为奴！" |
| JQuery 分支 | 12年 | "IE6比它晚死，我佛了" |
| 内部Wiki系统 | 1年 | "它的墓志铭是空的，因为没人愿意写" |
| RegEx 验证码解析器 | 2周 | "验证码学会了自我进化" |

## 🎃 贡献墓碑

欢迎贡献你团队/公司/项目的墓碑！

```typescript
// 在 cemetery.ts 中添加你的墓碑
const cemetery: Tombstone[] = [
  {
    name: "你的项目名称",
    causeOfDeath: "被谁/为什么干掉了",
    age: "活了多久",
    epitaph: "墓志铭（最好搞笑一点）",
    killedBy: "凶手",
    dateOfDeath: "YYYY-MM-DD"
  }
]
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

## 🔧 技术栈

- **语言**: TypeScript
- **运行时**: Node.js
- **依赖**: 0（零依赖，纯手写）

## 📜 许可证

MIT License - 愿所有代码都能被温柔以待

## 🎯 计划

- [ ] 添加更多墓碑
- [ ] 支持命令行参数添加墓碑
- [ ] 生成可视化墓地地图
- [ ] 每年清明节自动运行

---

**RIP** 🕯️

*Every code deserves a funeral.*
