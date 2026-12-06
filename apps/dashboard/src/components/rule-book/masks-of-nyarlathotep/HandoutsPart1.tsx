import React from 'react'

export default function HandoutsPart1() {
    return (
        <div id="masks-handouts-part1" className="space-y-12">
            {/* ==================== HANDOUTS PAGE 209 ==================== */}
            <div
                id="handouts-page-209"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.012) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        209
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="border-b-4 border-double border-black pb-4 text-center">
                        <h1 className="font-serif font-black text-4xl uppercase tracking-tighter text-black">
                            The Nyarlathotep Papers
                        </h1>
                        <p className="font-serif text-xs italic text-stone-700 mt-2 max-w-xl mx-auto">
                            In which the handouts are reprinted, so that the
                            Keeper may easily replicate them. Permission given
                            to photocopy for personal use only.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Table of Handouts */}
                        <div className="space-y-4">
                            <h2 className="font-sans font-black text-xs text-black uppercase tracking-widest border-b-2 border-black pb-1">
                                HANDOUT INDEX TABLE
                            </h2>
                            <div className="border border-black overflow-hidden bg-white text-[10px] font-mono">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-stone-900 text-stone-200 uppercase text-left border-b border-black">
                                            <th className="p-2 border-r border-black font-bold">
                                                Paper #
                                            </th>
                                            <th className="p-2 border-r border-black font-bold">
                                                Chapter
                                            </th>
                                            <th className="p-2 border-r border-black font-bold">
                                                Book Page
                                            </th>
                                            <th className="p-2 font-bold">
                                                Copy Page
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone-300">
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #1
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                20
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                210
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #2
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                20
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                210
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #3
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                16
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                211
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #4
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                16
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                211
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #5
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                17
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                212
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #6
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                17
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                212
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #7
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                17
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                212
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #8
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                17
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                212
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #9
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                17
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                212
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #10
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                0 (Introduction)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                17
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                212
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #11
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York / Cairo)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                24
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                213
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #12
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York / London)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                23
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                211
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #13
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York / Shanghai)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                23
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                211
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #14
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York / Ships)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                25
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                214
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #15
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York Imports)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                25
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                214
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #16
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York Library)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                25
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                214
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #17
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York Lecture)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                24
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                213
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #18
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York Symbol)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                25
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                214
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #19
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York Diary)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                28
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                215
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #20
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (New York Letters)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                30
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                215
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #21
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (Jackson Elias Notes)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                31
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                223
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #22
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (Elias Scribbles)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                32
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                215
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #23
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (Cowles Lecture)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                33
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                209
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #24
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                1 (Roger Carlyle Dreams)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                36
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                216
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #25
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                2 (London Artist)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                50
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                217
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #26
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                2 (London Murders)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                54
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                217
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #27
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                2 (London Slayings)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                60
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                218
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #28
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                2 (London Fog Story)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                63
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                216
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #29
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                2 (Edward Gavigan Note)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                68
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                211
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #30
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                3 (Cairo Scarab Note)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                79
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                216
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #31
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                3 (Warren Besart Confession)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                83
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                219
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #32
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                3 (Cairo Mosque Tragedy)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                102
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                218
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #33
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                3 (Cairo Cult Symbol)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                105
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                218
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #34
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                4 (Kenya Sgt Statement)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                117
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                219
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #35
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                4 (Kenya Prophecy)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                120
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                217
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #36
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                5 (Australia Diary)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                138
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                218
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #37
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                5 (Australia Acolytes)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                154
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                223
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #38
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Shanghai Club Damage)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                187
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                219
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #39
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Shanghai Temple Fire)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                188
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                220
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #40
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Shanghai Lantern Murders)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                188
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                220
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #41
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Mister Lung Astrologer)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                188
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                220
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #42
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Shanghai Note to Min)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                193
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                223
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #43
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Jack Brady Statement)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                195
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                221
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50 hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #44
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Seven Cryptical Books)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                196
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                222
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-100">
                                            <td className="p-1.5 border-r border-stone-300 font-bold">
                                                NP #45
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                6 (Black Pharaoh Logs)
                                            </td>
                                            <td className="p-1.5 border-r border-stone-300">
                                                202
                                            </td>
                                            <td className="p-1.5 font-bold">
                                                220
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Nyarlathotep Papers #23 */}
                        <div className="border border-stone-400 bg-white p-6 relative shadow-md">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #23
                            </div>
                            <div className="border-4 border-black p-4 space-y-4 font-serif">
                                <div className="text-center border-b border-black pb-2">
                                    <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black">
                                        Main Points of Prof. Anthony Cowles' NYU
                                        Lecture
                                    </h3>
                                </div>
                                <div className="text-[10.5px] text-stone-900 leading-relaxed space-y-3 text-justify">
                                    <p>
                                        <strong>ONE</strong> A bat cult once
                                        existed among the Aboriginals of
                                        Australia. It was known across the
                                        continent, and the god of the cult was
                                        always known as the Father of All Bats.
                                        Adherents believed that by making human
                                        sacrifices to their god they themselves
                                        would become worthy enough that the
                                        Father of All Bats would appear to them.
                                        Once he was enticed to appear, he would
                                        conquer all men. Sacrifices were run
                                        through a gauntlet of worshipers who
                                        struck the victims with clubs embedded
                                        with the sharp teeth of bats. The teeth
                                        were coated with a substance derived
                                        from rabid bats. The poison was
                                        quick-acting, but victims apparently
                                        went mad before they died. Leaders of
                                        the cult reputedly could take the forms
                                        of bat-winged snakes, enabling them to
                                        steal sacrifices from across the land.
                                    </p>
                                    <p className="italic text-stone-700">
                                        Cowles believes that this cult became
                                        dormant or extinct hundreds of years
                                        ago. Its former existence is the reason
                                        that he became interested in Jackson
                                        Elias' books about present-day cults.
                                    </p>
                                    <p>
                                        <strong>TWO</strong> An Aboriginal song
                                        cycle mentions a place where enormous
                                        beings gathered, somewhere in the west
                                        of Australia. The songs say that these
                                        gods, who were not at all like men,
                                        built great sleeping walls and dug great
                                        caves. But living winds blew down the
                                        gods and overthrew them, destroying
                                        their camp. When this happened, the way
                                        was open for the Father of All Bats, who
                                        came into the land, and grew strong.
                                    </p>
                                    <p>
                                        <strong>THREE</strong> Cowles shows the
                                        investigators a set of four over-exposed
                                        glass slides. Each shows a few sweating
                                        men standing beside enormous blocks of
                                        stone, pitted and eroded but clearly
                                        dressed and formed for architectural
                                        purposes. Dim carvings seem to decorate
                                        some. Billows of sand are everywhere.
                                        Though he did not bring the book with
                                        him, Cowles says that the discoverer,
                                        one Arthur MacWhirr of Port Hedland,
                                        kept a diary in which he records several
                                        attacks on the party by Aboriginals.
                                        MacWhirr reportedly records deaths to
                                        victims from hundreds of small
                                        punctures, reminiscent of the earlier
                                        bat-cult.
                                    </p>
                                    <p>
                                        <strong>FOUR</strong> Cowles tells
                                        finally of a tale he collected from near
                                        the Arafura Sea in northern Australia.
                                        In it Sand Bat, or Father of All Bats,
                                        has a battle of wits with Rainbow Snake,
                                        the Aboriginal deification of water and
                                        the patron of life. Rainbow Snake
                                        succeeds in tricking and trapping Sand
                                        Bat and his clan into the depths of a
                                        watery place from which Sand Bat can
                                        only complain, and is unable to return
                                        to trouble the people.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 210 ==================== */}
            <div
                id="handouts-page-210"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        210
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                        {/* NP #1 */}
                        <div className="border border-stone-400 bg-white p-6 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #1
                            </div>
                            <div className="space-y-4 font-serif text-[11px] leading-relaxed text-stone-900">
                                <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-black pb-1">
                                    What You Know About Your Friend, Jackson
                                    Elias
                                </h3>
                                <p>
                                    Jackson Elias is 38, of medium height and
                                    build, and dark-complexioned. He has a
                                    feisty, friendly air about him and, as an
                                    orphan in Stratford, Connecticut, he learned
                                    to make his own way early in life. He has no
                                    living relatives, and no permanent address.
                                </p>
                                <p>
                                    You like him, and value his friendship, even
                                    though months and sometimes years separate
                                    one meeting from the next. You'd be upset
                                    and probably crave vengeance if anything
                                    happened to your friend. The world is better
                                    for having Jackson Elias in it.
                                </p>
                                <p>
                                    His writings characterize and analyze death
                                    cults. His best-known book is{' '}
                                    <em>Sons of Death</em>, exposing modern-day
                                    Thuggees in India. He speaks several
                                    languages fluently and is constantly
                                    traveling. He is social, and enjoys an
                                    occasional drink. He smokes a pipe. Elias is
                                    tough, stable, and punctual, unafraid of
                                    brawls or officials. He is mostly
                                    self-educated. His well-researched works
                                    always seem to reflect first-hand
                                    experience. He is secretive and never
                                    discusses a project until he has a final
                                    draft in hand.
                                </p>
                                <p>
                                    All of his books illustrate how cults
                                    manipulate the fears of their followers. A
                                    skeptic, Elias has never found proof of
                                    supernatural powers, magic, or dark gods.
                                    Insanity and feelings of inadequacy
                                    characterize death cultists, feelings for
                                    which they compensate by slaughtering
                                    innocents to make themselves feel powerful
                                    or chosen. Cults draw the weak-minded,
                                    though cult leaders are usually clever and
                                    manipulative. When fear of a cult stops, the
                                    cult vanishes.
                                </p>

                                <div className="border-t border-stone-300 pt-3 space-y-2 text-[10px] text-stone-800">
                                    <div className="font-bold font-sans uppercase text-[9px]">
                                        Published Bibliography:
                                    </div>
                                    <ul className="list-disc pl-4 space-y-1">
                                        <li>
                                            <strong>
                                                Skulls Along the River (1910)
                                            </strong>
                                            --exposes headhunter cult in Amazon
                                            basin.
                                        </li>
                                        <li>
                                            <strong>
                                                Masters of the Black Arts (1912)
                                            </strong>
                                            --surveys supposed sorcerous cults
                                            throughout history.
                                        </li>
                                        <li>
                                            <strong>
                                                The Way of Terror (1913)
                                            </strong>
                                            --analyzes systematization of fear
                                            through cult organization; warmly
                                            reviewed by George Sorel.
                                        </li>
                                        <li>
                                            <strong>
                                                The Smoking Heart (1915)
                                            </strong>
                                            --first half discusses historical
                                            Mayan death cults. Second half
                                            instances present-day Central
                                            American death cults.
                                        </li>
                                        <li>
                                            <strong>
                                                Sons of Death (1918)
                                            </strong>
                                            --modern-day Thuggees; Elias
                                            infiltrated the cult and wrote a
                                            book about it.
                                        </li>
                                        <li>
                                            <strong>
                                                Witch Cults of England (1920)
                                            </strong>
                                            --summarizes covens in nine English
                                            counties; interviews practicing
                                            English witches; Rebecca West
                                            thought some of the material trivial
                                            and overworked.
                                        </li>
                                        <li>
                                            <strong>
                                                The Black Power (1921)
                                            </strong>
                                            --expands upon The Way of Terror;
                                            includes interviews with several
                                            anonymous cult leaders.
                                        </li>
                                    </ul>
                                    <p className="text-[9.5px] italic border-t border-dashed border-stone-200 pt-2 text-stone-600">
                                        All of these books are published by
                                        Prospero Press of New York City, and all
                                        were edited by owner/editor Jonah
                                        Kensington. Kensington is a good friend
                                        of Jackson Elias, and knows you well.
                                    </p>
                                </div>

                                <div className="border border-stone-300 bg-stone-50 p-3 flex items-center space-x-3 mt-4">
                                    <div className="w-12 h-16 bg-stone-300 flex-shrink-0 flex items-center justify-center font-serif text-[10px] border border-black text-stone-600 text-center uppercase tracking-tighter">
                                        [Photo]
                                    </div>
                                    <div className="font-sans text-[9px] text-stone-600 leading-tight">
                                        <strong>
                                            [Snapshot given to you by Jackson
                                            Elias, pictured on the right.]
                                        </strong>
                                        <br />
                                        Shown smiling outside Prospero Press
                                        with a vintage fedora and leather travel
                                        briefcase.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* NP #2 */}
                        <div className="border border-stone-400 bg-amber-50/20 p-6 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #2
                            </div>
                            <div
                                className="border-2 border-stone-600 p-4 space-y-6 flex-grow flex flex-col justify-between"
                                style={{ fontFamily: 'monospace' }}>
                                {/* Telegram Header */}
                                <div className="border-b-2 border-stone-800 pb-3 text-center space-y-1">
                                    <div className="text-lg font-black tracking-widest uppercase">
                                        WORLD-WIDE TELEGRAPH SERVICE
                                    </div>
                                    <div className="text-[10px] tracking-tight text-stone-700">
                                        HUDSON TERMINAL, 30 CHURCH STREET NEW
                                        YORK, USA
                                    </div>
                                    <div className="border-y border-dashed border-stone-500 py-1 text-[9px] font-bold flex justify-between px-2">
                                        <span>
                                            CLASS OF SERVICE: FAST CABLE
                                        </span>
                                        <span>No. OF WORDS: 19</span>
                                        <span>DATE RECEIVED: JAN 12 1925</span>
                                    </div>
                                </div>

                                {/* Telegram Content */}
                                <div className="my-8 text-center space-y-3 font-mono text-xs uppercase font-extrabold tracking-wider leading-relaxed bg-[#FAF9F5] p-6 border border-stone-300 shadow-inner">
                                    <p className="text-left text-[11px] text-stone-950">
                                        HAVE INFORMATION CONCERNING CARLYLE
                                        EXPEDITION STOP
                                    </p>
                                    <p className="text-left text-[11px] text-stone-950">
                                        NEED RELIABLE INVESTIGATIVE TEAM STOP
                                    </p>
                                    <p className="text-left text-[11px] text-stone-950">
                                        ARRIVE JANUARY 15 STOP
                                    </p>
                                    <p className="text-right text-[11px] text-stone-950 mt-4">
                                        SIGNED JACKSON ELIAS
                                    </p>
                                </div>

                                <div className="text-center text-[9px] text-stone-500 border-t border-stone-300 pt-3">
                                    GLOBE & LIGHTNING TRANS-OCEANIC TELEGRAPHY
                                    VIA WESTERN UNION CO.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 211 ==================== */}
            <div
                id="handouts-page-211"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        211
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                        {/* NP #3 */}
                        <div className="border border-stone-400 bg-white p-5 relative shadow-md flex flex-col justify-between font-serif">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #3
                            </div>
                            <div className="space-y-3">
                                <div className="border-b border-stone-800 pb-1 text-center font-sans font-black text-[10px] tracking-wider text-stone-950 uppercase">
                                    NEW YORK PILLAR/RIPOSTE * APRIL 4, 1919
                                </div>
                                <h4 className="font-black text-sm uppercase tracking-tight text-center">
                                    Big Apple Dateline
                                </h4>
                                <p className="text-[10px] leading-relaxed text-justify text-stone-900">
                                    <strong>ROGER CARLYLE</strong>, the playboy
                                    whom everybody knows--or knows about--is
                                    quietly leaving New Yawk tomorrow to check
                                    out the tombs of Egypt! You've seen the
                                    cuties ROGER has found in the nightspots.
                                    Who can doubt he'll dig up someone--er,
                                    something--equally fabulous from the
                                    Egyptian sands?
                                </p>
                                <div className="text-right text-[8px] font-mono text-stone-500 uppercase tracking-widest">
                                    -- NEW YORK PILLAR/RIPOSTE
                                </div>
                            </div>
                        </div>

                        {/* NP #12 */}
                        <div className="border border-stone-400 bg-[#FCFAF5] p-5 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #12
                            </div>
                            <div className="border-2 border-stone-900 p-4 space-y-4 text-center font-serif">
                                <div className="text-xl font-black uppercase tracking-tight text-stone-950">
                                    THE PENHEW FOUNDATION
                                </div>
                                <div className="text-[10px] font-sans font-bold text-stone-700 tracking-wider">
                                    35 Tottenham Court Road, London, W. 1
                                </div>
                                <div className="border-t border-stone-400 pt-2 text-[11px] text-stone-900">
                                    <strong>Edward Gavigan</strong>,{' '}
                                    <em>Director</em>
                                </div>
                                <div className="text-[9px] font-mono text-stone-500 uppercase">
                                    Museum of Antiquities * Archaeological
                                    Research * Library
                                </div>
                            </div>
                        </div>

                        {/* NP #4 */}
                        <div className="border border-stone-400 bg-white p-6 relative shadow-md col-span-1 lg:col-span-2 font-serif">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #4
                            </div>
                            <div className="space-y-4">
                                <div className="border-b-2 border-black pb-1 text-center font-sans font-black text-xs tracking-widest uppercase">
                                    NEW YORK PILLAR/RIPOSTE * APRIL 5, 1919
                                </div>
                                <h3 className="font-black text-lg text-black text-center uppercase tracking-tight">
                                    CARLYLE EXPEDITION EMBARKS FOR ENGLAND
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[10.5px] text-stone-900 leading-relaxed text-justify">
                                    <div className="space-y-3">
                                        <p>
                                            Led by the fabulously-wealthy
                                            playboy Roger Carlyle, the Carlyle
                                            Expedition departed this morning for
                                            Southampton aboard the crack British
                                            steamship <em>Imperial Standard</em>
                                            .
                                        </p>
                                        <p>
                                            Contrary to earlier reports, the
                                            expedition will perform researches
                                            in London under the auspices of the
                                            Penhew Foundation before continuing
                                            to Egypt next month.
                                        </p>
                                        <p>
                                            Readers may recall the enormous
                                            party which Mr. Carlyle, now 24,
                                            gave at the Waldorf-Astoria Hotel
                                            upon reaching his majority. Since
                                            then, scandals and indelicate
                                            behavior have become Carlyle's
                                            trademark, but he never has become
                                            tarnished in the eyes of
                                            Manhattanites.
                                        </p>
                                        <p>
                                            Members of the expedition have been
                                            reluctant to reveal their purpose in
                                            Egypt.
                                        </p>
                                    </div>
                                    <div className="border-l border-stone-300 pl-0 md:pl-6 space-y-3 bg-stone-50 p-3">
                                        <h4 className="font-sans font-extrabold text-[9.5px] uppercase tracking-wider text-black border-b border-stone-300 pb-1">
                                            OTHER EXPEDITION MEMBERS:
                                        </h4>
                                        <p>
                                            <strong>
                                                Renowned Egyptologist Sir Aubrey
                                                Penhew
                                            </strong>{' '}
                                            is assistant leader of the team, and
                                            in charge of excavations.
                                        </p>
                                        <p>
                                            <strong>Dr. Robert Huston</strong>,
                                            a fashionable 'Freudian'
                                            psychologist, accompanies the
                                            expedition to pursue parallel
                                            researches into ancient pictographs.
                                        </p>
                                        <p>
                                            <strong>
                                                Miss Hypatia Masters
                                            </strong>
                                            , linked in the past to Carlyle,
                                            will act as photographer and
                                            archivist.
                                        </p>
                                        <p>
                                            <strong>Mr. Jack Brady</strong>,
                                            intimate to Mr. Carlyle, accompanies
                                            the group as general factotum.
                                        </p>
                                        <p className="italic text-stone-600 text-[10px]">
                                            Additional members may be secured
                                            while in London.
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right text-[8.5px] font-mono text-stone-500 uppercase tracking-widest pt-2 border-t border-stone-200">
                                    -- NEW YORK PILLAR/RIPOSTE, April 5, 1919
                                </div>
                            </div>
                        </div>

                        {/* NP #13 */}
                        <div className="border border-stone-400 bg-white p-5 relative shadow-md font-sans text-[10px] leading-relaxed">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #13
                            </div>
                            <div className="space-y-3">
                                <span className="font-mono text-[9px] font-bold text-stone-500 uppercase block">
                                    WRAPPER CONSTRUCTION INSTRUCTIONS
                                </span>
                                <p className="italic font-serif text-[10px] text-stone-700">
                                    "Instructions: Cut on the dotted lines. Fold
                                    on the solid lines. Use Piece A to form the
                                    inside box and Piece B to form the outside
                                    box. Box A should slide cleanly into Box B.
                                    Afterwards, glue the Stumbling Tiger wrapper
                                    to the outside of Box B."
                                </p>
                                <div className="border border-dashed border-stone-400 p-3 bg-stone-50 text-center font-mono space-y-2">
                                    <div className="font-bold text-stone-850 uppercase border-b border-stone-200 pb-1 text-[9px]">
                                        [Wrapper Wrapper Scheme]
                                    </div>
                                    <div className="text-[11px] font-bold text-red-800 tracking-wider">
                                        STUMBLING TIGER BAR
                                    </div>
                                    <div className="text-[9px] text-stone-600">
                                        10 Lantern Street * "Shanghai Fun &
                                        Friends"
                                    </div>
                                    <div className="text-[8px] text-stone-500 italic">
                                        Includes Piece A (Inner Box) & Piece B
                                        (Outer Box Glue Target)
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* NP #29 */}
                        <div className="border border-stone-400 bg-amber-50/10 p-5 relative shadow-md font-serif flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #29
                            </div>
                            <div className="space-y-3 p-2 bg-[#F6F3EB] border border-stone-300 shadow-inner rounded flex-grow flex flex-col justify-between">
                                <div>
                                    <span className="font-sans font-bold text-[9px] text-stone-600 uppercase block">
                                        Handwritten Note
                                    </span>
                                    <div
                                        className="italic text-stone-900 text-[11px] leading-relaxed space-y-2 pt-2"
                                        style={{
                                            fontFamily: 'Georgia, serif',
                                        }}>
                                        <p className="font-bold">
                                            Dear Aubrey,
                                        </p>
                                        <p className="pl-4">
                                            Elias has been dealt with in New
                                            York. You must stop Brady. It is
                                            stupefying that he has evaded us for
                                            so long. This man may become an
                                            obstacle to our Great Lord. If you
                                            wish, I will send the things with
                                            wings to pluck him out. Let us act
                                            swiftly.
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right font-serif text-[11px] font-bold italic text-stone-950 mt-4">
                                    Yours in Darkness,
                                    <br />
                                    E.G.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 212 ==================== */}
            <div
                id="handouts-page-212"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        212
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="border-b border-black pb-2">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider">
                            NEW YORK PILLAR/RIPOSTE TRANSCRIPT CLIPS (1919-1920)
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-serif text-[10px] leading-relaxed text-stone-900">
                        {/* NP #5 */}
                        <div className="border border-stone-400 bg-white p-4 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                NP #5
                            </div>
                            <div className="space-y-2">
                                <div className="font-sans font-bold text-[8.5px] uppercase tracking-wider text-stone-600 border-b border-stone-200 pb-1">
                                    NEW YORK PILLAR/RIPOSTE * JULY 3, 1919
                                </div>
                                <h4 className="font-black text-[11px] uppercase tracking-tight text-center">
                                    CARLYLE DEPARTS EGYPT
                                </h4>
                                <p className="text-justify">
                                    <strong>CAIRO (AP)</strong>--Sir Aubrey
                                    Penhew, temporary spokesman for the Carlyle
                                    Expedition, indicated Monday that the
                                    leaders are taking ship to East Africa for a
                                    "well-earned rest."
                                </p>
                                <p className="text-justify">
                                    Sir Aubrey debunked rumors that the
                                    expedition had discovered clues to the
                                    legendary wealth of the lost mines of King
                                    Solomon, maintaining that the party was
                                    going on safari "in respite from our sandy
                                    labors."
                                </p>
                                <p className="text-justify">
                                    Roger Carlyle, wealthy New York leader of
                                    the expedition, was unavailable for comment,
                                    still suffering from his recent sunstroke.
                                </p>
                                <p className="text-justify text-stone-700 italic">
                                    Discussing that unfortunate incident, local
                                    experts declared Egypt entirely too hot for
                                    Anglo-Saxons at this time of year, and
                                    suggested that the young American had not
                                    been well-served by his democratic
                                    enthusiasm, rumored to have led him to
                                    personally wield pick and shovel.
                                </p>
                            </div>
                            <div className="text-right text-[8px] font-mono text-stone-400 mt-3">
                                -- AP CAIRO / PILLAR/RIPOSTE
                            </div>
                        </div>

                        {/* NP #6 */}
                        <div className="border border-stone-400 bg-white p-4 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                NP #6
                            </div>
                            <div className="space-y-2">
                                <div className="font-sans font-bold text-[8.5px] uppercase tracking-wider text-stone-600 border-b border-stone-200 pb-1">
                                    NEW YORK PILLAR/RIPOSTE * JULY 24, 1919
                                </div>
                                <h4 className="font-black text-[11px] uppercase tracking-tight text-center">
                                    IMPORTANT VISITORS
                                </h4>
                                <p className="text-justify">
                                    <strong>MOMBASA (Reuters)</strong>--Leading
                                    members of an American archaeological
                                    expedition arrived here on holiday from digs
                                    in Egypt's Nile Valley.
                                </p>
                                <p className="text-justify">
                                    Our Under-Secretary, Mr. Royston
                                    Whittingdon, held a welcoming dinner for
                                    them at Collingswood House, where the wit of
                                    Sir Aubrey Penhew, expedition co-leader, was
                                    much in evidence.
                                </p>
                                <p className="text-justify">
                                    Accompanying Sir Aubrey are two Americans,
                                    youthful financier Roger Carlyle and medical
                                    doctor Robert Huston.
                                </p>
                                <p className="text-justify text-stone-700 italic">
                                    The party leaves inland tomorrow, for
                                    Nairobi and hunting.
                                </p>
                            </div>
                            <div className="text-right text-[8px] font-mono text-stone-400 mt-3">
                                -- REUTERS MOMBASA / PILLAR/RIPOSTE
                            </div>
                        </div>

                        {/* NP #7 */}
                        <div className="border border-stone-400 bg-white p-4 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                NP #7
                            </div>
                            <div className="space-y-2">
                                <div className="font-sans font-bold text-[8.5px] uppercase tracking-wider text-stone-600 border-b border-stone-200 pb-1">
                                    NEW YORK PILLAR/RIPOSTE * OCT 15, 1919
                                </div>
                                <h4 className="font-black text-[11px] uppercase tracking-tight text-center">
                                    CARLYLE EXPEDITION FEARED LOST
                                </h4>
                                <p className="text-justify">
                                    <strong>MOMBASA (Reuters)</strong>--Uplands
                                    police representatives today asked for
                                    public assistance concerning the
                                    disappearance of the Carlyle Expedition. No
                                    word of the party has been received in
                                    nearly two months.
                                </p>
                                <p className="text-justify">
                                    The group includes wealthy playboy Roger
                                    Carlyle and three other American citizens,
                                    as well as respected Egyptologist Sir Aubrey
                                    Penhew of the United Kingdom.
                                </p>
                                <p className="text-justify">
                                    The expedition left Nairobi on August 3,
                                    ostensibly on camera safari, but rumor
                                    insisted that they actually were after
                                    legendary Biblical treasures.
                                </p>
                                <p className="text-justify text-stone-700 italic">
                                    Carlyle and his party reportedly intended to
                                    explore portions of the Great Rift Valley,
                                    to the northwest of Nairobi.
                                </p>
                            </div>
                            <div className="text-right text-[8px] font-mono text-stone-400 mt-3">
                                -- REUTERS MOMBASA / PILLAR/RIPOSTE
                            </div>
                        </div>

                        {/* NP #8 */}
                        <div className="border border-stone-400 bg-white p-4 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                NP #8
                            </div>
                            <div className="space-y-2">
                                <div className="font-sans font-bold text-[8.5px] uppercase tracking-wider text-stone-600 border-b border-stone-200 pb-1">
                                    NEW YORK PILLAR/RIPOSTE * MARCH 11, 1920
                                </div>
                                <h4 className="font-black text-[11px] uppercase tracking-tight text-center">
                                    ERICA CARLYLE ARRIVES IN AFRICA
                                </h4>
                                <p className="text-justify">
                                    <strong>MOMBASA (Reuters)</strong>--In
                                    response to clues, Miss Erica Carlyle,
                                    sister to the American leader of the lost
                                    Carlyle Expedition, arrived in port today
                                    aboard the Egyptian vessel{' '}
                                    <em>Fount of Life</em>.
                                </p>
                                <p className="text-justify">
                                    Several Kikuyu-villager reports recently
                                    have been received concerning the putative
                                    massacre of unnamed whites near Aberdare
                                    Forest.
                                </p>
                                <p className="text-justify">
                                    Miss Carlyle declared her intention to find
                                    her brother, regardless of the effort
                                    needed. She brought with her the nucleus of
                                    a large expedition.
                                </p>
                                <p className="text-justify text-stone-750 font-bold">
                                    Detailing agents to coordinate supply and
                                    other activities with Colony
                                    representatives, Miss Carlyle and the
                                    remainder of her party depart for Nairobi
                                    tomorrow.
                                </p>
                                <p className="text-justify text-stone-600 italic">
                                    Her companion, Mrs. Victoria Post,
                                    indirectly emphasized Miss Carlyle's
                                    purposefulness by recounting the rigors of
                                    the voyage aboard the Semite ship.
                                </p>
                            </div>
                            <div className="text-right text-[8px] font-mono text-stone-400 mt-3">
                                -- REUTERS MOMBASA / PILLAR/RIPOSTE
                            </div>
                        </div>

                        {/* NP #9 */}
                        <div className="border border-stone-400 bg-white p-4 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                NP #9
                            </div>
                            <div className="space-y-2">
                                <div className="font-sans font-bold text-[8.5px] uppercase tracking-wider text-stone-600 border-b border-stone-200 pb-1">
                                    NEW YORK PILLAR/RIPOSTE * MAY 24, 1920
                                </div>
                                <h4 className="font-black text-[11px] uppercase tracking-tight text-center text-red-700">
                                    CARLYLE MASSACRE CONFIRMED
                                </h4>
                                <p className="text-justify">
                                    <strong>NAIROBI (Reuters)</strong>--The
                                    massacre of the long-missing Carlyle
                                    expedition was confirmed today by district
                                    police representatives. Roger Carlyle, New
                                    York's rollicking playboy, is counted among
                                    the missing.
                                </p>
                                <p className="text-justify font-bold">
                                    Authorities blame hostile Nandi tribesmen
                                    for the shocking murders. Remains of at
                                    least two dozen expedition members and
                                    bearers are thought found in several
                                    concealed grave sites.
                                </p>
                                <p className="text-justify">
                                    Erica Carlyle, Roger Carlyle's sister and
                                    apparent heiress to the Carlyle family
                                    fortune, led the dangerous search for her
                                    brother and his party. She credited Kikuyu
                                    tribesmen for the discovery, though police
                                    actually found the site.
                                </p>
                                <p className="text-justify text-stone-700 italic">
                                    Among other expedition members believed lost
                                    are Sir Aubrey Penhew, noted Egyptologist;
                                    New York socialite Hypatia Masters, and Dr.
                                    Robert Huston. Many bearers also are
                                    reported dead.
                                </p>
                            </div>
                            <div className="text-right text-[8px] font-mono text-stone-400 mt-3">
                                -- REUTERS NAIROBI / PILLAR/RIPOSTE
                            </div>
                        </div>

                        {/* NP #10 */}
                        <div className="border border-stone-400 bg-white p-4 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                NP #10
                            </div>
                            <div className="space-y-2">
                                <div className="font-sans font-bold text-[8.5px] uppercase tracking-wider text-stone-600 border-b border-stone-200 pb-1">
                                    NEW YORK PILLAR/RIPOSTE * JUNE 19, 1920
                                </div>
                                <h4 className="font-black text-[11px] uppercase tracking-tight text-center">
                                    MURDERERS HANGED
                                </h4>
                                <p className="text-justify">
                                    <strong>NAIROBI (Reuters)</strong>--Five
                                    Nandi tribesmen, convicted ringleaders of
                                    the vicious Carlyle Expedition massacre,
                                    were executed this morning after a short,
                                    expertly-conducted trial.
                                </p>
                                <p className="text-justify">
                                    To the end, the tribesmen steadfastly
                                    refused to reveal where they had hidden the
                                    bodies of the white leaders of the
                                    expedition.
                                </p>
                                <p className="text-justify font-bold text-red-800">
                                    Mr. Harvis, acting for the Colony, cleverly
                                    implied throughout the trial that the
                                    massacre was racial in motivation, and that
                                    the fair-skinned victims were taken to a
                                    secret location, there to suffer the most
                                    savage treatment.
                                </p>
                                <p className="text-justify text-stone-700 italic">
                                    Miss Erica Carlyle, defeated in her efforts
                                    to rescue her brother, left several weeks
                                    ago, but is surely comforted now by the
                                    triumph of justice.
                                </p>
                            </div>
                            <div className="text-right text-[8px] font-mono text-stone-400 mt-3">
                                -- REUTERS NAIROBI / PILLAR/RIPOSTE
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 213 ==================== */}
            <div
                id="handouts-page-213"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        213
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                        {/* NP #11 */}
                        <div className="border border-stone-400 bg-amber-50/10 p-6 relative shadow-md flex flex-col justify-between font-serif">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #11
                            </div>
                            <div className="p-4 bg-[#FAF9F5] border border-stone-300 shadow-inner flex-grow flex flex-col justify-between space-y-4">
                                <div className="flex justify-between font-mono text-[10px] text-stone-600">
                                    <span>Cairo, Egypt</span>
                                    <span>3 January 1919</span>
                                </div>

                                <div
                                    className="italic text-stone-900 text-[11px] leading-relaxed space-y-3"
                                    style={{ fontFamily: 'Georgia, serif' }}>
                                    <p>Dear Mr. Carlyle,</p>
                                    <p className="indent-4 text-justify">
                                        I am informed that you seek certain
                                        knowledge of our land and can perhaps
                                        aid you in this. In my possession are
                                        singular curios which I most happily
                                        believe of interest. These I willingly
                                        send for your consideration, if a price
                                        can be agreed upon. Naturally they are
                                        ancient and must command a goodly sum.
                                    </p>
                                    <p className="indent-4 text-justify">
                                        I will arrange matters to your
                                        satisfaction when your agent calls at my
                                        shop, in the Street of Jackals in the
                                        Old Quarter.
                                    </p>
                                </div>

                                <div
                                    className="text-right text-[11px] font-bold text-stone-950 italic"
                                    style={{ fontFamily: 'Georgia, serif' }}>
                                    Until then I remain your most humble
                                    servant,
                                    <br />
                                    Faraz Najir
                                </div>
                            </div>
                        </div>

                        {/* NP #17 */}
                        <div className="border-4 border-dashed border-stone-800 bg-[#FFFDF9] p-6 relative shadow-md flex flex-col justify-between text-stone-950 font-serif">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #17
                            </div>
                            <div className="border-4 double border-stone-900 p-6 space-y-6 flex-grow flex flex-col justify-between text-center">
                                <div className="font-sans font-black text-[10px] tracking-widest border-2 border-black py-1 uppercase bg-stone-900 text-white">
                                    * TONIGHT ONLY *
                                </div>

                                <div className="space-y-3">
                                    <h3 className="font-black text-base uppercase tracking-tight text-stone-900 leading-tight">
                                        The Cult of Darkness in Polynesia & the
                                        Southwest Pacific
                                    </h3>
                                    <div className="w-16 h-0.5 bg-black mx-auto"></div>
                                    <p className="text-[10px] leading-relaxed italic text-stone-850 px-2 text-justify">
                                        A two-hour lecture with slides delivered
                                        by{' '}
                                        <strong>
                                            Prof. Anthony Cowles, Ph.D.
                                        </strong>{' '}
                                        of the University of Sydney (Australia),
                                        and presently Locksley Fellow of
                                        Polynesian Esoterica at Miskatonic
                                        University (Arkham).
                                    </p>
                                </div>

                                <div className="space-y-1 text-[9.5px] font-mono text-stone-800 border-t border-stone-300 pt-3">
                                    <div> SCHUYLER HALL, NYU</div>
                                    <div className="font-bold">
                                        {' '}
                                        8:00 PM TONIGHT ONLY
                                    </div>
                                    <div className="text-[8px] text-stone-500 italic">
                                        Sponsored by the Anthropological Society
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 214 ==================== */}
            <div
                id="handouts-page-214"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        214
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                        {/* NP #14 */}
                        <div className="border border-stone-400 bg-white p-5 relative shadow-md flex flex-col justify-between font-serif">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #14
                            </div>
                            <div className="space-y-4">
                                <h4 className="font-sans font-black text-[10px] uppercase tracking-wider text-black border-b border-stone-300 pb-1">
                                    Yacht Photograph Description
                                </h4>
                                <div className="w-full h-32 bg-stone-300 border border-stone-400 flex items-center justify-center font-sans text-[10px] text-stone-600 text-center p-4 italic uppercase">
                                    [Grainy B&W photo of massive steam yacht
                                    DAR... at anchor, surrounded by wooden
                                    Chinese sampans and junks]
                                </div>
                                <p className="text-[10px] leading-relaxed text-stone-850 italic text-justify">
                                    "Blurry and grainy, it shows a large yacht
                                    at anchor surrounded by Chinese junks. Only
                                    part of the name of the yacht is visible on
                                    the hull stern: the first three letters are{' '}
                                    <strong>DAR</strong>."
                                </p>
                            </div>
                        </div>

                        {/* NP #18 */}
                        <div className="border border-stone-400 bg-white p-5 relative shadow-md flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #18
                            </div>
                            <div className="space-y-4 text-center font-sans">
                                <h4 className="font-black text-[10px] uppercase tracking-wider text-black border-b border-stone-300 pb-1 text-left">
                                    Occult Headband / Forehead Emblem
                                </h4>
                                <div className="w-24 h-24 bg-stone-900 rounded-full mx-auto flex items-center justify-center border-4 border-stone-950 shadow-md">
                                    <div className="text-white font-mono font-black text-3xl select-none tracking-tighter p-1"></div>
                                </div>
                                <p className="font-serif text-[10px] leading-relaxed text-stone-750 text-justify italic px-2">
                                    "Small graphic symbol of the black circle
                                    containing a stylized three-lobed burning
                                    eye or crescent crescent slash with small
                                    alignment dots inside. Recognized as the
                                    trademark brand mark of the global Cult of
                                    the Bloody Tongue."
                                </p>
                            </div>
                        </div>

                        {/* NP #15 */}
                        <div className="border border-stone-400 bg-[#FCFAF5] p-5 relative shadow-md col-span-1 md:col-span-2 font-serif flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #15
                            </div>
                            <div className="space-y-4">
                                <span className="font-sans font-bold text-[9px] text-stone-500 uppercase block border-b border-stone-200 pb-0.5">
                                    Business Card & Handwriting Check
                                </span>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                                    {/* Card Front */}
                                    <div className="border border-stone-350 bg-white p-6 shadow-sm rounded max-w-sm mx-auto w-full space-y-4 font-serif text-stone-900">
                                        <div className="text-center">
                                            <h4 className="text-lg font-bold tracking-tight text-stone-950 uppercase">
                                                Emerson Imports
                                            </h4>
                                            <div className="w-12 h-0.5 bg-stone-400 mx-auto my-1"></div>
                                            <p className="text-[10px] font-sans text-stone-600 uppercase tracking-widest">
                                                648 West 47th Street
                                            </p>
                                            <p className="text-[10px] font-sans text-stone-600 uppercase tracking-widest">
                                                New York, New York
                                            </p>
                                        </div>
                                        <div className="flex justify-between items-end text-[9px] font-mono text-stone-500 pt-2 border-t border-stone-100">
                                            <span>TEL: HA 6-3900</span>
                                            <span className="italic font-serif font-black text-stone-950 text-xs text-right">
                                                Silas N'Kwane
                                            </span>
                                        </div>
                                    </div>

                                    {/* Card Back Info */}
                                    <div className="bg-stone-50 border-l-4 border-stone-500 p-4 font-mono text-[9.5px] text-stone-700 space-y-2">
                                        <p className="font-bold text-stone-900 uppercase">
                                            CARD REVERSE HANDWRITTEN ANNOTATION:
                                        </p>
                                        <p className="italic text-stone-850 font-serif">
                                            "Reverse of Emerson Imports card is
                                            in Jackson Elias' handwriting. It
                                            lists Silas N'Kwane as the key
                                            contact, alongside warehouse
                                            delivery timetables for imported
                                            shipments from Kenya."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>
        </div>
    )
}
