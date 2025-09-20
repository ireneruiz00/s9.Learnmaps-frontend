import React, { useCallback, useEffect, useState, useRef } from "react";
import { ReactFlow, addEdge, Background, Controls, MiniMap, useNodesState, useEdgesState, ReactFlowProvider } from "@xyflow/react";
import type { Node, Edge, Connection } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { nodeTypes } from "./NodeTypes";
import { Toolbar } from "./Toolbar";
import { NodeEditor } from "./NodeEditor";
import { useLearnmap } from "../../hooks/useLearnmap";
import { useUndoRedo } from "../../hooks/useUndoRedo";
import debounce from "lodash.debounce";

type Props = { learnmapId: string }

export const LearnmapCanvasInner: React.FC<Props> = ({ learnmapId }) => {
  const { learnmap, loading, patch } = useLearnmap(learnmapId);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isUndoRedoOperation, setIsUndoRedoOperation] = useState(false);

  // Referencias para el estado inicial
  const initialNodesRef = useRef<Node[]>([]);
  const initialEdgesRef = useRef<Edge[]>([]);

  // Undo/Redo functionality
  const { present, set: setHistory, undo, redo, canUndo, canRedo, reset } = useUndoRedo<{nodes: Node[], edges: Edge[]}>({ 
    nodes: [], 
    edges: [] 
  });

  // Inicializar nodes y edges UNA SOLA VEZ
  useEffect(() => {
    if (!learnmap || isInitialized) return;

    const initialNodes = (learnmap.nodes || []).map((n: any) => ({
      ...n,
      data: {
        ...n.data,
        onChange: (newData: any) => updateNodeData(n.id, newData)
      }
    }));
    
    const initialEdges = (learnmap.edges || []).map((e: any) => ({ ...e }));

    // Guardar estado inicial en refs
    initialNodesRef.current = initialNodes;
    initialEdgesRef.current = initialEdges;

    setNodes(initialNodes);
    setEdges(initialEdges);
    reset({ nodes: initialNodes, edges: initialEdges });
    setIsInitialized(true);
    setHasUnsavedChanges(false);
  }, [learnmap?._id, isInitialized, setNodes, setEdges, reset]);

  // Reset cuando cambia el ID del learnmap
  useEffect(() => {
    setIsInitialized(false);
    setSelectedNode(null);
    setHasUnsavedChanges(false);
    initialNodesRef.current = [];
    initialEdgesRef.current = [];
  }, [learnmapId]);

  // Detectar cambios comparando con estado inicial - SIN ACTUALIZAR HISTORIAL AUTOMÁTICAMENTE
  useEffect(() => {
    if (!isInitialized || isUndoRedoOperation) {
      if (isUndoRedoOperation) {
        setIsUndoRedoOperation(false);
      }
      return;
    }
    
    const currentNodesJson = JSON.stringify(nodes.map(n => ({
      id: n.id,
      type: n.type,
      position: n.position,
      data: { label: n.data?.label, color: n.data?.color, checked: n.data?.checked }
    })));
    
    const initialNodesJson = JSON.stringify(initialNodesRef.current.map(n => ({
      id: n.id,
      type: n.type,
      position: n.position,
      data: { label: n.data?.label, color: n.data?.color, checked: n.data?.checked }
    })));
    
    const currentEdgesJson = JSON.stringify(edges);
    const initialEdgesJson = JSON.stringify(initialEdgesRef.current);
    
    const hasChanges = currentNodesJson !== initialNodesJson || currentEdgesJson !== initialEdgesJson;
    setHasUnsavedChanges(hasChanges);
  }, [nodes, edges, isInitialized, isUndoRedoOperation]);

  // Actualizar historial solo cuando el usuario hace cambios (no automáticamente)
  const saveToHistory = useCallback(() => {
    if (isInitialized && !isUndoRedoOperation) {
      setHistory({ nodes, edges });
    }
  }, [nodes, edges, isInitialized, isUndoRedoOperation, setHistory]);

  // Handle undo/redo con el present actual
  const handleUndo = useCallback(() => {
    if (canUndo) {
      setIsUndoRedoOperation(true);
      undo();
      // Usar present en el siguiente render
      setTimeout(() => {
        if (present) {
          setNodes(present.nodes);
          setEdges(present.edges);
        }
      }, 0);
    }
  }, [canUndo, undo, present, setNodes, setEdges]);

  const handleRedo = useCallback(() => {
    if (canRedo) {
      setIsUndoRedoOperation(true);
      redo();
      // Usar present en el siguiente render
      setTimeout(() => {
        if (present) {
          setNodes(present.nodes);
          setEdges(present.edges);
        }
      }, 0);
    }
  }, [canRedo, redo, present, setNodes, setEdges]);

  // Guardado manual
  const handleSave = useCallback(async () => {
    if (!learnmap || !hasUnsavedChanges) return;
    
    setIsSaving(true);
    try {
      const cleanNodes = nodes.map((n) => ({
        id: n.id,
        type: n.type ?? "default",
        data: {
          label: n.data?.label || "New node",
          color: n.data?.color || "#A0AEC0",
          checked: n.data?.checked || false
        },
        position: {
          x: n.position?.x ?? 0,
          y: n.position?.y ?? 0,
        },
      }));

      const cleanEdges = edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: e.type ?? "default",
        animated: e.animated ?? false,
      }));

      await patch({ nodes: cleanNodes, edges: cleanEdges });
      
      // Actualizar el estado inicial después de guardar exitosamente
      initialNodesRef.current = [...nodes];
      initialEdgesRef.current = [...edges];
      setHasUnsavedChanges(false);
      
    } catch (err) {
      console.error("Error saving:", err);
      alert("Error saving changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }, [learnmap, hasUnsavedChanges, nodes, edges, patch]);

  // Node operations - Guardar en historial después de cambios
  const handleAddNode = useCallback(() => {
    const id = `node_${Date.now()}`;
    const newNode: Node = {
      id,
      type: "custom",
      position: { 
        x: Math.random() * 500 + 100, 
        y: Math.random() * 300 + 100 
      },
      data: { 
        label: "New node", 
        color: "#A0AEC0", 
        checked: false,
        onChange: (newData: any) => updateNodeData(id, newData)
      },
    };
    setNodes((nds) => [...nds, newNode]);
    // Guardar en historial después de la operación
    setTimeout(saveToHistory, 0);
  }, [setNodes, saveToHistory]);

  const updateNodeData = useCallback((nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((n) => 
        n.id === nodeId 
          ? { 
              ...n, 
              data: { 
                ...newData, 
                onChange: n.data?.onChange
              } 
            } 
          : n
      )
    );
    // Guardar en historial después de la operación
    setTimeout(saveToHistory, 0);
  }, [setNodes, saveToHistory]);

  const handleDeleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null);
    }
    // Guardar en historial después de la operación
    setTimeout(saveToHistory, 0);
  }, [setNodes, setEdges, selectedNode, saveToHistory]);

  // Edge operations
  const onConnect = useCallback(
    (params: Edge | Connection) => {
      setEdges((eds) => addEdge(params, eds));
      // Guardar en historial después de la operación
      setTimeout(saveToHistory, 0);
    },
    [setEdges, saveToHistory]
  );

  // Node selection
  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    event.stopPropagation();
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  // Update selected node data through NodeEditor
  const handleNodeEditorChange = useCallback((newData: any) => {
    if (selectedNode) {
      updateNodeData(selectedNode.id, newData);
      setSelectedNode({ ...selectedNode, data: newData });
    }
  }, [selectedNode, updateNodeData]);

  if (loading) return <div className="p-6">Loading learnmap...</div>;
  if (!learnmap) return <div className="p-6">Learnmap not found</div>;

  return (
    <div className="w-full h-[80vh] relative">
      {/* Toolbar */}
      <Toolbar 
        onAddNode={handleAddNode}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={canUndo}
        canRedo={canRedo}
        onSave={handleSave}
        isSaving={isSaving}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      {/* Indicador de cambios sin guardar */}
      {hasUnsavedChanges && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 bg-yellow-100 border border-yellow-400 text-yellow-800 px-3 py-1 rounded text-sm">
          You have unsaved changes
        </div>
      )}

      {/* Node Editor Panel */}
      {selectedNode && (
        <div className="absolute top-4 right-4 z-20">
          <NodeEditor 
            node={selectedNode} 
            onChange={handleNodeEditorChange}
            onDelete={() => handleDeleteNode(selectedNode.id)}
          />
        </div>
      )}

      {/* ReactFlow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        deleteKeyCode={["Backspace", "Delete"]}
        multiSelectionKeyCode={["Meta", "Ctrl"]}
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
};

export const LearnmapCanvas: React.FC<Props> = ({ learnmapId }) => (
  <ReactFlowProvider>
    <LearnmapCanvasInner learnmapId={learnmapId} />
  </ReactFlowProvider>
)