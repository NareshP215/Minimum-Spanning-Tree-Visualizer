import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import { useState } from "react";

export default function AddEdgeModal({ isOpen, toggle, nodes, onSubmit }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");

  const handleSubmit = () => {
    if (!from || !to || !weight) {
      alert("Please fill all fields");
      return;
    }

    if (from === to) {
      alert("From and To cannot be same");
      return;
    }

    onSubmit({
      from,
      to,
      weight: Number(weight),
    });

    setFrom("");
    setTo("");
    setWeight("");
    toggle();
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} centered>
      <ModalHeader toggle={toggle}>➕ Add Custom Edge</ModalHeader>

      <ModalBody>
        <Form>
          <FormGroup>
            <Label>From Node</Label>
            <Input
              type="select"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
              <option value="">Select</option>
              {nodes.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </Input>
          </FormGroup>

          <FormGroup>
            <Label>To Node</Label>
            <Input
              type="select"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
              <option value="">Select</option>
              {nodes.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </Input>
          </FormGroup>

          <FormGroup>
            <Label>Weight</Label>
            <Input
              type="number"
              placeholder="Enter weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </FormGroup>
        </Form>
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" outline onClick={toggle}>
          Cancel
        </Button>
        <Button color="primary" onClick={handleSubmit}>
          Add Edge
        </Button>
      </ModalFooter>
    </Modal>
  );
}
