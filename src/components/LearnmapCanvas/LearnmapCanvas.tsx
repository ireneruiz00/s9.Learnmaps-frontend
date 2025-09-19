import React, { useCallback, useEffect, useState, useRef } from "react";
import { ReactFlow, addEdge, Background, Controls, MiniMap, useNodesState, useEdgesState, ReactFlowProvider,} from "@xyflow/react";
import type { Node, Edge, Connection } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { nodeTypes } from "./NodeTypes";
import { useLearnmap } from "../../hooks/useLearnmap";
import debounce from "lodash.debounce";

type Props = { learnmapId: string }

export const LearnmapCanvasInner: React.FC<Props> = ({ learnmapId }) => {
  const { learnmap, loading, patch } = useLearnmap(learnmapId);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Guardamos un snapshot para comparar cambios
  const lastNodes = useRef<Node[]>([]);
  const lastEdges = useRef<Edge[]>([]);

  // Inicializar nodes y edges
  useEffect(() => {
    if (!learnmap || isInitialized) return;

    setNodes((learnmap.nodes || []).map((n: any) => ({ ...n })));
    setEdges((learnmap.edges || []).map((e: any) => ({ ...e })));

    lastNodes.current = learnmap.nodes || [];
    lastEdges.current = learnmap.edges || [];

    setIsInitialized(true);
  }, [learnmap, isInitialized, setNodes, setEdges]);

  useEffect(() => {
    setIsInitialized(false);
  }, [learnmapId]);

  const doSave = useCallback(
    debounce(async (ns: Node[], es: Edge[]) => {
      if (!learnmap || !isInitialized) return;

      const nodesChanged = JSON.stringify(ns) !== JSON.stringify(lastNodes.current);
      const edgesChanged = JSON.stringify(es) !== JSON.stringify(lastEdges.current);

      if (!nodesChanged && !edgesChanged) return; // No ha cambiado nada

      const cleanNodes = ns.map((n) => ({
        id: n.id,
        type: n.type ?? "default",
        data: n.data ?? {},
        position: {
          x: n.position?.x ?? 0,
          y: n.position?.y ?? 0,
        },
      }));

      const cleanEdges = es.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: e.type ?? "default",
        animated: e.animated ?? false,
      }));

      const payload = { nodes: cleanNodes, edges: cleanEdges }

      console.log("🔄 PATCH body enviado:", payload);

      try {
        await patch(payload);
        lastNodes.current = ns;
        lastEdges.current = es;
      } catch (err) {
        console.error("Error autosaving:", err);
      }
    }, 1000),
    [patch, learnmap, isInitialized]
  );

  useEffect(() => {
    if (!isInitialized) return;
    doSave(nodes, edges);
  }, [nodes, edges, doSave, isInitialized]);

  const handleAddNode = useCallback(() => {
    const id = `${Date.now()}`;
    const newNode: Node = {
      id,
      type: "custom",
      position: { x: 200, y: 200 },
      data: { label: "New node", color: "#A0AEC0", checked: false },
    };
    setNodes((nds) => [...nds, newNode]);
  }, [setNodes])

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  if (loading) return <div className="p-6">Loading learnmap...</div>;
  if (!learnmap) return <div className="p-6">Learnmap not found</div>;

  return (
    <div className="w-full h-[80vh] relative">
      <button onClick={handleAddNode}>Add Node</button>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect} 
        nodeTypes={nodeTypes}
        fitView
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