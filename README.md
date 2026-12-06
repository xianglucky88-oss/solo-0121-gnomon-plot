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

`npm run build` 检查生产源码和工具的语法。`npm run check` 运行示例支持的十四项生产流程校验。正式测试套件留待后续维护。

## 季节可读区间

在浏览器的「季节可读区间」载入分析例，或带入当前刻板。`plate` 使用原有板面参数，`days` 是一组太阳赤纬，`hours.from` 和 `hours.to` 是真太阳时的小数小时。`zones` 可指定板面坐标中的不可刻读矩形，单位为毫米，字段为 `left`、`right`、`bottom` 和 `top`。

系统求太阳经过地平线、板面正背分界及各个矩形边界的时间，将日内区间按地平线下、板背、板外、遮挡和可读分段。重叠矩形只计一次，单一时刻的相切没有可累计时长。可在网页比较不同赤纬的分钟数，下载区间明细及 SVG 时间条图。

`GET /api/gnomon-plot/analysis-example` 返回完整分析示例。`POST /api/gnomon-plot/analysis` 接收同格式 JSON。
