import { JSX, useEffect, useRef, useState } from "react";
import "./App.css";
import {
  FaMoneyBillWave,
  FaUserTie,
  FaUsersCog,
  FaBalanceScale,
  FaHandshake,
  FaMicroscope,
  FaLeaf,
  FaInfoCircle,
  FaChalkboardTeacher,
  FaPaintBrush,
  FaUserGraduate,
  FaDumbbell,
  FaHeartbeat,
} from "react-icons/fa";

type NodeId =
  | "finance"
  | "admin"
  | "rh"
  | "egali"
  | "relations"
  | "recherche"
  | "devdur"
  | "info"
  | "pedagogique"
  | "culture"
  | "vie_etu"
  | "sport"
  | "sante";

const nodes: NodeId[] = [
  "finance",
  "admin",
  "rh",
  "egali",
  "relations",
  "recherche",
  "devdur",
  "info",
  "pedagogique",
  "culture",
  "vie_etu",
  "sport",
  "sante",
];

const connections: [NodeId, NodeId][] = [
  ["finance", "admin"],
  ["finance", "rh"],
  ["rh", "egali"],
  ["rh", "relations"],
  ["finance", "recherche"],
  ["recherche", "devdur"],
  ["finance", "info"],
  ["info", "pedagogique"],
  ["pedagogique", "culture"],
  ["pedagogique", "vie_etu"],
  ["admin", "vie_etu"],
  ["vie_etu", "sport"],
  ["sport", "sante"],
];

const iconMap: Record<NodeId, JSX.Element> = {
  finance: <FaMoneyBillWave />,
  admin: <FaUserTie />,
  rh: <FaUsersCog />,
  egali: <FaBalanceScale />,
  relations: <FaHandshake />,
  recherche: <FaMicroscope />,
  devdur: <FaLeaf />,
  info: <FaInfoCircle />,
  pedagogique: <FaChalkboardTeacher />,
  culture: <FaPaintBrush />,
  vie_etu: <FaUserGraduate />,
  sport: <FaDumbbell />,
  sante: <FaHeartbeat />,
};

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<NodeId, HTMLButtonElement | null>>({} as any);
  const [lines, setLines] = useState<
    { x1: number; y1: number; x2: number; y2: number }[]
  >([]);

  // Met à jour les lignes à chaque render ou resize
  useEffect(() => {
    const updateLines = () => {
      const newLines = connections
        .map(([from, to]) => {
          const fromBtn = nodeRefs.current[from];
          const toBtn = nodeRefs.current[to];
          const container = containerRef.current;

          if (fromBtn && toBtn && container) {
            const fromRect = fromBtn.getBoundingClientRect();
            const toRect = toBtn.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();

            return {
              x1: fromRect.left + fromRect.width / 2 - containerRect.left,
              y1: fromRect.top + fromRect.height / 2 - containerRect.top,
              x2: toRect.left + toRect.width / 2 - containerRect.left,
              y2: toRect.top + toRect.height / 2 - containerRect.top,
            };
          }
          return null;
        })
        .filter(Boolean) as typeof lines;

      setLines(newLines);
    };

    updateLines();
    window.addEventListener("resize", updateLines);
    return () => window.removeEventListener("resize", updateLines);
  }, []);

  return (
    <div className="container" ref={containerRef}>
      <svg className="connections">
        {lines.map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="white"
            strokeWidth="2"
          />
        ))}
      </svg>

      {nodes.map((node) => (
        <button
          key={node}
          className={`btn ${node}`}
          ref={(el) => {
            nodeRefs.current[node] = el;
          }}
        >
          {iconMap[node]}
        </button>
      ))}
    </div>
  );
}

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, " ");
}

export default App;
