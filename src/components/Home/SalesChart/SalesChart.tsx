"use client";

import { useState } from "react";

const salesData = [
  2800, 2200, 2600, 3100, 3800, 3400, 3900, 3348, 3600, 3200, 3800, 4200,
];
const months = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

export function SalesChart() {
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    index: number;
  } | null>(null);
  const [activeView, setActiveView] = useState<"Daily" | "Weekly" | "Annually">(
    "Annually",
  );

  const W = 600,
    H = 200,
    PAD = 20;
  const min = Math.min(...salesData);
  const max = Math.max(...salesData);

  const pts = salesData.map((v, i) => ({
    x: PAD + (i / (salesData.length - 1)) * (W - PAD * 2),
    y: PAD + ((max - v) / (max - min)) * (H - PAD * 2),
  }));

  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${H} L ${pts[0].x} ${H} Z`;
  const yLabels = [5000, 4000, 3000, 2000, 1000, 0];

  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
            Sales 2022
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              $12.7k
            </h3>
            <span className="flex items-center text-xs text-emerald-500 font-semibold gap-0.5">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8">
                <circle cx="4" cy="4" r="4" />
              </svg>
              1.3% VS LAST YEAR
            </span>
          </div>
        </div>
        <div className="flex gap-1 bg-gray-100 dark:bg-white/5 rounded-lg p-1">
          {(["Daily", "Weekly", "Annually"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setActiveView(v)}
              className={`text-xs px-3 py-1 rounded-md font-medium transition-all ${
                activeView === v
                  ? "bg-[#1d4ed8] text-white shadow"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-4" onMouseLeave={() => setTooltip(null)}>
        <svg
          viewBox={`0 0 ${W + 60} ${H + 40}`}
          className="w-full"
          style={{ overflow: "visible" }}
        >
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {yLabels.map((label, i) => {
            const y = PAD + (i / (yLabels.length - 1)) * (H - PAD * 2);
            return (
              <g key={label}>
                <text
                  x={W + 50}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-gray-400 dark:fill-gray-500"
                  fontSize="11"
                >
                  {label >= 1000 ? `${label / 1000}k` : label}
                </text>
                <line
                  x1={PAD}
                  y1={y}
                  x2={W - PAD}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          <path d={areaPath} fill="url(#areaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {pts.map((p, i) => (
            <text
              key={months[i]}
              x={p.x}
              y={H + 30}
              textAnchor="middle"
              fontSize="10"
              className="fill-gray-400 dark:fill-gray-500"
            >
              {months[i]}
            </text>
          ))}

          {pts.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={tooltip?.index === i ? 6 : 4}
              fill={tooltip?.index === i ? "#1d4ed8" : "#3b82f6"}
              stroke="white"
              strokeWidth="2"
              className="cursor-pointer transition-all"
              onMouseEnter={() => setTooltip({ x: p.x, y: p.y, index: i })}
            />
          ))}

          {tooltip && (
            <line
              x1={tooltip.x}
              y1={PAD}
              x2={tooltip.x}
              y2={H - PAD + 10}
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="4 3"
              strokeOpacity="0.5"
            />
          )}
        </svg>

        {tooltip && (
          <div
            className="absolute pointer-events-none bg-[#1d4ed8] text-white text-xs rounded-lg px-3 py-2 shadow-lg"
            style={{
              left: `${(tooltip.x / (W + 60)) * 100}%`,
              top: `${(tooltip.y / (H + 40)) * 100}%`,
              transform: "translate(-50%, -110%)",
            }}
          >
            <p className="font-semibold">
              {salesData[tooltip.index].toLocaleString()} sales
            </p>
            <p className="text-blue-200">
              ${(salesData[tooltip.index] / 1000).toFixed(1)}k
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
