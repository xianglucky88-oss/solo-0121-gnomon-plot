# 斜面晷线台产品规格

制图者输入纬度、板面方位与倾角、尺寸和针尖位置。工作台沿太阳光线方向把针尖投向板面，裁切后生成固定时线和三条季节弧。

## 界面与运行边界

示例面板可编辑 `latitude`、`azimuth`、`tilt`、`width`、`height`、`extension`、`tipX`、`tipY`、`queryTime`、`queryDeclination`。真太阳时以小时计，几何尺寸以毫米计。

查读太阳高度、方位和针影位置，查看板外、板背或地平线原因，下载带尺寸的 SVG。

输入时刻直接使用真太阳时。刻线来自相邻有效采样点的有限线段。

## 职责

- `domain/` 保存领域输入约束、计算、状态变化和可导出结果。`.project-manifest.json` 列出模块入口与使用流程。
- `server/` 提供静态页面和 JSON 接口，收取并限制请求体大小，传递可识别的输入错误。
- `web/` 用 HTML、CSS 和原生 ES 模块提供操作区、图形或音频预览及文件导出。
- `tools/` 提供无需外部服务的语法构建和生产流程检查入口。

## 工作流

| 流程 | 用户可见结果 | 边界 | 校验 |
| --- | --- | --- | --- |
| 板架坐标 | 把装配尺寸转入可计算的板面和针尖 | 退化尺寸或超界输入被拒绝 | `node tools/check.js setup` |
| 针尖 | 为任意板面法线构建正交局部坐标 | 水平和竖直极限姿态都需保持局部两轴 | `node tools/check.js frame` |
| 太阳向量 | 依据纬度、赤纬、真太阳时计算入射向量 | 太阳在当地水平线以下时没有刻点 | `node tools/check.js sunlight` |
| 正面判定 | 裁决地平线、板背和正面之间的可投区域 | 跨无解区间不把两段硬连 | `node tools/check.js facing` |
| 板边裁切 | 按板面矩形裁切相邻有效投影 | 保留在板内的子段，整段板外不出图 | `node tools/check.js clipping` |
| 时线 | 将固定真太阳时、不同赤纬的有效投影绘成时线 | 无有效投影的时线保留无刻线状态 | `node tools/check.js hour` |
| 季节弧 | 把不同真太阳时的点分组绘制季节弧 | 日照或板面不可用时同一弧产生分段 | `node tools/check.js seasonal` |
| 报告 | 按指定真太阳时与赤纬查出阴影点或拒绘原因 | 板外结果不能标绘成板内可用点 | `node tools/check.js readout` |
| 查读点 | 汇总时线和季节线的段数及查读状态 | 空弧或无落点仍能查证 | `node tools/check.js evidence` |
| 印版 | 输出带毫米版面的 SVG 刻线 | 可见线只来自通过可刻区域判定的几何 | `node tools/check.js svg` |

| 日内区间 | 每组赤纬输出连续状态时长 | 各状态秒数之和等于完整查询范围 | `node tools/check.js visibility-partitions` |
| 投影判据 | 时间条与旧针影 API 的逐时几何相符 | 板背、地平线、板外三种中断独立出现 | `node tools/check.js visibility-shadow-crosscheck` |
| 窄遮挡 | 解析分段捕获亚分钟遮挡 | 窄区间在分钟采样之间时仍会出现 | `node tools/check.js visibility-narrow-zone` |
| 遮挡并集 | 叠置矩形不重复扣除时长 | 无面积矩形被拒绝 | `node tools/check.js visibility-overlap-union` |

## 接口

`GET /api/gnomon-plot/demo` 返回示例。`POST /api/gnomon-plot/run` 接收 `application/json`，参数越界或不满足领域约束时返回 `422`，畸形 JSON 返回 `400`。

项目不引入通用测试套件。每项生产检查从示例和固定变体驱动已有业务入口。

`GET /api/gnomon-plot/analysis-example` 提供「季节可读区间」示例。`POST /api/gnomon-plot/analysis` 执行分析并返回结果。
