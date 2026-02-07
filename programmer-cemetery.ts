/**
 * 🪦 程序员墓地 - 纪念那些"死掉"的代码
 * 
 * 每一个被删除的commit、每一个被废弃的功能、
 * 每一次"我们不用这个了"，都是一座墓碑
 */

interface Tombstone {
  name: string
  causeOfDeath: string
  age: string  // 代码存活时间
  epitaph: string
  killedBy: string
  dateOfDeath: string
}

const cemetery: Tombstone[] = [
  {
    name: "RegEx 验证码解析器",
    causeOfDeath: "被产品改成了滑块验证",
    age: "2周",
    epitaph: "它曾经能识别99%的验证码，直到验证码学会了自我进化",
    killedBy: "前端负责人Peter",
    dateOfDeath: "2024-03-15"
  },
  {
    name: "微服务X部署脚本",
    causeOfDeath: "整个服务被废弃了",
    age: "3个月",
    epitaph: "写了200行Bash脚本，就为了省下5分钟的docker compose up",
    killedBy: "架构师Dave",
    dateOfDeath: "2024-05-20"
  },
  {
    name: "Vue 2.0 管理系统",
    causeOfDeath: "Vue 3发布了",
    age: "8个月",
    epitaph: "RIP Composition API，Options API永不为奴！",
    killedBy: "尤雨溪",
    dateOfDeath: "2023-01-07"
  },
  {
    name: "内部Wiki系统",
    causeOfDeath: "没人写文档",
    age: "1年",
    epitaph: "它的墓志铭是空的，因为没人愿意写",
    killedBy: "全团队",
    dateOfDeath: "2024-08-01"
  },
  {
    name: "JQuery 分支",
    causeOfDeath: "IE11终于死了",
    age: "12年",
    epitaph: "IE6比它晚死，我佛了",
    killedBy: "微软自己",
    dateOfDeath: "2022-06-15"
  }
]

function visitCemetery() {
  console.log('🪦 欢迎来到程序员墓地')
  console.log('='.repeat(50))
  
  cemetery.forEach((tomb, i) => {
    console.log(`\n${i + 1}. ${tomb.name}`)
    console.log(`   死因: ${tomb.causeOfDeath}`)
    console.log(`   享年: ${tomb.age}`)
    console.log(`   墓志铭: "${tomb.epitaph}"`)
    console.log(`   凶手: ${tomb.killedBy}`)
    console.log(`   死亡日期: ${tomb.dateOfDeath}`)
  })
  
  console.log('\n' + '='.repeat(50))
  console.log('💡 温馨提示：')
  console.log('今天你写的代码，明天可能就是这里的一座墓碑')
  console.log('所以——好好写，死了也体面 🎃')
}

visitCemetery()

// 每年清明节自动运行
// cron: 0 0 4 4 *
