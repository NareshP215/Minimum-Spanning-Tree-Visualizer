import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  FormGroup,
  Label,
} from "reactstrap";
import { useState } from "react";

export default function GraphBuilderModal({ isOpen, toggle, graph, setGraph }) {
  const [node, setNode] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");

  const addNode = () => {
    if (!node || graph.nodes.includes(node)) return;
    setGraph((g) => ({ ...g, nodes: [...g.nodes, node] }));
    setNode("");
  };

  const addEdge = () => {
    if (!from || !to || !weight) return;

    setGraph((g) => ({
      ...g,
      edges: [...g.edges, { from, to, weight: Number(weight) }],
    }));

    setFrom("");
    setTo("");
    setWeight("");
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>🛠 Build Your Graph</ModalHeader>

      <ModalBody>
        <FormGroup>
          <Label>Add Node</Label>
          <div style={{ display: "flex", gap: 10 }}>
            <Input value={node} onChange={(e) => setNode(e.target.value)} />
            <Button color="primary" onClick={addNode}>
              Add
            </Button>
          </div>
        </FormGroup>

        <hr />

        <FormGroup>
          <Label>Add Edge</Label>
          <Input
            type="select"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            <option value="">From</option>
            {graph.nodes.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </Input>

          <Input
            type="select"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            <option value="">To</option>
            {graph.nodes.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </Input>

          <Input
            type="number"
            placeholder="Weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          <Button color="success" className="mt-2" onClick={addEdge}>
            Add Edge
          </Button>
        </FormGroup>
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" onClick={toggle}>
          Done
        </Button>
      </ModalFooter>
    </Modal>
  );
}
