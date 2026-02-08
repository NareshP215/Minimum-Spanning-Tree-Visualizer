
import { useState } from "react";
import "./GraphForm.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function GraphForm({ onBuild, onCancel }) {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [nodeId, setNodeId] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");

  const [editingNodeId, setEditingNodeId] = useState(null);
  const [editingEdgeIndex, setEditingEdgeIndex] = useState(null);

  // --- NODE HANDLERS ---
  const addNode = () => {
    const id = Number(nodeId);
    if (nodeId === "" || id < 0) {
      toast.error("Node value must be 0 or greater");
      return;
    }
    if (nodes.some((n) => n.id === id) && editingNodeId === null) {
      toast.warning("Node already exists");
      return;
    }

    if (editingNodeId !== null) {
      // update node
      setNodes(nodes.map((n) => (n.id === editingNodeId ? { id } : n)));
      // update edges pointing to old node
      setEdges(
        edges.map((e) => ({
          ...e,
          from: e.from === editingNodeId ? id : e.from,
          to: e.to === editingNodeId ? id : e.to,
        })),
      );
      toast.success(`Node ${editingNodeId} updated to ${id}`);
      setEditingNodeId(null);
    } else {
      setNodes([...nodes, { id }]);
      toast.success(`Node ${id} added`);
    }
    setNodeId("");
  };

  const editNode = (id) => {
    setNodeId(id);
    setEditingNodeId(id);
  };

  const deleteNode = (id) => {
    if (
      !window.confirm(
        "Deleting this node will also remove its edges. Continue?",
      )
    )
      return;
    setNodes(nodes.filter((n) => n.id !== id));
    setEdges(edges.filter((e) => e.from !== id && e.to !== id));
    toast.info(`Node ${id} deleted`);
  };

  // --- EDGE HANDLERS ---
  const addEdge = () => {
    const f = Number(from);
    const t = Number(to);
    const w = Number(weight);

    if ([from, to, weight].includes("")) {
      toast.error("All edge fields are required");
      return;
    }
    if (f < 0 || t < 0 || w < 0) {
      toast.error("Negative values are not allowed");
      return;
    }
    if (!nodes.some((n) => n.id === f) || !nodes.some((n) => n.id === t)) {
      toast.error("Both nodes must exist before adding an edge");
      return;
    }
    if (f === t) {
      toast.error("Self-loops are not allowed");
      return;
    }
    if (
      edges.some((e) => e.from === f && e.to === t) &&
      editingEdgeIndex === null
    ) {
      toast.warning("Edge already exists");
      return;
    }

    if (editingEdgeIndex !== null) {
      const newEdges = [...edges];
      newEdges[editingEdgeIndex] = { from: f, to: t, weight: w };
      setEdges(newEdges);
      toast.success("Edge updated");
      setEditingEdgeIndex(null);
    } else {
      setEdges([...edges, { from: f, to: t, weight: w }]);
      toast.success("Edge added");
    }

    setFrom("");
    setTo("");
    setWeight("");
  };

  const editEdge = (index) => {
    const e = edges[index];
    setFrom(e.from);
    setTo(e.to);
    setWeight(e.weight);
    setEditingEdgeIndex(index);
  };

  const deleteEdge = (index) => {
    setEdges(edges.filter((_, i) => i !== index));
    toast.info("Edge deleted");
  };

  const resetGraph = () => {
    if (window.confirm("Are you sure you want to reset the graph?")) {
      setNodes([]);
      setEdges([]);
      setNodeId("");
      setFrom("");
      setTo("");
      setWeight("");
      setEditingEdgeIndex(null);
      setEditingNodeId(null);
      toast.info("Graph reset");
    }
  };

  // --- BUILD GRAPH ---
  const handleBuild = () => {
    if (nodes.length < 2) {
      toast.error("At least 2 nodes required");
      return;
    }
    if (edges.length === 0) {
      toast.error("Add at least 1 edge");
      return;
    }
    onBuild(nodes, edges);
    toast.success("Graph submitted!");
  };

  return (
    <div className="modal-backdrop">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="modal">
        <h2>Build Your Graph</h2>
        <button className="close-btn" onClick={onCancel}>
          ×
        </button>

        {/* Node Input */}
        <div className="form-row">
          <input
            type="number"
            min="0"
            placeholder="Node ID (>=0)"
            value={nodeId}
            onChange={(e) => setNodeId(e.target.value)}
          />
          <button onClick={addNode}>
            {editingNodeId !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* Edge Input */}
        <div className="form-row edge-row">
          <input
            type="number"
            min="0"
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <button onClick={addEdge}>
            {editingEdgeIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* Nodes */}
        <div className="summary">
          <p>
            <b>Nodes:</b>{" "}
            {nodes.length === 0
              ? "None"
              : nodes.map((n) => (
                  <span key={n.id} className="list-item">
                    {n.id}
                    <button onClick={() => editNode(n.id)}>✎</button>
                    <button onClick={() => deleteNode(n.id)}>🗑</button>
                  </span>
                ))}
          </p>

          {/* Edges Table */}
          <p>
            <b>Edges:</b>
            {edges.length === 0 ? (
              " None"
            ) : (
              <table className="edges-table">
                <thead>
                  <tr>
                    <th>From</th>
                    <th>To</th>
                    <th>Weight</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {edges.map((e, i) => (
                    <tr key={i}>
                      <td>{e.from}</td>
                      <td>{e.to}</td>
                      <td>{e.weight}</td>
                      <td>
                        <button onClick={() => editEdge(i)}>✎</button>
                        <button onClick={() => deleteEdge(i)}>🗑</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </p>
        </div>

        {/* Footer Buttons */}
        <div className="form-footer">
          <button className="btn primary" onClick={handleBuild}>
            Submit Graph
          </button>
          <button className="btn reset" onClick={resetGraph}>
            Reset Graph
          </button>
        </div>
      </div>
    </div>
  );
}
