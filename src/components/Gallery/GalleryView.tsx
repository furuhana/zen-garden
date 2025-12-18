import { useZenStore } from '../../store/useZenStore.ts';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

function Card({ data }: { data: any }) {
    const [isFlipped, setFlipped] = useState(false);
    const focusedCardId = useZenStore(s => s.focusedCardId);

    // Auto flip and scroll if this card is focused
    useEffect(() => {
        if (focusedCardId === data.id) {
            setFlipped(true);
            const el = document.getElementById(`card-${data.id}`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [focusedCardId, data.id]);

    return (
        <div
            id={`card-${data.id}`}
            className="group relative w-full aspect-[3/4] cursor-pointer perspective-1000"
            onClick={() => setFlipped(!isFlipped)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-500 shadow-sm group-hover:-translate-y-2 group-hover:shadow-xl"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-zen-card p-8 flex flex-col justify-between border border-black/5">
                    <div className="absolute top-5 right-5 text-4xl font-bold text-zen-bg opacity-50" style={{ WebkitTextStroke: '1px #636e72' }}>
                        {data.id}
                    </div>
                    <div>
                        <div className="text-xs font-bold text-zen-muted uppercase tracking-widest">{data.term_en}</div>
                        <div className="text-3xl font-bold mt-2">{data.term_cn}</div>
                    </div>
                    <div className="relative pt-5 mt-5 border-t-4 border-zen-red text-sm text-zen-muted leading-relaxed">
                        {data.def}
                    </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden bg-zen-text text-white p-8 flex flex-col rotate-y-180">
                    <div className="text-sm font-bold opacity-80 pb-3 border-b border-white/20 mb-4">
                        {data.term_cn} / {data.term_en}
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <span className="text-xs text-zen-red font-bold uppercase tracking-widest block mb-2">Decoding</span>
                        <div className="text-sm leading-relaxed opacity-90 whitespace-pre-wrap">
                            {data.decode}
                        </div>
                    </div>

                    {data.links && data.links.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-white/20">
                            <span className="text-xs text-zen-red font-bold uppercase tracking-widest block mb-2">Links</span>
                            <div className="flex flex-wrap gap-2">
                                {data.links.map((lid: string) => (
                                    <button
                                        key={lid}
                                        onClick={(e) => { e.stopPropagation(); useZenStore.getState().setFocusedCardId(lid); }}
                                        className="text-xs border border-white/30 px-2 py-1 hover:bg-white hover:text-black transition-colors"
                                    >
                                        → {lid}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        onClick={(e) => { e.stopPropagation(); useZenStore.getState().setEditingId(data.id); }}
                        className="mt-6 w-full py-2 bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-widest border border-white/20 transition-colors"
                    >
                        Edit Card
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

export default function GalleryView() {
    const cards = useZenStore(s => s.cards);

    // Group by layer
    const layers = [...new Set(cards.map(c => c.layer))].sort();

    return (
        <div className="h-full overflow-y-auto p-10 pb-40">
            <div className="max-w-7xl mx-auto pl-10">
                {/* Title */}
                <div className="grid grid-cols-2 gap-10 mb-20 pb-10 border-b border-zen-text items-end">
                    <div>
                        <span className="text-xs font-bold text-zen-muted uppercase tracking-wider block mb-2">Knowledge Base</span>
                        <h1 className="text-6xl font-black tracking-tighter leading-none">箭术与禅心</h1>
                    </div>
                    <div className="text-right">
                        <div className="text-lg leading-relaxed max-w-md ml-auto">
                            技艺的巅峰并非精准的控制，而是自我的消融。
                        </div>
                    </div>
                </div>

                {/* Grid */}
                {layers.map(layer => (
                    <div key={layer} className="mb-20">
                        <h2 className="text-5xl font-black text-black/5 uppercase mb-8 ml-[-2px]">{layer}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[1px] bg-black/5 border border-black/5">
                            {cards.filter(c => c.layer === layer).map(card => (
                                <Card key={card.id} data={card} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
