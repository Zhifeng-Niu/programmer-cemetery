#!/usr/bin/env node
/**
 * 💀 Programmer Cemetery CLI
 * 
 * 命令行工具：快速添加墓碑
 * 
 * 使用方法：
 *   npx programmer-cemetery add          # 添加新墓碑
 *   npx programmer-cemetery list         # 列出所有墓碑
 *   npx programmer-cemetery random       # 随机显示一个
 *   npx programmer-cemetery stats       # 查看统计
 *   npx programmer-cemetery generate    # 生成墓碑图片
 */

import * as readline from 'readline'
import {
  Tombstone,
  DeathCause,
  Language,
  createTombstone,
  getDeathCauseDescription,
  calculateStats,
  exampleTombstones,
} from './index'

// ============ CLI 颜色 ============

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  gray: '\x1b[90m',
}

function color(text: string, colorCode: string): string {
  return `${colorCode}${text}${colors.reset}`
}

// ============ CLI 实现 ============

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim())
    })
  })
}

async function addTombstone(): Promise<void> {
  console.log('\n💀 添加新墓碑\n')
  console.log(color('='.repeat(50), colors.gray))
  console.log(color('每个墓碑都是一段逝去的青春', colors.cyan))
  console.log(color('='.repeat(50), colors.gray))
  console.log()

  const projectName = await ask('项目名称: ')
  const originalAuthor = await ask('原作者/团队: ')
  
  console.log('\n死亡原因:')
  const deathCauses: DeathCause[] = [
    'rewritten', 'deprecated', 'security_issue', 'performance',
    'dependency', 'product_decision', 'tech_debt', 'acquired', 'pivot', 'funny',
  ]
  deathCauses.forEach((cause, i) => {
    console.log(`  ${i + 1}. ${getDeathCauseDescription(cause)}`)
  })
  const causeChoice = await ask('选择死亡原因 (1-10): ')
  const causeOfDeath = deathCauses[parseInt(causeChoice) - 1] || 'funny'
  
  const description = await ask('\n死亡经过（描述一下怎么死的）: ')
  const epitaph = await ask('墓志铭（搞笑一点）: ')
  const age = await ask('存活时间 (如: 8个月, 3年): ')
  
  console.log('\n编程语言:')
  const languages: Language[] = [
    'TypeScript', 'JavaScript', 'Python', 'Java', 'Go', 'Rust', 'C++', 'PHP', 'Ruby', 'Swift', 'Kotlin', 'Other',
  ]
  languages.forEach((lang, i) => console.log(`  ${i + 1}. ${lang}`))
  const langChoice = await ask('选择语言 (1-12): ')
  const language = languages[parseInt(langChoice) - 1] || 'Other'
  
  const linesOfCode = parseInt(await ask('\n代码行数: ')) || 100
  const dateOfDeath = await ask('死亡日期 (YYYY-MM-DD): ')
  const tags = await ask('标签（逗号分隔）: ').then(t => t.split(',').map(s => s.trim()).filter(Boolean))
  const finalWords = await ask('临终遗言: ')

  const tombstone = createTombstone({
    projectName,
    originalAuthor,
    causeOfDeath,
    description,
    epitaph,
    age,
    language,
    linesOfCode,
    dateOfDeath,
    tags,
    finalWords,
  })

  console.log('\n')
  console.log(color('🎉 墓碑创建成功！', colors.green))
  console.log(color('='.repeat(50), colors.gray))
  displayTombstone(tombstone)
  console.log(color('='.repeat(50), colors.gray))
  
  // 保存到本地JSON
  saveToFile(tombstone)
}

function displayTombstone(tombstone: Tombstone): void {
  console.log()
  console.log(color(`  🪦 ${tombstone.projectName}`, colors.red))
  console.log()
  console.log(`     ${color('存活:', colors.gray)} ${tombstone.age}`)
  console.log(`     ${color('语言:', colors.gray)} ${tombstone.language}`)
  console.log(`     ${color('代码:', colors.gray)} ${tombstone.linesOfCode} 行`)
  console.log(`     ${color('凶手:', colors.gray)} ${getDeathCauseDescription(tombstone.causeOfDeath)}`)
  console.log()
  console.log(`     ${color('"', colors.gray)}${tombstone.epitaph}${color('"', colors.gray)}`)
  console.log()
  if (tombstone.finalWords) {
    console.log(`     ${color('💬', colors.gray)} ${tombstone.finalWords}`)
    console.log()
  }
  console.log(`     ${color('─'.repeat(40), colors.gray)}`)
  console.log(`     ${color(` upvotes: ${tombstone.upvotes}`, colors.yellow)}`)
}

function listTombstones(): void {
  console.log('\n💀 程序员墓地\n')
  console.log(color('='.repeat(50), colors.gray))
  
  exampleTombstones.forEach(displayTombstone)
  
  console.log(color('='.repeat(50), colors.gray))
  console.log(color(`共 ${exampleTombstones.length} 座墓碑`, colors.cyan))
}

function showStats(): void {
  const stats = calculateStats(exampleTombstones)
  
  console.log('\n📊 墓地统计\n')
  console.log(color('='.repeat(50), colors.gray))
  console.log()
  console.log(`  总墓碑数: ${color(stats.totalTombstones.toString(), colors.green)}`)
  console.log(`  死亡代码: ${color(stats.totalLinesOfCode.toString(), colors.red)} 行`)
  console.log()
  
  console.log(`  ${color('主要死因 Top 5:', colors.cyan)}`)
  stats.topDeathCauses.slice(0, 5).forEach((item, i) => {
    const bar = '█'.repeat(item.count).padEnd(5)
    console.log(`    ${i + 1}. ${bar} ${getDeathCauseDescription(item.cause)} (${item.count})`)
  })
  
  console.log()
  console.log(`  ${color('最老墓碑:', colors.cyan)} ${stats.oldestProject?.projectName || 'N/A'}`)
  console.log(`  ${color('最新墓碑:', colors.cyan)} ${stats.newestProject?.projectName || 'N/A'}`)
  console.log()
  console.log(color('='.repeat(50), colors.gray))
}

function saveToFile(tombstone: Tombstone): void {
  const fs = require('fs')
  const path = require('path')
  
  const dbPath = path.join(__dirname, '..', 'database.json')
  let database: { tombstones: Tombstone[] } = { tombstones: [] }
  
  try {
    if (fs.existsSync(dbPath)) {
      database = JSON.parse(fs.readFileSync(dbPath, 'utf-8'))
    }
  } catch {
    database = { tombstones: [] }
  }
  
  database.tombstones.unshift(tombstone)
  fs.writeFileSync(dbPath, JSON.stringify(database, null, 2))
  
  console.log(color(`\n📁 已保存到 ${dbPath}`, colors.gray))
}

// ============ 主入口 ============

async function main() {
  const args = process.argv.slice(2)
  const command = args[0] || 'help'

  switch (command) {
    case 'add':
      await addTombstone()
      break
    case 'list':
      listTombstones()
      break
    case 'stats':
      showStats()
      break
    case 'random':
      const random = exampleTombstones[Math.floor(Math.random() * exampleTombstones.length)]
      console.log('\n🎲 随机墓地\n')
      displayTombstone(random)
      break
    case 'help':
    default:
      console.log(`
💀 Programmer Cemetery CLI v1.0

  ${color('npx programmer-cemetery add', colors.cyan)}   - 添加新墓碑
  ${color('npx programmer-cemetery list', colors.cyan)}  - 列出所有墓碑
  ${color('npx programmer-cemetery stats', colors.cyan)}  - 查看统计
  ${color('npx programmer-cemetery random', colors.cyan)} - 随机显示

  ${color('npm install -g programmer-cemetery', colors.gray)}
      `)
  }

  rl.close()
}

main()
