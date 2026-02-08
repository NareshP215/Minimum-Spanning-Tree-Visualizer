import { useMemo } from "react";

export default function GraphSVG({
  title,
  nodes,
  edges,
  activeEdge,
  mstEdges,
  totalWeight,
  startNode,
  onNodeClick,
}) {
  const WIDTH = 450;
  const HEIGHT = 380;

  // Compute positions for nodes in circular layout
  const positions = useMemo(
    () => computeCircularLayout(nodes, WIDTH, HEIGHT),
    [nodes],
  );

  // Helper to check if two edges are the same (undirected)
  const isSameEdge = (a, b) =>
    a &&
    b &&
    ((a.from === b.from && a.to === b.to) ||
      (a.from === b.to && a.to === b.from));

  return (
    <div style={{ flex: 1, textAlign: "center", margin: 10 }}>
      <h2 style={{ color: "#facc15" }}>{title}</h2>

      <svg
        width={WIDTH}
        height={HEIGHT}
        style={{
          background: "#0f172a",
          borderRadius: 12,
          padding: 10,
          border: "2px solid #1e293b",
        }}
      >
        {/* EDGES */}
        {edges.map((e, i) => {
          const p1 = positions[e.from];
          const p2 = positions[e.to];
          if (!p1 || !p2) return null;

          let color = "#facc15"; // yellow = unselected
          let width = 2;
          let dash = "6 4";

          if (mstEdges.some((m) => isSameEdge(m, e))) {
            color = "#22c55e"; // green = MST
            width = 4;
            dash = "none";
          } else if (isSameEdge(activeEdge, e)) {
            color = "#fb923c"; // orange = active
            width = 4;
            dash = "none";
          }

          return (
            <g key={`${e.from}-${e.to}-${i}`}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={color}
                strokeWidth={width}
                strokeDasharray={dash}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="20"
                  to="0"
                  dur="0.4s"
                  fill="freeze"
                />
              </line>
              <text
                x={(p1.x + p2.x) / 2}
                y={(p1.y + p2.y) / 2 - 5}
                fill="white"
                fontSize="12"
                textAnchor="middle"
              >
                {e.weight}
              </text>
            </g>
          );
        })}

        {/* NODES */}
        {nodes.map((n) => {
          const p = positions[n];
          return (
            <g
              key={n}
              onClick={() => onNodeClick?.(n)}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r="20"
                fill={startNode === n ? "#2563eb" : "#1e293b"}
                stroke="#facc15"
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={p.y + 5}
                textAnchor="middle"
                fill="white"
                fontSize="14"
                fontWeight="bold"
              >
                {n}
              </text>
            </g>
          );
        })}
      </svg>

      <h3 style={{ color: "#22c55e", marginTop: 10 }}>
        Total MST Weight: {totalWeight}
      </h3>
    </div>
  );
}

// -------------------- Helper: Circular Layout --------------------
function computeCircularLayout(nodes, width, height) {
  const radius = Math.min(width, height) / 2 - 60;
  const centerX = width / 2;
  const centerY = height / 2;

  const pos = {};
  nodes.forEach((node, i) => {
    const angle = (2 * Math.PI * i) / nodes.length;
    pos[node] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  return pos;
}
