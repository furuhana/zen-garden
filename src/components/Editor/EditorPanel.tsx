
import { useEffect, useState, useRef } from 'react';
import { useZenStore } from '../../store/useZenStore.ts';
import { X, Trash2, Save } from 'lucide-react';
import clsx from 'clsx';
import type { ZenCard } from '../../data/initialData.ts';

export default function EditorPanel() {
    const { editingId, setEditingId, updateCard, deleteCard, cards } = useZenStore();
    const [formData, setFormData] = useState<Partial<ZenCard>>({});

    const card = cards.find(c => c.id === editingId);

    useEffect(() => {
        if (card) {
            setFormData(card);
        }
    }, [card]);

    if (!cards) return null; // Safety check

    const isOpen = !!editingId;

    // Use a custom ease for that "silky" feel
    // CSS class handling for slide in/out
    const panelClasses = clsx(
        "fixed inset-y-0 right-0 w-[500px] bg-white shadow-2xl z-[100]",
        "flex flex-col border-l border-black/5",
        "transform transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]", // Quint-ish curve
        isOpen ? "translate-x-0" : "translate-x-full"
    );

    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-focus when panel opens
    // Auto-focus ONLY if it's a new card (empty term)
    useEffect(() => {
        if (isOpen && inputRef.current && editingId) {
            const currentCard = cards.find(c => c.id === editingId);
            // Heuristic: If term is empty, it's a new card -> Focus
            if (currentCard && (!currentCard.term_cn || currentCard.term_cn === '')) {
                setTimeout(() => {
                    inputRef.current?.focus();
                }, 50);
            }
        }
    }, [isOpen, editingId, cards]);

    const handleChange = (field: keyof ZenCard, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        if (editingId && formData) {
            const finalData = { ...formData };
            if (!finalData.term_cn || finalData.term_cn.trim() === '') {
                finalData.term_cn = '空';
            }
            updateCard(editingId, finalData);
            setEditingId(null);
        }
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this card?')) {
            deleteCard(editingId!); // Non-null assertion safe because button only clickable when open
            setEditingId(null);
        }
    };

    return (
        <div className={panelClasses}>

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-black/5 bg-zen-bg/50 backdrop-blur-sm">
                <h2 className="font-black text-xl uppercase tracking-tight">Edit Atom</h2>
                <button onClick={() => setEditingId(null)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                    <X size={20} />
                </button>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">

                {/* ID & Layer */}
                <div className="flex gap-4">
                    <div className="w-1/3">
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-zen-muted mb-2">ID</label>
                        <input disabled value={formData.id || ''} className="w-full bg-zen-bg p-3 font-mono text-sm border border-transparent rounded-lg" />
                    </div>
                    <div className="w-2/3">
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-zen-muted mb-2">Layer</label>
                        <select
                            value={formData.layer}
                            onChange={e => handleChange('layer', e.target.value as any)}
                            className="w-full bg-zen-bg p-3 text-sm font-bold border border-transparent focus:bg-white focus:border-zen-text outline-none transition-all rounded-lg"
                        >
                            <option value="01 / CONTEXT">01 / CONTEXT</option>
                            <option value="02 / CORE">02 / CORE</option>
                            <option value="03 / IMPACT">03 / IMPACT</option>
                            <option value="00 / INBOX">00 / INBOX</option>
                        </select>
                    </div>
                </div>

                {/* Terms */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-zen-muted mb-2">Term (CN)</label>
                        <input
                            ref={inputRef}
                            value={formData.term_cn || ''}
                            onChange={e => handleChange('term_cn', e.target.value)}
                            className="w-full bg-zen-bg p-4 text-xl font-bold border border-transparent focus:bg-white focus:border-zen-text outline-none transition-all rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-zen-muted mb-2">Term (EN)</label>
                        <input
                            value={formData.term_en || ''}
                            onChange={e => handleChange('term_en', e.target.value)}
                            className="w-full bg-zen-bg p-3 font-mono text-sm border border-transparent focus:bg-white focus:border-zen-text outline-none transition-all rounded-lg"
                        />
                    </div>
                </div>

                {/* Content */}
                <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-zen-muted mb-2">Definition (Front)</label>
                    <textarea
                        rows={3}
                        value={formData.def || ''}
                        onChange={e => handleChange('def', e.target.value)}
                        className="w-full bg-zen-bg p-4 text-sm leading-relaxed border border-transparent focus:bg-white focus:border-zen-text outline-none transition-all resize-none rounded-lg"
                    />
                </div>

                <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-zen-muted mb-2">Decoding (Back)</label>
                    <textarea
                        rows={8}
                        value={formData.decode || ''}
                        onChange={e => handleChange('decode', e.target.value)}
                        className="w-full bg-zen-bg p-4 text-sm leading-relaxed border border-transparent focus:bg-white focus:border-zen-text outline-none transition-all resize-none font-mono rounded-lg"
                    />
                </div>

            </div>

            {/* Footer */}
            <div className="p-6 border-t border-black/5 flex gap-4 bg-white z-10">
                <button
                    onClick={handleSave}
                    className="flex-1 bg-zen-text text-white font-bold uppercase tracking-wider py-4 hover:bg-black transition-colors flex items-center justify-center gap-2 rounded-lg"
                >
                    <Save size={18} /> Save Changes
                </button>
                <button
                    onClick={handleDelete}
                    className="px-6 border border-zen-red text-zen-red hover:bg-zen-red hover:text-white transition-colors rounded-lg"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}
