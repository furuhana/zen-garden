import { useCallback, useMemo, useEffect, useState } from 'react';
import { ReactFlow, Background, Controls, useNodesState, useEdgesState, addEdge, BackgroundVariant } from '@xyflow/react';
import type { Connection, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useZenStore } from '../../store/useZenStore.ts';
import ZenNode from './ZenNode.tsx';
import CustomEdge from './CustomEdge.tsx';
import { Plus } from 'lucide-react';

const nodeTypes = { zen: ZenNode };
const edgeTypes = { custom: CustomEdge };

export default function MindMapView() {
    const { cards, updateCardPosition, addLink, addCard, deleteCard, setEditingId, editingId, undo } = useZenStore();

    const [rfInstance, setRfInstance] = useState<any>(null);

    // Global Undo Shortcut (Ctrl+Z / Cmd+Z)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Ignore if focus is in an input field (let native undo handle text)
            if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName) || (e.target as HTMLElement).isContentEditable) {
                return;
            }

            if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
                e.preventDefault();
                undo();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [undo]);

    // Handle Deletion from React Flow (Backspace / Delete key)
    const onNodesDelete = useCallback((deletedNodes: any[]) => {
        deletedNodes.forEach(node => {
            deleteCard(node.id);
        });
    }, [deleteCard]);

    // 1. Nodes Setup
    // Transform Store Cards -> React Flow Nodes
    const storeNodes = useMemo(() => cards.map(c => ({
        id: c.id,
        type: 'zen',
        position: { x: c.x, y: c.y },
        data: { label: c.term_cn, id: c.id, layer: c.layer },
    })), [cards]);

    const [nodes, setNodes, onNodesChange] = useNodesState(storeNodes);

    // Sync Store -> Local State when store cards change (e.g. added new node)
    useEffect(() => {
        // We need to merge store data with RF state (selection)
        // OR simply force selection based on editingId (Simplest for this requirement)
        const syncedNodes = storeNodes.map(node => ({
            ...node,
            selected: node.id === editingId
        }));
        setNodes(syncedNodes);
    }, [storeNodes, setNodes, editingId]);

    // 2. Edges Setup
    // Transform Store Links -> React Flow Edges
    const initialEdges = useMemo(() => {
        const edges: Edge[] = [];
        cards.forEach(c => {
            c.links.forEach(targetId => {
                edges.push({
                    id: `e${c.id}-${targetId}`,
                    source: c.id,
                    target: targetId,
                    type: 'custom',
                    animated: false,
                    style: { stroke: '#b2bec3', strokeWidth: 2, strokeDasharray: '5 5' },
                });
            });
        });
        return edges;
    }, [cards]); // Added [cards] dependency to ensure edges update when links change

    // Note: For now we let React Flow manage edges state mostly, but initial load comes from store.
    // If we want bidirectional sync for links, we need useEffect for edges too.
    // But onConnect adds to Store, so next reload is fine.

    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    // Sync Edges Store -> Local State (Critical for Undo to restore links)
    useEffect(() => {
        setEdges(initialEdges);
    }, [initialEdges, setEdges]);

    // 3. Callbacks
    const onConnect = useCallback((params: Connection) => {
        const { source, target } = params;

        // Smart Re-linking: Remove any existing connection between these two nodes
        setEdges((prevEdges) => {
            const cleanEdges = prevEdges.filter(edge =>
                !((edge.source === source && edge.target === target) ||
                    (edge.source === target && edge.target === source))
            );

            // Add new connection with updated handles
            return addEdge({
                ...params,
                type: 'custom',
                animated: false,
                style: { stroke: '#b2bec3', strokeWidth: 2, strokeDasharray: '5 5' }
            }, cleanEdges);
        });

        if (source && target) {
            addLink(source, target);
        }
    }, [setEdges, addLink]);

    const onNodeDragStop = useCallback((_: any, node: any) => {
        updateCardPosition(node.id, node.position.x, node.position.y);
    }, [updateCardPosition]);

    const onNodeClick = useCallback((_: any, node: any) => {
        // Single Click -> Open Editor & Focus View
        setEditingId(node.id);

        // Smoothly focus on the clicked node
        if (rfInstance && node.position) {
            rfInstance.setCenter(node.position.x, node.position.y, { zoom: 1.2, duration: 1000 });
        }
    }, [setEditingId, rfInstance]);

    const onNodeDoubleClick = useCallback((_: any, node: any) => {
        // Double Click not needed for now
    }, []);



    // Helper: Find an empty spot using a spiral search from center
    const findEmptyPosition = useCallback((existingCards: typeof cards) => {
        // Spiral parameters
        let angle = 0;
        let radius = 0;
        const step = 0.5; // Angle increment
        const gap = 150; // Minimum distance between nodes (Node is 100px)

        // Safety break
        let maxIter = 1000;

        while (maxIter > 0) {
            // Convert polar to cartesian
            const x = Math.round(radius * Math.cos(angle));
            const y = Math.round(radius * Math.sin(angle));

            // Check collision with ALL existing nodes
            const collision = existingCards.some(card => {
                const dx = card.x - x;
                const dy = card.y - y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                return distance < gap;
            });

            if (!collision) {
                return { x, y };
            }

            // Increment spiral
            angle += step;
            radius = gap + (angle * 10); // Slowly increase radius
            maxIter--;
        }

        return { x: 300, y: 300 }; // Fallback
    }, []);

    const handleAddNode = useCallback(() => {
        const newId = (cards.length + 1).toString().padStart(2, '0');

        // Find smart position
        const { x, y } = findEmptyPosition(cards);

        const newCard = {
            id: newId,
            term_cn: '',
            term_en: '',
            def: '',
            decode: '',
            layer: '00 / INBOX',
            x,
            y,
            links: []
        };
        addCard(newCard);

        // Smoothly focus on new node
        if (rfInstance) {
            rfInstance.setCenter(x, y, { zoom: 1.2, duration: 1000 });
        }

        // Open Editor immediately
        setTimeout(() => setEditingId(newId), 0);
    }, [cards, addCard, setEditingId, rfInstance, findEmptyPosition]);

    // 4. Render
    return (
        <div style={{ width: '100%', height: '100%' }} className="bg-zen-bg relative">
            {/* Add Node Button - Top Left */}
            <button
                onClick={handleAddNode}
                className="absolute top-6 left-6 z-50 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border border-black/5 hover:scale-110 transition-transform cursor-pointer"
            >
                <Plus size={24} className="text-zen-text" />
            </button>

            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeDragStop={onNodeDragStop}
                onNodeClick={onNodeClick}
                onNodeDoubleClick={onNodeDoubleClick}
                onPaneClick={() => setEditingId(null)} // Clear selection/editor on BG click
                onNodesDelete={onNodesDelete}
                onInit={setRfInstance}
                deleteKeyCode={['Backspace', 'Delete']}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                connectionLineStyle={{ stroke: '#0984e3', strokeWidth: 2, strokeDasharray: '5 5' }}
                fitView
                fitViewOptions={{ padding: 0.2 }}
            >
                <Background color="#ccc" gap={20} size={1} variant={BackgroundVariant.Dots} />
                <Controls showInteractive={false} />
            </ReactFlow>
        </div>
    );
}
