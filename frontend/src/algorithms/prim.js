export function runPrim({ nodes, edges, startNode }) {
    const visited = new Set([startNode]);
    const steps = [];

    while (visited.size < nodes.length) {
        let minEdge = null;

        for (let edge of edges) {
            const cond1 =
                visited.has(edge.from) && !visited.has(edge.to);
            const cond2 =
                visited.has(edge.to) && !visited.has(edge.from);

            if (cond1 || cond2) {
                if (!minEdge || edge.weight < minEdge.weight) {
                    minEdge = edge;
                }
            }
        }

        if (!minEdge) break;

        visited.add(minEdge.from);
        visited.add(minEdge.to);

        steps.push({
            type: "ADD",
            edge: minEdge,
            visited: Array.from(visited),
        });
    }

    return steps;
}
