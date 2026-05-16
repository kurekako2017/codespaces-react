// 使用 Vitest 与 Testing Library 对 App 组件做一个简单的渲染测试
import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

// 测试说明：渲染 App 后应该能找到包含 "Learn React" 文本的链接元素
test('renders learn react link', () => {
  // 将组件渲染到虚拟 DOM
  render(<App />);

  // 使用不区分大小写的正则匹配页面上的文本
  const linkElement = screen.getByText(/learn react/i);

  // 断言：该元素已定义（存在于文档中）
  expect(linkElement).toBeDefined();
});
