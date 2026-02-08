const UnionFind = require("../utils/unionFind");

module.exports = function kruskal(nodes, edges) {
    const steps = [];
    let mstWeight = 0;
    let stepCount = 1;

    const uf = new UnionFind(nodes.length);

    const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight);

    steps.push({
        step: stepCount++,
        action: "SORT",
        description: "Edges sorted by increasing weight",
        edges: sortedEdges,
    });

    for (const edge of sortedEdges) {
        const { from, to, weight } = edge;

        if (uf.union(from, to)) {
            mstWeight += weight;
            steps.push({
                step: stepCount++,
                edge,
                action: "ADD",
                reason: "Does not form a cycle",
                mstWeight,
            });
        } else {
            steps.push({
                step: stepCount++,
                edge,
                action: "SKIP",
                reason: "Forms a cycle",
                mstWeight,
            });
        }
    }

    return {
        algorithm: "Kruskal",
        steps,
        finalWeight: mstWeight,
    };
};
