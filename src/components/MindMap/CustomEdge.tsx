import { BaseEdge, EdgeLabelRenderer, getBezierPath, useReactFlow } from '@xyflow/react';
import { useZenStore } from '../../store/useZenStore.ts';
import { X } from 'lucide-react';
import type { EdgeProps } from '@xyflow/react';
import { useState } from 'react';

export default function CustomEdge({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
    source,
    target,
    selected,
}: EdgeProps) {
    const [edgePath, labelX, labelY] = getBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });

    const [isHovered, setIsHovered] = useState(false);
    const removeLink = useZenStore((s) => s.removeLink);
    const { setEdges } = useReactFlow();

    const onEdgeClick = () => {
        setEdges((edges) => edges.filter((e) => e.id !== id));
        removeLink(source, target);
    };

    const active = selected || isHovered;

    return (
        <g
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ cursor: 'pointer' }}
        >
            {/* Active Area for easier hovering - massive stroke width */}
            <path d={edgePath} strokeWidth={30} stroke="transparent" fill="none" />

            <BaseEdge
                path={edgePath}
                markerEnd={markerEnd}
                style={{
                    ...style,
                    strokeWidth: active ? 3 : 2,
                    stroke: active ? '#d63031' : '#b2bec3',
                    strokeDasharray: active ? 'none' : '5 5',
                    animation: active ? 'none' : 'dashdraw 0.5s linear infinite',
                    opacity: active ? 1 : 0.6
                }}
            />
            {active && (
                <EdgeLabelRenderer>
                    <div
                        style={{
                            position: 'absolute',
                            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                            fontSize: 12,
                            pointerEvents: 'all',
                            zIndex: 100
                        }}
                        className="nodrag nopan"
                    >
                        <button
                            className="w-6 h-6 bg-zen-red text-white flex items-center justify-center rounded-full hover:scale-110 transition-transform shadow-md border-2 border-white"
                            onClick={(e) => { e.stopPropagation(); onEdgeClick(); }}
                        >
                            <X size={14} />
                        </button>
                    </div>
                </EdgeLabelRenderer>
            )}
        </g>
    );
}
