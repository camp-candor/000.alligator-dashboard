import React, { useState } from 'react'
import { manualSections } from './data/manualData'
import { ManualItem } from './types'
import { Search, UserPlus, Dice5 } from 'lucide-react'

interface IndexScreenProps {
    onSelectItem: (item: ManualItem) => void
    onOpenDiceRoller: () => void
    onJoinPartyClick: () => void
}

export default function IndexScreen({
    onSelectItem,
    onOpenDiceRoller,
    onJoinPartyClick,
}: IndexScreenProps) {
    const [searchQuery, setSearchQuery] = useState<string>('')

    // Handle lookup searching across all items
    const allItems = manualSections.flatMap((section) => section.items)
    const filteredItems = searchQuery
        ? allItems.filter(
              (item) =>
                  item.title
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase()) ||
                  item.content
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase()),
          )
        : []

    const handleSearchSelect = (item: ManualItem) => {
        onSelectItem(item)
        setSearchQuery('')
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 select-none">
            {/* Main Title Banner */}
            <section className="my-8">
                <h2 className="font-accent text-6xl uppercase tracking-tighter text-black md:text-[110px] md:leading-[105px]">
                    SYSTEM INDEX
                </h2>
                <div className="mt-2 flex flex-col justify-between font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500 sm:flex-row">
                    <span>
                        DATA STACK // REFERENCE MANUAL V.70 // ACCESS: GRANTED
                    </span>
                </div>
                <div className="mt-4 h-1.5 bg-black" />
            </section>

            {/* Interactive Search Tool */}
            <div className="relative mb-8 w-full">
                <div className="flex border-2 border-[#1b1b1b] bg-white shadow-[2px_2px_0px_0px_rgba(27,27,27,1)]">
                    <input
                        id="index-search-input"
                        type="text"
                        placeholder="TERM QUERY (e.g. Rage, Apocalypse, Dice)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full font-mono text-xs px-3 py-2 outline-none uppercase placeholder:text-neutral-400"
                    />
                    <div className="flex items-center gap-1.5 border-l-2 border-[#1b1b1b] bg-neutral-100 px-3 font-mono text-[10px] font-bold text-neutral-500">
                        <Search className="h-3.5 w-3.5 text-neutral-400" />{' '}
                        QUERY
                    </div>
                </div>

                {/* Search Results Dropdown Overlay */}
                {searchQuery && (
                    <div className="absolute z-10 mt-2 w-full border-2 border-[#1b1b1b] bg-white p-2 font-mono shadow-[4px_4px_0px_0px_rgba(27,27,27,1)]">
                        <p className="border-b border-[#1b1b1b]/10 pb-1 text-[10px] font-bold text-neutral-400 uppercase">
                            QUERY REGISTER OUTCOME ({filteredItems.length}{' '}
                            FOUND)
                        </p>
                        {filteredItems.length > 0 ? (
                            <div className="max-h-60 overflow-y-auto divide-y divide-neutral-100">
                                {filteredItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => handleSearchSelect(item)}
                                        className="flex w-full cursor-pointer justify-between py-2.5 px-1.5 text-left text-xs uppercase hover:bg-neutral-100 font-semibold text-[#1b1b1b]">
                                        <span>{item.title}</span>
                                        <span className="text-blood-red font-bold">
                                            PAGE {item.page}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <p className="p-3 text-center text-xs italic text-neutral-500">
                                No archives match the query.
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* SCRIPT Section Header */}
            <div className="mt-8">
                <h3 className="font-accent text-[84px] leading-none uppercase tracking-widest text-[#1b1b1b]">
                    SCRIPT
                </h3>
            </div>

            {/* Informational Action Boxes */}
            <section className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Dice Tool Banner block */}
                <a
                    href="/work/000"
                    className="text-left flex items-start gap-4 border-2 border-[#1b1b1b] bg-[#e6e2d8]/20 p-5 shadow-[4px_4px_0px_0px_rgba(217,119,6,1)] hover:bg-[#e6e2d8]/40 transition-colors cursor-pointer">
                    <div className="border-2 border-[#1b1b1b] bg-white p-2 text-amber-700 shadow-[2px_2px_0px_0px_rgba(27,27,27,1)] select-none">
                        <Dice5 className="h-6 w-6 stroke-[2]" />
                    </div>
                    <div>
                        <h4 className="font-accent text-lg uppercase tracking-wide text-[#1b1b1b]">
                            primal mama
                        </h4>
                        <p className="font-serif text-sm text-neutral-600 mt-1">
                            Roll real ten-sided dice inside our operational
                            mainframe simulator. Test dice pools, target
                            difficulties, and analyze cancellations.
                        </p>
                    </div>
                </a>

                {/* Character Directory Block */}
                <a
                    href="/work/001"
                    className="text-left flex items-start gap-4 border-2 border-[#1b1b1b] bg-[#e6e2d8]/20 p-5 shadow-[4px_4px_0px_0px_rgba(212,74,0,1)] hover:bg-[#e6e2d8]/40 transition-colors cursor-pointer">
                    <div className="border-2 border-[#1b1b1b] bg-white p-2 text-blood-red shadow-[2px_2px_0px_0px_rgba(27,27,27,1)] select-none">
                        <UserPlus className="h-6 w-6 stroke-[2]" />
                    </div>
                    <div>
                        <h4 className="font-accent text-lg uppercase tracking-wide text-[#1b1b1b]">
                            slopratchet
                        </h4>
                        <p className="font-serif text-sm text-neutral-600 mt-1">
                            Connect your character file to the 1970 manual
                            register. Unlock customized werewolf lineage records
                            and tribe alignments.
                        </p>
                    </div>
                </a>
            </section>

            {/* Persistent Page Divider Bar */}
            <div className="mt-12 h-0.5 bg-[#1b1b1b]" />

            {/* 4-Column Table of Contents Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
                {/* ================= COLUMN 1 ================= */}
                <div className="flex flex-col">
                    <div className="bg-black py-1 px-3 text-center text-xs font-mono font-bold tracking-widest text-[#fdfbf7]">
                        DECK_01 // DIRECTORY
                    </div>

                    <div className="mt-2 flex-grow border-2 border-[#1b1b1b] bg-[#fdfbf7] p-5 shadow-[2px_2px_0px_0px_rgba(27,27,27,1)]">
                        <div className="flex justify-between items-baseline border-b border-neutral-300 pb-3 mb-4">
                            <h3 className="font-accent text-[30px] leading-[30px] uppercase text-[#1b1b1b] tracking-wider">
                                Pages 1
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <a
                                href="/000-artefact-page"
                                id="item-000-artefact-page"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/000-artefact-page`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/action/002"
                                id="item-action-002"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/action/002`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/actor/002"
                                id="item-actor-002"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/actor/002`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/character"
                                id="item-character"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/character`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/home"
                                id="item-home"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/home`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/know/000"
                                id="item-know-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/know/000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/matter"
                                id="item-matter"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/matter`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/market"
                                id="item-market"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/market`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/play/input"
                                id="item-play-input"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/play/input`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/runner/iframe"
                                id="item-runner-iframe"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/runner/iframe`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/script/001"
                                id="item-script-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/script/001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/sheet/005"
                                id="item-sheet-005"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/sheet/005`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/event.004"
                                id="item-template-event-004"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/event.004`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/know.000"
                                id="item-template-know-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/know.000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/script002"
                                id="item-template-script002"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/script002`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* ================= COLUMN 2 ================= */}
                <div className="flex flex-col">
                    <div className="bg-black py-1 px-3 text-center text-xs font-mono font-bold tracking-widest text-[#fdfbf7]">
                        DECK_02 // DIRECTORY
                    </div>

                    <div className="mt-2 flex-grow border-2 border-[#1b1b1b] bg-[#fdfbf7] p-5 shadow-[2px_2px_0px_0px_rgba(27,27,27,1)]">
                        <div className="flex justify-between items-baseline border-b border-neutral-300 pb-3 mb-4">
                            <h3 className="font-accent text-[30px] leading-[30px] uppercase text-[#1b1b1b] tracking-wider">
                                Pages 2
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <a
                                href="/000-catalog-page"
                                id="item-000-catalog-page"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/000-catalog-page`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/action/005"
                                id="item-action-005"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/action/005`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/actor/005"
                                id="item-actor-005"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/actor/005`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/core/lobby"
                                id="item-core-lobby"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/core/lobby`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/hour-of-the-alligator/lobby"
                                id="item-hour-of-the-alligator-lobby"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/hour-of-the-alligator/lobby`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/know/001"
                                id="item-know-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/know/001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/location-001"
                                id="item-location-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/location-001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/play/character"
                                id="item-play-character"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/play/character`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/profile/000"
                                id="item-profile-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/profile/000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/runner"
                                id="item-runner"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/runner`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/sheet/000"
                                id="item-sheet-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/sheet/000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/signup"
                                id="item-signup"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/signup`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/home.000.00"
                                id="item-template-home-000-00"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/home.000.00`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/know.001"
                                id="item-template-know-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/know.001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* ================= COLUMN 3 ================= */}
                <div className="flex flex-col">
                    <div className="bg-black py-1 px-3 text-center text-xs font-mono font-bold tracking-widest text-[#fdfbf7]">
                        DECK_03 // DIRECTORY
                    </div>

                    <div className="mt-2 flex-grow border-2 border-[#1b1b1b] bg-[#fdfbf7] p-5 shadow-[2px_2px_0px_0px_rgba(27,27,27,1)]">
                        <div className="flex justify-between items-baseline border-b border-neutral-300 pb-3 mb-4">
                            <h3 className="font-accent text-[30px] leading-[30px] uppercase text-[#1b1b1b] tracking-wider">
                                Pages 3
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <a
                                href="/action/000"
                                id="item-action-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/action/000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/actor/000"
                                id="item-actor-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/actor/000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/character-00"
                                id="item-character-00"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/character-00`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/event/000"
                                id="item-event-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/event/000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/iframe"
                                id="item-iframe"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/iframe`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/know/002"
                                id="item-know-002"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/know/002`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/location-002"
                                id="item-location-002"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/location-002`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/play/controller"
                                id="item-play-controller"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/play/controller`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/project-status"
                                id="item-project-status"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/project-status`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/screen"
                                id="item-screen"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/screen`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/sheet/001"
                                id="item-sheet-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/sheet/001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/action.000"
                                id="item-template-action-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/action.000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/index-002"
                                id="item-template-index-002"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/index-002`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/script-001"
                                id="item-template-script-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/script-001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* ================= COLUMN 4 ================= */}
                <div className="flex flex-col">
                    <div className="bg-black py-1 px-3 text-center text-xs font-mono font-bold tracking-widest text-[#fdfbf7]">
                        DECK_04 // DIRECTORY
                    </div>

                    <div className="mt-2 flex-grow border-2 border-[#1b1b1b] bg-[#fdfbf7] p-5 shadow-[2px_2px_0px_0px_rgba(27,27,27,1)]">
                        <div className="flex justify-between items-baseline border-b border-neutral-300 pb-3 mb-4">
                            <h3 className="font-accent text-[30px] leading-[30px] uppercase text-[#1b1b1b] tracking-wider">
                                Pages 4
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <a
                                href="/action/001"
                                id="item-action-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/action/001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/actor/001"
                                id="item-actor-001"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/actor/001`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/character-selection"
                                id="item-character-selection"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/character-selection`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/guest/viewer"
                                id="item-guest-viewer"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/guest/viewer`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/index"
                                id="item-index"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/index`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/know/003"
                                id="item-know-003"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/know/003`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/log-in"
                                id="item-log-in"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/log-in`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/play"
                                id="item-play"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/play`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/runner/000-intent"
                                id="item-runner-000-intent"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/runner/000-intent`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/script/000"
                                id="item-script-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/script/000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/sheet/002"
                                id="item-sheet-002"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/sheet/002`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/actor.000"
                                id="item-template-actor-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/actor.000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/index-003"
                                id="item-template-index-003"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/index-003`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>

                            <a
                                href="/template/script.000"
                                id="item-template-script-000"
                                className="group flex w-full items-end justify-between font-serif text-[17px] text-[#1b1b1b] hover:text-blood-red">
                                <span className="font-semibold text-left">{`/template/script.000`}</span>
                                <span className="mx-2 mb-1 flex-grow border-b border-dotted border-[#1b1b1b]/30" />
                                <span className="font-mono text-xs font-bold bg-neutral-200/50 px-1.5 transition-colors group-hover:bg-blood-red group-hover:text-white">
                                    LINK
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer copyright section is handled globally in App.tsx */}
        </div>
    )
}
