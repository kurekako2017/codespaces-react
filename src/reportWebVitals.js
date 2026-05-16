// 用于收集并上报页面性能指标的工具函数（可选）
// 如果你希望收集性能数据，可以在 `index.jsx` 中传入一个回调函数：
// reportWebVitals(console.log)  或者把数据发送到你的分析端点
const reportWebVitals = onPerfEntry => {
  // 仅当传入的参数是函数时才加载并执行 web-vitals
  if (onPerfEntry && onPerfEntry instanceof Function) {
    // 动态导入 web-vitals（按需加载，避免在不需要时引入）
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      // 分别收集并通过回调传出各类性能指标
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
