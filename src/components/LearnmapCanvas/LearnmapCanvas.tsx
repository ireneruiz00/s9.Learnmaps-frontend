import React, { useCallback, useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";
import {
  ReactFlow,
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
} from "@xyflow/react";
import type { Node, Edge, Connection } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { nodeTypes } from "./NodeTypes";
import { NodeEditorSidebar } from "./NodeEditorSidebar";
import { useLearnmap } from "../../hooks/useLearnmap";
import { useUndoRedo } from "../../hooks/useUndoRedo";
import { CanvasHeader } from "./CanvasHeader";

type Props = { 
  learnmapId: string; 
  readOnly?: boolean; 
};

export const LearnmapCanvasInner: React.FC<Props> = ({ learnmapId, readOnly = false }) => {
  const { learnmap, loading, patch } = useLearnmap(learnmapId);
  const { profile } = useAuth()

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Verificar ownership manejando tanto string como objeto
  const getUserId = (user: string | { _id: string; firstName: string; lastName: string; username?: string } | undefined) => {
    if (!user) return null;
    return typeof user === 'string' ? user : user._id;
  };
  
  const isOwner = profile?._id === getUserId(learnmap?.user);
  const finalReadOnly = readOnly || !isOwner;

  const { set: setHistory, reset, finishApply, isApplying } = useUndoRedo<{
    nodes: Node[];
    edges: Edge[];
  }>({ nodes: [], edges: [] });

  // refs para estado inicial
  const initialNodesRef = useRef<Node[]>([]);
  const initialEdgesRef = useRef<Edge[]>([]);

  // ---------- historial helper ----------
  const saveToHistory = useCallback(() => {
    if (isInitialized && !isApplying && !finalReadOnly) {
      setHistory({ nodes, edges });
    }
  }, [nodes, edges, isInitialized, isApplying, setHistory, finalReadOnly]);

  // ---------- updateNodeData (se usa desde nodos y sidebar) ----------
  const updateNodeData = useCallback(
    (nodeId: string, newData: any) => {
      if (finalReadOnly) return; // No permitir cambios en modo readOnly

      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                data: {
                  ...newData,
                  // preservamos onChange/onDisconnect si existen en el nodo previo
                  onChange: n.data?.onChange,
                  onDisconnect: n.data?.onDisconnect,
                  onContextMenu: n.data?.onContextMenu,
                },
              }
            : n
        )
      );

      // si está seleccionado, actualizamos selectedNode para sincronizar sidebar inmediatamente
      setSelectedNode((prev) =>
        prev && prev.id === nodeId
          ? {
              ...prev,
              data: {
                ...newData,
                onChange: prev.data?.onChange,
                onDisconnect: prev.data?.onDisconnect,
                onContextMenu: prev.data?.onContextMenu,
              },
            }
          : prev
      );

      setTimeout(saveToHistory, 0);
    },
    [setNodes, saveToHistory, finalReadOnly]
  );

  // ---------- disconnectEdges: elimina edges que partan o lleguen del nodoId ----------
  const disconnectEdges = useCallback(
    (nodeId: string, direction: "source" | "target") => {
      if (finalReadOnly) return; // No permitir cambios en modo readOnly

      setEdges((eds) =>
        eds.filter((e) =>
          direction === "source" ? e.source !== nodeId : e.target !== nodeId
        )
      );
      // si había una edge seleccionada que borramos, limpiar selección
      setSelectedEdgeId((prev) => {
        if (!prev) return prev;
        // si la edge todavía existe después del filtrado, la mantenemos, si no la limpiamos
        const still = edges.find((e) => e.id === prev);
        return still ? prev : null;
      });
      setTimeout(saveToHistory, 0);
    },
    [setEdges, edges, saveToHistory, finalReadOnly]
  );

  // ---------- eliminar edge seleccionada ----------
  const handleDeleteSelectedEdge = useCallback(() => {
    if (!selectedEdgeId || finalReadOnly) return;
    setEdges((eds) => eds.filter((e) => e.id !== selectedEdgeId));
    setSelectedEdgeId(null);
    setTimeout(saveToHistory, 0);
  }, [selectedEdgeId, setEdges, saveToHistory, finalReadOnly]);

  // ---------- inicializar nodes/edges (una sola vez por learnmap) ----------
  useEffect(() => {
    if (!learnmap || isInitialized) return;

    const initialNodes = (learnmap.nodes || []).map((n: any) => ({
      ...n,
      data: {
        ...(n.data || {}),
        // attach handlers que llaman a las funciones del canvas (solo si no es readOnly)
        onChange: finalReadOnly ? undefined : (newData: any) => updateNodeData(n.id, newData),
        onDisconnect: finalReadOnly ? undefined : (dir: "source" | "target") => disconnectEdges(n.id, dir),
        onContextMenu: finalReadOnly ? undefined : (e: React.MouseEvent) => {
          // si quieres manejar menú contextual, aquí puedes setear selectedNode o abrir modal
          // setSelectedNode({ ...n })
        },
      },
    }));

    const initialEdges = (learnmap.edges || []).map((e: any) => ({ ...e }));

    initialNodesRef.current = initialNodes;
    initialEdgesRef.current = initialEdges;

    setNodes(initialNodes);
    setEdges(initialEdges);
    if (!finalReadOnly) {
      reset({ nodes: initialNodes, edges: initialEdges });
    }
    setIsInitialized(true);
    setHasUnsavedChanges(false);
  }, [learnmap?._id, isInitialized, setNodes, setEdges, reset, updateNodeData, disconnectEdges, finalReadOnly]);

  // ---------- reset al cambiar learnmapId ----------
  useEffect(() => {
    setIsInitialized(false);
    setSelectedNode(null);
    setSelectedEdgeId(null);
    setHasUnsavedChanges(false);
    initialNodesRef.current = [];
    initialEdgesRef.current = [];
  }, [learnmapId]);

  // ---------- detectar cambios para "unsaved" ----------
  useEffect(() => {
    if (!isInitialized || finalReadOnly) return;

    const currentNodesJson = JSON.stringify(
      nodes.map((n) => ({
        id: n.id,
        type: n.type,
        position: n.position,
        data: {
          label: n.data?.label,
          color: n.data?.color,
          checked: n.data?.checked,
        },
      }))
    );

    const initialNodesJson = JSON.stringify(
      initialNodesRef.current.map((n) => ({
        id: n.id,
        type: n.type,
        position: n.position,
        data: {
          label: n.data?.label,
          color: n.data?.color,
          checked: n.data?.checked,
        },
      }))
    );

    const currentEdgesJson = JSON.stringify(edges);
    const initialEdgesJson = JSON.stringify(initialEdgesRef.current);

    const hasChanges =
      currentNodesJson !== initialNodesJson || currentEdgesJson !== initialEdgesJson;

    setHasUnsavedChanges(hasChanges);
  }, [nodes, edges, isInitialized, finalReadOnly]);

  // ---------- handlers de edges, añadir edge ----------
  const onConnect = useCallback(
    (params: Connection) => {
      if (finalReadOnly) return; // No permitir conexiones en modo readOnly

      setEdges((eds) =>
        addEdge(
          {
            ...params,
            id: `e${params.source}-${params.sourceHandle}_${params.target}-${params.targetHandle}`,
            type: "smoothstep", // asegura que se pinta
            animated: false,
          },
          eds
        )
      );
      setTimeout(saveToHistory, 0);
    },
    [setEdges, saveToHistory, finalReadOnly]
  );

  // ---------- selección de nodo ----------
  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    event.stopPropagation();
    if (!finalReadOnly) {
      setSelectedNode(node);
      // limpiar selección de edge
      setSelectedEdgeId(null);
    }
  }, [finalReadOnly]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdgeId(null);
  }, []);

  // ---------- selección de edge (click) ----------
  const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
    event.stopPropagation();
    if (!finalReadOnly) {
      setSelectedEdgeId(edge.id ?? null);
      // opcional: deseleccionar nodo
      setSelectedNode(null);
    }
  }, [finalReadOnly]);

  // ---------- borrar nodo ----------
  const handleDeleteNode = useCallback(
    (nodeId: string) => {
      if (finalReadOnly) return;

      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
      if (selectedNode?.id === nodeId) setSelectedNode(null);
      setTimeout(saveToHistory, 0);
    },
    [setNodes, setEdges, selectedNode, saveToHistory, finalReadOnly]
  );

  // ---------- guardar manual (igual que antes) ----------
  const handleSave = useCallback(async () => {
    if (!learnmap || !hasUnsavedChanges || finalReadOnly) return;
    setIsSaving(true);
    try {
      const cleanNodes = nodes.map((n) => ({
        id: n.id,
        type: n.type ?? "default",
        data: {
          label: n.data?.label || "New node",
          color: n.data?.color || "#A0AEC0",
          checked: n.data?.checked || false,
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
      initialNodesRef.current = [...nodes];
      initialEdgesRef.current = [...edges];
      setHasUnsavedChanges(false);
    } catch (err) {
      console.error("Error saving:", err);
      alert("Error saving changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }, [learnmap, hasUnsavedChanges, nodes, edges, patch, finalReadOnly]);

  if (loading) return <div className="p-6">Loading learnmap...</div>;
  if (!learnmap) return <div className="p-6">Learnmap not found</div>;

  return (
    <div className="w-full">
      <CanvasHeader
        onAddNode={() => {
          if (finalReadOnly) return; // No permitir agregar nodos en modo readOnly
          
          const id = `node_${Date.now()}`;
          const newNode: Node = {
            id,
            type: "custom",
            position: {
              x: Math.random() * 500 + 100,
              y: Math.random() * 300 + 100,
            },
            data: {
              label: "New node",
              color: undefined,
              textColor: "#ffffff",
              borderColor: null,
              checked: false,
              onChange: (newData: any) => updateNodeData(id, newData),
              onDisconnect: (dir: "source" | "target") => disconnectEdges(id, dir),
              onContextMenu: (e: React.MouseEvent) => {
                /* opcional */
              },
            },
          };
          setNodes((nds) => [...nds, newNode]);
          setTimeout(saveToHistory, 0);
        }}
        onSave={handleSave}
        isSaving={isSaving}
        hasUnsavedChanges={hasUnsavedChanges}
        readOnly={finalReadOnly}
      />

      {/* botón flotante para borrar edge si hay una edge seleccionada y NO es readOnly */}
      {selectedEdgeId && !finalReadOnly && (
        <div className="absolute top-4 right-4 z-40">
          <button
            onClick={handleDeleteSelectedEdge}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Delete edge
          </button>
        </div>
      )}

      <div className="w-full h-[75vh] relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={finalReadOnly ? () => {} : onNodesChange}
          onEdgesChange={finalReadOnly ? () => {} : onEdgesChange}
          onConnect={finalReadOnly ? () => {} : onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onEdgeClick={onEdgeClick}
          nodeTypes={nodeTypes}
          fitView
          deleteKeyCode={finalReadOnly ? [] : ["Delete", "Backspace"]}
          nodesDraggable={!finalReadOnly}
          nodesConnectable={!finalReadOnly}
          elementsSelectable={!finalReadOnly}
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>

        {/* Solo mostrar sidebar si NO es readOnly */}
        {!finalReadOnly && (
          <NodeEditorSidebar
            node={selectedNode}
            onChange={(data) => {
              if (selectedNode) {
                updateNodeData(selectedNode.id, data);
              }
            }}
            onClose={() => setSelectedNode(null)}
          />
        )}
      </div>
    </div>
  );
};

export const LearnmapCanvas: React.FC<Props> = ({ learnmapId, readOnly = false }) => (
  <ReactFlowProvider>
    <LearnmapCanvasInner learnmapId={learnmapId} readOnly={readOnly} />
  </ReactFlowProvider>
);


