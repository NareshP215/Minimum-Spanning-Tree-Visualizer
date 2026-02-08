import { useEffect, useState } from "react";
import { graphData as defaultGraph } from "./data/graph";
import { runPrim } from "./algorithms/prim";
import { runKruskal } from "./algorithms/kruskal";
import GraphSVG from "./components/GraphSVG";
import Controls from "./components/Controls";
import GraphForm from "./components/GraphForm";

export default function App() {
  /* -------------------- GRAPH STATE -------------------- */
  const [graphData, setGraphData] = useState(defaultGraph);
  const [showForm, setShowForm] = useState(false);

  /* -------------------- ALGO STATE -------------------- */
  const [startNode, setStartNode] = useState(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  /* -------------------- ALGORITHMS -------------------- */
  const primSteps =
    startNode !== null ? runPrim({ ...graphData, startNode }) : [];

  const kruskalSteps = runKruskal(graphData);

  const MST_SIZE = graphData.nodes.length - 1;

  /* -------------------- DERIVED DATA -------------------- */

  // Prim
  const primMST = primSteps.slice(0, index).map((s) => s.edge);
  const primWeight = primMST.reduce((s, e) => s + e.weight, 0);

  // Kruskal
  const kruskalMST = kruskalSteps
    .slice(0, index)
    .filter((s) => s.type === "ADD")
    .map((s) => s.edge);

  const kruskalWeight = kruskalMST.reduce((s, e) => s + e.weight, 0);

  /* -------------------- AUTO PLAY -------------------- */
  useEffect(() => {
    if (!playing || startNode === null) return;

    if (primMST.length >= MST_SIZE && kruskalMST.length >= MST_SIZE) {
      setPlaying(false);
      return;
    }

    const t = setTimeout(() => setIndex((i) => i + 1), 1200);
    return () => clearTimeout(t);
  }, [playing, index, startNode]);

  /* -------------------- RESET -------------------- */
  const resetAll = () => {
    setPlaying(false);
    setIndex(0);
    setStartNode(null);
  };

  /* -------------------- UI -------------------- */
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Minimum Spanning Tree Visualizer</h1>

      {/* ----------- GRAPH VIEW ----------- */}
      <div className="algo-wrapper with-divider">
        <GraphSVG
          title="Prim's Algorithm"
          nodes={graphData.nodes}
          edges={graphData.edges}
          activeEdge={primSteps[index]?.edge}
          mstEdges={primMST}
          totalWeight={primWeight}
          startNode={startNode}
          onNodeClick={setStartNode}
        />

        <GraphSVG
          title="Kruskal's Algorithm"
          nodes={graphData.nodes}
          edges={graphData.edges}
          activeEdge={
            kruskalMST.length < MST_SIZE ? kruskalSteps[index]?.edge : null
          }
          mstEdges={kruskalMST}
          totalWeight={kruskalWeight}
        />
      </div>

      {/* ----------- CONTROLS ----------- */}
      <Controls
        onPlay={() => {
          if (startNode === null) {
            alert("Please select a starting node for Prim's Algorithm.");
            return;
          }
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onNext={() => {
          if (startNode === null) {
            alert("Please select a starting node for Prim's Algorithm.");
            return;
          }
          setPlaying(false);
          setIndex((i) => i + 1);
        }}
        onReset={resetAll}
      />
      {/* ----------- BUILD GRAPH BUTTON ----------- */}
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <button className="btn primary" onClick={() => setShowForm(true)}>
          Build Graph
        </button>
      </div>

      {showForm && (
        <GraphForm
          onBuild={(nodes, edges) => {
            setGraphData({
              nodes: nodes.map((n) => n.id), // Convert to number array
              edges,
            });
            setShowForm(false); // close modal
            resetAll(); // reset algorithms
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
