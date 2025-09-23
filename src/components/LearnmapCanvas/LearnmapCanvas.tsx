import React, { useCallback, useEffect, useState, useRef } from "react"
import {
  ReactFlow,
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
} from "@xyflow/react"
import type { Node, Edge, Connection } from "@xyflow/react"
import "@xyflow/react/dist/style.css"

import { nodeTypes } from "./NodeTypes"
import { NodeEditor } from "./NodeEditor"
import { useLearnmap } from "../../hooks/useLearnmap"
import { useUndoRedo } from "../../hooks/useUndoRedo"
import { CanvasHeader } from "./CanvasHeader"

type Props = { learnmapId: string }

export const LearnmapCanvasInner: React.FC<Props> = ({ learnmapId }) => {
  const { learnmap, loading, patch } = useLearnmap(learnmapId)

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])
  const [isInitialized, setIsInitialized] = useState(false)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  const { set: setHistory, reset, finishApply, isApplying } = useUndoRedo<{
    nodes: Node[]
    edges: Edge[]
  }>({ nodes: [], edges: [] })

  // Estado inicial en refs
  const initialNodesRef = useRef<Node[]>([])
  const initialEdgesRef = useRef<Edge[]>([])

  // Inicializar una sola vez
  useEffect(() => {
    if (!learnmap || isInitialized) return

    const initialNodes = (learnmap.nodes || []).map((n: any) => ({
      ...n,
      data: {
        ...n.data,
        onChange: (newData: any) => updateNodeData(n.id, newData),
      },
    }))

    const initialEdges = (learnmap.edges || []).map((e: any) => ({ ...e }))

    initialNodesRef.current = initialNodes
    initialEdgesRef.current = initialEdges

    setNodes(initialNodes)
    setEdges(initialEdges)
    reset({ nodes: initialNodes, edges: initialEdges })
    setIsInitialized(true)
    setHasUnsavedChanges(false)
  }, [learnmap?._id, isInitialized, setNodes, setEdges, reset])

  // Reset al cambiar de learnmap
  useEffect(() => {
    setIsInitialized(false)
    setSelectedNode(null)
    setHasUnsavedChanges(false)
    initialNodesRef.current = []
    initialEdgesRef.current = []
  }, [learnmapId])

  // Detectar cambios
  useEffect(() => {
    if (!isInitialized) return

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
    )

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
    )

    const currentEdgesJson = JSON.stringify(edges)
    const initialEdgesJson = JSON.stringify(initialEdgesRef.current)

    const hasChanges =
      currentNodesJson !== initialNodesJson ||
      currentEdgesJson !== initialEdgesJson

    setHasUnsavedChanges(hasChanges)
  }, [nodes, edges, isInitialized])

  // Guardar en historial tras cambios
  const saveToHistory = useCallback(() => {
    if (isInitialized && !isApplying) {
      setHistory({ nodes, edges })
    }
  }, [nodes, edges, isInitialized, isApplying, setHistory])

  // Guardar manual
  const handleSave = useCallback(async () => {
    if (!learnmap || !hasUnsavedChanges) return

    setIsSaving(true)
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
      }))

      const cleanEdges = edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: e.type ?? "default",
        animated: e.animated ?? false,
      }))

      await patch({ nodes: cleanNodes, edges: cleanEdges })

      // Actualizar estado inicial tras guardar
      initialNodesRef.current = [...nodes]
      initialEdgesRef.current = [...edges]
      setHasUnsavedChanges(false)
    } catch (err) {
      console.error("Error saving:", err)
      alert("Error saving changes. Please try again.")
    } finally {
      setIsSaving(false)
    }
  }, [learnmap, hasUnsavedChanges, nodes, edges, patch])

  // Añadir nodo
  const handleAddNode = useCallback(() => {
    const id = `node_${Date.now()}`
    const newNode: Node = {
      id,
      type: "custom",
      position: {
        x: Math.random() * 500 + 100,
        y: Math.random() * 300 + 100,
      },
      data: {
        label: "New node",
        color: "#A0AEC0",
        checked: false,
        onChange: (newData: any) => updateNodeData(id, newData),
      },
    }
    setNodes((nds) => [...nds, newNode])
    setTimeout(saveToHistory, 0)
  }, [setNodes, saveToHistory])

  // Actualizar data nodo
  const updateNodeData = useCallback(
    (nodeId: string, newData: any) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                data: {
                  ...newData,
                  onChange: n.data?.onChange,
                },
              }
            : n
        )
      )
      setTimeout(saveToHistory, 0)
    },
    [setNodes, saveToHistory]
  )

  // Borrar nodo
  const handleDeleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== nodeId))
      setEdges((eds) =>
        eds.filter((e) => e.source !== nodeId && e.target !== nodeId)
      )
      if (selectedNode?.id === nodeId) {
        setSelectedNode(null)
      }
      setTimeout(saveToHistory, 0)
    },
    [setNodes, setEdges, selectedNode, saveToHistory]
  )

  // Crear edges
  const onConnect = useCallback(
    (params: Edge | Connection) => {
      setEdges((eds) => addEdge(params, eds))
      setTimeout(saveToHistory, 0)
    },
    [setEdges, saveToHistory]
  )

  // Selección de nodo
  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: Node) => {
      event.stopPropagation()
      setSelectedNode(node)
    },
    []
  )

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])

  // Actualizar node desde NodeEditor
  const handleNodeEditorChange = useCallback(
    (newData: any) => {
      if (selectedNode) {
        updateNodeData(selectedNode.id, newData)
        setSelectedNode({ ...selectedNode, data: newData })
      }
    },
    [selectedNode, updateNodeData]
  )

  if (loading) return <div className="p-6">Loading learnmap...</div>
  if (!learnmap) return <div className="p-6">Learnmap not found</div>

  return (
    <div className="w-full">
      {/* Header con título + toolbar */}
      <CanvasHeader
        onAddNode={handleAddNode}
        onSave={handleSave}
        isSaving={isSaving}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      {/* Canvas */}
      <div className="w-full h-[75vh] relative">
        {/* Node Editor lateral */}
        {selectedNode && (
          <div className="absolute top-4 right-4 z-20">
            <NodeEditor
              node={selectedNode}
              onChange={handleNodeEditorChange}
              onDelete={() => handleDeleteNode(selectedNode.id)}
            />
          </div>
        )}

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
    </div>
  )
}

export const LearnmapCanvas: React.FC<Props> = ({ learnmapId }) => (
  <ReactFlowProvider>
    <LearnmapCanvasInner learnmapId={learnmapId} />
  </ReactFlowProvider>
)