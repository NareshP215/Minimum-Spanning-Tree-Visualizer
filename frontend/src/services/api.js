export async function runKruskal(graph) {
    const res = await fetch("http://localhost:5000/api/mst/kruskal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(graph),
    });
    return res.json();
}
export async function runPrim(graph) {
    const res = await fetch("http://localhost:5000/api/mst/prim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(graph),
    });
    return res.json();
}
