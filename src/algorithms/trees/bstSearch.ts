export interface TreeNode {
  id: string;
  value: number;
  leftId: string | null;
  rightId: string | null;
  x: number;
  y: number;
}

export interface TreeFrame {
  nodes: { [id: string]: TreeNode };
  rootId: string | null;
  currentSearchId: string | null;
  pathIds: string[];
  target: number;
  status: 'searching' | 'found' | 'not_found' | 'idle';
  stepDescription: string;
}

export function generateBstFrames(dataset: number[], target: number): TreeFrame[] {
  const frames: TreeFrame[] = [];
  const nodes: { [id: string]: TreeNode } = {};
  let rootId: string | null = null;

  const insertNode = (value: number, currentId: string | null, x: number, y: number, level: number): string => {
    const id = `node-${value}`;
    if (!currentId) {
      nodes[id] = { id, value, leftId: null, rightId: null, x, y };
      return id;
    }

    const current = nodes[currentId];
    const xOffset = 160 / Math.pow(2, level); 

    if (value < current.value) {
      if (!current.leftId) {
        current.leftId = insertNode(value, null, x - xOffset, y + 60, level + 1);
      } else {
        insertNode(value, current.leftId, x - xOffset, y + 60, level + 1);
      }
    } else if (value > current.value) {
      if (!current.rightId) {
        current.rightId = insertNode(value, null, x + xOffset, y + 60, level + 1);
      } else {
        insertNode(value, current.rightId, x + xOffset, y + 60, level + 1);
      }
    }
    return currentId;
  };

  if (dataset.length > 0) {
    rootId = `node-${dataset[0]}`;
    insertNode(dataset[0], null, 300, 40, 0);
    for (let i = 1; i < dataset.length; i++) {
      insertNode(dataset[i], rootId, 300, 40, 0);
    }
  }

  frames.push({
    nodes: JSON.parse(JSON.stringify(nodes)),
    rootId,
    currentSearchId: null,
    pathIds: [],
    target,
    status: 'idle',
    stepDescription: `Tree data structure initialized. Searching for ${target} in the Binary Search Tree (BST).`
  });

  let currId = rootId;
  const currentPath: string[] = [];

  while (currId) {
    currentPath.push(currId);
    const currNode = nodes[currId];

    frames.push({
      nodes: JSON.parse(JSON.stringify(nodes)),
      rootId,
      currentSearchId: currId,
      pathIds: [...currentPath],
      target,
      status: 'searching',
      stepDescription: `Currently at node ${currNode.value}. Comparing with target (${target}).`
    });

    if (target === currNode.value) {
      frames.push({
        nodes: JSON.parse(JSON.stringify(nodes)),
        rootId,
        currentSearchId: currId,
        pathIds: [...currentPath],
        target,
        status: 'found',
        stepDescription: `Success! Target number ${target} found.`
      });
      break;
    } else if (target < currNode.value) {
      currId = currNode.leftId;
      if (currId) {
        frames.push({
          nodes: JSON.parse(JSON.stringify(nodes)),
          rootId,
          currentSearchId: currentPath[currentPath.length - 1],
          pathIds: [...currentPath],
          target,
          status: 'searching',
          stepDescription: `Since ${target} < ${currNode.value}, branching LEFT.`
        });
      }
    } else {
      currId = currNode.rightId;
      if (currId) {
        frames.push({
          nodes: JSON.parse(JSON.stringify(nodes)),
          rootId,
          currentSearchId: currentPath[currentPath.length - 1],
          pathIds: [...currentPath],
          target,
          status: 'searching',
          stepDescription: `Since ${target} > ${currNode.value}, branching RIGHT.`
        });
      }
    }
  }

  if (!currId && frames[frames.length - 1].status !== 'found') {
    frames.push({
      nodes: JSON.parse(JSON.stringify(nodes)),
      rootId,
      currentSearchId: null,
      pathIds: [...currentPath],
      target,
      status: 'not_found',
      stepDescription: `Reached the end of the tree. Target number ${target} was not found!`
    });
  }

  return frames;
}
