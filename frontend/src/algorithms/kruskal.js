export function runKruskal({ nodes, edges }) {
    const parent = {};
    nodes.forEach(n => (parent[n] = n));

    const find = x =>
        parent[x] === x ? x : (parent[x] = find(parent[x]));

    const union = (a, b) => {
        parent[find(a)] = find(b);
    };

    const steps = [];
    const sorted = [...edges].sort((a, b) => a.weight - b.weight);

    for (let edge of sorted) {
        if (find(edge.from) !== find(edge.to)) {
            union(edge.from, edge.to);
            steps.push({ type: "ADD", edge });
        } else {
            steps.push({ type: "SKIP", edge });
        }
    }

    return steps;
}
