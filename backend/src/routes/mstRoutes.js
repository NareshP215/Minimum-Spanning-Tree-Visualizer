const express = require("express");
const router = express.Router();

/* ================== KRUSKAL ================== */
router.post("/kruskal", (req, res) => {
    const { nodes, edges } = req.body;

    const parent = {};
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const union = (a, b) => (parent[find(a)] = find(b));

    nodes.forEach(n => parent[n] = n);

    const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight);
    const steps = [];

    sortedEdges.forEach(edge => {
        const { from, to } = edge;

        if (find(from) !== find(to)) {
            union(from, to);
            steps.push({
                action: "ADD",
                edge
            });
        } else {
            steps.push({
                action: "SKIP",
                edge
            });
        }
    });

    res.json({ steps });
});

/* ================== PRIM ================== */
router.post("/prim", (req, res) => {
    const { nodes, edges, startNode } = req.body;

    const visited = new Set([startNode]);
    const steps = [];

    while (visited.size < nodes.length) {
        let minEdge = null;

        edges.forEach(edge => {
            const inVisited =
                visited.has(edge.from) && !visited.has(edge.to);
            const outVisited =
                visited.has(edge.to) && !visited.has(edge.from);

            if (inVisited || outVisited) {
                if (!minEdge || edge.weight < minEdge.weight) {
                    minEdge = edge;
                }
            }
        });

        if (!minEdge) break;

        visited.add(minEdge.from);
        visited.add(minEdge.to);

        steps.push({
            chosenEdge: minEdge,
            visited: Array.from(visited)
        });
    }

    res.json({ steps });
});

module.exports = router;
