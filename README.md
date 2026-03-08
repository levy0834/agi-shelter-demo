# AGI避难所（静态 H5 原型）

在 AGI 时代废墟里经营地下避难所，你要在生存、秩序、技术和人性之间做带血选择。

## 已实现内容
- 10~12 回合体验中的 V1 固定 11 回合循环
- 五资源系统：物资、能源、人口、秩序、希望
- 阶段流程：危机 -> 行动 -> 事件 -> 建设 -> 周总结
- 四路线倾向：铁血管制 / 技术生存 / 人道共生 / 赌徒冒险
- 内容规模：危机 12、行动 16、事件 24、建设 12、结局 6
- 失败页、结局页、重开
- 零依赖静态运行（无需 npm install）

## 目录结构
- `index.html` 静态入口与样式
- `src/core` 规则与状态机
- `src/content` 内容数据
- `src/ui` 界面渲染与交互
- `src/platform` 平台工具封装
- `DESIGN.md` 设计文档

## 运行方式
### 方式 1：直接打开
直接双击 `index.html` 用浏览器打开。

### 方式 2：本地静态服务
```bash
cd /Users/levy/.openclaw/workspace/projects/agi-shelter-demo
python3 -m http.server 8000
```
然后访问 `http://localhost:8000`。

## 部署
- GitHub 仓库：待发布
- GitHub Pages：待发布

## 后续建议
- 增加条件事件链（建设前置、路线阈值前置）
- 引入难度档和随机种子
- 拆分 UI 组件以便迁移小游戏框架
