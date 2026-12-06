import React from 'react'

export default function IndexView() {
    return (
        <div
            id="masks-page-224"
            className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[1000px] flex flex-col justify-between select-text"
            style={{
                backgroundImage:
                    'linear-gradient(rgba(0,0,0,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.012) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
            }}>
            <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

            {/* Header */}
            <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                    Masks of Nyarlathotep
                </span>
                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                    224
                </span>
            </div>

            {/* Content */}
            <div className="space-y-6 flex-grow">
                <h1 className="font-serif font-black text-4xl uppercase tracking-tighter border-b-4 border-black pb-2 text-stone-950">
                    Index
                </h1>

                {/* Intro Paragraph */}
                <p className="font-serif text-xs italic text-stone-700 leading-relaxed text-justify max-w-2xl border-b border-stone-300 pb-4">
                    By no means is this index a complete list of references in
                    this book. However, it is a listing of all the important
                    references for the items included. When looking up
                    Characters & Groups, also see the character listing on pp.
                    13-16.
                </p>

                {/* Two Column Index Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-serif text-[11px] leading-relaxed text-stone-900">
                    {/* COLUMN 1 */}
                    <div className="space-y-6 border-r-0 md:border-r border-stone-300 pr-0 md:pr-6">
                        {/* ARTIFACTS SECTION */}
                        <div className="space-y-1">
                            <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-stone-400 pb-0.5 mb-1.5">
                                Artifacts
                            </h3>
                            <div className="space-y-0.5 font-mono text-[10px]">
                                <div className="flex justify-between">
                                    <span>
                                        Device of Rods, Wheels & Mirrors
                                    </span>
                                    <span>140</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Fly Whisk</span>
                                    <span>126-127</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Lightning Gun: Model B</span>
                                    <span>160</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Mask of Hayama</span>
                                    <span>39</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Mirror of Gal</span>
                                    <span>62</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Two Scepters</span>
                                    <span>71</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tyuk</span>
                                    <span>182</span>
                                </div>
                            </div>
                        </div>

                        {/* CHARACTERS & GROUPS SECTION */}
                        <div className="space-y-2">
                            <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-stone-400 pb-0.5 mb-1.5">
                                Characters & Groups
                            </h3>

                            <div className="space-y-2 font-mono text-[10px]">
                                {/* Elias & Expedition */}
                                <div className="space-y-0.5">
                                    <div className="font-bold border-b border-dashed border-stone-200 pb-0.5 uppercase text-[9px] text-stone-750">
                                        Elias & The Expedition
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Brady, Jack</span>
                                        <span>36, 194-197, 205</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #42</span>
                                        <span>193</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #43</span>
                                        <span>195</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Carlyle, Roger</span>
                                        <span>34</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #24</span>
                                        <span>35-36</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Elias, Jackson</span>
                                        <span>19-22, 68, 73, 172</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #1</span>
                                        <span>20</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #2</span>
                                        <span>20</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #20</span>
                                        <span>30</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #21</span>
                                        <span>31</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #22</span>
                                        <span>32</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Huston, Robert</span>
                                        <span>34-35, 163-166</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #37</span>
                                        <span>154</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Masters, Hypatia</span>
                                        <span>35, 130-133</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>M'Weru</span>
                                        <span>128-133</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Penhew, Sir Aubrey</span>
                                        <span>35, 198-207</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #30</span>
                                        <span>79</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #45</span>
                                        <span>202</span>
                                    </div>
                                </div>

                                {/* Australia */}
                                <div className="space-y-0.5">
                                    <div className="font-bold border-b border-dashed border-stone-200 pb-0.5 uppercase text-[9px] text-stone-750">
                                        Australia
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Buckley, Bill</span>
                                        <span>142, 144-148</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Burraglong, Billy</span>
                                        <span>140-141</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Cult of the Sand Bat</span>
                                        <span>136, 153-169</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Dodge, David</span>
                                        <span>138, 148</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Grogan, Jeremy</span>
                                        <span>151-152</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Kakakatak (Yithian)</span>
                                        <span>167-169</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Mackenzie, Robert</span>
                                        <span>141</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Muldoon, Mad Ginger</span>
                                        <span>142</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Randolph, Toddy</span>
                                        <span>139-141</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Slattery, Frank</span>
                                        <span>144-147</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Slattery, Jacko</span>
                                        <span>144-147</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Slattery, Vern</span>
                                        <span>144-147</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Wycroft, Mortimer</span>
                                        <span>142-144, 148</span>
                                    </div>
                                </div>

                                {/* Cairo */}
                                <div className="space-y-0.5">
                                    <div className="font-bold border-b border-dashed border-stone-200 pb-0.5 uppercase text-[9px] text-stone-750">
                                        Cairo
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Besart, Warren</span>
                                        <span>81-82</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #31</span>
                                        <span>83</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Black Pharaoh</span>
                                        <span>106-107</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Broadmoor, Agatha</span>
                                        <span>92</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>
                                            Brotherhood of the Black Pharaoh
                                        </span>
                                        <span>73-74, 79-81, 93-101</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Clive Expedition</span>
                                        <span>86-87, 90-93</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Clive, Henry</span>
                                        <span>91-92</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Efti, Nessim</span>
                                        <span>102-103</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Gardner, James</span>
                                        <span>92</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Hakim</span>
                                        <span>74-75</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Kafour, Dr. Ali</span>
                                        <span>84-86</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Hetep</span>
                                        <span>80-81</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Ma'muhd</span>
                                        <span>74-75</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Najir, Faraz</span>
                                        <span>76-79</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #11</span>
                                        <span>24</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Neris (Priest of Bast)</span>
                                        <span>88-90</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Nitocris (Queen)</span>
                                        <span>98-101</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Nyiti</span>
                                        <span>103-104</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Roash, Shefira</span>
                                        <span>100-101</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Shakti, Omar</span>
                                        <span>79-81</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #30</span>
                                        <span>79</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Sprech, Johannes</span>
                                        <span>92-93</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Vanheuelen, Janwillem</span>
                                        <span>86-90</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Wassif, Nigel</span>
                                        <span>82-84</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Winfield, Martin</span>
                                        <span>92</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Zehavi, Achmed</span>
                                        <span>101-103</span>
                                    </div>
                                </div>

                                {/* Kenya */}
                                <div className="space-y-0.5">
                                    <div className="font-bold border-b border-dashed border-stone-200 pb-0.5 uppercase text-[9px] text-stone-750">
                                        Kenya
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Bumption, Sgt.</span>
                                        <span>117</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #34</span>
                                        <span>117</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Bundari, Old</span>
                                        <span>125-127</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Cult of the Bloody Tongue</span>
                                        <span>110, 128-133</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Endicott, Henry</span>
                                        <span>115, 121-123</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Jermyn, Neville</span>
                                        <span>115-116</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Kenyatta, Johnstone</span>
                                        <span>117-118</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Mariga, Sam</span>
                                        <span>115</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Montgomery, Captain</span>
                                        <span>117</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Nelson, Bertram "Nails"</span>
                                        <span>117</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Okomu</span>
                                        <span>125-126</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Silent Joe</span>
                                        <span>122, 124</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Singh, Ahja</span>
                                        <span>109-110</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Singh, Tandoor</span>
                                        <span>111-112, 114, 118-120</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Smythe-Forbes, Natalie</span>
                                        <span>114</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Who-is-not-what-she-seems</span>
                                        <span>127</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* COLUMN 2 */}
                    <div className="space-y-6">
                        <div className="space-y-2 font-mono text-[10px]">
                            {/* London */}
                            <div className="space-y-0.5">
                                <div className="font-bold border-b border-dashed border-stone-200 pb-0.5 uppercase text-[9px] text-stone-750">
                                    London
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Barrington, Inspector James</span>
                                    <span>59-60, 71</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>
                                        Brotherhood of the Black Pharaoh
                                    </span>
                                    <span>44, 65-71</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Chabout, Punji</span>
                                    <span>64</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Gavigan, Edward</span>
                                    <span>45-48, 65-70</span>
                                </div>
                                <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                    <span>Nyarlathotep Papers #29</span>
                                    <span>68</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Mahoney, Mickey</span>
                                    <span>44</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Nawisha, Abdul</span>
                                    <span>60</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Shipley, Bertha</span>
                                    <span>49-53</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Shipley, Miles</span>
                                    <span>49-53</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Ssathasaa (Serpent)</span>
                                    <span>49-53</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Stratton, Jeremy</span>
                                    <span>58</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Tewfik al-Sayed</span>
                                    <span>61-62, 70</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Torvak, Lars</span>
                                    <span>64-65</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Tumwell, Hubert</span>
                                    <span>54, 58</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Vane, Arthur</span>
                                    <span>55-59</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Vane, Eloise</span>
                                    <span>56-59</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Vane, Lawrence</span>
                                    <span>55-59</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Yalesha</span>
                                    <span>60-61</span>
                                </div>
                            </div>

                            {/* New York */}
                            <div className="space-y-0.5">
                                <div className="font-bold border-b border-dashed border-stone-200 pb-0.5 uppercase text-[9px] text-stone-750">
                                    New York
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Atwright, Miriam</span>
                                    <span>31-32</span>
                                </div>
                                <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                    <span>Nyarlathotep Papers #16</span>
                                    <span>25</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Carlyle, Erica</span>
                                    <span>26-29</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Cult of the Bloody Tongue</span>
                                    <span>21, 37-41</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Corey, Joe</span>
                                    <span>27-28</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Cowles, Ewa Seaward</span>
                                    <span>32</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Cowles, Prof. Anthony</span>
                                    <span>32-33, 137-138</span>
                                </div>
                                <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                    <span>Nyarlathotep Papers #17</span>
                                    <span>24</span>
                                </div>
                                <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                    <span>Nyarlathotep Papers #23</span>
                                    <span>33</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Emerson, Arthur</span>
                                    <span>33</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Grey, Bradley</span>
                                    <span>27-28</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Kensington, Jonah</span>
                                    <span>29-31</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Mukunga M'Dari</span>
                                    <span>40-41</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>N'Kwane, Silas</span>
                                    <span>37, 41</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Poole, Lt. Martin</span>
                                    <span>26</span>
                                </div>
                            </div>

                            {/* Shanghai */}
                            <div className="space-y-0.5">
                                <div className="font-bold border-b border-dashed border-stone-200 pb-0.5 uppercase text-[9px] text-stone-750">
                                    Shanghai
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Chum, Fergus</span>
                                    <span>174-175</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Fung, Ho</span>
                                    <span>175-183</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Hsien, Mu</span>
                                    <span>191-192, 194-197</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>McChum</span>
                                    <span>174-175</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Mei-Ling, Choi</span>
                                    <span>182</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Min, Chu (Green Gang)</span>
                                    <span>192-193, 205, 207</span>
                                </div>
                                <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                    <span>Nyarlathotep Papers #42</span>
                                    <span>193</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Order of the Bloated Woman</span>
                                    <span>172, 198-207</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Savoyard, Jules</span>
                                    <span>197-198, 207</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Stanford, Carl</span>
                                    <span>179, 183</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Tang-Yu, Lin</span>
                                    <span>184-187</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Taro, Isoge</span>
                                    <span>183-184</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Tzu-Hsi, Ho</span>
                                    <span>179, 183</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Wen-Cheng, Li</span>
                                    <span>172</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Wu the Cat-Demon</span>
                                    <span>189-191</span>
                                </div>
                                <div className="pl-3 flex justify-between">
                                    <span>Yen, Lung</span>
                                    <span>189-191</span>
                                </div>
                            </div>
                        </div>

                        {/* CREATURES SECTION */}
                        <div className="space-y-1">
                            <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-stone-400 pb-0.5 mb-1.5">
                                Creatures
                            </h3>
                            <div className="space-y-0.5 font-mono text-[10px]">
                                <div className="flex justify-between">
                                    <span>Black Sphinx</span>
                                    <span>99</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Bloated Woman</span>
                                    <span>206</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Chakota</span>
                                    <span>40</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Children of the Sphinx</span>
                                    <span>99-100</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Deep Ones</span>
                                    <span>200</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Egyptian Cobra</span>
                                    <span>101</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Father of All Bats</span>
                                    <span>163</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Fog Spawn</span>
                                    <span>62-63</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Ghouls, Small</span>
                                    <span>124</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Mimi (Aboriginal Spirits)</span>
                                    <span>149, 160-161</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Nyarlathotep (Crawling Chaos)</span>
                                    <span>106-107, 162-163, 206</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shoggoth-Twsha</span>
                                    <span>200</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Spawn of Nyarlathotep</span>
                                    <span>133</span>
                                </div>
                            </div>
                        </div>

                        {/* LOCATIONS SECTION */}
                        <div className="space-y-2">
                            <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-stone-400 pb-0.5 mb-1.5">
                                Locations
                            </h3>

                            <div className="space-y-2 font-mono text-[10px]">
                                {/* Australia */}
                                <div className="space-y-0.5">
                                    <div className="font-bold text-stone-750 uppercase text-[9px]">
                                        Australia
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>City of the Great Race</span>
                                        <span>153-169</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Cuncudgerie</span>
                                        <span>141-144</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Darwin</span>
                                        <span>139-141</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Dingo Falls</span>
                                        <span>144-146</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Great Sandy Desert</span>
                                        <span>148-153</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Hedland, Port</span>
                                        <span>141</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Huston's Headquarters</span>
                                        <span>163-166</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Kakakatak's Chamber</span>
                                        <span>167-169</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Mining Camp</span>
                                        <span>150-152</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Perth</span>
                                        <span>137</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Randolph Shipping Co.</span>
                                        <span>139-141</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Slattery's Hovel</span>
                                        <span>146-148</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Sydney</span>
                                        <span>137-139</span>
                                    </div>
                                </div>

                                {/* Cairo */}
                                <div className="space-y-0.5">
                                    <div className="font-bold text-stone-750 uppercase text-[9px]">
                                        Cairo
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Bent Pyramid</span>
                                        <span>104-107</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Cairo Bulletin</span>
                                        <span>82-84</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Egyptian Museum</span>
                                        <span>84-86</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>El Wasta</span>
                                        <span>103-104</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Mosque of Ibn Tulun</span>
                                        <span>101-103</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>
                                            Omar Shakti's Cotton Plantation
                                        </span>
                                        <span>79-81</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Red Alley</span>
                                        <span>81-82</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Shop of Faraz Najir</span>
                                        <span>78-79</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Sphinx, Tunnels Below</span>
                                        <span>93-100</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Street of Jackals</span>
                                        <span>76, 78</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Temple of Bast</span>
                                        <span>89</span>
                                    </div>
                                </div>

                                {/* Kenya */}
                                <div className="space-y-0.5">
                                    <div className="font-bold text-stone-750 uppercase text-[9px]">
                                        Kenya
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>
                                            American Rifles Headquarters
                                        </span>
                                        <span>117</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Blacktown</span>
                                        <span>118, 125-127</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Charles Street</span>
                                        <span>115</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Corrupt Ground</span>
                                        <span>128</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Game Lodge</span>
                                        <span>121-124</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Government House</span>
                                        <span>115-116</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Hampton House</span>
                                        <span>115</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Kikuyu Central Association</span>
                                        <span>118</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Loyal Defender Pub</span>
                                        <span>117</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Mombasa</span>
                                        <span>109-110</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Mountain of the Black Wind</span>
                                        <span>128-133</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Nairobi Star</span>
                                        <span>113-115, 121</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Ndovu Village</span>
                                        <span>127-128</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Singh's Teashop</span>
                                        <span>118-120</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Ugandan Railway</span>
                                        <span>110-112</span>
                                    </div>
                                </div>

                                {/* London */}
                                <div className="space-y-0.5">
                                    <div className="font-bold text-stone-750 uppercase text-[9px]">
                                        London
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Blue Pyramid</span>
                                        <span>60-61</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Castle Plum</span>
                                        <span>55-59</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Holbein Mews</span>
                                        <span>49-53</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Lesser-Edale</span>
                                        <span>53-59</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Limehouse Docks</span>
                                        <span>63-64</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Misr House</span>
                                        <span>65-71</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Penhew Foundation</span>
                                        <span>45-48, 63</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #12</span>
                                        <span>23</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Red Pyramid (Egypt link)</span>
                                        <span>104</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Shipley Home</span>
                                        <span>49-53</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Tewfik's Shop</span>
                                        <span>61-62</span>
                                    </div>
                                </div>

                                {/* New York */}
                                <div className="space-y-0.5">
                                    <div className="font-bold text-stone-750 uppercase text-[9px]">
                                        New York
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Carlyle House (Westchester)</span>
                                        <span>26-29</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Chelsea Hotel</span>
                                        <span>21-23</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Emerson Imports</span>
                                        <span>33</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #15</span>
                                        <span>25</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Harvard University</span>
                                        <span>31-32</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #16</span>
                                        <span>25</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Ju-Ju House</span>
                                        <span>37-41</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Prospero House</span>
                                        <span>29-31</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #16</span>
                                        <span>25</span>
                                    </div>
                                </div>

                                {/* Shanghai */}
                                <div className="space-y-0.5">
                                    <div className="font-bold text-stone-750 uppercase text-[9px]">
                                        Shanghai
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Firm Action Warehouse</span>
                                        <span>193</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Gray Dragon Island</span>
                                        <span>198-207</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Ho Fung's Warehouse</span>
                                        <span>176-178</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Ho Fung's Mansion</span>
                                        <span>179-183</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>House of Mr. Lung</span>
                                        <span>189-191</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Lin's Headquarters</span>
                                        <span>184-187</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Mu Hsien's House</span>
                                        <span>192, 194-197</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Shanghai Courier</span>
                                        <span>187-189</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Shanghai Museum</span>
                                        <span>191-192</span>
                                    </div>
                                    <div className="pl-3 flex justify-between">
                                        <span>Stumbling Tiger Bar</span>
                                        <span>174-175, 183-184</span>
                                    </div>
                                    <div className="pl-6 flex justify-between text-stone-500 text-[9px]">
                                        <span>Nyarlathotep Papers #13</span>
                                        <span>23</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SHIPS SECTION */}
                        <div className="space-y-1">
                            <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-stone-400 pb-0.5 mb-1.5">
                                Ships
                            </h3>
                            <div className="space-y-0.5 font-mono text-[10px]">
                                <div className="flex justify-between">
                                    <span>Dark Mistress</span>
                                    <span>197-198</span>
                                </div>
                                <div className="pl-3 flex justify-between text-stone-500 text-[9px]">
                                    <span>Nyarlathotep Papers #14</span>
                                    <span>25</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Ivory Wind</span>
                                    <span>64-65</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Luxuriant Goddess</span>
                                    <span>178</span>
                                </div>
                            </div>
                        </div>

                        {/* SPELLS SECTION */}
                        <div className="space-y-1">
                            <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-stone-400 pb-0.5 mb-1.5">
                                Spells
                            </h3>
                            <div className="space-y-0.5 font-mono text-[10px]">
                                <div className="flex justify-between">
                                    <span>Bind Animal (Tribal)</span>
                                    <span>132</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Earthly Serenity (Tribal)</span>
                                    <span>126</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Quicken Fog-Spawn</span>
                                    <span>64</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Seek the Lost (Tribal)</span>
                                    <span>126</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Speak with Bird (Tribal)</span>
                                    <span>126</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Speak with Snake (Tribal)</span>
                                    <span>126</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Strike Blind</span>
                                    <span>120</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Time Trap</span>
                                    <span>167</span>
                                </div>
                            </div>
                        </div>

                        {/* TOMES SECTION */}
                        <div className="space-y-1">
                            <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-stone-400 pb-0.5 mb-1.5">
                                Tomes
                            </h3>
                            <div className="space-y-0.5 font-mono text-[10px]">
                                <div className="flex justify-between">
                                    <span>Black Rites of Luveh-Keraph</span>
                                    <span>87-88</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Seven Cryptical Books of Hsan</span>
                                    <span>194, 196</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                BOOK FIVE: THE INDEX * ALPHABETICAL CODEX COMPLETED
            </div>
        </div>
    )
}
