import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthProvider";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  ConnectionLineType
} from "@xyflow/react";
import type { Node, Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { nodeTypes } from "./NodeTypes";
import { NodeEditorSidebar } from "./NodeEditorSidebar";
import { useLearnmap } from "../../hooks/useLearnmap";
import { useUndoRedo } from "../../hooks/useUndoRedo";
import { CanvasHeader } from "./CanvasHeader";
import { DeleteEdgeButton } from "./DeleteEdgeButton";

import { DEFAULT_EDGE_OPTIONS } from "../../constants/nodesDefaults";
import { getUserId } from "../../lib/canvas/users";
import { cleanNodeData, cleanEdgeData } from "../../lib/canvas/clean";
import { hasChangesOccurred } from "../../lib/canvas/compare";
import { generateNodeId, getRandomPosition } from "../../lib/ids";
import { calculateMidpoint } from "../../lib/math";
import { useInitialCanvasState } from "../../hooks/useInitialCanvaState";
import { useNodeDataFactory } from "../../hooks/useNodeDataFactory";
import { useCanvasHandlers } from "../../hooks/useCanvasHandlers";

type Props = { 
  learnmapId: string; 
};

export const LearnmapCanvasInner: React.FC<Props> = ({ learnmapId }) => {
  const { learnmap, loading, patch } = useLearnmap(learnmapId);
  const { profile } = useAuth();

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const isOwner = profile?._id === getUserId(learnmap?.user);
  const readOnly = !isOwner;

  const { set: setHistory, reset: resetHistory, isApplying } = useUndoRedo<{
    nodes: Node[];
    edges: Edge[];
  }>({ 
    nodes: [], 
    edges: [] 
  });

  const { initialNodes, initialEdges, reset: resetInitialState, set: setInitialState } = 
    useInitialCanvasState();

  const saveToHistory = useCallback(() => {
    if (isInitialized && !isApplying && !readOnly) {
      setHistory({ nodes, edges });
    }
  }, [nodes, edges, isInitialized, isApplying, setHistory, readOnly]);

  const {
    updateNodeData,
    disconnectEdges,
    handleDeleteEdge,
    handleConnect,
    handleDeleteNode,
  } = useCanvasHandlers(
    readOnly,
    setNodes,
    setEdges,
    edges,
    saveToHistory,
    setSelectedNode,
    setSelectedEdgeId
  );

  const createNodeData = useNodeDataFactory(readOnly, updateNodeData, disconnectEdges);

  // Inicialización
  useEffect(() => {
    if (!learnmap || isInitialized) return;

    const initialNodes: Node[] = (learnmap.nodes || []).map((n: any) => ({
      ...n,
      data: createNodeData(n.id, n.data),
    }));

    const initialEdges: Edge[] = (learnmap.edges || []).map((e: any) => ({ ...e }));

    setInitialState(initialNodes, initialEdges);
    setNodes(initialNodes);
    setEdges(initialEdges);
    
    if (!readOnly) {
      resetHistory({ nodes: initialNodes, edges: initialEdges });
    }
    
    setIsInitialized(true);
    setHasUnsavedChanges(false);
  }, [learnmap?._id, isInitialized, createNodeData, readOnly, setNodes, setEdges, resetHistory, setInitialState]);

  // Reset al cambiar learnmap
  useEffect(() => {
    setIsInitialized(false);
    setSelectedNode(null);
    setSelectedEdgeId(null);
    setHasUnsavedChanges(false);
    resetInitialState();
  }, [learnmapId]);

  // Detección de cambios
  useEffect(() => {
    if (!isInitialized || readOnly) return;
    const hasChanges = hasChangesOccurred(nodes, initialNodes, edges, initialEdges);
    setHasUnsavedChanges(hasChanges);
  }, [nodes, edges, isInitialized, readOnly, initialNodes, initialEdges]);

  // Handlers de selección
  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    event.stopPropagation();
    if (!readOnly) {
      setSelectedNode(node);
      setSelectedEdgeId(null);
    }
  }, [readOnly]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdgeId(null);
  }, []);

  const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
    event.stopPropagation();
    if (!readOnly) {
      setSelectedEdgeId(edge.id ?? null);
      setSelectedNode(null);
    }
  }, [readOnly]);

  const getDeleteButtonPosition = useCallback(() => {
    if (!selectedEdgeId) return { x: 0, y: 0 };
    
    const selectedEdge = edges.find(e => e.id === selectedEdgeId);
    if (!selectedEdge) return { x: 0, y: 0 };

    const sourceNode = nodes.find(n => n.id === selectedEdge.source);
    const targetNode = nodes.find(n => n.id === selectedEdge.target);
    
    if (!sourceNode || !targetNode) return { x: 0, y: 0 };

    return calculateMidpoint(sourceNode.position, targetNode.position);
  }, [selectedEdgeId, edges, nodes]);

  const handleAddNode = useCallback(() => {
    if (readOnly) return;
    
    const id = generateNodeId();
    const newNode: Node = {
      id,
      type: "custom",
      position: getRandomPosition(),
      data: createNodeData(id),
    };
    
    setNodes((nds) => [...nds, newNode]);
    setTimeout(saveToHistory, 0);
  }, [readOnly, setNodes, createNodeData, saveToHistory]);

  const handleSave = useCallback(async () => {
    if (!learnmap || !hasUnsavedChanges || readOnly) return;
    
    setIsSaving(true);
    try {
      const cleanNodes = nodes.map(cleanNodeData);
      const cleanEdges = edges.map(cleanEdgeData);
      
      await patch({ nodes: cleanNodes, edges: cleanEdges });
      setInitialState([...nodes], [...edges]);
      setHasUnsavedChanges(false);
    } catch (err) {
      console.error("Error saving:", err);
      alert("Error saving changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }, [learnmap, hasUnsavedChanges, nodes, edges, patch, readOnly]);

  if (loading) return <div className="p-6">Loading learnmap...</div>;
  if (!learnmap) return <div className="p-6">Learnmap not found</div>;

  const reactFlowProps = readOnly
    ? {
        onNodesChange: () => {},
        onEdgesChange: () => {},
        onConnect: () => {},
        deleteKeyCode: [],
        nodesDraggable: false,
        nodesConnectable: false,
        elementsSelectable: false,
      }
    : {
        onNodesChange,
        onEdgesChange,
        onConnect: handleConnect,
        deleteKeyCode: ["Delete", "Backspace"],
        nodesDraggable: true,
        nodesConnectable: true,
        elementsSelectable: true,
      };

  return (
    <div className="w-full">
      <CanvasHeader
        onAddNode={handleAddNode}
        onSave={handleSave}
        isSaving={isSaving}
        hasUnsavedChanges={hasUnsavedChanges}
        readOnly={readOnly}
      />

      <div className="w-full h-[75vh] relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          {...reactFlowProps}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onEdgeClick={onEdgeClick}
          nodeTypes={nodeTypes}
          fitView
          connectionLineType={ConnectionLineType.SmoothStep}
          snapToGrid={false}
          snapGrid={[1, 1]}
          defaultEdgeOptions={DEFAULT_EDGE_OPTIONS}
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>

        {selectedEdgeId && !readOnly && (
          <DeleteEdgeButton
            position={getDeleteButtonPosition()}
            onClick={() => handleDeleteEdge(selectedEdgeId)}
          />
        )}

        {!readOnly && (
          <NodeEditorSidebar
            node={selectedNode}
            onChange={(data) => {
              if (selectedNode) {
                updateNodeData(selectedNode.id, data);
              }
            }}
            onClose={() => setSelectedNode(null)}
            onDelete={() => {
              if (selectedNode) {
                handleDeleteNode(selectedNode.id);
                setSelectedNode(null);
              }
            }}
          />
        )}
      </div>
    </div>
  );
};

export const LearnmapCanvas: React.FC<Props> = ({ learnmapId }) => (
  <ReactFlowProvider>
    <LearnmapCanvasInner learnmapId={learnmapId} />
  </ReactFlowProvider>
);