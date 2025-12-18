import clsx from 'clsx';
import { useZenStore } from '../../store/useZenStore.ts';
import { LayoutGrid, Network, Plus, Download } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
    const { mode, setMode } = useZenStore();

    const handleSave = () => {
        // Basic JSON export for now
        const data = useZenStore.getState().cards;
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `zen-garden-backup-${Date.now()}.json`;
        a.click();
    };

    return (
        <div className="flex flex-col h-screen w-screen overflow-hidden bg-zen-bg text-zen-text font-sans">

            {/* Background Watermark */}
            <div className="watermark">ZEN</div>

            {/* Header */}
            <header className="flex items-center justify-between px-8 py-5 bg-zen-bg/90 backdrop-blur-md border-b border-black/5 z-50">
                <div className="font-black text-xl tracking-tighter">ZEN GARDEN</div>

                <div className="flex gap-4">
                    <button
                        onClick={() => setMode('gallery')}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-wider border transition-all",
                            mode === 'gallery' ? "bg-zen-text text-white border-zen-text" : "border-zen-text text-zen-text hover:bg-zen-text hover:text-white"
                        )}
                    >
                        <LayoutGrid size={16} /> Gallery
                    </button>

                    <button
                        onClick={() => setMode('mindmap')}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-wider border transition-all",
                            mode === 'mindmap' ? "bg-zen-red border-zen-red text-white" : "border-zen-text text-zen-text hover:bg-zen-red hover:border-zen-red hover:text-white"
                        )}
                    >
                        <Network size={16} /> MindMap
                    </button>
                </div>

                <div className="flex gap-2">
                    <button onClick={handleSave} className="p-2 border border-black/20 hover:bg-black/5 transition-colors" title="Export JSON">
                        <Download size={18} />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 relative overflow-hidden">
                {children}
            </main>
        </div>
    );
}
