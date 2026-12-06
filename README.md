# 斜面晷线台

制图者输入纬度、板面方位与倾角、尺寸和针尖位置。工作台沿太阳光线方向把针尖投向板面，裁切后生成固定时线和三条季节弧。

## 在 Linux 启动

需要 Node.js 20 或更新版本和支持 ES 模块的现代浏览器。项目不依赖第三方 npm 包。

```sh
npm run build
npm run check
npm start
```

运行后在浏览器打开 `http://127.0.0.1:4121`。默认仅监听本机，可通过 `HOST` 和 `PORT` 调整。

## 输入与输出

示例面板可编辑 `latitude`、`azimuth`、`tilt`、`width`、`height`、`extension`、`tipX`、`tipY`、`queryTime`、`queryDeclination`。真太阳时以小时计，几何尺寸以毫米计。

查读太阳高度、方位和针影位置，查看板外、板背或地平线原因，下载带尺寸的 SVG。

`GET /api/gnomon-plot/demo` 返回可直接导入的示例 JSON。`POST /api/gnomon-plot/run` 接收同格式 JSON，返回计算结果。

输入时刻直接使用真太阳时。刻线来自相邻有效采样点的有限线段。

`npm run build` 检查生产源码和工具的语法。`npm run check` 运行示例支持的十项生产流程校验。正式测试套件留待后续维护。
