// 导入本组件使用的样式表
import './App.css';

// 函数组件：App 是应用的根组件
// 这是一个最简单的无状态函数组件（没有 props 和 state）
function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* 图片资源放在 public 目录下，构建时会被正确引用 */}
        <img src="Octocat.png" className="App-logo" alt="logo" />

        {/* 文本与 emoji 显示示例 */}
        <p>
          GitHub Codespaces <span className="heart">♥️</span> React
        </p>

        {/* 带样式的提示文本，提示哪个文件可以编辑以观察热重载 */}
        <p className="small">
          Edit <code>src/App.jsx</code> and save to reload.
        </p>

        {/* 外部链接：使用 target="_blank" 在新标签页打开，rel 属性用于安全考虑 */}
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

// 默认导出组件，便于在其他文件中导入使用（例如 index.jsx）
export default App;
