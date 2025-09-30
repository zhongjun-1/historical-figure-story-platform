# 史纪图谱 - 历史人物的时间线记忆中枢

一个面向历史爱好者、学生和教育工作者的交互式历史人物故事平台，通过时间轴、人物档案和故事工坊，让用户可以探索、发现和创造历史人物故事。

## 项目简介

史纪图谱是一个专注于历史人物研究和故事创作的平台，旨在通过现代化的Web界面和交互体验，帮助用户更好地理解历史人物之间的联系和历史事件的发展脉络。

## 主要功能

### 1. 人物档案库
- 展示历史人物的详细信息、生平事迹和重要贡献
- 提供按朝代、领域、影响力等多维度筛选功能
- 包含人物关系图谱和关键事件标记

### 2. 智能时间轴
- 线性时间轴：按时间顺序展示历史事件
- 卷轴时间轴：模拟古代卷轴形式的沉浸式浏览体验
- 对比时间轴：支持多个历史人物或事件的并行对比

### 3. 搜索与发现
- 智能搜索功能，支持模糊匹配和关键词联想
- 个性化推荐系统，根据用户兴趣推荐相关人物和故事
- 热门人物和事件排行榜

### 4. 故事工坊
- 提供故事创作工具，允许用户添加自己的历史人物故事
- 支持富文本编辑、图片上传和引用标注
- 社区审核和评分机制

### 5. 数据统计与可视化
- 展示历史人物分布、朝代故事数量等统计数据
- 使用Chart.js实现交互式数据可视化图表

## 技术栈

- **前端框架**：HTML5, CSS3, JavaScript
- **UI框架**：Tailwind CSS v3
- **图标库**：Font Awesome
- **图表库**：Chart.js
- **版本控制**：Git

## 项目结构

```
├── index.html           # 主页面
├── css/
│   └── style.css        # 自定义样式
├── js/
│   └── script.js        # 交互逻辑
├── .gitignore           # Git忽略文件配置
└── README.md            # 项目说明文档
```

## 如何运行项目

1. 确保您的计算机上安装了支持现代Web标准的浏览器
2. 使用HTTP服务器提供项目文件
   - 方法一：使用Python的内置HTTP服务器
     ```bash
     cd historical-figure-story-platform
     python -m http.server 8000
     ```
   - 方法二：使用VS Code的Live Server扩展
   - 方法三：使用其他任意HTTP服务器
3. 在浏览器中访问 `http://localhost:8000` 开始使用应用

## 如何上传到GitHub

由于我们无法直接通过API创建仓库，您可以按照以下步骤手动将项目上传到GitHub：

### 步骤1：在GitHub上创建新仓库
1. 登录您的GitHub账户
2. 点击右上角的"+"图标，选择"New repository"
3. 填写仓库名称（例如：`historical-figure-story-platform`）
4. 填写简短的描述
5. 选择仓库可见性（公开或私有）
6. 不要勾选"Initialize this repository with a README"（因为我们已经有README文件）
7. 点击"Create repository"

### 步骤2：将本地项目连接到GitHub仓库
1. 复制新创建仓库的URL（HTTPS或SSH）
2. 在项目目录中打开命令行或终端
3. 执行以下命令：
   ```bash
   git remote add origin <您的GitHub仓库URL>
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git push -u origin main
   ```

### 步骤3：完成上传
如果一切顺利，您的项目文件应该已经上传到GitHub仓库了。您可以在GitHub上刷新页面查看。

## 未来规划

- 添加用户认证和个人中心功能
- 扩展历史人物数据库
- 增加更多类型的可视化图表
- 支持多语言切换
- 开发移动端适配

## 贡献指南

欢迎对项目提出建议和贡献代码。如果您有任何问题或建议，请提交Issue或Pull Request。

## 许可证

[MIT License](https://opensource.org/licenses/MIT)

## 致谢

感谢所有支持和使用本项目的用户！

---

© 2023 史纪图谱团队 - 历史人物的时间线记忆中枢