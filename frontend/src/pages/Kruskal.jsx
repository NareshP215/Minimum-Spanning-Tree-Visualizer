import { useEffect, useState } from "react";
import GraphSVG from "../components/GraphSVG";
import { graphData } from "../data/graph";
import { runKruskal } from "../services/api";

export default function Kruskal() {
  const [step, setStep] = useState(0);
  const [steps, setSteps] = useState([]);
  const [mstEdges, setMstEdges] = useState([]);
  const [activeEdge, setActiveEdge] = useState(null);
  const [totalWeight, setTotalWeight] = useState(0);

  useEffect(() => {
    runKruskal(graphData).then((res) => {
      setSteps(res.steps);
      setStep(0);
      setMstEdges([]);
      setTotalWeight(0);
    });
  }, []);

  useEffect(() => {
    if (!steps[step]) return;

    const current = steps[step];
    setActiveEdge(current.edge || null);

    if (current.added) {
      setMstEdges((prev) => [...prev, current.edge]);
      setTotalWeight((w) => w + current.edge.weight);
    }
  }, [step]);

  return (
    <div>
      <GraphSVG
        title="Kruskal's Algorithm"
        nodes={graphData.nodes}
        edges={graphData.edges}
        activeEdge={activeEdge}
        mstEdges={mstEdges}
        totalWeight={totalWeight}
      />

      <button onClick={() => setStep((s) => s + 1)}>Next Step</button>
    </div>
  );
}
