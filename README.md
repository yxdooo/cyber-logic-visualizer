# Siber Laboratuvar (Cyber Logic Visualizer) 🚀

![Siber Laboratuvar](https://img.shields.io/badge/Status-V2.0_Apex_Domain-0ea5e9?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

Welcome to the **Siber Laboratuvar (Cyber Logic Visualizer)**! This project is an enterprise-grade, high-performance pedagogical engine designed to visualize complex Computer Science algorithms, cryptography, artificial intelligence, and mathematics. 

With a neon "Cyber Lab" aesthetic, the visualizer breaks down the abstract layers of code into a stunning, interactive, and fully responsive real-time dashboard.

## 🌟 Features

- **🚀 Web Worker Architecture**: Heavy computations (like deep fractal generation or 1000-epoch perceptron training) are offloaded to dedicated Web Workers. The UI remains completely unblocked, presenting a slick "COMPUTING..." overlay during heavy loads.
- **⏱️ Complexity Visualizer**: Real-time Big O notation tracking (Time & Space complexity) with pedagogical descriptions for every algorithm.
- **🎮 Interactive Graph Sandbox**: Drag, drop, and construct your own topological graphs in real-time, then run BFS or DFS on your custom layouts.
- **🏎️ Algorithm Racing**: Watch algorithms battle it out side-by-side (e.g., Bubble Sort $O(N^2)$ vs QuickSort $O(N \log N)$).
- **💅 Cyber Aesthetic**: Premium dark mode, neon accents, Framer Motion micro-animations, glassmorphism, and a synchronized tech-terminal logging system.

## 🧠 Supported Algorithms & Visualizers

### Arrays & Sorting
* **Bubble Sort**: Step-by-step element swapping.
* **QuickSort**: Pivot partitioning and recursive division.
* **Sorting Race**: Side-by-side performance comparison.

### Cryptography & Security
* **XOR Cipher**: Bitwise encryption operations.
* **SHA-256 Hashing**: Cryptographic avalanche effect and padding visualization.
* **RSA Asymmetric Encryption**: Key Forge ($p, q, e, d$), Encryption, and Decryption pipeline.
* **Diffie-Hellman Key Exchange**: Visualized with both Mathematics and Color Theory mixing.

### Data Structures & Graphs
* **Binary Search Tree (BST)**: Tree traversal and recursive searching.
* **Breadth-First Search (BFS)**: Level-by-level queue frontier expansion.
* **Depth-First Search (DFS)**: Branch-diving stack traversal.
* **A* Pathfinding**: Heuristic grid-based shortest path search.

### AI, Compression & Math
* **Perceptron (AI)**: Linear binary classifier training, epoch tracking, and decision boundary adjustments.
* **Huffman Coding**: Bottom-up frequency tree generation and bitwise compression.
* **Knapsack Problem (0/1)**: Dynamic programming 2D matrix filling and optimal value backtracking.
* **L-System Fractal Tree**: Recursive string rewriting and procedural generation.

## 🛠️ Technology Stack

- **Framework**: React 19 + Vite
- **Language**: TypeScript (Strict Mode + `verbatimModuleSyntax`)
- **Styling**: Vanilla CSS (Custom properties, CSS Grid/Flexbox, neon aesthetics)
- **Animations**: Framer Motion
- **Concurrency**: Web Workers API

## 🚦 Getting Started

### Prerequisites
Make sure you have Node.js installed.

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/logic-visualizer.git
cd logic-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 📜 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
