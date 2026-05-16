// 入口文件：将 React 应用挂载到页面上的 #root 元素
// 下面所有注释均为中文，便于学习与阅读
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // 全局样式
import App from './App'; // 应用根组件
import reportWebVitals from './reportWebVitals'; // 性能度量工具（可选）

// React 18 推荐的根节点创建与挂载方式
// 通过 document.getElementById('root') 获取 HTML 中的根 DOM 节点
const root = ReactDOM.createRoot(document.getElementById('root'));

// 使用 StrictMode 在开发环境中启用额外的检查（不影响生产构建）
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// 可选：性能监控
// 如果想收集或输出性能指标，可以传入一个回调，例如：
// reportWebVitals(console.log)
// 本项目默认调用但不传回调，因此不会输出数据
reportWebVitals();
