import React, { useCallback, useEffect, useState } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
  ReactFlowProvider,
} from "@xyflow/react";
import "reactflow/dist/style.css";
import { nodeTypes } from "./NodeTypes";
import { Toolbar } from "./Toolbar";
import { useLearnmap } from "../../hooks/useLearnmap";
import { useUndoRedo } from "../../hooks/useUndoRedo";
import debounce from "lodash.debounce";

type Props = { learnmapId: string };

export const LearnmapCanvasInner: React.FC<Props> = ({ learnmapId }) => {
  const { learnmap, setLearnmap, loading, save } = useLearnmap(learnmapId);

  // map backend structure to nodes/edges (here asumimos que backend devuelve nodes/edges; si devuelves tags -> transformar)
  const initialNodes = (learnmap?.nodes || []).map((n: any) => ({ ...n }));
  const initialEdges = (learnmap?.edges || []).map((e: any) => ({ ...e }));

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // history hook for undo/redo using combined snapshot
  const { present, set: setHistory, undo, redo, canUndo, canRedo, reset } = useUndoRedo({ nodes, edges });

  // When roadmap loads update nodes/edges and reset history
  useEffect(() => {
    if (!learnmap) return;
    const ns = (learnmap.nodes || []).map((n: any) => ({ ...n }));
    const es = (learnmap.edges || []).map((e: any) => ({ ...e }));
    setNodes(ns);
    setEdges(es);
    reset({ nodes: ns, edges: es });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [learnmap?.lastEditedAt, learnmap?._id]);

  // keep nodes/edges in sync with history.present (user can use undo/redo)
  useEffect(() => {
    if (!present) return;
    setNodes(present.nodes || []);
    setEdges(present.edges || []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [present]);

  // when nodes/edges change, push to history
  useEffect(() => {
    setHistory({ nodes, edges });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, edges]);

  // autosave debounced
  // transform nodes/edges to backend shape as needed
  const doSave = useCallback(
    debounce(async (ns: Node[], es: Edge[]) => {
      try {
        const payload: any = {
          // si tu backend usa tags, transforma aquí nodes->tags o cambia backend a nodes/edges
          nodes: ns.map((n) => ({ id: n.id, position: n.position, data: n.data })),
          edges: es.map((e) => ({ id: e.id, source: e.source, target: e.target })),
        };
        await save(payload);
      } catch (err) {
        console.error("Error autosaving learnmap:", err);
      }
    }, 800),
    [save]
  );

  useEffect(() => {
    if (!learnmap) return;
    doSave(nodes, edges);
  }, [nodes, edges, learnmap, doSave]);

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params as any, eds)),
    [setEdges]
  );

  const handleAddNode = () => {
    const id = `${Date.now()}`;
    const newNode: Node = {
      id,
      type: "custom",
      position: { x: 200, y: 200 },
      data: {
        label: "New node",
        color: "#A0AEC0",
        checked: false,
        onChange: (newData: any) => {
          setNodes((nds) => nds.map((n) => (n.id === id ? { ...n, data: { ...newData, onChange: n.data?.onChange } } : n)));
        },
      },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  if (loading) return <div className="p-6">Loading learnmap...</div>;
  if (!learnmap) return <div className="p-6">Learnmap not found</div>;

  return (
    <div className="w-full h-[80vh] relative">
      <Toolbar onAddNode={handleAddNode} onUndo={undo} onRedo={redo} canUndo={canUndo} canRedo={canRedo} />
      <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} nodeTypes={nodeTypes} fitView>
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
);