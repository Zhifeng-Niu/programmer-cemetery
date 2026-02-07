/**
 * 💀 Programmer Cemetery - Web App
 * 
 * 墓地Web界面
 */

const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = 3000

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
}

const HTML_TEMPLATE = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>💀 Programmer Cemetery</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
      min-height: 100vh;
      color: #e4e4e7;
    }
    
    .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
    
    header {
      text-align: center;
      margin-bottom: 50px;
    }
    
    h1 {
      font-size: 3rem;
      margin-bottom: 10px;
      background: linear-gradient(90deg, #ef4444, #f97316, #eab308);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .subtitle {
      color: #a1a1aa;
      font-size: 1.1rem;
    }
    
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
      margin-bottom: 50px;
    }
    
    .stat-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      padding: 24px;
      text-align: center;
    }
    
    .stat-number { font-size: 2.5rem; font-weight: bold; color: #f97316; }
    .stat-label { color: #a1a1aa; margin-top: 8px; }
    
    .cemetery {
      display: grid;
      gap: 24px;
    }
    
    .tombstone {
      background: linear-gradient(145deg, rgba(40,40,60,0.8), rgba(30,30,50,0.9));
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 32px;
      position: relative;
      overflow: hidden;
      transition: transform 0.3s, box-shadow 0.3s;
    }
    
    .tombstone:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }
    
    .tombstone::before {
      content: '💀';
      position: absolute;
      top: -20px;
      right: 20px;
      font-size: 80px;
      opacity: 0.1;
    }
    
    .tombstone-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
    }
    
    .project-name {
      font-size: 1.5rem;
      font-weight: bold;
      color: #fff;
    }
    
    .upvotes {
      background: rgba(239, 68, 68, 0.2);
      color: #ef4444;
      padding: 8px 16px;
      border-radius: 20px;
      font-weight: bold;
    }
    
    .meta {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }
    
    .tag {
      background: rgba(255,255,255,0.1);
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 0.85rem;
    }
    
    .description {
      color: #a1a1aa;
      line-height: 1.7;
      margin-bottom: 16px;
    }
    
    .epitaph {
      background: linear-gradient(90deg, rgba(239, 68, 68, 0.1), rgba(249, 115, 22, 0.1));
      border-left: 4px solid #ef4444;
      padding: 16px 20px;
      font-style: italic;
      color: #d4d4d8;
      margin-bottom: 16px;
    }
    
    .final-words {
      color: #71717a;
      font-size: 0.9rem;
    }
    
    .final-words::before {
      content: '💬 ';
    }
    
    .footer {
      text-align: center;
      margin-top: 60px;
      padding-top: 40px;
      border-top: 1px solid rgba(255,255,255,0.1);
      color: #71717a;
    }
    
    .add-btn {
      display: inline-block;
      background: linear-gradient(90deg, #ef4444, #f97316);
      color: white;
      padding: 16px 32px;
      border-radius: 30px;
      text-decoration: none;
      font-weight: bold;
      margin-top: 20px;
      transition: transform 0.2s;
    }
    
    .add-btn:hover {
      transform: scale(1.05);
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    
    .floating {
      animation: float 3s ease-in-out infinite;
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="floating">
      <h1>💀 Programmer Cemetery</h1>
      <p class="subtitle">每一个删除的commit，都是一段逝去的青春</p>
    </header>
    
    <div class="stats">
      <div class="stat-card">
        <div class="stat-number" id="totalTombstones">3</div>
        <div class="stat-label">总墓碑</div>
      </div>
      <div class="stat-card">
        <div class="stat-number" id="totalCode">11,508</div>
        <div class="stat-label">死亡代码</div>
      </div>
      <div class="stat-card">
        <div class="stat-number" id="avgAge">1年</div>
        <div class="stat-label">平均寿命</div>
      </div>
    </div>
    
    <div class="cemetery" id="cemetery"></div>
    
    <div class="footer">
      <p>🕯️ RIP - Every code deserves a funeral</p>
      <a href="https://github.com/stbz/programmer-cemetery" class="add-btn">
        ⭐ Star on GitHub
      </a>
    </div>
  </div>
  
  <script>
    const tombstones = {{TOMBSTONES}};
    
    document.getElementById('cemetery').innerHTML = tombstones.map(t => \`
      <div class="tombstone">
        <div class="tombstone-header">
          <h2 class="project-name">\${t.projectName}</h2>
          <span class="upvotes">▲ \${t.upvotes}</span>
        </div>
        <div class="meta">
          <span class="tag">⏱️ \${t.age}</span>
          <span class="tag">💻 \${t.language}</span>
          <span class="tag">\${getCauseEmoji(t.causeOfDeath)} \${t.causeOfDeath.replace('_', ' ')}</span>
        </div>
        <p class="description">\${t.description}</p>
        <div class="epitaph">"\${t.epitaph}"</div>
        \${t.finalWords ? \`<p class="final-words">\${t.finalWords}</p>\` : ''}
      </div>
    \`).join('')
    
    function getCauseEmoji(cause) {
      const emojis = {
        rewritten: '🔄',
        deprecated: '⏳',
        security_issue: '🔒',
        performance: '🐌',
        dependency: '🔗',
        product_decision: '📦',
        tech_debt: '🏚️',
        acquired: '💰',
        pivot: '🔀',
        funny: '🎭'
      }
      return emojis[cause] || '💀'
    }
  </script>
</body>
</html>
`

// 读取墓碑数据
function getTombstones() {
  const dbPath = path.join(__dirname, '..', 'database.json')
  try {
    const data = fs.readFileSync(dbPath, 'utf-8')
    return JSON.parse(data).tombstones
  } catch {
    // 返回示例数据
    return [
      {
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
      },
      {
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
      },
      {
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
      },
    ]
  }
}

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  const url = new URL(req.url, \`http://localhost:\${PORT}\`)
  
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const tombstones = getTombstones()
    const html = HTML_TEMPLATE.replace('{{TOMBSTONES}}', JSON.stringify(tombstones))
    
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(html)
  } else if (url.pathname === '/api/tombstones') {
    const tombstones = getTombstones()
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(tombstones))
  } else {
    res.writeHead(404)
    res.end('Not Found')
  }
})

server.listen(PORT, () => {
  console.log(\`
💀 Programmer Cemetery Web Server
  
  🚀 访问: http://localhost:\${PORT}
  
  按 Ctrl+C 停止服务器
  \`)
})
