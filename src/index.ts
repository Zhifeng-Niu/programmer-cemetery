/**
 * 💀 Programmer Cemetery - Core Engine
 * 
 * 程序员墓地核心引擎
 * 
 * 产品定位：
 * - 收集和展示"死掉的代码"故事
 * - 程序员们分享删除代码的经过
 * - 形成一个"代码墓地"社区
 * 
 * @see https://github.com/stbz/programmer-cemetery
 */

import { v4 as uuidv4 } from 'uuid'

// ============ 类型定义 ============

export type Language = 
  | 'TypeScript' | 'JavaScript' | 'Python' | 'Java' 
  | 'Go' | 'Rust' | 'C++' | 'PHP' | 'Ruby' | 'Swift'
  | 'Kotlin' | 'Other'

export type DeathCause = 
  | 'rewritten'        // 重写了
  | 'deprecated'       // 被废弃了
  | 'security_issue'    // 安全问题
  | 'performance'      // 性能问题
  | 'dependency'       // 依赖挂了
  | 'product_decision' // 产品决定
  | 'tech_debt'        // 技术债
  | 'acquired'         // 被收购了
  | 'pivot'            // 业务转型
  | 'funny'           // 就是想删

export interface Tombstone {
  id: string
  projectName: string
  originalAuthor: string
  causeOfDeath: DeathCause
  description: string
  epitaph: string
  age: string  // 存活时间
  language: Language
  linesOfCode: number
  dateOfDeath: string
  upvotes: number
  tags: string[]
  memoryLane?: MemoryLane
  finalWords?: string
}

export interface MemoryLane {
  commits: Commit[]
  contributors: string[]
  lastMaintainer?: string
  stars?: number
  forks?: number
}

export interface Commit {
  hash: string
  message: string
  date: string
  author: string
}

// ============ 核心功能 ============

/**
 * 创建墓碑
 */
export function createTombstone(data: {
  projectName: string
  originalAuthor: string
  causeOfDeath: DeathCause
  description: string
  epitaph: string
  age: string
  language: Language
  linesOfCode: number
  dateOfDeath: string
  tags?: string[]
  finalWords?: string
}): Tombstone {
  return {
    id: uuidv4(),
    upvotes: 0,
    memoryLane: {
      commits: [],
      contributors: [],
    },
    ...data,
  }
}

/**
 * 获取死亡原因的中文描述
 */
export function getDeathCauseDescription(cause: DeathCause): string {
  const descriptions: Record<DeathCause, string> = {
    rewritten: '🔄 被重写了',
    deprecated: '⏳ 被废弃了',
    security_issue: '🔒 安全问题',
    performance: '🐌 性能问题',
    dependency: '🔗 依赖挂了',
    product_decision: '📦 产品决定',
    tech_debt: '🏚️ 技术债',
    acquired: '💰 被收购了',
    pivot: '🔀 业务转型',
    funny: '🎭 就是想删',
  }
  return descriptions[cause]
}

/**
 * 计算墓碑等级（根据存活时间）
 */
export function calculateTombstoneLevel(age: string): 'infant' | 'child' | 'teenager' | 'adult' | 'ancient' {
  const match = age.match(/(\d+)/)
  if (!match) return 'infant'
  
  const months = parseInt(match[1])
  
  if (months < 1) return 'infant'        // < 1个月
  if (months < 6) return 'child'          // < 6个月
  if (months < 12) return 'teenager'      // < 1年
  if (months < 24) return 'adult'         // < 2年
  return 'ancient'                        // > 2年
}

// ============ 示例墓碑 ============

export const exampleTombstones: Tombstone[] = [
  {
    id: '1',
    projectName: 'jQuery-Mobile-Todo',
    originalAuthor: '前端小张',
    causeOfDeath: 'product_decision',
    description: '一个用jQuery Mobile写的Todo App，当时觉得移动端是未来，结果老板说要All in React Native',
    epitaph: 'RIP jQuery Mobile，2015年的移动端梦想',
    age: '8个月',
    language: 'JavaScript',
    linesOfCode: 2340,
    dateOfDeath: '2016-03-15',
    upvotes: 233,
    tags: ['jQuery', '移动端', '青春'],
    finalWords: '下辈子我要投胎成React',
    memoryLane: {
      commits: [
        { hash: 'abc123', message: 'init project', date: '2015-07-01', author: '前端小张' },
        { hash: 'def456', message: 'add delete feature', date: '2015-08-15', author: '前端小张' },
      ],
      contributors: ['前端小张', '实习生小李'],
      stars: 12,
      forks: 3,
    },
  },
  {
    id: '2',
    projectName: 'Cron-Job-Monitor',
    originalAuthor: '运维老王',
    causeOfDeath: 'rewritten',
    description: '用Bash写的定时任务监控脚本，后来被一个Go写的监控系统取代了',
    epitaph: '200行Bash vs 5000行Go，我输了',
    age: '3年2个月',
    language: 'Shell',
    linesOfCode: 234,
    dateOfDeath: '2023-11-20',
    upvotes: 567,
    tags: ['运维', 'Bash', '黑魔法'],
    finalWords: 'grep awk sed，永远的神',
    memoryLane: {
      commits: [],
      contributors: ['运维老王', 'DBA小陈'],
      stars: 89,
      forks: 23,
    },
  },
  {
    id: '3',
    projectName: 'AngularJS-Admin',
    originalAuthor: '全栈小明',
    causeOfDeath: 'pivot',
    description: 'Angular 1.x写的后台管理系统，Angular 2发布那天，整个世界都变了',
    epitaph: 'Angular 2发布会当天，我的Angular 1代码也跟着去世了',
    age: '1年3个月',
    language: 'TypeScript',
    linesOfCode: 8934,
    dateOfDeath: '2016-10-05',
    upvotes: 1205,
    tags: ['AngularJS', '后悔', '前端'],
    finalWords: '我再也不追新版本了',
    memoryLane: {
      commits: [],
      contributors: ['全栈小明', '前端小红'],
      stars: 45,
      forks: 12,
    },
  },
]

// ============ 墓地统计 ============

export interface CemeteryStats {
  totalTombstones: number
  totalLinesOfCode: number
  topDeathCauses: { cause: DeathCause; count: number }[]
  oldestProject: Tombstone | null
  newestProject: Tombstone | null
  languages: { language: Language; count: number }[]
}

export function calculateStats(tombstones: Tombstone[]): CemeteryStats {
  const deathCauseCounts: Record<DeathCause, number> = {} as any
  const languageCounts: Record<Language, number> = {} as any
  
  tombstones.forEach(t => {
    deathCauseCounts[t.causeOfDeath] = (deathCauseCounts[t.causeOfDeath] || 0) + 1
    languageCounts[t.language] = (languageCounts[t.language] || 0) + 1
  })

  const sortedCauses = Object.entries(deathCauseCounts)
    .map(([cause, count]) => ({ cause: cause as DeathCause, count }))
    .sort((a, b) => b.count - a.count)

  const sortedLanguages = Object.entries(languageCounts)
    .map(([language, count]) => ({ language: language as Language, count }))
    .sort((a, b) => b.count - a.count)

  return {
    totalTombstones: tombstones.length,
    totalLinesOfCode: tombstones.reduce((sum, t) => sum + t.linesOfCode, 0),
    topDeathCauses: sortedCauses,
    oldestProject: tombstones.reduce((oldest, t) => {
      return !oldest || new Date(t.dateOfDeath) < new Date(oldest.dateOfDeath) ? t : oldest
    }, null as Tombstone | null),
    newestProject: tombstones.reduce((newest, t) => {
      return !newest || new Date(t.dateOfDeath) > new Date(newest.dateOfDeath) ? t : newest
    }, null as Tombstone | null),
    languages: sortedLanguages,
  }
}

// ============ 导出 ============

export default {
  createTombstone,
  getDeathCauseDescription,
  calculateTombstoneLevel,
  calculateStats,
  exampleTombstones,
}
