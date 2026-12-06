import React from 'react'

export default function Header() {
    return (
        <div
            id="col-header-container"
            className="border-b-2 border-stone-800 pb-4 mb-12 relative flex justify-between items-end font-mono text-xs text-stone-600">
            <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-stone-800 rounded-sm"></span>
                <span className="uppercase tracking-widest font-semibold text-stone-800">
                    RYOKO OWARI BOX SET
                </span>
            </div>
            <div className="text-right">
                <span className="uppercase tracking-widest block text-[10px]">
                    Imperial Magistrate Dossier
                </span>
                <span className="text-[10px] text-stone-500">
                    Documentary Record * V3.0
                </span>
            </div>
        </div>
    )
}
