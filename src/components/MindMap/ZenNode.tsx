import { Handle, Position } from '@xyflow/react';
import clsx from 'clsx';

export default function ZenNode({ data, selected }: any) {
    // Styles unified: All nodes are White BG + Black Border + Rounded Full
    // Previous layer logic removed as requested

    return (
        // Root Container - Transparent, used for layout and hover detection
        <div className="relative w-[100px] h-[100px] group isolate">

            {/* Universal Handles - 4 Sides */}
            {/* Top */}
            <Handle type="target" position={Position.Top} id="t-in" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 40 }} className="rounded-full -mt-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />
            <Handle type="source" position={Position.Top} id="t-out" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 50 }} className="rounded-full -mt-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />

            {/* Right */}
            <Handle type="target" position={Position.Right} id="r-in" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 40 }} className="rounded-full -mr-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />
            <Handle type="source" position={Position.Right} id="r-out" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 50 }} className="rounded-full -mr-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />

            {/* Bottom */}
            <Handle type="target" position={Position.Bottom} id="b-in" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 40 }} className="rounded-full -mb-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />
            <Handle type="source" position={Position.Bottom} id="b-out" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 50 }} className="rounded-full -mb-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />

            {/* Left */}
            <Handle type="target" position={Position.Left} id="l-in" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 40 }} className="rounded-full -ml-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />
            <Handle type="source" position={Position.Left} id="l-out" style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #2d3436', zIndex: 50 }} className="rounded-full -ml-2 opacity-0 group-hover:opacity-100 transition-all hover:!bg-[#0984e3] hover:!border-white" />

            {/* Inner Visual Card */}
            <div className={clsx(
                "absolute inset-0 rounded-full flex flex-col items-center justify-center shadow-lg transition-all border-4 cursor-pointer z-20 pointer-events-none",
                // Unified Style: Always White BG, Dark Grey Border (zen-text #2d3436)
                "bg-white border-[#2d3436]",
                selected ? "border-[#0984e3] scale-110 shadow-2xl" : ""
            )}>
                <div className="text-[12px] font-bold text-zen-muted uppercase mb-1">{data.id}</div>
                <div className="text-xs font-bold text-center leading-tight px-2">{data.label}</div>
            </div>
        </div>
    );
}

