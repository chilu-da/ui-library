import { useRef, useEffect, useState } from "react";
import * as echarts from "echarts";
export default function Chart({ x, mini }) {
  const ref = useRef(),
    [v, set] = useState(7),
    k = x.param;
  useEffect(() => {
    const el = ref.current,
      c = echarts.init(el, null, { renderer: "svg" });
    const values = [v, 12, 9, 15, 10, 16],
      labels = [..."ABCDEF"],
      data = values.map((value, i) => ({ name: labels[i], value })),
      colors = [
        "#385fab",
        "#7c9edb",
        "#adc2ed",
        "#616879",
        "#939aaa",
        "#c5cbd6",
      ];
    let option = {
      animation: false,
      color: colors,
      grid: { top: 14, left: 26, right: 14, bottom: 24 },
      tooltip: { trigger: "axis", confine: true },
      xAxis: { type: "category", data: labels },
      yAxis: { type: "value", splitNumber: 3 },
      series: [{ type: "line", data: values, symbol: "rect", symbolSize: 7 }],
    };
    if (
      [
        "bar",
        "stacked",
        "grouped",
        "hbar",
        "hist",
        "waterfall",
        "bullet",
      ].includes(k)
    ) {
      option.series = [
        {
          type: "bar",
          data: values,
          stack: k === "stacked" ? "A" : null,
          barCategoryGap: k === "hist" ? 0 : "32%",
        },
      ];
      if (["stacked", "grouped", "bullet"].includes(k))
        option.series.push({ ...option.series[0], data: [7, 4, 6, 3, 8, 4] });
      if (k === "hbar")
        [option.xAxis, option.yAxis] = [option.yAxis, option.xAxis];
      if (k === "waterfall")
        option.series = [
          {
            type: "bar",
            stack: "a",
            itemStyle: { color: "transparent" },
            data: [0, v, v + 12, v + 3, v + 18, 0],
          },
          { type: "bar", stack: "a", data: [v, 12, 9, 15, 10, v + 28] },
        ];
    } else if (k === "area") option.series[0].areaStyle = {};
    else if (["scatter", "bubble"].includes(k))
      option.series = [
        {
          type: "scatter",
          data: values,
          symbolSize: k === "bubble" ? (t) => t * 1.4 : 9,
        },
      ];
    else if (["navigator"].includes(k))
      option.dataZoom = [{ type: "slider", height: 13, bottom: 0 }];
    else if (["candle", "box"].includes(k))
      option.series = [
        {
          type: k === "candle" ? "candlestick" : "boxplot",
          data: values.map((t) =>
            k === "candle"
              ? [t, t + 3, t - 2, t + 6]
              : [t - 3, t - 1, t, t + 3, t + 6],
          ),
        },
      ];
    else if (
      ["heat", "calheat", "contour", "surface", "choropleth"].includes(k)
    ) {
      option.yAxis = { type: "category", data: labels };
      option.visualMap = {
        show: false,
        min: 0,
        max: 23,
        inRange: { color: ["#eef2fc", "#375fb3"] },
      };
      option.series = [
        {
          type: "heatmap",
          data: values.flatMap((t, i) =>
            values.map((u, j) => [i, j, (t + u) % 23]),
          ),
        },
      ];
    } else if (
      [
        "pie",
        "donut",
        "radar",
        "gauge",
        "treemap",
        "sunburst",
        "funnel",
        "network",
        "flow",
        "sankey",
        "chord",
      ].includes(k)
    ) {
      delete option.xAxis;
      delete option.yAxis;
      option.tooltip.trigger = "item";
      let s = { type: k, data, label: { show: false } };
      if (["donut", "pie"].includes(k))
        s = { ...s, type: "pie", radius: [k === "donut" ? "40%" : 0, "78%"] };
      if (k === "gauge")
        s = {
          type: k,
          data: [{ value: v * 5 }],
          detail: { fontSize: 16 },
          axisLabel: { show: false },
        };
      if (k === "radar") {
        option.radar = {
          indicator: labels.map((name) => ({ name, max: 20 })),
          radius: "65%",
        };
        s.data = [{ value: values }];
      }
      if (k === "sunburst")
        s.data = data.slice(0, 3).map((t) => ({
          ...t,
          children: [{ value: t.value * 0.6 }, { value: t.value * 0.4 }],
        }));
      if (["network", "flow", "chord", "sankey"].includes(k))
        s = {
          type: k === "sankey" ? "sankey" : "graph",
          layout: k === "chord" ? "circular" : "force",
          roam: true,
          draggable: true,
          force: { repulsion: 90 },
          data,
          links: labels.slice(1).map((t, i) => ({
            source: labels[Math.floor(i / 2)],
            target: t,
            value: values[i],
          })),
          symbolSize: 17,
          lineStyle: { width: 2, curveness: k === "chord" ? 0.45 : 0 },
        };
      option.series = [s];
    }
    if (k === "spark") {
      option.xAxis.show = option.yAxis.show = false;
      option.grid = { top: "30%", bottom: "30%", left: 8, right: 8 };
      option.series[0].showSymbol = false;
    }
    if (k === "crosshair") option.tooltip.axisPointer = { type: "cross" };
    if (k === "brush") {
      option.dataZoom = [{ type: "inside" }];
      option.brush = {
        xAxisIndex: 0,
        brushType: "lineX",
        brushMode: "single",
        throttleType: "debounce",
        throttleDelay: 50,
      };
    }
    if (k === "bullet") {
      option.xAxis = { type: "value", max: 22 };
      option.yAxis = { type: "category", data: labels };
      option.series = [
        { type: "bar", data: values, showBackground: true, barWidth: "40%" },
        {
          type: "scatter",
          data: values.map((_, i) => [12 + i, i]),
          symbol: "rect",
          symbolSize: [3, 13],
          itemStyle: { color: "#363944" },
        },
      ];
    }
    if (k === "violin" || k === "error") {
      option.yAxis = { type: "value", min: -5, max: 28 };
      option.series = [
        {
          type: "custom",
          data: values.map((t, i) => [i, t]),
          renderItem: (_, api) => {
            const [a, b] = api.coord([api.value(0), api.value(1)]),
              dy = api.size([0, 1])[1],
              extent = dy * (2 + (api.value(0) % 4));
            const line = (x1, y1, x2, y2) => ({
              type: "line",
              shape: { x1, y1, x2, y2 },
              style: { stroke: "#385fab", lineWidth: 2 },
            });
            if (k === "error")
              return {
                type: "group",
                children: [
                  line(a, b - extent, a, b + extent),
                  line(a - 6, b - extent, a + 6, b - extent),
                  line(a - 6, b + extent, a + 6, b + extent),
                  {
                    type: "rect",
                    shape: { x: a - 3, y: b - 3, width: 6, height: 6 },
                    style: { fill: "#385fab" },
                  },
                ],
              };
            const side = Array.from({ length: 33 }, (_, i) => {
              const u = i / 16 - 1;
              return [
                Math.min(13, api.size([1, 0])[0] * 0.39) *
                  (1 - u * u) *
                  (0.7 + 0.28 * Math.cos(6 * u + api.value(0))),
                b + u * dy * 6,
              ];
            });
            return {
              type: "polygon",
              shape: {
                points: [
                  ...side.map(([r, y]) => [a + r, y]),
                  ...side.reverse().map(([r, y]) => [a - r, y]),
                ],
              },
              style: { fill: "#7c9edb", stroke: "#385fab" },
            };
          },
        },
      ];
    }
    if (k === "calheat") {
      option = {
        tooltip: { confine: true },
        calendar: {
          range: ["2026-01-01", "2026-03-31"],
          left: 22,
          top: 24,
          right: 8,
          bottom: 10,
          yearLabel: { show: false },
          monthLabel: { nameMap: "en" },
          dayLabel: { nameMap: "en" },
          splitLine: { show: false },
        },
        visualMap: option.visualMap,
        series: [
          {
            type: "heatmap",
            coordinateSystem: "calendar",
            data: Array.from({ length: 90 }, (_, i) => [
              new Date(2026, 0, 1 + i).getTime(),
              (i * v * 3) % 23,
            ]),
          },
        ],
      };
    }
    if (k === "choropleth") {
      if (!echarts.getMap("districts"))
        echarts.registerMap("districts", {
          type: "FeatureCollection",
          features: [
            [
              [0, 4],
              [1, 6],
              [3, 5],
              [2, 3],
              [0, 4],
            ],
            [
              [3, 5],
              [5, 6],
              [5, 4],
              [4, 3],
              [2, 3],
              [3, 5],
            ],
            [
              [5, 6],
              [7, 5],
              [8, 3],
              [5, 4],
              [5, 6],
            ],
            [
              [0, 4],
              [2, 3],
              [3, 1],
              [1, 1],
              [0, 4],
            ],
            [
              [2, 3],
              [4, 3],
              [5, 1],
              [3, 1],
              [2, 3],
            ],
            [
              [4, 3],
              [5, 4],
              [8, 3],
              [6, 0],
              [5, 1],
              [4, 3],
            ],
          ].map((pts, i) => ({
            type: "Feature",
            properties: { name: labels[i] },
            geometry: { type: "Polygon", coordinates: [pts] },
          })),
        });
      option = {
        tooltip: { confine: true },
        visualMap: option.visualMap,
        series: [
          {
            type: "map",
            map: "districts",
            roam: true,
            data,
            itemStyle: { borderColor: "white" },
          },
        ],
      };
    }
    if (k === "surface" || k === "contour") {
      const points = Array.from({ length: 24 }, (_, i) => i);
      const z = (x, y) =>
        Math.exp(-((x - v * 0.7 - 4) ** 2 + (y - 11) ** 2) / 50) * 0.88 +
        0.3 * Math.exp(-((x - 17) ** 2 + (y - 17) ** 2) / 14);
      const pos = (x, y) => {
        const h = z(x, y);
        return k === "surface"
          ? [0.5 + (x - y) / 52, 0.31 + (x + y) / 73 - h * 0.29]
          : [0.04 + x / 26, 0.05 + y / 26];
      };
      option = {
        tooltip: { confine: true },
        animation: false,
        series: [
          {
            type: "custom",
            coordinateSystem: "none",
            data: points.flatMap((x) => points.map((y) => [x, y, z(x, y)])),
            renderItem: (_, api) => {
              const x = api.value(0),
                y = api.value(1),
                h = Math.floor(z(x, y) * 9);
              const coords = [
                [x, y],
                [x + 1, y],
                [x + 1, y + 1],
                [x, y + 1],
              ].map(([i, j]) => {
                const [a, b] = pos(i, j);
                return [a * api.getWidth(), b * api.getHeight()];
              });
              const fill = "hsl(221,48%," + (94 - h * 6) + "%)";
              return {
                type: "polygon",
                shape: { points: coords },
                style: {
                  fill,
                  stroke: k === "surface" ? "#7c9edb" : fill,
                  lineWidth: 0.75,
                },
              };
            },
          },
        ],
      };
    }
    c.setOption(option);
    if (k === "brush" && !mini)
      c.dispatchAction({
        type: "takeGlobalCursor",
        key: "brush",
        brushOption: { brushType: "lineX", brushMode: "single" },
      });
    const observer = new ResizeObserver(() => c.resize());
    observer.observe(el);
    return () => {
      observer.disconnect();
      c.dispose();
    };
  }, [v, k]);
  return (
    <div className="stack">
      <div ref={ref} className={mini ? "w-52 h-28" : "w-72 h-52"} />
      {!mini && (
        <label className="line">
          A
          <input
            type="range"
            min={1}
            max={20}
            value={v}
            onChange={(e) => set(+e.target.value)}
          />
          {v}
        </label>
      )}
    </div>
  );
}
