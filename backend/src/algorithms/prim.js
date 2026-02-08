module.exports = function prim(nodes, edges, startNode = 0) {
    const visited = new Set();
    const steps = [];
    let mstWeight = 0;
    let stepCount = 1;

    visited.add(startNode);

    steps.push({
        step: stepCount++,
        action: "START",
        currentNode: startNode,
        visited: Array.from(visited),
        mstWeight,
    });

    while (visited.size < nodes.length) {
        let minEdge = null;

        for (const edge of edges) {
            const { from, to, weight } = edge;

            if (
                (visited.has(from) && !visited.has(to)) ||
                (visited.has(to) && !visited.has(from))
            ) {
                if (!minEdge || weight < minEdge.weight) {
                    minEdge = edge;
                }
            }
        }

        if (!minEdge) break;

        mstWeight += minEdge.weight;

        const nextNode = visited.has(minEdge.from)
            ? minEdge.to
            : minEdge.from;

        visited.add(nextNode);

        steps.push({
            step: stepCount++,
            chosenEdge: minEdge,
            action: "ADD",
            visited: Array.from(visited),
            mstWeight,
        });
    }

    return {
        algorithm: "Prim",
        steps,
        finalWeight: mstWeight,
    };
};
