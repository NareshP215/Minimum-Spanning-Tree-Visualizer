export const graphData = {
    nodes: [0, 1, 2, 3, 4, 5, 6],
    edges: [
        { from: 0, to: 1, weight: 4 },
        { from: 0, to: 2, weight: 3 },
        { from: 1, to: 2, weight: 1 },
        { from: 1, to: 3, weight: 2 },
        { from: 2, to: 4, weight: 6 },
        { from: 3, to: 4, weight: 5 },
        { from: 3, to: 5, weight: 7 },
        { from: 4, to: 5, weight: 8 },
        { from: 4, to: 6, weight: 9 },
        { from: 5, to: 6, weight: 4 },
    ],
    startNode: 0,
};


export const emptyGraph = {
    nodes: [],
    edges: [],
};
