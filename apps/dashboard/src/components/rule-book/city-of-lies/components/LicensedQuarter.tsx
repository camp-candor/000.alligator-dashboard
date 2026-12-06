import React from 'react'
import {
    BookOpen,
    MapPin,
    Scroll,
    Skull,
    Shield,
    Eye,
    Flame,
    Award,
    ChevronRight,
    Music,
    Heart,
} from 'lucide-react'

export default function LicensedQuarter() {
    return (
        <div className="space-y-24">
            {/* EXCLUSIVE BOOK SEPARATOR */}
            <div className="border-y-4 border-stone-900 py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-950">
                    BOOK II * CHAPTER FIVE & THE LICENSED QUARTER
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * Comprehensive Pages 42 - 47 &
                    The Floating World
                </p>
            </div>

            {/* CHAPTER FIVE TITLE COVER PAGE */}
            <div
                id="col-chapter-five-divider"
                className="bg-[#292524] text-[#F5F2E9] border-8 border-[#1c1917] p-12 md:p-24 relative shadow-2xl max-w-4xl mx-auto flex flex-col justify-between items-center text-center min-h-[600px] font-serif">
                <div className="border border-stone-600/30 w-full h-full absolute inset-0 m-2 pointer-events-none"></div>
                <div className="font-mono text-xs tracking-widest text-stone-400 uppercase">
                    CITY OF GREEN WALLS * THE FLOATING WORLD
                </div>

                <div className="space-y-6 my-auto">
                    <div className="w-16 h-16 border-2 border-[#F5F2E9] rounded-full flex items-center justify-center mx-auto mb-4">
                        <Music className="w-8 h-8 text-[#ECE8DC]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-widest uppercase">
                        Chapter Five
                    </h1>
                    <div className="h-1 w-24 bg-stone-400 mx-auto"></div>
                    <p className="text-xl md:text-2xl font-bold italic tracking-wide text-stone-300">
                        The Licensed Quarter
                    </p>
                    <p className="font-mono text-xs text-stone-400 max-w-md mx-auto leading-relaxed uppercase tracking-wider">
                        A meticulous record of the city's pleasure palaces,
                        theaters, and gambling dens, where alliances are forged
                        and broken beneath the paper lanterns.
                    </p>
                </div>

                <div className="font-mono text-xs text-stone-400 tracking-wider">
                    RYOKO OWARI * BOOK TWO
                </div>
            </div>

            {/* PAGE 42-43: FLOATING WORLD OVERVIEW */}
            <div
                id="col-chapter-five-page-42"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER V
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Licensed Quarter Overview
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 42 * Lanterns, laughter, and the shadows of the
                            Shosuro
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <p>
                                The Licensed Quarter, often referred to as "The
                                Floating World," is the vibrant heart of Ryoko
                                Owari's night life. Located on a central island
                                surrounded by the river, this quarter never
                                sleeps. By day, it is a quiet maze of shuttered
                                wooden houses, but as dusk falls, thousands of
                                red paper lanterns are lit, and the streets fill
                                with the music of the shamisen, the laughter of
                                courtesans, and the eager murmurs of gamblers
                                and theater-goers.
                            </p>
                            <p>
                                This district is the domain of pleasure, art,
                                and indulgence. Here, the strict social
                                hierarchies of the Empire are temporarily
                                suspended; samurai from rival clans sit
                                side-by-side in teahouses, and wealthy merchants
                                rub shoulders with low-born actors and artists.
                                It is a place where a fortune can be won or lost
                                in a single night at a dice table, and where a
                                whispered promise in a private room can change
                                the fate of an entire province.
                            </p>
                            <div className="p-4 bg-[#ECE8DC]/50 border-l-4 border-stone-700 rounded-sm space-y-1">
                                <h5 className="font-serif font-bold text-stone-950 flex items-center gap-1.5">
                                    <Heart className="w-3.5 h-3.5" /> THE
                                    SYNDICATE'S GRIP
                                </h5>
                                <p className="text-[11px] text-stone-750">
                                    Every establishment in this quarter operates
                                    under the direct oversight of the Shosuro
                                    family syndicates. Taxes are collected
                                    diligently, and any unlicensed gambling or
                                    illegal trade is ruthlessly crushed. For the
                                    Scorpion Clan, the Licensed Quarter is not
                                    just a source of revenue, but a priceless
                                    intelligence gathering network.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p>
                                The architecture of the Licensed Quarter is
                                designed to enchant and disorient. Houses are
                                built with thin paper walls and secret passages,
                                allowing guests to slip away undetected, and
                                many teahouses feature beautiful interior
                                gardens with tiny ponds and wooden bridges. The
                                scent of sweet plum wine and roasted eels drifts
                                through the streets, inviting passersby to step
                                inside and forget their worries, if only for a
                                few hours.
                            </p>
                            <p>
                                Yet, the Floating World is also a dangerous
                                place. Behind the paper lanterns and polite
                                smiles lies a cutthroat underworld where rivals
                                are poisoned, secrets are blackmailed, and
                                political alliances are bought and sold. Emerald
                                Magistrates must tread carefully here; while the
                                local syndicates are happy to accommodate
                                high-ranking guests, they do not tolerate anyone
                                who disrupts the flow of coin or threatens the
                                stability of the district.
                            </p>
                            <p>
                                To understand Ryoko Owari, one must understand
                                the Licensed Quarter. It is the ultimate
                                expression of the Scorpion philosophy: a
                                beautiful mask that hides the grim realities of
                                power and survival.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>42</span>
                </div>
            </div>

            {/* PAGE 44-45: KEY PEOPLE OF THE FLOATING WORLD */}
            <div
                id="col-chapter-five-page-44"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER V
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Skull className="w-6 h-6 text-stone-850" />{' '}
                            Characters & Places
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 44-45 * Syrup, Ginako, Oko, Jitsuyoteki
                            Masato, and The Island Dock
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <strong className="text-stone-950 block uppercase text-sm border-b border-stone-300 pb-0.5">
                                    SYRUP * THE ELITE TEAHOUSE
                                </strong>
                                <p>
                                    Syrup is the most exclusive and renowned
                                    geisha house in the Licensed Quarter. Named
                                    after the sweet, thick plum liqueur served
                                    to its guests, the house is famous for its
                                    highly trained geisha, who are masters of
                                    conversation, music, and tea ceremony. Entry
                                    is by invitation only, and a single evening
                                    at Syrup can cost more than a magistrate's
                                    monthly stipend. The house is a favorite
                                    meeting spot for visiting daimyo and wealthy
                                    merchant lords, making it the premier
                                    location for high-level political gossip and
                                    espionage.
                                </p>
                            </div>

                            <div className="space-y-1 pt-2 border-t border-stone-300">
                                <strong className="text-stone-950 block uppercase text-sm border-b border-stone-300 pb-0.5">
                                    GINAKO * THE COURTESAN POET
                                </strong>
                                <p>
                                    Ginako is a legendary figure in the quarter,
                                    a courtesan of peerless beauty and sharp,
                                    devastating wit. Unlike most geisha who
                                    specialize in classical arts, Ginako is a
                                    master of political satire and
                                    extemporaneous poetry. She sits at the
                                    highest rank of her profession, and her
                                    favor is sought by samurai from every clan.
                                    However, Ginako is more than she appears;
                                    she is a key information broker for the
                                    Shosuro family, using her access to wealthy
                                    patrons to collect secrets and blackmail
                                    material.
                                </p>
                            </div>

                            <div className="space-y-1 pt-2 border-t border-stone-300">
                                <strong className="text-stone-950 block uppercase text-sm border-b border-stone-300 pb-0.5">
                                    THE ISLAND DOCK
                                </strong>
                                <p>
                                    Located on the southern tip of the central
                                    island, the Island Dock is the primary
                                    landing point for wealthy guests arriving by
                                    water. Elegant flatboats, decorated with
                                    silk screens and paper lanterns, ferry
                                    guests from the Merchant and Noble quarters
                                    directly to this private dock, allowing them
                                    to bypass the crowded public bridges. The
                                    dock is heavily guarded by private security
                                    employed by the local syndicates.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <strong className="text-stone-950 block uppercase text-sm border-b border-stone-300 pb-0.5">
                                    OKO * THE SHAMISEN MASTER
                                </strong>
                                <p>
                                    Oko is a blind master of the shamisen whose
                                    musical talents are celebrated across Ryoko
                                    Owari. His performances at Syrup and other
                                    elite houses are legendary, and it is said
                                    that his melodies can move even the most
                                    cold-hearted bushi to tears. Because of his
                                    blindness, many patrons speak openly of
                                    sensitive political matters in his presence,
                                    assuming he is merely a harmless musician.
                                    However, Oko possesses an incredibly acute
                                    sense of hearing and a perfect memory, and
                                    he regularly sells the secrets he overhears
                                    to the highest bidder in the Merchant
                                    Quarter.
                                </p>
                            </div>

                            <div className="space-y-1 pt-2 border-t border-stone-300">
                                <strong className="text-stone-950 block uppercase text-sm border-b border-stone-300 pb-0.5">
                                    JITSUYOTEKI MASATO * THE SYNDICATE BOSS
                                </strong>
                                <p>
                                    Masato is a quiet, unassuming man who serves
                                    as the chief administrator and coordinator
                                    for the Shosuro syndicates in the Licensed
                                    Quarter. While he presents himself as a
                                    humble merchant who manages import licenses
                                    for sake and silk, he is in reality a
                                    powerful underworld boss who oversees the
                                    collection of protection money, the
                                    licensing of teahouses, and the quiet
                                    disposal of troublesome guests. Masato is
                                    highly practical and values order above all
                                    else, making him a useful, if highly
                                    untrustworthy, contact for magistrates
                                    seeking to maintain peace.
                                </p>
                            </div>

                            <div className="p-4 bg-[#ECE8DC]/50 border border-stone-300 rounded space-y-2 mt-4">
                                <h5 className="font-serif font-bold text-stone-900 flex items-center gap-1">
                                    <Award className="w-3.5 h-3.5" /> LEADS &
                                    ALLIANCES
                                </h5>
                                <p className="text-[10.5px] text-stone-755 leading-relaxed">
                                    Boss Masato is currently facing a delicate
                                    problem: a group of unlicensed firemen from
                                    the Fisherman's Quarter have begun extorting
                                    teahouses on the eastern edge of the island.
                                    He cannot deploy Shosuro enforcers without
                                    sparking a turf war, and is looking for
                                    "discreet agents" to handle the matter.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>45</span>
                </div>
            </div>

            {/* PAGE 46: LANDMARKS & SECRET SALONS */}
            <div
                id="col-chapter-five-page-46"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER V
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <MapPin className="w-6 h-6 text-stone-850" />{' '}
                            District Cartography & Landmarks
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 46 * L20: Swords Polished, L21: The Island
                            Garden, L22: The House of Foreign Stories, and Plum
                            Blossom
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L20: SWORDS POLISHED
                                </h4>
                                <p>
                                    This unassuming workshop, located on a quiet
                                    canal near the north bridge, is operated by
                                    a master swordsmith who specializes in the
                                    delicate art of polishing and refitting
                                    katana. polisher is incredibly skilled, and
                                    samurai from across the city send their
                                    family heirlooms to him. However, the
                                    workshop is also a known front for Shosuro
                                    intelligence. The smith takes detailed clay
                                    rubbings of the maker's marks and
                                    battle-scars of every blade that passes
                                    through his hands, registering the martial
                                    capabilities of every prominent bushi in the
                                    city.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L21: THE ISLAND GARDEN
                                </h4>
                                <p>
                                    A beautiful, walled public garden in the
                                    center of the district, designed as a place
                                    of rest and contemplation for weary guests.
                                    The garden features several ancient cherry
                                    blossom trees, a small stream crossed by a
                                    crimson-painted bridge, and several stone
                                    benches. While it appears to be a peaceful
                                    sanctuary, the dense foliage and winding
                                    paths make it a prime location for secret
                                    meetings, illicit transactions, and quiet
                                    assassinations.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L22: THE HOUSE OF FOREIGN STORIES
                                </h4>
                                <p>
                                    A highly controversial and technically
                                    illegal salon hidden behind the facade of an
                                    ordinary bookbindery. Here, daring scholars,
                                    foreign sailors, and eccentric samurai
                                    gather in secret to share translated books,
                                    maps, and strange items imported from the
                                    lands beyond Rokugan. The salon is operated
                                    by an eccentric scholar who has spent
                                    decades collecting forbidden lore. The
                                    Scorpion Clan tolerates the establishment's
                                    existence because it provides them with
                                    valuable foreign technology and
                                    intelligence, but they maintain a close
                                    watch to ensure no heretical ideas spread to
                                    the general populace.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    THE HOUSE OF THE PLUM BLOSSOM
                                </h4>
                                <p>
                                    A middle-class teahouse famous for its
                                    quiet, private dining rooms and beautiful
                                    interior courtyard filled with dwarf plum
                                    trees. Unlike Syrup, which caters to the
                                    high nobility, the House of the Plum Blossom
                                    is popular among wealthy merchants,
                                    magistrates' deputies, and minor clan
                                    representatives. It is known as a neutral
                                    ground where business deals are finalized,
                                    disputes are arbitrated, and alliances are
                                    quietly negotiated away from the prying eyes
                                    of the city's major factions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>46</span>
                </div>
            </div>

            {/* PAGE 47: MORNING STAR, YEMON'S LEGACY & RUMORS */}
            <div
                id="col-chapter-five-page-47"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER V
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Scroll className="w-6 h-6 text-stone-850" />{' '}
                            Yemon's Legacy & Underworld Rumors
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 47 * L23: The House of the Morning Star,
                            Yemon's Legacy Part Two & Rumor 13
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L23: THE HOUSE OF THE MORNING STAR
                                </h4>
                                <p>
                                    Located on the most elevated point of the
                                    island, the House of the Morning Star is a
                                    luxurious multi-story palace that is widely
                                    considered to be the most expensive
                                    establishment in the entire city. It serves
                                    as a private club and guest house for
                                    visiting Imperial dignitaries, provincial
                                    governors, and high-ranking magistrates. The
                                    rooms are decorated with gold leaf, foreign
                                    silks, and priceless artworks.
                                </p>
                                <p>
                                    The house is managed directly by a
                                    high-ranking Scorpion courtier, and its
                                    staff are trained to cater to every possible
                                    desire of its elite guests. Security is
                                    absolute, with armed samurai stationed at
                                    every entrance, making it virtually
                                    impossible for uninvited guests to enter.
                                </p>
                            </div>

                            <div className="space-y-2 pt-2 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    YEMON'S LEGACY * PART TWO
                                </h4>
                                <p>
                                    As Isawa Yemon's research progressed, he
                                    grew more daring, eventually attempting to
                                    enlist the help of the Licensed Quarter
                                    syndicates to finance his excavation. He
                                    frequented the House of the Plum Blossom,
                                    where he left behind a detailed ledger
                                    containing the secret coordinate system he
                                    used to map out the "First Vault" of Ryoko
                                    Owari.
                                </p>
                                <p>
                                    This ledger was believed to be lost when
                                    Yemon was arrested, but rumors persist that
                                    it was purchased by Oko, the blind shamisen
                                    player, who has spent years trying to
                                    decipher its meaning.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 border-2 border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-xs tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        RUMOR MILL NO. 13
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        RUMOR
                                    </span>
                                </div>
                                <p className="italic text-stone-900">
                                    "They say that Oko, the blind musician at
                                    Syrup, has been playing a new, strange song
                                    on his shamisen. The melody is discordant
                                    and causes those who hear it to suffer from
                                    sudden, terrible headaches and brief, vivid
                                    hallucinations of a green wall crumbling
                                    into dust. A samurai from the Unicorn Clan
                                    got so angry during a performance last night
                                    that he drew his blade and tried to slash
                                    Oko, claiming the music was cursed. The
                                    guards dragged the Unicorn away, but Oko
                                    just sat there smiling, his fingers still
                                    bleeding over the shamisen strings."
                                </p>
                                <div className="text-[10.5px] border-t border-stone-300 pt-2 space-y-1">
                                    <strong className="text-stone-950 block">
                                        Investigation Lead:
                                    </strong>
                                    <p>
                                        A successful TN 20 Bard or Theology roll
                                        reveals that Oko's new song is composed
                                        in an ancient, pre-human musical scale
                                        that mimics the vibrational frequencies
                                        used by old earth shugenja to seal
                                        geological faults and lock spiritual
                                        entities deep underground.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>47</span>
                </div>
            </div>
        </div>
    )
}
