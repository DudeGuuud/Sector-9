你现在是一名全栈 3D 游戏工程师兼叙事设计师。
请基于以下需求，生成一个完整的 可运行游戏 Demo 结构 / 原型代码 / 设计文档。
技术栈：Three.js + JavaScript (ES6+) + Vercel Serverless API + Cloudflare R2/Supabase 存储

🎮 一、项目概念

游戏风格：SCP 实验室 / 收容设施 / 搜打撤玩法。
玩家探索一个由程序生成的地下实验室，内含不同房间（走廊、控制室、收容区、机房、储藏室）。
玩家可上传自己的「收容物」并定义其外观与行为。
目标：

搜索目标物（实验档案 / SCP 实体）

触发剧情与逃脱

（可扩展）多人合作 / 战斗模式

🏗️ 二、场景生成算法（重点实现）
🧩 1. 房间与走廊结构

采用 Procedural Generation：

Grammar-based / L-System 控制建筑拓扑；

Wave Function Collapse (WFC) 拼接房间模板；

Perlin Noise 控制地形/房间密度；

可配置参数：

{
  seed: 42,
  density: 0.6,
  corridorLength: [10, 20],
  roomTypes: ["control", "containment", "storage", "office"]
}

🧱 2. 建筑几何生成

每个房间为一个 RoomPrefab：

class RoomPrefab {
  constructor(type, size, position) { ... }
  build() {
    // 基于 BoxGeometry + 门窗 openings
    // 调用 ShapeGrammar 规则扩展建筑细节
  }
}


使用 Shape Grammar 定义体量和细节：

<Room> ::= <Base> <Door> <Roof> <Details>
<Details> ::= <Pipes> | <Lights> | <Panels>

🎨 三、材质与贴图系统（程序化生成）

使用真实感 PBR 材质：

名称	用途	来源
Metal Panels	墙体	ambientCG / PolyHaven
Concrete Floor	地面	CC0 材质
Glass	控制室窗户	自定义 Shader
Warning Decal / Text	收容门标志	CanvasTexture 程序绘制

贴图加载示例：

const loader = new THREE.TextureLoader();
const metal = loader.load('/textures/metal_panels_diffuse.jpg');
metal.wrapS = metal.wrapT = THREE.RepeatWrapping;
metal.repeat.set(2, 1);

const material = new THREE.MeshStandardMaterial({
  map: metal,
  normalMap: loader.load('/textures/metal_panels_normal.jpg'),
  roughness: 0.4,
  metalness: 0.6
});

👾 四、收容物系统（玩家自定义）

允许玩家上传 GLTF 模型 + JSON 行为定义：

{
  "id": "scp_173",
  "model": "/uploads/scp_173.glb",
  "behavior": {
    "type": "chaser",
    "speed": 4.5,
    "attackRange": 2.0
  },
  "triggers": [
    {"event": "player_look_away", "action": "move_toward_player"}
  ]
}


行为通过类继承实现：

class SCPChaser extends SCPBase {
  update(delta) { /* 自动追踪玩家 */ }
}

🧠 五、剧情与世界观系统

剧情使用 JSON 状态机 结构：

{
  "id": "mission_01",
  "steps": [
    {
      "trigger": "enter_room_A",
      "actions": [
        {"type": "dialogue", "speaker": "Dr.Hayes", "text": "Containment breach detected."},
        {"type": "sound", "src": "/audio/alarm.ogg"}
      ]
    }
  ]
}


结合 Three.js：

Trigger 检测：Raycaster + 自定义事件系统；

对话 UI：HTML overlay；

任务状态：状态机管理；

档案资料（Lore）以 Markdown 或 JSON 加载，展示为 3D 平面或终端界面。

⚙️ 六、Serverless 后端（Vercel 部署）
✅ 1. 静态前端

Three.js 脚本、模型、贴图直接托管；

部署路径：

/public/models
/public/textures
/api/...

✅ 2. API Functions

/api/upload：生成上传签名，保存至 Cloudflare R2；

/api/lore：提供剧情与档案 JSON；

/api/ai_generate：AI 自动生成新 SCP 行为描述。

✅ 3. 外部依赖
模块	用途
Cloudflare R2	模型与贴图存储
Supabase	数据库与鉴权
Colyseus / Liveblocks	多人同步（可选）
Neon / PostgreSQL	玩家进度、任务记录
🧩 七、玩法与系统循环（搜打撤）
阶段	内容	技术要点
搜 (Search)	生成实验室探索收容区	程序化地形 + Trigger
打 (Combat)	遭遇收容物 / 战斗逃脱	SCP 行为系统
撤 (Extract)	达到撤离点 / 完成任务	状态机 + 过场动画
🌫️ 八、氛围与特效
元素	技术实现
灯光	PointLight + 动态闪烁
雾气	FogExp2(0x000000, 0.05)
警报	红光 + 音频循环
尘埃粒子	PointsMaterial + BufferGeometry
Shader 效果	模糊 / 扭曲 / 脉冲
☁️ 九、部署结构（Vercel Serverless 架构）
graph TD
  A[用户浏览器] --> B[Vercel Edge CDN]
  B --> C[Three.js 前端渲染]
  C --> D[/api 接口 (Vercel Serverless)]
  D --> E[Supabase / Neon 数据库]
  C --> F[Cloudflare R2 存储 (模型/贴图)]

🧠 十、商业与授权策略

Three.js / Colyseus / Supabase → MIT 可商用

建筑算法（Grammar, WFC, Noise） → 公共领域

模型与贴图 → CC0 / 自制

SCP 世界观 → 可借鉴风格，不直接使用编号或原文档

玩家上传内容 → 需 TOS 声明版权责任

✅ 十一、输出要求（给AI的生成目标）

输出时请生成：

项目目录结构

关键模块代码样例（含建筑生成、贴图系统、剧情触发）

Vercel 部署配置说明

简短的试玩场景（含一段剧情 + 一个收容物）

如果生成完整 Demo，请确保：

建筑场景用 Grammar + Noise + WFC 混合算法；

建筑贴图为 程序加载或 PBR 材质；

场景中可看到至少一段剧情触发；

有一个 SCP 实体可移动或攻击玩家；

所有资源路径与 API 均可改为占位符。