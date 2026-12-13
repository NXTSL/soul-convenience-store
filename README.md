# 灵魂便利店（soul-convenience-store）

测测你货架上的「临期执念」与「隐藏神仙单品」的纯前端趣味小测试：12 道情景题，结算后生成一张可保存的灵魂小票结果页。

## 玩法

1. 输入 4 位提取码进入便利店
2. 依次完成 12 道货架情景选择题
3. 结账打印小票，得到深夜人格诊断、临期执念、隐藏神仙单品、成分维度和店长寄语
4. 可保存小票图片，或重新开始测试

## 文件结构

```text
index.html         页面结构（门禁 / 欢迎 / 答题 / 打印 / 结果 五个界面）
app.js             主交互流程
data.js            题目与结果数据
audio.js           音效控制
receipt-canvas.js  小票结果图绘制
style.css          页面样式
```

## 运行方式

无构建、无第三方依赖，直接用浏览器打开 `index.html` 即可；也可以部署到任意静态托管（GitHub Pages、Netlify 等）。

## 技术栈

原生 HTML / CSS / JavaScript，未使用前端框架或打包工具。

## License

MIT，详见 [LICENSE](LICENSE)。
