
import React from "react";

// Constants for the isometric grid and sizing
const GRID_COLS = 20;
const GRID_ROWS = 10;
const TILE_W = 56; // px, isometric "width"
const TILE_H = 32; // px, isometric "height"
const GRID_ORIGIN_X = 48;
const GRID_ORIGIN_Y = 70;

const pastelGray = "#e5e8eb";
const pastelBlue = "#b7d7f4";
const pastelShadow = "#e5f0fa44";
const labelFont = "Inter, Roboto, sans-serif";

// Convert (col, row) to isometric SVG coordinate
function isoXY(col: number, row: number) {
  const x = GRID_ORIGIN_X + (col - row) * (TILE_W / 2);
  const y = GRID_ORIGIN_Y + (col + row) * (TILE_H / 2);
  return [x, y];
}

// Draw a single diamond at (col, row)
function DiamondTile({
  col,
  row,
  highlight = false,
}: {
  col: number;
  row: number;
  highlight?: boolean;
}) {
  const [cx, cy] = isoXY(col, row);
  const points = [
    [cx, cy - TILE_H / 2],
    [cx + TILE_W / 2, cy],
    [cx, cy + TILE_H / 2],
    [cx - TILE_W / 2, cy],
  ]
    .map(pair => pair.join(","))
    .join(" ");
  return (
    <polygon
      points={points}
      fill={highlight ? "#e5fcfc" : "#fff"}
      stroke={pastelGray}
      strokeWidth={row % 5 === 0 || col % 5 === 0 ? 2 : 1}
      style={{
        filter: highlight
          ? "drop-shadow(0 6px 9px #c7f8ff33)"
          : "drop-shadow(0 2px 5px #e1e7eb33)",
        transition: "fill 0.18s",
      }}
    />
  );
}

// Example plant/pot SVG icon (simple, stylized for wireframe)
function PlantPot({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* Pot */}
      <ellipse
        cx={x}
        cy={y + 9}
        rx={13}
        ry={5}
        fill="#ffdeea"
        stroke="#ceacc0"
        strokeWidth={1}
      />
      <ellipse
        cx={x}
        cy={y}
        rx={13}
        ry={8}
        fill="#f5aec8"
        stroke="#ceacc0"
        strokeWidth={1}
      />
      {/* Plant bush */}
      <ellipse
        cx={x}
        cy={y - 12}
        rx={16}
        ry={13}
        fill="#aee7b7"
        stroke="#71b288"
        strokeWidth={2}
      />
    </g>
  );
}

export default function IsometricGreenhouseWireframe() {
  // Place one plant at (4,3) for demo purposes
  const plantCoord = { col: 4, row: 3 };
  const [px, py] = isoXY(plantCoord.col, plantCoord.row);

  return (
    <div className="flex w-full max-w-6xl border border-border rounded-xl shadow-lg overflow-hidden bg-card">
      {/* Sidebar simulation */}
      <div className="w-72 min-w-[12rem] bg-white/90 border-r border-border flex flex-col gap-6 px-4 py-6" style={{fontFamily: labelFont}}>
        <div>
          <div className="font-semibold text-lg mb-1">Layers</div>
          <div className="flex gap-2 flex-wrap mb-2">
            <button className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-600 font-medium shadow-sm">Plants</button>
            <button className="rounded bg-green-100 px-2 py-1 text-xs text-green-600 font-medium">Soil</button>
            <button className="rounded bg-yellow-50 px-2 py-1 text-xs text-yellow-500 font-medium">Irrigation</button>
            <button className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-500 font-medium">Structure</button>
          </div>
        </div>
        <div>
          <div className="font-semibold text-lg mb-1">Stats</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-blue-50 px-3 py-1 text-blue-900 text-xs font-semibold shadow">Plants: <span className="font-mono">1</span></div>
            <div className="rounded-lg bg-green-50 px-3 py-1 text-green-900 text-xs font-semibold shadow">Soil: <span className="font-mono">200</span></div>
            <div className="rounded-lg bg-yellow-50 px-3 py-1 text-yellow-700 text-xs font-semibold shadow">Irrig: <span className="font-mono">1</span></div>
            <div className="rounded-lg bg-gray-50 px-3 py-1 text-gray-800 text-xs font-semibold shadow">Alerts: <span className="font-mono">0</span></div>
          </div>
        </div>
        <div>
          <div className="font-semibold text-lg mb-1">Inspector</div>
          <div className="text-sm font-mono text-muted-foreground opacity-50">Select a tile or component</div>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2">
          <button className="rounded bg-teal-100 px-3 py-2 text-teal-800 font-medium text-sm mt-4 shadow">Export JSON</button>
          <button className="rounded bg-blue-100 px-3 py-2 text-blue-800 font-medium text-sm shadow">Export CSV</button>
        </div>
      </div>
      {/* Main area: isometric grid */}
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-white to-blue-50 py-6 px-2">
        <svg
          width={1280}
          height={640}
          viewBox="0 0 1156 390"
          style={{ fontFamily: labelFont, background: "" }}
        >
          {/* Grid base */}
          {[...Array(GRID_ROWS)].map((_, row) =>
            [...Array(GRID_COLS)].map((_, col) => (
              <DiamondTile key={`${col}-${row}`} col={col} row={row} />
            ))
          )}
          {/* Emphasize every 5th row/column */}
          {[...Array(GRID_COLS + 1)].map((_, col) =>
            <polyline
              key={`v-${col}`}
              points={
                Array(GRID_ROWS + 1).fill(0).map((_, row) => isoXY(col, row).join(",")).join(" ")
              }
              fill="none"
              stroke={col % 5 === 0 ? pastelBlue : pastelGray}
              strokeWidth={col % 5 === 0 ? 3 : 1.2}
              opacity={col % 5 === 0 ? 0.70 : 0.35}
            />
          )}
          {[...Array(GRID_ROWS + 1)].map((_, row) =>
            <polyline
              key={`h-${row}`}
              points={
                Array(GRID_COLS + 1).fill(0).map((_, col) => isoXY(col, row).join(",")).join(" ")
              }
              fill="none"
              stroke={row % 5 === 0 ? pastelBlue : pastelGray}
              strokeWidth={row % 5 === 0 ? 3 : 1.2}
              opacity={row % 5 === 0 ? 0.70 : 0.35}
            />
          )}
          {/* Place axis labels */}
          {Array(GRID_COLS).fill(0).map((_, col) => {
            const [x, y] = isoXY(col, -0.7);
            return (
              <text
                key={`col-label-${col}`}
                x={x}
                y={y - 9}
                fontSize={rowFont(15)}
                fontWeight={600}
                fill="#81a7c2"
                textAnchor="middle"
                style={{ pointerEvents: "none" }}
              >
                {String.fromCharCode(65 + col)} {/* A, B, C, ... */}
              </text>
            );
          })}
          {Array(GRID_ROWS).fill(0).map((_, row) => {
            const [x, y] = isoXY(-1, row);
            return (
              <text
                key={`row-label-${row}`}
                x={x - 13}
                y={y + 6}
                fontSize={rowFont(15)}
                fontWeight={600}
                fill="#82b988"
                textAnchor="end"
                style={{ pointerEvents: "none" }}
              >
                {row + 1}
              </text>
            );
          })}
          {/* Demo plant/pot */}
          <PlantPot x={px} y={py} />
        </svg>
        <div className="text-[13px] text-muted-foreground/70 mt-1">Isometric grid mockup — all interactions disabled.</div>
      </div>
    </div>
  );
}

// Calculate font size for axis labels adaptively
function rowFont(base: number) {
  return `${Math.max(11, base)}px`;
}
