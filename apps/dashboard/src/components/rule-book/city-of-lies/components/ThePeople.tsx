import React from 'react'
import { AlertTriangle, ShieldAlert } from 'lucide-react'
import { useGmMode } from '../lib/gmStore'

// Import authentic RPG box-set artwork
import artworkPaulCarrick from '../assets/images/artwork_paul_carrick_1782773663757.jpg'
import artworkSamuelAraya from '../assets/images/artwork_samuel_araya_1782773674126.jpg'
import artworkThomasManning from '../assets/images/artwork_thomas_manning_1782773653299.jpg'

export default function ThePeople() {
    const [gmMode] = useGmMode()
    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-900">
                    PART IV * THE PEOPLE OF RYOKO OWARI
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * City of Lies Player's Guide
                    (Pages 44 - 52)
                </p>
            </div>

            {/* PAGE 44: Section Introduction */}
            <div
                id="col-people-page-44"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider animate-pulse">
                    SECTION THREE: THE PEOPLE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-3xl uppercase tracking-widest text-stone-950">
                            The People of Ryoko Owari
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Dramatis Personae & Social Dynamics
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        <div className="space-y-4">
                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                To truly understand the City of Lies, one must
                                look beyond the green plaster walls and the
                                glittering waters of the River of Gold. One must
                                observe the human current that moves through the
                                narrow streets--the politicians, the warriors,
                                the merchants, and the outcasts. Here, status is
                                a fluid shield, and reputations are bought and
                                sold as easily as the sweet, dark syrup of the
                                poppy.
                            </p>
                            <p>
                                This dossier compiled by Asako Anjo offers an
                                exhaustive ledger of the city's key players.
                                Each individual is indexed by a specific
                                reference code, ranging from the highest noble
                                lords to the humblest eta servants. Some are
                                keepers of dangerous secrets, while others are
                                mere pawns in an elaborate game of political
                                supremacy.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-amber-50/50 border border-stone-300 p-4 rounded-sm text-xs space-y-3 shadow-inner">
                                <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1">
                                    Anjo's Prefatory Notice:
                                </span>
                                <p className="italic text-stone-700 leading-relaxed">
                                    "Let the incoming magistrates tread
                                    carefully. The characters herein are not
                                    mere names on parchment. They represent
                                    centuries of familial alliances and bitter
                                    clan rivalries. A single word spoken out of
                                    turn to the Governor (P1) or her hot-headed
                                    son (P2) can doom an investigation before it
                                    begins. Trust none, verify all."
                                </p>
                            </div>

                            {/* Vintage artwork container */}
                            <div className="border-2 border-stone-800 p-1 bg-white shadow">
                                <img
                                    src={artworkPaulCarrick}
                                    alt="Ryoko Owari Nobles"
                                    className="w-full h-auto object-cover filter grayscale opacity-90"
                                    referrerPolicy="no-referrer"
                                />
                                <p className="font-mono text-[9px] text-stone-500 text-center mt-1">
                                    Noble Citizens of the Scorpion Clan --
                                    Carrick '96
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>44 * Ryoko Owari - City of Stories</span>
                    <span>THE PEOPLE OF RYOKO OWARI</span>
                </div>
            </div>

            {/* PAGE 45: Social Hierarchy & Historical Context */}
            <div
                id="col-people-page-45"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    SOCIAL HIERARCHY
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-bold text-xl uppercase tracking-widest text-stone-950">
                            The Three Strata of Ryoko Owari
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Class Dynamics in the City of Green Walls
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-justify leading-relaxed">
                        <div className="border border-stone-300 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <h4 className="font-serif font-bold text-sm text-stone-950 border-b border-stone-400 pb-1 uppercase">
                                I. The Samurai Elite
                            </h4>
                            <p>
                                At the apex of the social pyramid are the
                                samurai of the Scorpion and visiting clans. They
                                inhabit the pristine mansions of the Noble
                                Quarter. For them, honor is the ultimate
                                currency, yet it is often used as a rhetorical
                                weapon to mask elaborate espionage, trade
                                monopolies, and clandestine assassinations.
                            </p>
                        </div>

                        <div className="border border-stone-300 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <h4 className="font-serif font-bold text-sm text-stone-950 border-b border-stone-400 pb-1 uppercase">
                                II. The Heimin (Peasants)
                            </h4>
                            <p>
                                The vast majority of the population comprises
                                fishermen, craftsmen, and merchants. They keep
                                the gears of Ryoko Owari turning, laboring under
                                the heavy taxes of the Governor. Their lives are
                                dictated by the rising and falling tides of the
                                River of Gold and the whims of the samurai who
                                govern them.
                            </p>
                        </div>

                        <div className="border border-stone-300 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <h4 className="font-serif font-bold text-sm text-stone-950 border-b border-stone-400 pb-1 uppercase">
                                III. The Hinin (Eta)
                            </h4>
                            <p>
                                Confined to the Leatherworker Quarter (G13), the
                                hinin handle the dead, the leather, and the
                                refuse of the city. Though treated as invisible
                                or untouchable by polite society, they possess a
                                sprawling underground information network that
                                often proves more accurate than the reports of
                                the Thunder Guard.
                            </p>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-stone-300 space-y-3">
                        <h4 className="font-mono text-xs font-bold text-stone-500 uppercase tracking-widest">
                            Memoir Excerpt from Shiba Shonagon:
                        </h4>
                        <p className="text-sm italic text-stone-800 leading-relaxed text-justify">
                            "They walk past one another in the streets like
                            spirits from different realms. A lord of the Bayushi
                            family passes an eta leatherworker, and neither
                            meets the other's eye, as if they occupied distinct
                            folds of the void. Yet, when night falls over
                            Teardrop Island, these boundaries melt away in the
                            haze of dragon's breath, and the beggar speaks to
                            the courtier with the familiar ease of a brother."
                        </p>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>45 * Ryoko Owari - City of Stories</span>
                    <span>SOCIAL STRUCTURES</span>
                </div>
            </div>

            {/* PAGE 46: Table of Contents for The People */}
            <div
                id="col-people-page-46"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE PEOPLE * INDEX
                </div>

                <div className="space-y-8">
                    <div className="border-2 border-stone-700 p-3 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center">
                        <h3 className="font-serif font-black text-xl uppercase tracking-widest text-stone-900">
                            Table of Contents: The People
                        </h3>
                        <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                            Complete Roster of Key Citizens & Factions
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-mono">
                        {/* Left Column: Scorpion & Unicorn */}
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <h4 className="font-serif font-bold text-stone-950 uppercase border-b border-stone-300 pb-0.5">
                                    THE SCORPION CLAN
                                </h4>
                                <div className="flex justify-between">
                                    <span>P1 * Shosuro Hyobu (Governor)</span>
                                    <span className="font-bold">p47</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P2 * Shosuro Jocho (Thunder Guard
                                        Captain)
                                    </span>
                                    <span className="font-bold">p47</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P5 * Bayushi Korechika (Commander)
                                    </span>
                                    <span className="font-bold">p48</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P6 * Bayushi Saisho (Opium Smuggler)
                                    </span>
                                    <span className="font-bold">p49</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P7 * Bayushi Otado (Governor's
                                        Bodyguard)
                                    </span>
                                    <span className="font-bold">p49</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P9 * Soshi Seiryoku (Temple Shugenja)
                                    </span>
                                    <span className="font-bold">p48</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P10 * Yogo Osako (Chief Magistrate)
                                    </span>
                                    <span className="font-bold">p53</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P27 * Bayushi Sukemara (Scorpion
                                        Courtier)
                                    </span>
                                    <span className="font-bold">p49</span>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <h4 className="font-serif font-bold text-stone-950 uppercase border-b border-stone-300 pb-0.5">
                                    THE UNICORN CLAN
                                </h4>
                                <div className="flex justify-between">
                                    <span>
                                        P14 * Ide Baranato (Trade Envoy)
                                    </span>
                                    <span className="font-bold">p50</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P20 * Otaku Naishi (Battle Maiden
                                        Commander)
                                    </span>
                                    <span className="font-bold">p50</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Other clans & Outcasts */}
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <h4 className="font-serif font-bold text-stone-950 uppercase border-b border-stone-300 pb-0.5">
                                    OTHER CLANS
                                </h4>
                                <div className="flex justify-between">
                                    <span>
                                        P19 * Matsu Shigeko (Lion Garrison
                                        Commander)
                                    </span>
                                    <span className="font-bold">p51</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P21 * Shiba Shonagon (Phoenix Poet /
                                        Memoirs)
                                    </span>
                                    <span className="font-bold">p51</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P24 * Kaiu Joji (Crab Clan Merchant)
                                    </span>
                                    <span className="font-bold">p51</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P25 * Ashidaka Naritoki (Deceased
                                        Magistrate)
                                    </span>
                                    <span className="font-bold">p55</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P31 * Asako Kinto (Phoenix Scholar)
                                    </span>
                                    <span className="font-bold">p51</span>
                                </div>
                            </div>

                            <div className="space-y-1 pt-2">
                                <h4 className="font-serif font-bold text-stone-950 uppercase border-b border-stone-300 pb-0.5">
                                    TEMPLE CLERGY
                                </h4>
                                <div className="flex justify-between">
                                    <span>
                                        P37 * Abbot Okawa (Temple of Daikoku
                                        Abbot)
                                    </span>
                                    <span className="font-bold">p56</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P38 * Monk Jirohei (Eccentric Daikoku
                                        Disciple)
                                    </span>
                                    <span className="font-bold">p56</span>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <h4 className="font-serif font-bold text-stone-950 uppercase border-b border-stone-300 pb-0.5">
                                    OUTCASTS & LICENSED QUARTER
                                </h4>
                                <div className="flex justify-between">
                                    <span>
                                        P42 * Watchful (Eta Leader / Informant)
                                    </span>
                                    <span className="font-bold">p52</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P46 * Gate / Kado (Disgraced Lion Ronin)
                                    </span>
                                    <span className="font-bold">p53</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>P47 * Magda (Gaijin Alchemist)</span>
                                    <span className="font-bold">p55</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P48 * Precious / Kicho (Morning Star
                                        Geisha)
                                    </span>
                                    <span className="font-bold">p54</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P49 * Jewel / Hoseki (Morning Star
                                        Geisha)
                                    </span>
                                    <span className="font-bold">p54</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P53 * Eyebrows (Eta Forensic Examiner)
                                    </span>
                                    <span className="font-bold">p53</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P54 * Raspy / Oigoe (Eta Leatherworker
                                        Leader)
                                    </span>
                                    <span className="font-bold">p54</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        P55 * Pitiful / Itoshi (Magistrate's
                                        Torturer)
                                    </span>
                                    <span className="font-bold">p55</span>
                                </div>
                            </div>

                            <div className="bg-stone-100 p-3 border border-stone-300 rounded-sm font-serif text-[11px] leading-relaxed text-stone-700 italic">
                                <strong>How to read dossiers:</strong> Standard
                                dossiers contain historical commentaries from
                                Soshi Komachi, tactical dossiers from Matsu
                                Shigeko, and intimate memoirs from Shiba
                                Shonagon. Use these cross-references carefully.
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>46 * Ryoko Owari - City of Stories</span>
                    <span>TABLE OF CONTENTS * INDEX</span>
                </div>
            </div>

            {/* PAGE 47: The Scorpion Clan (P1, P2) */}
            <div
                id="col-people-page-47"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE SCORPION CLAN * P1 & P2
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Scorpion Clan Leaders
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part I) * Shosuro Faction
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P1: Shosuro Hyobu */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P1 * Shosuro Hyobu
                                </span>
                                <span className="font-mono text-xs font-bold text-amber-700 uppercase bg-amber-100 px-2 py-0.5 rounded-sm">
                                    GOVERNOR // OPIUM MATRIARCH
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        Hyobu is the undisputed ruler of Ryoko
                                        Owari, having assumed the governor's
                                        chair after her husband's suspicious
                                        death eight years ago. Beneath her
                                        graceful silk masks and refined courtly
                                        manners lies one of the most brilliant
                                        and dangerous political minds in the
                                        Empire. She balances the factions of the
                                        city with peerless skill.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "A mother to her people. Under her
                                        benign guidance, the city has flourished
                                        as a beacon of commerce and culture,
                                        welcoming visitors with open arms and
                                        generous hospitality."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Hyobu is the ultimate head of the
                                        city's opium monopoly. She controls the
                                        massive revenues of the cartels,
                                        funneling them directly into the
                                        Scorpion Clan's black budgets. She
                                        maintains a delicate truce with the
                                        underbelly, ruthlessly assassinating any
                                        rogue dealers who threaten her absolute
                                        control of the drug trade."
                                    </p>
                                    <p className="text-stone-700 italic border-t border-stone-300 pt-2">
                                        <strong>Shonagon's Memoirs:</strong>{' '}
                                        "Her eyes see through you as if you were
                                        glass. She smiled and offered me more
                                        sweet smoke, and I knew in that instant
                                        she had already bought my soul."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P2: Shosuro Jocho */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P2 * Shosuro Jocho
                                </span>
                                <span className="font-mono text-xs font-bold text-amber-700 uppercase bg-amber-100 px-2 py-0.5 rounded-sm">
                                    THUNDER GUARD CAPTAIN
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        Jocho is Hyobu's eldest son and the
                                        military enforcer of the Shosuro family.
                                        As Captain of the Thunder Guard, he has
                                        forged the city's watchmen into a
                                        disciplined, loyal, and formidable
                                        paramilitary force. Unlike his diplomat
                                        mother, Jocho is blunt, hot-tempered,
                                        and prefers direct physical intimidation
                                        over courtly subtlety.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Jocho acts as the primary enforcer of
                                        his mother's opium cartel. He protects
                                        official shipments while executing
                                        military strikes against independent
                                        smugglers. He is secretly obsessed with
                                        the geisha Precious (P48), a weakness
                                        that compromises his judgment and
                                        creates friction with his mother."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>47 * Ryoko Owari - City of Stories</span>
                    <span>THE SCORPION CLAN * P1 & P2</span>
                </div>
            </div>

            {/* PAGE 48: The Scorpion Clan (P5, P9) */}
            <div
                id="col-people-page-48"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE SCORPION CLAN * P5 & P9
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-bold text-xl uppercase tracking-widest text-stone-950">
                            The Scorpion Clan Roster (Continued)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part II) * Rivalries & Mysteries
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P5: Bayushi Korechika */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P5 * Bayushi Korechika
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    THUNDER GUARD COMMANDER
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        A physically imposing, arrogant warrior
                                        who commands the northern garrisons of
                                        the Thunder Guard. As a member of the
                                        proud Bayushi family, Korechika deeply
                                        resents that a Shosuro governs the city.
                                        He is openly ambitious and frequently
                                        clashes with Jocho over watch tactics
                                        and jurisdictions.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Korechika is highly corrupt, running
                                        extortion rackets in the Merchant
                                        Quarter and pocketing bribes from
                                        illegal sake brewers. Unbeknownst to the
                                        Governor, he is currently seeking to
                                        establish his own independent opium
                                        smuggling ring, putting him on a
                                        collision course with Jocho's
                                        loyalists."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P9: Soshi Seiryoku */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P9 * Soshi Seiryoku
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    TEMPLE SHUGENJA
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        A quiet, exceptionally serene, and
                                        beautiful priestess at the Temple of
                                        Daikoku (L12). Seiryoku is widely
                                        beloved by the commoners for her
                                        extensive charitable works, her gentle
                                        spiritual counseling, and her skill in
                                        healing prayers. She represents the pure
                                        face of the Scorpion Clan.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "A saint among us. Her touch heals the
                                        sick and her prayers soothe the angry
                                        spirits of our ancestors."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Do not be deceived by her calm
                                        demeanor. Seiryoku has been tainted by
                                        the Shadowlands. She is secretly
                                        practicing maho (blood magic), raising
                                        the spirits of dead outcasts in the
                                        forest outside the city walls. She
                                        utilizes her temple's charities to hide
                                        her occult rituals from both her clan
                                        and the local magistrates."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>48 * Ryoko Owari - City of Stories</span>
                    <span>THE SCORPION CLAN * P5 & P9</span>
                </div>
            </div>

            {/* PAGE 49: The Scorpion Clan (P6, P7, P8 & P27) */}
            <div
                id="col-people-page-49"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE SCORPION CLAN * P6, P7, P8 & P27
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-bold text-xl uppercase tracking-widest text-stone-950">
                            The Scorpion Clan Roster (Concluded)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part III) * Diplomats & Enforcers
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* P6: Bayushi Saisho */}
                        <div className="border border-stone-300 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-serif font-bold text-sm text-stone-950">
                                    P6 * Bayushi Saisho
                                </span>
                                <span className="font-mono text-[10px] font-bold text-stone-600 uppercase bg-stone-200 px-1.5 py-0.5 rounded-sm">
                                    CORRUPT POLITICIAN / SMUGGLER
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-justify leading-relaxed">
                                <div>
                                    <p>
                                        A charming, smooth-tongued Scorpion
                                        courtier who specializes in tax
                                        negotiation and customs administration.
                                        He presents himself as a loyal servant
                                        of the Governor, facilitating trade
                                        relations between the local guilds and
                                        visiting merchants.
                                    </p>
                                </div>
                                <div>
                                    <p className="text-stone-800">
                                        <strong>Shigeko's Dossier:</strong>{' '}
                                        "Saisho operates an illegal independent
                                        smuggling channel, moving opium outside
                                        the Governor's knowledge. He is
                                        terrified that Shosuro Jocho will find
                                        out, which makes him highly vulnerable
                                        to blackmails and external leverage."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P7: Bayushi Otado */}
                        <div className="border border-stone-300 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-serif font-bold text-sm text-stone-950">
                                    P7 * Bayushi Otado
                                </span>
                                <span className="font-mono text-[10px] font-bold text-stone-600 uppercase bg-stone-200 px-1.5 py-0.5 rounded-sm">
                                    GOVERNOR'S BODYGUARD
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-justify leading-relaxed">
                                <div>
                                    <p>
                                        A silent, imposing bushi who wears a
                                        completely black, featureless mask. He
                                        is never more than three steps from
                                        Governor Hyobu. He speaks only when
                                        spoken to by the Governor, and his
                                        presence is highly unsettling to
                                        visiting ambassadors.
                                    </p>
                                </div>
                                <div>
                                    <p className="text-stone-800">
                                        <strong>Shigeko's Dossier:</strong>{' '}
                                        "Otado is Hyobu's chief executioner. He
                                        is a master assassin who has carried out
                                        several discreet murders of troublesome
                                        noblemen and prying emerald magistrates.
                                        He operates in absolute secrecy and has
                                        no official criminal record."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P8: Bayushi Saigo */}
                        <div className="border border-stone-300 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-serif font-bold text-sm text-stone-950">
                                    P8 * Bayushi Saigo
                                </span>
                                <span className="font-mono text-[10px] font-bold text-stone-600 uppercase bg-stone-200 px-1.5 py-0.5 rounded-sm">
                                    THUNDER GUARD SERGEANT
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-justify leading-relaxed">
                                <div>
                                    <p>
                                        A veteran sergeant who leads the street
                                        patrols of Teardrop Island. Saigo is
                                        exceptionally disciplined, quiet, and
                                        treats visiting samurai with absolute
                                        deference. Unlike his corrupt commander
                                        Korechika, Saigo actually believes in
                                        maintaining the peace.
                                    </p>
                                </div>
                                <div>
                                    <p className="text-stone-800">
                                        <strong>Shigeko's Dossier:</strong>{' '}
                                        "Saigo is deeply troubled by the
                                        corruption of the Thunder Guard. He is
                                        secretly feeding low-level tips to
                                        external investigators through third
                                        parties, hoping that an outside force
                                        will restore order without completely
                                        dishonoring his clan."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P27: Bayushi Sukemara */}
                        <div className="border border-stone-300 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-serif font-bold text-sm text-stone-950">
                                    P27 * Bayushi Sukemara
                                </span>
                                <span className="font-mono text-[10px] font-bold text-stone-600 uppercase bg-stone-200 px-1.5 py-0.5 rounded-sm">
                                    COURTIER / MAGISTRATE JUDGE
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-justify leading-relaxed">
                                <div>
                                    <p>
                                        An elegant, highly refined Scorpion
                                        courtier who serves as a judge in civil
                                        disputes in the Noble Quarter. He is
                                        famous for his flawless aesthetic taste,
                                        and is a prominent fixture in Ryoko
                                        Owari's high society, spending his
                                        evenings playing Go and composing
                                        poetry.
                                    </p>
                                </div>
                                <div>
                                    <p className="text-stone-800">
                                        <strong>Shigeko's Dossier:</strong>{' '}
                                        "Sukemara is a master of soft influence.
                                        He doesn't execute opium deals himself,
                                        but he acts as the judicial buffer,
                                        ensuring that court cases against cartel
                                        associates are dismissed on
                                        technicalities or tied up in
                                        administrative delays. He is deeply
                                        indebted to Jocho."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>49 * Ryoko Owari - City of Stories</span>
                    <span>THE SCORPION CLAN * P6, P7, P8 & P27</span>
                </div>
            </div>

            {/* PAGE 50: The Unicorn Clan (P14, P20) */}
            <div
                id="col-people-page-50"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE UNICORN CLAN * P14 & P20
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Unicorn Clan Envoy
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part IV) * Trade & Friction
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P14: Ide Baranato */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P14 * Ide Baranato
                                </span>
                                <span className="font-mono text-xs font-bold text-amber-700 uppercase bg-amber-100 px-2 py-0.5 rounded-sm">
                                    UNICORN ENVOY // SMUGGLER KINGPIN
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        Baranato is the nominal head of the
                                        Unicorn merchant caravans in Ryoko
                                        Owari, operating from the luxurious Ide
                                        Residence. A wealthy, polished diplomat,
                                        he constantly fights the high tariffs
                                        imposed on Unicorn goods by the
                                        Scorpion. He is a beloved patron of the
                                        arts in the Licensed Quarter.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "An eccentric and incredibly wealthy
                                        guest who has added much to our city's
                                        theatrical and literary life."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Baranato is the secret leader of the
                                        Unicorn's rival opium cartel. He seeks
                                        to wrest control of the trade from
                                        Shosuro Hyobu. He orchestrated a massive
                                        framework of anti-Scorpion rumors and
                                        acts of sabotage to draw the Emerald
                                        Magistrates into executing his rivals."
                                    </p>
                                    <p className="text-stone-700 italic border-t border-stone-300 pt-2">
                                        <strong>Shonagon's Memoirs:</strong>{' '}
                                        "Baranato gifted me a pipe of foreign
                                        silver. He spoke of the wind across the
                                        plains, but his eyes were fixed on the
                                        cargo manifests on his desk."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P20: Otaku Naishi */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P20 * Otaku Naishi
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    BATTLE MAIDEN COMMANDER
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        Naishi commands the elite Otaku Battle
                                        Maidens stationed outside the city. A
                                        woman of legendary martial skill and
                                        absolute moral rectitude, she represents
                                        the pure soul of the Unicorn. She treats
                                        the decadence and opium addiction of
                                        Ryoko Owari with deep disgust.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Naishi has become suspicious of
                                        Baranato's merchant ventures. She is
                                        privately conducting her own
                                        investigation into Unicorn-backed drug
                                        houses, which she believes are bringing
                                        grave dishonor to the clan's ancestors."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>50 * Ryoko Owari - City of Stories</span>
                    <span>THE UNICORN CLAN * P14 & P20</span>
                </div>
            </div>

            {/* PAGE 51: Other Clans (Crab, Lion, Phoenix) */}
            <div
                id="col-people-page-51"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    OTHER CLANS * P19, P21, P24 & P31
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Visiting Dignitaries
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part V) * Faction Representatives
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* P24: Kaiu Joji */}
                        <div className="border border-stone-400 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-bold text-sm text-stone-950">
                                    P24 * Kaiu Joji (Crab Clan Merchant /
                                    Engineer)
                                </span>
                                <span className="font-mono text-[10px] text-stone-500">
                                    p62
                                </span>
                            </div>
                            <p className="text-xs text-justify leading-relaxed">
                                Joji manages the Crab Clan's iron, copper, and
                                timber trade from the docks. A blunt,
                                dry-humored, and incredibly hard-working
                                engineer, he has zero patience for the courtly
                                sweet-talk and corruption of Ryoko Owari, but
                                understands that his clan needs the massive tax
                                revenue of the city. He is currently drafting
                                secret tactical maps of the city's wall tunnels
                                to aid the Crab in defense (or offense) should a
                                major war break out.
                            </p>
                        </div>

                        {/* P19: Matsu Shigeko */}
                        <div className="border border-stone-400 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-bold text-sm text-stone-950">
                                    P19 * Matsu Shigeko (Lion Clan Garrison
                                    Commander)
                                </span>
                                <span className="font-mono text-[10px] text-stone-500">
                                    p68
                                </span>
                            </div>
                            <p className="text-xs text-justify leading-relaxed">
                                Shigeko commands the small Lion guard stationed
                                in the city's margins. A stern, fanatically
                                honorable warrior, she compiled the legendary{' '}
                                <em>Dossier on Ryoko Owari's Corruption</em> to
                                aid the Imperial Magistrates. She views the city
                                as a den of moral filth and is actively looking
                                for any excuse to launch a full-scale military
                                campaign to wipe out the Scorpion's influence.
                            </p>
                        </div>

                        {/* P21: Shiba Shonagon */}
                        <div className="border border-stone-400 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-bold text-sm text-stone-950">
                                    P21 * Shiba Shonagon (Phoenix Clan Poet)
                                </span>
                                <span className="font-mono text-[10px] text-stone-500">
                                    p71
                                </span>
                            </div>
                            <p className="text-xs text-justify leading-relaxed">
                                A highly talented, emotional, and decadent
                                writer who resides indefinitely on Teardrop
                                Island. Once a noble of the Phoenix Clan, she
                                has sunk deep into a crippling opium addiction,
                                writing famous tragic poems under the pseudonym
                                "Slender." Her private memoirs, though
                                drug-addled, contain incredibly accurate secret
                                ledgers of the city's political assassinations.
                            </p>
                        </div>

                        {/* P31: Asako Kinto */}
                        <div className="border border-stone-400 p-4 bg-stone-50/50 rounded-sm space-y-2">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-1">
                                <span className="font-bold text-sm text-stone-950">
                                    P31 * Asako Kinto (Phoenix Clan Scholar /
                                    Archivist)
                                </span>
                                <span className="font-mono text-[10px] text-stone-500">
                                    p74
                                </span>
                            </div>
                            <p className="text-xs text-justify leading-relaxed">
                                A soft-spoken, deeply pious, and eccentric
                                scholar who has dedicated his life to archiving
                                the ancient histories and genealogies of Ryoko
                                Owari. He traveled to the city to watch over his
                                beloved niece, Shiba Shonagon, whose opium
                                addiction fills him with quiet dread. He spends
                                his days copying scrolls at the Temple of
                                Daikoku and carving small wooden statues of the
                                Fortunes, largely oblivious to the dangerous
                                underworld surrounding him.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>51 * Ryoko Owari - City of Stories</span>
                    <span>DIGNITARIES * P19, P21, P24 & P31</span>
                </div>
            </div>

            {/* PAGE 52: Minor Clans & Outcastes (P42) */}
            <div
                id="col-people-page-52"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-[#1c1917] p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif animate-fadeIn">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    OUTCASTS * P42
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Underworld & Outcastes
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part VI) * Slums & Secrets
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P42: Watchful */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P42 * Watchful
                                </span>
                                <span className="font-mono text-xs font-bold text-red-700 uppercase bg-red-100 px-2 py-0.5 rounded-sm">
                                    ETA REPRESENTATIVE // MAGISTRATE INFORMANT
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        An older, incredibly quiet eta fisherman
                                        who lives in the slums of the
                                        Fisherman's Quarter. Watchful is highly
                                        observant, knowing every single cargo
                                        box that is unloaded from the barges or
                                        thrown down into the River of Gold. He
                                        treats incoming Emerald Magistrates with
                                        absolute humility.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "A humble and harmless old peasant who
                                        maintains the fishing nets for the local
                                        guilds."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Watchful serves as the primary
                                        informant for the Emerald Magistrates.
                                        He was an eyewitness to the murder of
                                        the previous magistrate, Ashidaka
                                        Naritoki, and knows where the assassin's
                                        poison vial was dumped. He is highly
                                        loyal to anyone who treats his
                                        marginalized people with basic human
                                        dignity."
                                    </p>
                                    {/* Decorative artwork container */}
                                    <div className="border border-stone-400 p-1 bg-white mt-4">
                                        <img
                                            src={artworkThomasManning}
                                            alt="Ryoko Owari Street life"
                                            className="w-full h-24 object-cover filter grayscale opacity-95"
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>52 * Ryoko Owari - City of Stories</span>
                    <span>OUTCASTS * P42</span>
                </div>
            </div>

            {/* PAGE 53: Faction Leaders, Law Enforcers & Forensics (P10, P46, P53) */}
            <div
                id="col-people-page-53"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-[#1c1917] p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif animate-fadeIn">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE ENFORCERS & FORENSICS * P10, P46 & P53
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Faction Leaders, Law Enforcers & Forensics
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part VII) * Guards, Bouncers &
                            Investigators
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P10: Yogo Osako */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P10 * Yogo Osako
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    CHIEF MAGISTRATE & ENFORCER
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        Osako was trained in the Bayushi Bushi
                                        school and appointed as chief magistrate
                                        of Ryoko Owari under Governor Hyobu. To
                                        the public, she is a cold, rational, and
                                        exceptionally self-controlled judge who
                                        resolves civil disputes with absolute
                                        logical precision.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Osako is the primary legal shield for
                                        the Shosuro opium cartel. She actively
                                        bends municipal law, redirects public
                                        inquiries, and alters magistrate reports
                                        to keep Hyobu's activities hidden.
                                        Despite her cold exterior, she harbors a
                                        deep sense of alienation and is secretly
                                        terrified of her own growing dishonor."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P46: Gate / Kado */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P46 * Gate / Kado (Akodo Yogodayu)
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    DISGRACED RONIN BOUNCER
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        A massive, scarred, and silent samurai
                                        who goes simply by "Gate" or "Kado." He
                                        works as the physical door guard and
                                        enforcer for the prestigious House of
                                        the Morning Star on Teardrop Island. He
                                        stands motionless for hours, refusing to
                                        speak to anyone who cannot afford the
                                        house fee.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Gate is actually Akodo Yogodayu, a
                                        former Lion Clan champion who was
                                        disgraced and turned wave-man (ronin)
                                        when his unit was routed. Despite his
                                        fallen state, he maintains a strict,
                                        internal code of honor. He protects the
                                        geisha sisters Precious and Jewel like
                                        daughters, and has slain three separate
                                        assassins attempting to slip through the
                                        side gardens."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P53: Eyebrows */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P53 * Eyebrows
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    ETA ASSISTANT & FORENSIC EXAMINER
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        An exceptionally intelligent and
                                        observant young eta who works under the
                                        protection of Raspy (P54). Eyebrows
                                        possesses a near-scientific, uncanny
                                        talent for analyzing corpses. By
                                        examining the shape, angle, and
                                        discoloration of a physical trauma, he
                                        can accurately diagnose the type of
                                        weapon used, the precise time of death,
                                        and the exact direction from which the
                                        blow was struck.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "A polite, quiet boy who knows his
                                        station and never speaks unless
                                        addressed. His skills are undeniably
                                        useful to magistrates, though most
                                        samurai would rather ignore how he
                                        acquires his knowledge."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Do not let his untouchable status blind
                                        you. Eyebrows is more skilled at reading
                                        a crime scene than any trained imperial
                                        investigator or temple priest. He was
                                        one of the first to inspect the corpse
                                        of Magistrate Ashidaka Naritoki (P25)
                                        and secretly noted traces of rare liquid
                                        opium poison on the collar--a detail the
                                        chief magistrate deliberately omitted
                                        from the official report."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>53 * Ryoko Owari - City of Stories</span>
                    <span>THE ENFORCERS & FORENSICS * P10, P46 & P53</span>
                </div>
            </div>

            {/* PAGE 54: Licensed Quarter Celebrities & Outcasts (P48, P49, P54) */}
            <div
                id="col-people-page-54"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-[#1c1917] p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif animate-fadeIn">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GEISHA & OUTCASTS * P48, P49 & P54
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Star Geishas & Outcast Leaders
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part VIII) * House of the Morning Star
                            & Slums
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P48: Precious */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P48 * Precious / Kicho
                                </span>
                                <span className="font-mono text-xs font-bold text-[#b45309] uppercase bg-amber-50 px-2 py-0.5 rounded-sm">
                                    CELEBRITY GEISHA
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        The elder of the twin geisha stars at
                                        the House of the Morning Star (L23).
                                        Famous for her sharp wit, beautiful
                                        poetry readings, and her uncanny ability
                                        to make any client feel like the most
                                        powerful samurai in the Empire. She is
                                        highly sought after by visiting
                                        ambassadors and Scorpion high lords.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "The crown jewel of Teardrop Island. Her
                                        conversation is more refined than any
                                        court lady's."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Precious is Shosuro Jocho's secret
                                        lover. Their illicit affair is a major
                                        secret that she leverages to protect
                                        herself and her sister from cartel
                                        exploitation. She also acts as a quiet
                                        informant, passing critical secrets
                                        whispered in her chamber to specific
                                        factions to maintain the balance of
                                        power."
                                    </p>
                                    {/* Art caption card to connect Samuel Araya artwork depicting geisha tea service */}
                                    <div className="border border-stone-300 p-2 bg-amber-50/30 text-[10px] leading-tight text-stone-600 mt-2">
                                        Note: Depicted hosting tea ceremonies
                                        alongside Shosuro Jocho inside the
                                        Morning Star chambers in Samuel Araya's
                                        famous campaign prints.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* P49: Jewel */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P49 * Jewel / Hoseki
                                </span>
                                <span className="font-mono text-xs font-bold text-[#b45309] uppercase bg-amber-50 px-2 py-0.5 rounded-sm">
                                    TEA CEREMONY ARTIST
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        The younger of the twin geisha stars,
                                        famed for her pristine tea ceremonies
                                        and her melodic shamisen performances.
                                        Jewel is quiet, gentle, and represents a
                                        traditional aesthetic, appealing
                                        directly to old-fashioned or
                                        conservative visiting samurai.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "While Precious handles politics, Jewel
                                        handles logistics. She has an
                                        photographic memory for numbers, names,
                                        and cargos. She secretly memorizes the
                                        opium ledgers and shipping codes left
                                        behind by sleeping Unicorn and Scorpion
                                        patrons, recording them onto silk
                                        scrolls hidden in the house rafters."
                                    </p>
                                    {/* Decorative artwork container for Samuel Araya geisha visual */}
                                    <div className="border border-stone-400 p-1 bg-white mt-4">
                                        <img
                                            src={artworkSamuelAraya}
                                            alt="Tea service inside House of the Morning Star"
                                            className="w-full h-24 object-cover filter grayscale opacity-95"
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* P54: Raspy / Oigoe */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P54 * Raspy / Oigoe
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    HEADMAN OF THE LEATHERWORKERS
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        The crusty, weathered, and outspoken
                                        headman of the leatherworker community
                                        within the Leatherworker Quarter (G13).
                                        Raspy possesses a gravelly, sand-paper
                                        voice and is well aware of his station
                                        in life, yet he refuses to be completely
                                        broken by the daily prejudices of the
                                        upper classes. He acts as the chief
                                        mediator between his untouchable
                                        community and the city magistrates.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "A difficult, crusty old man who smells
                                        of the tanning pits. Yet, he speaks for
                                        his people, and ensuring his quiet
                                        cooperation is key to keeping the peace
                                        in the lower city."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Oigoe is highly protective of his
                                        people, especially his young protege
                                        Eyebrows (P53). He holds the keys to a
                                        vast street-level network of whispers.
                                        If a stranger enters the Leatherworker
                                        Quarter, or if an illicit shipment of
                                        refined poppy is smuggled through the
                                        back canals, Raspy's people know
                                        immediately. Treat him with a modicum of
                                        basic human respect, and he will prove
                                        more valuable than a dozen standard
                                        guards."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>54 * Ryoko Owari - City of Stories</span>
                    <span>GEISHA & OUTCASTS * P48, P49 & P54</span>
                </div>
            </div>

            {/* PAGE 55: Foreigners, Legacies & Torture (P25, P47, P55) */}
            <div
                id="col-people-page-55"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-[#1c1917] p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif animate-fadeIn">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    LEGACIES & TORTURE * P25, P47 & P55
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Foreigners, Fallen Magistrates & Inquisitorial
                            Torture
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part IX) * Foreign Elements, Murders &
                            Inquisitions
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P47: Magda */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P47 * Magda
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    GAIJIN ALCHEMIST // CHEMIST
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        A foreign woman from Merenae who manages
                                        to reside in Ryoko Owari under specific
                                        trade charters. She runs a discreet
                                        chemical shop in the margins of the
                                        Licensed Quarter. She produces highly
                                        effective medicines, pigments, and
                                        exotic perfumes.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Magda is a vital piece in the opium
                                        puzzle. She is a master chemist who has
                                        developed a secret technique to refine
                                        raw poppy syrup into highly
                                        concentrated, extremely addictive
                                        'sweet-smoke.' She works directly for
                                        Shosuro Hyobu's cartel under constant
                                        guard, but secretly dreams of escaping
                                        back to her homeland."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P25: Ashidaka Naritoki */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P25 * Ashidaka Naritoki (Deceased)
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    FORMER EMERALD MAGISTRATE
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & History:
                                    </span>
                                    <p>
                                        An exceptionally honorable, duty-bound
                                        Crane Clan samurai who served as the
                                        Imperial Emerald Magistrate of Ryoko
                                        Owari. Six weeks ago, his body was
                                        discovered in his quarters at the
                                        Magistrate Residence (L6), showing clear
                                        signs of specialized, untraceable
                                        poison. His murder serves as the
                                        catalyst for the entire campaign.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Naritoki was murdered because he had
                                        finally cracked the identities of the
                                        main opium cartel leaders. His personal
                                        journal contains absolute, undeniable
                                        evidence linking the Governor's office
                                        directly to the sweet-smoke distribution
                                        lines. The journal was stolen
                                        immediately following his death, and
                                        finding it is the key to solving the
                                        conspiracy."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P55: Pitiful / Itoshi */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P55 * Pitiful / Itoshi
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    MAGISTRATE'S TORTURER // ETA
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        An older eta man missing his legs
                                        beneath the knees, hence his name
                                        "Pitiful." He does not look like a
                                        typical terrifying inquisitor. However,
                                        his services have great, indispensable
                                        value to the Emerald Magistrate of Ryoko
                                        Owari. The local leatherworkers look
                                        down on him, believing that an eta who
                                        accepts money to torment others in this
                                        life is doomed to remain an untouchable
                                        eta in the next life as well.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "I retained Pitiful as my torturer.
                                        While I rarely opt to watch him at work,
                                        he possesses an exceptionally unusual
                                        style. He develops a strange,
                                        psychological empathy with his victims
                                        that makes them surrender their secrets
                                        all the sooner. He tells them: 'This
                                        suffering is your choice; I am not a
                                        cruel man, but you must endure this by
                                        your own will. You know how to make me
                                        stop--but I cannot stop hurting you
                                        until you allow me to cease.' One
                                        surviving prisoner noted that Pitiful's
                                        quiet kindness is the cruelest of his
                                        weapons."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>55 * Ryoko Owari - City of Stories</span>
                    <span>LEGACIES & TORTURE * P25, P47 & P55</span>
                </div>
            </div>

            {/* PAGE 56: Temple Clergy (P37, P38) */}
            <div
                id="col-people-page-56"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-[#1c1917] p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif animate-fadeIn">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE CLERGY * P37 & P38
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Temple of Daikoku Clergy
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Core Roster (Part X) * Monks & Spirits
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* P37: Abbot Okawa */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P37 * Abbot Okawa
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    ABBOT OF THE TEMPLE OF DAIKOKU
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        Okawa is the spiritual leader of the
                                        Temple of Daikoku (L12), the tallest
                                        building in Ryoko Owari. A serene,
                                        ancient monk who has spent fifty years
                                        praying at the massive pink granite
                                        statue of the Fortune of Wealth. He
                                        welcomes thousands of pilgrims from
                                        across Rokugan and is deeply respected
                                        by both peasants and highest nobles.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "A pillar of divine wisdom. His presence
                                        brings peace, and his blessings ensure
                                        that trade caravans complete their long
                                        journeys across the mountains without
                                        incident."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Okawa is a political neutral who
                                        refuses to take sides in the clan
                                        struggles, which makes him the perfect
                                        mediator. However, he is secretly aware
                                        of the opium processing happening in the
                                        city margins. He believes that even the
                                        dark poppy has a place in the celestial
                                        order, as long as the temple's
                                        charitable reserves remain full to feed
                                        the poor."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* P38: Monk Jirohei */}
                        <div className="border border-stone-400 p-6 bg-stone-50/50 rounded-sm space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                <span className="font-serif font-bold text-lg text-stone-950">
                                    P38 * Monk Jirohei
                                </span>
                                <span className="font-mono text-xs font-bold text-stone-600 uppercase bg-stone-200 px-2 py-0.5 rounded-sm">
                                    ECCENTRIC MONK // SECRET TEMPLE GUARDIAN
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify leading-relaxed">
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase">
                                        * Description & Role:
                                    </span>
                                    <p>
                                        A wild, disheveled, and eccentric monk
                                        who carries a massive hemp sack and can
                                        often be found laughing hysterically in
                                        the Garden of Contemplation (L17). He
                                        speaks in baffling zen riddles and seems
                                        to live as a beggar, though he possesses
                                        a deep, profound understanding of the
                                        city's spiritual and physical layout.
                                    </p>
                                    <p>
                                        <strong>Soshi Komachi's View:</strong>{' '}
                                        "A harmless, mad holy man who sweeps the
                                        temple gardens and sleeps on the temple
                                        steps. He is beloved by children for his
                                        strange stories."
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-mono text-[10px] font-bold text-red-700 block uppercase">
                                        [BIO] Shigeko's Dossier (CONFIDENTIAL):
                                    </span>
                                    <p className="text-stone-800">
                                        "Jirohei is far from mad. He is an
                                        exceptionally skilled martial monk of
                                        the Daikoku sect, and a master of the Bo
                                        staff. He acts as the temple's secret
                                        guardian, protecting Abbot Okawa from
                                        Scorpion assassins. He maintains a
                                        secret network among the eta
                                        leatherworkers and is a key source of
                                        street-level intelligence for the
                                        magistrates, if they can decipher his
                                        riddle-filled speech."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>56 * Ryoko Owari - City of Stories</span>
                    <span>THE CLERGY * P37 & P38</span>
                </div>
            </div>
        </div>
    )
}
