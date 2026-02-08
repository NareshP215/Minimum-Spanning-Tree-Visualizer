const primAlgorithm = require("../algorithms/prim");
const kruskalAlgorithm = require("../algorithms/kruskal");

exports.runPrim = (req, res) => {
    try {
        const { nodes, edges, startNode } = req.body;

        const result = primAlgorithm(nodes, edges, startNode);

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.runKruskal = (req, res) => {
    try {
        const { nodes, edges } = req.body;

        const result = kruskalAlgorithm(nodes, edges);

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
