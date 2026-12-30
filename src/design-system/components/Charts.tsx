import React, { useState } from 'react';

export interface ChartPoint {
  label: string;
  value: number;
  secondary?: number;
}

export const MiniAreaChart: React.FC<{
  data: ChartPoint[];
  height?: number;
  unitPrefix?: string;
}> = ({ data, height = 180, unitPrefix = '$' }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const width = 560;
  const padX = 24;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = data.map((d, i) => {
    const x = padX + (i / Math.max(data.length - 1, 1)) * innerW;
    const y = padY + innerH - (d.value / maxVal) * innerH;
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`;

  return (
    <div className="relative w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="accentAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-600)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--accent-600)" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const y = padY + innerH * (1 - t);
          return (
            <line
              key={t}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="#e2e8f0"
              strokeDasharray="3 3"
            />
          );
        })}
        <path d={areaPath} fill="url(#accentAreaGrad)" />
        <path d={linePath} fill="none" stroke="var(--accent-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <g
            key={p.label}
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(null)}
            className="cursor-pointer"
          >
            <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === i ? 5 : 3}
              fill="#ffffff"
              stroke="var(--accent-600)"
              strokeWidth="2.5"
            />
            <text
              x={p.x}
              y={height - 2}
              textAnchor="middle"
              className="fill-slate-400 text-[10px] font-medium"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      {hoverIdx !== null && points[hoverIdx] && (
        <div className="absolute top-1 right-2 bg-slate-900 text-white px-2.5 py-1 rounded-lg text-xs font-medium shadow-md tabular-nums">
          {points[hoverIdx].label}: {unitPrefix}
          {points[hoverIdx].value.toLocaleString()}
        </div>
      )}
    </div>
  );
};

export const MiniBarChart: React.FC<{
  data: ChartPoint[];
  height?: number;
}> = ({ data, height = 160 }) => {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end gap-2.5 pt-4" style={{ height }}>
      {data.map((d) => {
        const pct = Math.max(8, Math.round((d.value / maxVal) * 100));
        return (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
            <span className="text-[10px] font-semibold text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
              {d.value.toLocaleString()}
            </span>
            <div className="w-full bg-slate-100 rounded-t-md flex-1 flex items-end overflow-hidden">
              <div
                className="w-full bg-accent rounded-t-md transition-all duration-300 group-hover:opacity-85"
                style={{ height: `${pct}%` }}
              />
            </div>
            <span className="text-[10px] font-medium text-slate-500 truncate max-w-full">
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
