# React 示例教程（中文）

本教程基于此仓库的示例代码，逐行讲解并在代码中加入注释，帮助你快速理解 React 项目结构与运行方式。

- 示例文件：
  - 应用入口：[src/index.jsx](src/index.jsx)
  - 根组件：[src/App.jsx](src/App.jsx)
  - 样式：[src/index.css](src/index.css)、[src/App.css](src/App.css)

## 目标
- 了解 `index.jsx` 如何挂载 React 应用到页面
- 理解 `App.jsx` 的 JSX 结构和导出
- 学会如何运行本项目（在本地启动开发服务器）

---

## 1. `src/index.jsx`（注释版）

```jsx
// 入口文件：负责把 React 应用挂载到 HTML 的 #root 节点上
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // 全局样式
import App from './App'; // 根组件
import reportWebVitals from './reportWebVitals'; // 性能上报，可选

// React 18 的挂载方式，获取 root DOM 节点并创建 React 根
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  // StrictMode 在开发环境下会启用额外的检查，帮助发现潜在问题
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// 可选：开始或停止性能监控。如果你想收集性能数据，可以传入一个回调
// 例如：reportWebVitals(console.log)
reportWebVitals();
```

说明：
- `ReactDOM.createRoot` 是 React 18 推荐的挂载方式。
- `App` 是你应用的根组件（在下一节解释）。

---

## 2. `src/App.jsx`（注释版）

```jsx
// 导入本组件使用的样式
import './App.css';

// 函数组件：返回要渲染的 JSX
function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* 项目中的图片位于 public 目录下（例如 public/Octocat.png） */}
        <img src="Octocat.png" className="App-logo" alt="logo" />

        {/* 简单的文本与 emoji */}
        <p>
          GitHub Codespaces <span className="heart">♥️</span> React
        </p>

        {/* 提示编辑哪个文件以热重载 */}
        <p className="small">
          Edit <code>src/App.jsx</code> and save to reload.
        </p>

        {/* 外部链接，打开新标签页并且遵循安全建议（noopener noreferrer） */}
        <p>
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn React
          </a>
        </p>
      </header>
    </div>
  );
}

// 导出组件以便在其他文件（例如 index.jsx）中使用
export default App;
```

说明：
- 这是一个最简单的 React 函数组件（没有 state、没有 props）。
- JSX 看起来像 HTML，但本质是 JavaScript（最终会被编译成 React.createElement 调用）。
- 类名使用 `className`（不是 `class`）因为 `class` 是 JavaScript 的保留字。

---

## 3. 关键概念速览

- 组件（Component）：可复用的 UI 单位，函数组件或类组件。
- JSX：JavaScript 的语法扩展，允许在 JS 中书写看起来像 HTML 的结构。
- Props：组件的只读输入，用于父组件向子组件传值（本示例未使用）。
- State：组件的可变状态（本示例未使用）。
- 挂载（Mounting）：将 React 组件树渲染到真实 DOM（由 `ReactDOM.createRoot(...).render()` 完成）。

---

## 4. 如何运行本项目（在本地）

仓库使用 Vite 作为构建和开发工具，`package.json` 中的脚本如下：

- 启动开发服务器（本地预览）：

```bash
npm install
npm start
```

- 打包生产代码：

```bash
npm run build
```

- 本地预览构建结果：

```bash
npm run preview
```

注意：如果你使用 `yarn`，同样可以使用 `yarn` / `yarn start` 等命令。

---

## 5. 快速练习建议

- 在 `App.jsx` 中修改文本，保存后观察浏览器的热重载效果。
- 在 `App.jsx` 添加一个新的子组件文件，例如 `src/Hello.jsx`，并在 `App.jsx` 中导入使用它。
- 尝试给组件添加 `useState`，让页面显示一个可点击计数器。

---

如果你希望我直接在 `src/App.jsx` 和 `src/index.jsx` 文件中插入注释并提交修改，我也可以帮你修改并运行测试。你想要我把注释写回源文件，还是只保留这个 `TUTORIAL.md`？
