# 五子棋游戏 (Gobang Game)

一个基于HTML、CSS和JavaScript开发的网页版五子棋游戏，支持双人对战、电脑对战和技巧学习模式。

## 功能特性

- 🎮 **多种游戏模式**
  - 双人对战：两名玩家轮流在棋盘上下棋
  - 电脑对战：与AI进行对战，支持三种难度
  - 技巧学习：学习五子棋基本规则、常用战术和经典棋局

- 📱 **响应式设计**
  - 适配不同屏幕尺寸，支持手机、平板和电脑
  - 优化触摸体验，支持在手机上流畅操作
  - 可添加到手机主屏幕，获得原生应用体验

- 🎯 **智能AI**
  - 简单模式：随机落子策略
  - 中等模式：优先防守，其次进攻
  - 困难模式：使用极小极大算法评估局势

- ✨ **游戏功能**
  - 15×15标准棋盘
  - 自动判断胜负并高亮获胜棋子
  - 悔棋功能
  - 重新开始游戏
  - 胜利动画效果

## 游戏截图

![游戏主界面](https://example.com/screenshot1.png)  
![电脑对战模式](https://example.com/screenshot2.png)  
![技巧学习界面](https://example.com/screenshot3.png)

## 如何运行

### 本地运行

1. **克隆仓库**
   ```bash
   git clone https://gitee.com/liushihua/gobang-game.git
   cd gobang-game
   ```

2. **启动本地服务器**
   ```bash
   # 使用Python 3
   python -m http.server 8000
   
   # 或使用Node.js http-server
   npx http-server -p 8000
   
   # 或使用其他HTTP服务器
   ```

3. **访问游戏**
   - 在浏览器中输入 `http://localhost:8000`
   - 在手机浏览器中输入 `http://电脑IP地址:8000`（需在同一网络）

### 在线访问

通过Gitee Pages访问：
- https://liushihua.gitee.io/gobang-game/

## 如何玩

1. **选择游戏模式**
   - 点击顶部的模式按钮选择：双人对战、电脑对战或技巧学习

2. **电脑对战设置**
   - 选择电脑对战模式后，可选择难度：简单、中等或困难

3. **开始游戏**
   - 黑方先行，点击棋盘上的交叉点落子
   - 轮流落子，率先在横、竖、斜方向上连成五子的一方获胜

4. **游戏控制**
   - 点击"重新开始"按钮重新开始游戏
   - 点击"悔棋"按钮撤销上一步操作

## 部署说明

### 部署到Gitee Pages

1. 登录Gitee，创建仓库
2. 上传游戏文件到仓库
3. 进入仓库"服务"页面，选择"Gitee Pages"
4. 配置分支为`main`，目录为`/(根目录)`
5. 点击"启动"，等待生成访问地址

### 部署到GitHub Pages

1. 登录GitHub，创建仓库
2. 上传游戏文件到仓库
3. 进入仓库"Settings"页面，选择"Pages"
4. 配置分支为`main`，目录为`/(root)`
5. 点击"Save"，等待生成访问地址

### 部署到其他服务器

将以下文件上传到服务器的Web根目录：
- `index.html`
- `style.css`
- `script.js`

## 技术栈

- **HTML5**：游戏结构和内容
- **CSS3**：游戏样式和响应式设计
- **JavaScript (ES6+)**：游戏逻辑和交互
- **Git**：版本控制

## 项目结构

```
gobang-game/
├── index.html          # 游戏HTML结构
├── style.css           # 游戏样式设计
├── script.js           # 游戏核心逻辑
├── LICENSE             # MIT开源许可证
└── README.md           # 项目说明文档
```

## 开发说明

### 棋盘数据结构

```javascript
// 15×15棋盘，初始值为null
// 黑方：'black'，白方：'white'
this.board = [
    [null, null, null, ...],
    [null, null, null, ...],
    // ... 共15行
];
```

### 核心功能

- `initBoard()`：初始化棋盘
- `handleCellClick(row, col)`：处理落子事件
- `checkWin(row, col, player)`：检查胜负
- `aiMove()`：AI落子
- `minimax(depth, isMaximizing)`：极小极大算法

## 许可证

本项目采用MIT许可证，详见[LICENSE](LICENSE)文件。

## 贡献

欢迎提交Issue和Pull Request，共同改进游戏！

## 联系方式

如有问题或建议，欢迎通过以下方式联系：
- GitHub：[your-github-username](https://github.com/your-github-username)
- Gitee：[liushihua](https://gitee.com/liushihua)

## 更新日志

### v1.0.0 (2025-11-28)
- 初始版本
- 支持双人对战、电脑对战和技巧学习模式
- 实现智能AI，支持三种难度
- 响应式设计，适配移动端

---

**享受游戏！** 🎉