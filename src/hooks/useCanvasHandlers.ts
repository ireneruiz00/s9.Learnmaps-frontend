import { useCallback } from "react";
import type { Node, Edge, Connection } from "@xyflow/react";
import { addEdge } from "@xyflow/react";
import { generateEdgeId } from "../utils/canvasHelpers";
import { DEFAULT_EDGE_OPTIONS } from "../constants/nodesDefaults";

type SetNodesFunction = React.Dispatch<React.SetStateAction<Node[]>>;
type SetEdgesFunction = React.Dispatch<React.SetStateAction<Edge[]>>;

export const useCanvasHandlers = (
  readOnly: boolean,
  setNodes: SetNodesFunction,
  setEdges: SetEdgesFunction,
  edges: Edge[],
  saveToHistory: () => void,
  setSelectedNode: React.Dispatch<React.SetStateAction<Node | null>>,
  setSelectedEdgeId: React.Dispatch<React.SetStateAction<string | null>>
) => {
  const deferredSaveToHistory = useCallback(() => {
    setTimeout(saveToHistory, 0);
  }, [saveToHistory]);

  const updateNodeData = useCallback(
    (nodeId: string, newData: any) => {
      if (readOnly) return;

      const updateNode = (node: Node): Node => {
        if (node.id !== nodeId) return node;
        
        return {
          ...node,
          data: {
            ...newData,
            onChange: node.data?.onChange,
            onDisconnect: node.data?.onDisconnect,
            onContextMenu: node.data?.onContextMenu,
          },
        };
      };

      setNodes((nds) => nds.map(updateNode));
      setSelectedNode((prev) => prev ? updateNode(prev) : prev);
      deferredSaveToHistory();
    },
    [setNodes, setSelectedNode, deferredSaveToHistory, readOnly]
  );

  const disconnectEdges = useCallback(
    (nodeId: string, direction: "source" | "target") => {
      if (readOnly) return;

      setEdges((eds) =>
        eds.filter((e) =>
          direction === "source" ? e.source !== nodeId : e.target !== nodeId
        )
      );
      
      setSelectedEdgeId((prev) => {
        if (!prev) return prev;
        const stillExists = edges.find((e) => e.id === prev);
        return stillExists ? prev : null;
      });
      
      deferredSaveToHistory();
    },
    [setEdges, edges, setSelectedEdgeId, deferredSaveToHistory, readOnly]
  );

  const handleDeleteEdge = useCallback(
    (edgeId: string) => {
      if (readOnly) return;
      
      setEdges((eds) => eds.filter((e) => e.id !== edgeId));
      setSelectedEdgeId(null);
      deferredSaveToHistory();
    },
    [setEdges, setSelectedEdgeId, deferredSaveToHistory, readOnly]
  );

  const handleConnect = useCallback(
    (params: Connection) => {
      if (readOnly) return;

      setEdges((eds) =>
        addEdge(
          {
            ...params,
            id: generateEdgeId(params),
            ...DEFAULT_EDGE_OPTIONS,
          },
          eds
        )
      );
      deferredSaveToHistory();
    },
    [setEdges, deferredSaveToHistory, readOnly]
  );

  const handleDeleteNode = useCallback(
    (nodeId: string, selectedNode: Node | null) => {
      if (readOnly) return;

      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
      
      if (selectedNode?.id === nodeId) {
        setSelectedNode(null);
      }
      
      deferredSaveToHistory();
    },
    [setNodes, setEdges, setSelectedNode, deferredSaveToHistory, readOnly]
  );

  return {
    updateNodeData,
    disconnectEdges,
    handleDeleteEdge,
    handleConnect,
    handleDeleteNode,
  };
};