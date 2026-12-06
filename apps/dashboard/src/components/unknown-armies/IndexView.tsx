import React from 'react'

export default function IndexView() {
    const indexData = [
        {
            letter: 'A',
            items: [
                { term: 'Abel, Alex', page: '237' },
                { term: 'cosmic knowledge of', page: '204' },
                { term: 'see also New Inquisition, The', page: '' },
                { term: 'adepts', page: '110' },
                { term: 'global knowledge of', page: '83' },
                { term: 'underground of', page: '86' },
                { term: 'becoming', page: '112' },
                { term: 'example obsessions', page: '31' },
                { term: 'see also magick', page: '' },
                { term: 'afterlife, the', page: '229' },
                { term: 'global knowledge of', page: '82' },
                { term: 'cosmic knowledge of', page: '203' },
                {
                    term: 'Agent of Renunciation, see House of Renunciation, The',
                    page: '',
                },
                { term: 'alcohol, see impairment', page: '' },
                { term: 'see also Dipsomancy', page: '' },
                { term: 'Allen, Dirk', page: '260' },
                { term: 'global knowledge of', page: '85' },
                { term: 'cosmic knowledge of', page: '206' },
                { term: 'archetypes, see avatars', page: '' },
                { term: 'artifacts', page: '223' },
                { term: 'making of', page: '224' },
                { term: 'minor', page: '223' },
                { term: 'significant', page: '294' },
                { term: 'major', page: '297' },
                { term: 'ascension', page: '216' },
                { term: 'assumption', page: '214' },
                { term: 'astral parasites', page: '300' },
                { term: 'detection by Aura Sight', page: '43' },
                { term: 'attacking', page: '49' },
                { term: 'see also firearms attacks', page: '' },
                { term: 'see also hand-to-hand attacks', page: '' },
                { term: 'attack shifts, see shifts', page: '' },
                { term: 'attributes, see stats', page: '' },
                { term: 'Authentic Thaumaturgy', page: '101' },
                { term: 'avatars', page: '168' },
                { term: 'global knowledge of', page: '84' },
                { term: 'cosmic knowledge of', page: '198' },
                { term: 'becoming', page: '169' },
            ],
        },
        {
            letter: 'B',
            items: [
                { term: 'Barberry, Monica', page: '248' },
                { term: 'see also Mak Attax', page: '' },
                { term: 'Bibliomancy', page: '117' },
                { term: 'blasts, see magick', page: '' },
            ],
        },
        {
            letter: 'C',
            items: [
                { term: 'Cage', page: '239' },
                { term: 'see also New Inquisition, The', page: '' },
                { term: 'Carrillo, Father Jose', page: '254' },
                { term: 'see also Order of St. Cecil, The', page: '' },
                { term: 'cars', page: '' },
                { term: 'driving skill', page: '40' },
                { term: 'wreck damage', page: '57' },
                { term: 'and chases', page: '59' },
                { term: 'and chase GMing', page: '282' },
                { term: 'cherries, hand-to-hand', page: '55' },
                { term: 'cherries, magick', page: '116' },
                { term: 'Cliomancy', page: '121' },
                { term: 'combat', page: '47' },
                { term: 'and GMing', page: '280' },
                { term: 'see also attacking', page: '' },
                { term: 'see also damage', page: '' },
                { term: 'see also initiative', page: '' },
                { term: 'Cooper, Darla', page: '251' },
                { term: 'see also Global Liberation Society, The', page: '' },
                { term: 'crits', page: '7' },
                { term: 'and firearms damage', page: '51' },
                { term: 'and hand-to-hand damage', page: '54' },
                { term: 'Crowe, Cletus', page: '233' },
                { term: 'see also Sleepers, The', page: '' },
                {
                    term: 'Cult of the Goddess, The see Sect of the Naked Goddess, The',
                    page: '',
                },
            ],
        },
        {
            letter: 'D',
            items: [
                { term: 'damage', page: '51' },
                { term: 'firearms damage', page: '51' },
                { term: 'hand-to-hand damage', page: '54' },
                { term: 'exotic damage', page: '56' },
                { term: 'wounds', page: '58' },
                { term: 'healing', page: '58' },
                { term: 'DeGhoule, Rebecca', page: '256' },
                { term: "see also Satan's Chosen Temple", page: '' },
                { term: 'Demagogue archetype', page: '171' },
                { term: 'demons', page: '220' },
                { term: 'Dipsomancy attack (Soul Sipping)', page: '128' },
                { term: 'Dipsomancy control (Ghost Vintage)', page: '129' },
                { term: 'Dipsomancy summon (Party Like Hell)', page: '127' },
                {
                    term: 'Entropomancy control (Cage for the Dead)',
                    page: '132',
                },
                { term: 'Entropomancy summon (Pierce the Veil)', page: '131' },
                { term: "see also Satan's Chosen Temple", page: '' },
                { term: 'Deutsch, Andrea', page: '243' },
                { term: 'see also Sect of the Naked Goddess, The', page: '' },
                { term: 'dice', page: '7' },
                { term: 'Dipsomancy', page: '126' },
                { term: 'see also impairment', page: '' },
                { term: 'dodging', page: '50' },
                { term: 'as skill', page: '40' },
                { term: 'Douglas, Randy', page: '250' },
                { term: 'see also Global Liberation Society, The', page: '' },
                { term: 'drawing a weapon', page: '49, 57' },
                { term: 'driving, see cars', page: '' },
                { term: 'drowning damage', page: '57' },
                { term: 'drugs, see impairment', page: '' },
                { term: 'see also Narco-Alchemy', page: '' },
                { term: 'dukes', page: '84' },
                { term: 'sample GMCs', page: '259' },
                { term: 'Duopolous, Harvey', page: '248' },
                { term: 'see also Mak Attax', page: '' },
            ],
        },
        {
            letter: 'E',
            items: [
                { term: 'entropics', page: '301' },
                { term: 'entropy', page: '202' },
                { term: 'Entropomancy', page: '130' },
                { term: 'Epideromancy', page: '133' },
                { term: 'Eponymous', page: '237' },
                { term: 'see also New Inquisition, The', page: '' },
                { term: 'exceptional skills', page: '280' },
                { term: 'Executioner archetype', page: '172' },
                { term: 'experience points', page: '45' },
                { term: 'and memorizing rituals', page: '101' },
                { term: 'see also instant improvement', page: '' },
            ],
        },
        {
            letter: 'F',
            items: [
                { term: 'falling damage', page: '57' },
                { term: 'firearms attacks', page: '51' },
                { term: 'weapon table', page: '52' },
                { term: 'damage by caliber table', page: '53' },
                { term: 'brief legal primer', page: '61' },
                { term: 'bulletproof vests', page: '54' },
                { term: 'called shots', page: '51' },
                { term: 'full-auto', page: '53' },
                { term: 'multiple shots', page: '51' },
                { term: 'special ammo', page: '54' },
                { term: 'suppressive fire', page: '51' },
                { term: 'flip-flops', page: '7' },
                { term: 'and obsession skill', page: '39' },
                { term: 'statistical analysis of', page: '45' },
                { term: 'Flying Woman archetype', page: '173' },
                { term: 'focus shifts', page: '49' },
                { term: 'Fool archetype', page: '175' },
                { term: 'Forsythe, Angela', page: '234' },
                { term: 'see also Sleepers, The', page: '' },
                { term: 'Freak, The', page: '261' },
                { term: 'global knowledge of', page: '85' },
                { term: 'cosmic knowledge of', page: '205' },
                { term: 'Mystic Hermaphrodite archetype', page: '187' },
                { term: 'fumbles', page: '7' },
                { term: 'and firearms damage', page: '51' },
                { term: 'and hand-to-hand damage', page: '54' },
                { term: 'fuzzy logic skill checks', page: '280' },
            ],
        },
        {
            letter: 'G',
            items: [
                { term: 'Ganz, Hiram', page: '242' },
                { term: 'see also Sect of the Naked Goddess', page: '' },
                { term: 'Garcia, Lucius', page: '242' },
                { term: 'see also Sect of the Naked Goddess', page: '' },
                { term: 'ghouls', page: '305' },
                { term: 'see also revenants', page: '' },
                { term: 'Global Liberation Society, The', page: '249' },
                {
                    term: 'goddess, see Sect of the Naked Goddess, The',
                    page: '',
                },
                { term: 'godwalkers', page: '' },
                { term: 'cosmic knowledge of', page: '198' },
                { term: 'and assumption', page: '214' },
                { term: 'and ascension', page: '218' },
                { term: 'golems', page: '302' },
                { term: 'Greene, Chloe', page: '244' },
                { term: 'see also Sect of the Naked Goddess', page: '' },
            ],
        },
        {
            letter: 'H',
            items: [
                { term: 'hand-to-hand attacks', page: '54' },
                { term: 'weapon damage table', page: '52' },
                { term: 'cherries', page: '55' },
                { term: 'obsessed', page: '55' },
                { term: 'Hauser, Michael', page: '252' },
                { term: 'see also True Order of Saint Germain', page: '' },
                { term: 'healing', page: '58' },
                { term: 'House of Renunciation, The', page: '229' },
                { term: 'global knowledge of', page: '85' },
                { term: 'cosmic knowledge of', page: '205' },
                { term: 'as PC group', page: '211' },
                { term: 'Otherside Room', page: '230' },
                { term: 'hunches', page: '7' },
            ],
        },
        {
            letter: 'I',
            items: [
                { term: 'impairment', page: '290' },
                { term: 'initiative', page: '48' },
                { term: 'as skill', page: '40' },
                { term: 'instant improvement', page: '45' },
                { term: 'Invisible Clergy', page: '228' },
                { term: 'cosmic knowledge of', page: '198' },
                { term: 'deposing archetypes', page: '217' },
            ],
        },
        {
            letter: 'J',
            items: [
                { term: 'Jackson, Derek', page: '246' },
                { term: 'see also Mak Attax', page: '' },
                { term: 'Jeeter', page: '262' },
            ],
        },
        {
            letter: 'L',
            items: [
                { term: 'Lee, Daphnee', page: '241' },
                { term: 'see also Sect of the Naked Goddess', page: '' },
                { term: 'lords', page: '198' },
                { term: 'sample GMCs', page: '261' },
                { term: 'Lovac, Tina', page: '262' },
                { term: 'lycanthropes', page: '303' },
            ],
        },
        {
            letter: 'M',
            items: [
                { term: 'Mabsut, Daoud', page: '234' },
                { term: 'see also Sleepers, The', page: '' },
                { term: 'madness', page: '64' },
                { term: 'and roleplaying', page: '73' },
                { term: 'and GMing', page: '286' },
                { term: 'magick', page: '95' },
                { term: 'rituals', page: '96' },
                { term: 'ritual ingredients', page: '285' },
                { term: 'proxies', page: '101' },
                { term: 'tilts', page: '105' },
                { term: 'Authentic Thaumaturgy', page: '101' },
                { term: 'magick, adept', page: '110' },
                { term: 'and GMing', page: '283' },
                { term: 'blasts', page: '113' },
                { term: 'cherries', page: '116' },
                { term: 'creating schools', page: '102' },
                { term: 'random', page: '79' },
                { term: 'schools', page: '83' },
                { term: 'Mak Attax', page: '245' },
                { term: 'global knowledge of', page: '85' },
                { term: 'cosmic knowledge of', page: '204' },
                { term: 'Lesser Correspondence ritual', page: '247' },
                { term: 'and Global Liberation Society, the', page: '250' },
                { term: 'Masterless Man archetype', page: '177' },
                { term: 'matches', page: '7' },
                { term: 'and hand-to-hand attacks', page: '55' },
                { term: 'McIntyre, Violet', page: '238' },
                { term: 'see also New Inquisition, The', page: '' },
                { term: 'Mechanomancy', page: '137' },
                { term: 'see also Lovac, Tina', page: '' },
                { term: 'mental help', page: '69, 71' },
                { term: 'mentoring, adept', page: '113' },
                { term: 'Merchant archetype', page: '179' },
                { term: 'Messenger archetype', page: '181' },
                { term: 'Morgan, Lili', page: '232' },
                { term: 'see also House of Renunciation, The', page: '' },
                { term: 'Mother archetype', page: '183' },
                { term: 'multiple attacks', page: '' },
                { term: 'see firearms attacks', page: '' },
                { term: 'see hand-to-hand attacks', page: '' },
                { term: 'MVP archetype', page: '185' },
                { term: 'Mystic Hermaphrodite archetype', page: '187' },
            ],
        },
        {
            letter: 'N',
            items: [
                {
                    term: 'Naked Goddess, The, see Sect of the Naked Goddess, The',
                    page: '',
                },
                { term: 'Naked Goddess videotape', page: '297' },
                { term: 'Narco-Alchemy', page: '141' },
                { term: 'narrative structures', page: '267' },
                { term: 'street examples', page: '27' },
                { term: 'global examples', page: '90' },
                { term: 'cosmic examples', page: '208' },
                { term: 'New Inquisition, The', page: '235' },
                { term: 'global knowledge of', page: '85' },
                { term: 'cosmic knowledge of', page: '204' },
                { term: 'as PC group', page: '90' },
                { term: 'non-combat actions', page: '57' },
                { term: 'nonentities', page: '304' },
            ],
        },
        {
            letter: 'O',
            items: [
                { term: 'obsession', page: '30' },
                { term: 'and roleplaying', page: '73' },
                { term: 'obsession skill, see skills', page: '' },
                { term: 'order', page: '202' },
                { term: 'Order of Saint Cecil, The', page: '253' },
                { term: 'cosmic knowledge of', page: '205' },
            ],
        },
        {
            letter: 'P',
            items: [
                { term: 'passions', page: '31' },
                { term: 'and sociopathy', page: '68' },
                { term: 'Personamancy', page: '145' },
                { term: 'Pilgrim archetype', page: '188' },
                { term: 'Plutomancy', page: '149' },
                { term: 'pointblank damage', page: '56' },
                { term: 'Pornomancy', page: '153' },
                { term: 'see also Sect of the Naked Goddess', page: '' },
                { term: 'proxy rituals', page: '96' },
            ],
        },
        {
            letter: 'R',
            items: [
                { term: 'Ramirez, Selena', page: '261' },
                { term: 'Reed, Josie', page: '257' },
                { term: "see also Satan's Chosen Temple", page: '' },
                { term: 'revenants', page: '305' },
                { term: 'rituals, see magick', page: '' },
                { term: 'Roscommos, Hubert', page: '229' },
            ],
        },
        {
            letter: 'S',
            items: [
                { term: 'Saint Cecil, see Order of St. Cecil, The', page: '' },
                { term: 'Saint-Germain, the Comte de', page: '229' },
                { term: 'global knowledge of', page: '85' },
                { term: 'cosmic knowledge of', page: '203' },
                {
                    term: 'Saint-Germain, the True Order of, see True Order of Saint-Germain',
                    page: '',
                },
                { term: "Satan's Chosen Temple", page: '256' },
                { term: 'global knowledge of', page: '85' },
                { term: 'Savage archetype', page: '191' },
                { term: 'Sect of the Naked Goddess', page: '240' },
                { term: 'global knowledge of', page: '85' },
                { term: 'cosmic knowledge of', page: '204' },
                { term: 'Naked Goddess videotape', page: '297' },
                { term: 'Pornomancy', page: '153' },
                { term: 'shifts', page: '7' },
                { term: 'attack shifts', page: '49' },
                { term: 'focus shifts', page: '49' },
                { term: 'skill checks', page: '7' },
                { term: 'and GMing', page: '279' },
                { term: 'skills', page: '38' },
                { term: 'exceptional skills', page: '280' },
                { term: 'free skills', page: '38' },
                { term: 'obsession skill', page: '39' },
                { term: 'Sleepers, The', page: '232' },
                { term: 'global knowledge of', page: '84' },
                { term: 'cosmic knowledge of', page: '204' },
                { term: 'as global-level PC group', page: '91' },
                { term: 'as cosmic-level PC group', page: '212' },
                { term: 'Smith, Jim', page: '258' },
                { term: 'snowfallen', page: '305' },
                { term: 'ritual against (Snowblinding)', page: '97' },
                { term: 'see also revenants', page: '' },
                { term: 'sociopathy', page: '68' },
                { term: 'spells', page: '' },
                { term: 'formula', page: '115' },
                { term: 'random', page: '116' },
                { term: 'creating', page: '164' },
                { term: 'and GMing', page: '284' },
                { term: 'see also magick', page: '' },
                { term: 'splits', page: '306' },
                { term: 'see also revenants', page: '' },
                { term: 'Statosphere', page: '228' },
                { term: 'cosmic knowledge of', page: '198, 203' },
                { term: 'stats', page: '36' },
                { term: 'and wound penalties', page: '58' },
                { term: 'strangling damage', page: '57' },
                { term: 'sucker attacks', page: '55' },
                { term: 'suicide stalkers', page: '306' },
                { term: 'see also revenants', page: '' },
            ],
        },
        {
            letter: 'T',
            items: [
                { term: 'tenebrae', page: '306' },
                { term: 'Thaumaturgy, see Authentic Thaumaturgy', page: '' },
                { term: 'tilt rituals', page: '105' },
                { term: 'and GMing', page: '284' },
                { term: 'trigger event', page: '26' },
                { term: 'True King archetype', page: '192' },
                { term: 'True Order of Saint-Germain, The', page: '249' },
                { term: 'cosmic knowledge of', page: '205' },
            ],
        },
        {
            letter: 'U',
            items: [
                { term: 'unnatural, the', page: '298' },
                { term: 'mental stress', page: '65' },
                { term: 'unspeakable servants', page: '307' },
                { term: 'ritual to summon', page: '100' },
                { term: 'Urbanomancy', page: '156' },
            ],
        },
        {
            letter: 'V',
            items: [{ term: 'Videomancy', page: '159' }],
        },
        {
            letter: 'W',
            items: [
                { term: 'Walters, Thurston Joseph "T. Joe"', page: '257' },
                { term: "see also Satan's Chosen Temple", page: '' },
                { term: 'warbucks, see Plutomancy', page: '' },
                { term: 'Warrior archetype', page: '195' },
                { term: 'Wilson, Molly', page: '258' },
                { term: 'wound points', page: '36' },
                { term: 'and penalties', page: '58' },
                { term: 'and healing', page: '58' },
                { term: 'and GMing', page: '280' },
            ],
        },
    ]

    return (
        <div
            id="ua-index-page"
            className="space-y-16 border-t-8 border-stone-800 pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ================= PAGE 336 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                {/* Shadow overlays */}
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />

                <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                    336
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    INDEX
                </div>

                <div className="text-center my-6">
                    <h1 className="font-sans text-4xl font-black uppercase tracking-widest text-stone-900 border-b-2 border-stone-900 pb-2 inline-block px-12">
                        INDEX
                    </h1>
                </div>

                {/* Index multi-column grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6 mt-8 font-serif text-[10px] leading-tight text-stone-800">
                    {indexData.map((section, sidx) => (
                        <div
                            key={sidx}
                            className="space-y-2 break-inside-avoid">
                            {/* Header Letter */}
                            <div className="font-sans text-lg font-black text-black border-b border-stone-300 pb-0.5 mb-1.5 uppercase tracking-wider">
                                {section.letter}
                            </div>

                            <ul className="space-y-1">
                                {section.items.map((item, iidx) => {
                                    const isSubItem =
                                        item.term.startsWith(' ') ||
                                        item.term.startsWith('see ') ||
                                        item.term.startsWith('cosmic ') ||
                                        item.term.startsWith('global ') ||
                                        item.term.startsWith('and ') ||
                                        item.term.startsWith('underground ') ||
                                        item.term.startsWith('becoming') ||
                                        item.term.startsWith('example ') ||
                                        item.term.startsWith('making ') ||
                                        item.term.startsWith('minor') ||
                                        item.term.startsWith('significant') ||
                                        item.term.startsWith('major') ||
                                        item.term.startsWith('detection ') ||
                                        item.term.startsWith('wound ') ||
                                        item.term.startsWith('weapon ') ||
                                        item.term.startsWith('damage ') ||
                                        item.term.startsWith('brief ') ||
                                        item.term.startsWith('bulletproof ') ||
                                        item.term.startsWith('called ') ||
                                        item.term.startsWith('full-') ||
                                        item.term.startsWith('multiple ') ||
                                        item.term.startsWith('special ') ||
                                        item.term.startsWith('suppressive ') ||
                                        item.term.startsWith('statistical ') ||
                                        item.term.startsWith('Otherside ') ||
                                        item.term.startsWith('as ') ||
                                        item.term.startsWith('deposing ') ||
                                        item.term.startsWith('Lesser ') ||
                                        item.term.startsWith('Lying ') ||
                                        item.term.startsWith('creating ') ||
                                        item.term.startsWith('random ') ||
                                        item.term.startsWith('schools') ||
                                        item.term.startsWith('act ') ||
                                        item.term.startsWith('mentoring ') ||
                                        item.term.startsWith('street ')

                                    const isThirdLevel =
                                        item.term.includes('knowledge') ||
                                        item.term.includes('damage by') ||
                                        item.term.includes('obsession skill') ||
                                        item.term.includes('experience points')

                                    return (
                                        <li
                                            key={iidx}
                                            className={`flex justify-between items-end gap-1 ${
                                                isSubItem
                                                    ? 'pl-4 text-stone-600 font-normal italic'
                                                    : 'font-semibold text-black'
                                            }`}>
                                            <span className="text-left leading-normal">
                                                {item.term}
                                            </span>
                                            {item.page && (
                                                <>
                                                    <span className="border-b border-dotted border-stone-300 grow mb-1 min-w-[8px]" />
                                                    <span className="font-mono text-[9px] font-bold text-stone-900 shrink-0">
                                                        {item.page}
                                                    </span>
                                                </>
                                            )}
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-stone-200 mt-12 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>UNKNOWN ARMIES REFERENCE CODEX</span>
                    <span>PAGE 336</span>
                </div>
            </div>
        </div>
    )
}
