// Study Master topic: AP Biotech (LASA). Loaded by index.html; registers itself with registerTopic().
(function () {
// ===================== CONTENT =====================
const SECTIONS = {
  sol: "Solutions & Dilutions",
  gel: "Gel Electrophoresis",
  pcr: "PCR",
  pv92: "PV92 Lab & Extraction",
  gen: "Introns, SINEs & Alu",
  qpcr: "RT-PCR & qPCR"
};

// ---- The 58 review-sheet questions (the holy grail) ----
// k = key points the grader is looking for (used for self-grading)
const RQ = [
{n:1,s:"sol",q:"What is molarity? How is it calculated?",
a:`<b>Molarity (M)</b> = <b>moles of solute per liter of solution</b> (mol/L).<br><br>
<b>M = moles ÷ liters of solution</b><br>
To find grams to weigh out: <b>mass (g) = molarity (mol/L) × volume (L) × molar mass (g/mol)</b>.<br>
Don't forget mL → L (÷1000).`,
k:["Moles of solute per liter of solution","M = mol ÷ L (units mol/L)","Mass = M × L × molar mass to make one"]},

{n:2,s:"sol",q:"How much solute (g) is needed to prepare 3.00 L of 2.10 M NaCl (molar mass 58.44 g/mol)?",
a:`mass = M × V × MM<br>= 2.10 mol/L × 3.00 L × 58.44 g/mol<br>= <b>368 g NaCl</b> (368.17)<br><br>
Then dissolve the 368 g in water and bring the total volume to 3.00 L.`,
k:["Set up mass = M × V × molar mass","2.10 × 3.00 × 58.44","≈ 368 g (correct units / sig figs)"]},

{n:3,s:"sol",q:"How much 3.50 M HCl is needed to make 50.0 mL of 1.50 M HCl? Describe how to make it.",
a:`C₁V₁ = C₂V₂ → (3.50 M)(V₁) = (1.50 M)(50.0 mL)<br>V₁ = 75.0 ÷ 3.50 = <b>21.4 mL of 3.50 M HCl</b><br><br>
Water = 50.0 − 21.4 = <b>28.6 mL dH₂O</b>.<br>
Procedure: measure ~28.6 mL water into a container, then measure 21.4 mL of the stock with a graduated cylinder/pipette and add it (acid into water), mix, and label (1.50 M HCl, date, initials).`,
k:["Used C₁V₁ = C₂V₂","V₁ = 21.4 mL of stock","Add 28.6 mL water to reach 50.0 mL total","Mix and label (acid added to water)"]},

{n:4,s:"sol",q:"Differentiate between serial and parallel dilutions. When is one better than the other?",
a:`<b>Parallel dilution:</b> every dilution is made <b>directly from the stock</b> (each one independent) by adding solvent.<br>
<b>Serial dilution:</b> each dilution is made <b>from the previous dilution</b> (a chain: stock → 1 → 2 → 3).<br><br>
<b>Use serial</b> when the concentration change is <b>so large</b> it can't be done accurately in one step (you'd need a tiny, unmeasurable volume of stock), or when you need <b>several dilutions of the same factor</b> (e.g., 1:10, 1:10, 1:10).<br>
<b>Use parallel</b> when you only need one or a few dilutions of modest size — and errors don't carry over, because in a serial dilution <b>a mistake early on propagates into every later tube</b>.`,
k:["Parallel = each made directly from stock","Serial = each made from the previous dilution","Serial when change is too large for one step / many same-factor dilutions","Parallel avoids errors carrying through the chain"]},

{n:5,s:"sol",q:"700. mL of H₂O is added to 150 mL of 0.750 M solution. What is the new molarity?",
a:`Final volume = 150 + 700 = <b>850 mL</b> (the trap is using 700!).<br>
C₂ = C₁V₁ ÷ V₂ = (0.750)(150) ÷ 850 = <b>0.132 M</b>`,
k:["V₂ = total volume 850 mL (not 700)","C₂ = (0.750 × 150)/850","= 0.132 M"]},

{n:6,s:"sol",q:"Describe a serial dilution to make ≥0.900 mL each of 1.00 M, 0.100 M, 0.0100 M and 0.00100 M from a 10.0 M stock.",
a:`Each step is a <b>1:10 dilution</b> (C₁V₁ = C₂V₂: 10.0 × V₁ = 1.00 × 1.000 mL → V₁ = 0.100 mL).<br><br>
Label 4 tubes and put <b>0.900 mL dH₂O</b> in each.<br>
1. 0.100 mL of 10.0 M stock → tube 1, mix = <b>1.00 M</b> (1.000 mL)<br>
2. 0.100 mL from tube 1 → tube 2, mix = <b>0.100 M</b><br>
3. 0.100 mL from tube 2 → tube 3, mix = <b>0.0100 M</b><br>
4. 0.100 mL from tube 3 → tube 4, mix = <b>0.00100 M</b><br><br>
Tubes 1–3 end with 0.900 mL (you removed 0.100 mL), tube 4 has 1.000 mL — all ≥ 0.900 mL. Use a fresh tip each transfer and mix before moving on.`,
k:["Each step is 1:10 (0.100 mL into 0.900 mL)","Each new tube made from the PREVIOUS tube","Correct 4 concentrations in order","Volumes left are ≥ 0.900 mL (fresh tip, mix)"]},

{n:7,s:"sol",q:"Describe a serial dilution to make ≥100. mL each of 1.00 M, 0.500 M and 0.250 M from a 2.00 M stock.",
a:`Each step is a <b>1:2 dilution</b> (half stock/previous, half water).<br><br>
1. <b>100 mL of 2.00 M stock + 100 mL dH₂O</b> → 200 mL of <b>1.00 M</b><br>
2. Take <b>100 mL of the 1.00 M + 100 mL dH₂O</b> → 200 mL of <b>0.500 M</b> (100 mL of 1.00 M left)<br>
3. Take <b>100 mL of the 0.500 M + 100 mL dH₂O</b> → 200 mL of <b>0.250 M</b> (100 mL of 0.500 M left)<br><br>
Check with C₁V₁ = C₂V₂: (2.00)(100) = (1.00)(200) ✓`,
k:["Each step is a 1:2 dilution","Equal volumes of previous solution + water","Make extra (200 mL) so 100 mL remains after transfer","Correct order 1.00 → 0.500 → 0.250 M"]},

{n:8,s:"gel",q:"What is agarose gel electrophoresis used for?",
a:`To <b>separate DNA (and RNA) fragments by size</b> so they can be <b>analyzed/visualized</b> — e.g., checking PCR products, estimating fragment size against a ladder, and genotyping (like PV92).`,
k:["Separates nucleic acid fragments","By size","To analyze/identify/estimate size (e.g., PCR products)"]},

{n:9,s:"gel",q:"What factors affect the rate of migration of DNA through an agarose gel?",
a:`• <b>Size of the DNA</b> (most important — smaller = faster)<br>
• <b>Agarose concentration</b> (higher % = smaller pores = slower)<br>
• <b>Strength of the electric field / voltage</b> (higher = faster)<br>
• <b>Running time</b> (affects how far bands go)<br>
• Also: DNA shape/conformation (supercoiled vs linear) and buffer.`,
k:["Fragment size (most important)","Agarose concentration","Voltage / electric field strength","Run time (or DNA shape/buffer)"]},

{n:10,s:"gel",q:"What charge does DNA have?",a:`<b>Negative</b> — so it is attracted toward the <b>positive</b> electrode.`,k:["Negative"]},

{n:11,s:"gel",q:"Where does the charge on DNA come from?",
a:`The <b>phosphate groups</b> in the <b>sugar-phosphate backbone</b>. Each phosphate (in the phosphodiester bonds) carries a negative charge, so the charge is spread evenly along the molecule.`,
k:["Phosphate groups","In the sugar-phosphate backbone"]},

{n:12,s:"gel",q:"What is the function of agarose in gel electrophoresis?",
a:`Agarose (a polysaccharide/complex carbohydrate from seaweed) forms a <b>porous matrix</b> that acts like a <b>molecular sieve</b>. Small fragments slip through the pores easily; large fragments get slowed down — this is what separates DNA <b>by size</b>. It also forms the wells that hold the samples.`,
k:["Porous matrix / molecular sieve","Larger fragments slowed more → separates by size"]},

{n:13,s:"gel",q:"What is the function of SYBR Green in DNA agarose gel electrophoresis?",
a:`DNA is invisible in a gel. <b>SYBR Green</b> is a <b>fluorescent stain that binds double-stranded DNA</b>; under <b>UV or blue light</b> the bound dye <b>fluoresces bright green</b>, letting you <b>see the bands</b>. (Safer alternative to ethidium bromide.)`,
k:["Fluorescent DNA stain","Binds dsDNA","Glows under UV/blue light so bands are visible"]},

{n:14,s:"gel",q:"What types of DNA molecules migrate fastest through an agarose gel? Why?",
a:`The <b>smallest (shortest, fewest bp)</b> fragments. All DNA has about the same charge-to-mass ratio, so the pulling force per mass is equal — but small molecules <b>fit through the pores of the agarose matrix more easily</b> (less friction), while big ones get tangled and slowed.`,
k:["Smallest / shortest fragments","They pass through pores more easily (sieve)","Charge per length is the same, so size decides"]},

{n:15,s:"gel",q:"How does the process of gel electrophoresis separate DNA fragments?",
a:`1. DNA samples are loaded into <b>wells at the negative (black) end</b> of the gel, which sits in buffer.<br>
2. An <b>electric current</b> is applied.<br>
3. DNA is <b>negatively charged</b>, so it migrates toward the <b>positive (red) electrode</b>.<br>
4. The agarose acts as a <b>sieve</b>: smaller fragments move faster/farther, larger ones slower.<br>
5. Fragments of the same size travel together and form <b>bands</b>; stained with SYBR Green to see them.`,
k:["Current applied; DNA is negative","Moves toward the positive electrode","Agarose sieve: small move faster/farther","Same-size fragments form bands"]},

{n:16,s:"gel",q:"What is the purpose of adding tracking/loading dye to DNA samples before running them?",
a:`• <b>Glycerol</b> (dense) makes the sample <b>heavier than buffer so it sinks into the well</b> instead of floating away.<br>
• <b>Colored tracking dyes</b> let you <b>see the sample while loading</b> and <b>monitor how far the run has gone</b> (they co-migrate with fragments of certain sizes) so you can stop before DNA runs off the gel.<br>
• Loading dye does <b>NOT stain the DNA</b>.`,
k:["Dense (glycerol) so sample sinks into the well","Color to see loading","Monitor run progress so DNA doesn't run off","Does not stain the DNA"]},

{n:17,s:"gel",q:"Why do we use a marker or DNA ladder when running DNA fragments?",
a:`A ladder is a mix of <b>DNA fragments of known sizes</b>. Running it alongside the samples lets you <b>compare and estimate the size (bp)</b> of unknown fragments by seeing which ladder bands they line up between. It also confirms the gel ran correctly.`,
k:["Fragments of known size","Compare to estimate sizes of unknown bands"]},

{n:18,s:"gel",q:"What is the function of: agarose, buffer, loading dye, DNA marker/ladder, and electrical current?",
a:`• <b>Agarose:</b> porous matrix/sieve that separates fragments by size.<br>
• <b>Buffer (1X TAE):</b> contains <b>ions that conduct the current</b>, maintains <b>pH</b>, and keeps the gel covered (doesn't dry/overheat).<br>
• <b>Loading dye:</b> dense so sample sinks into well + colored to load and track progress.<br>
• <b>Ladder/marker:</b> known sizes for comparison → estimate fragment size.<br>
• <b>Electric current:</b> provides the force that pulls negatively charged DNA toward the positive electrode.`,
k:["Agarose = sieve/matrix","Buffer = conducts current (ions) + keeps pH","Loading dye = sink + track","Ladder = known sizes","Current = moves DNA toward +"]},

{n:19,s:"gel",q:"How much agarose is needed to make a 50.0 mL 1.00% (m/v) agarose TAE gel?",
a:`% m/v = (g agarose ÷ mL gel) × 100<br>1.00% = x ÷ 50.0 mL × 100 → <b>x = 0.500 g agarose</b>`,
k:["% m/v = g/mL × 100","0.500 g"]},

{n:20,s:"gel",q:"Describe how you would prepare the gel above (50.0 mL, 1.00%) in lab. Be specific.",
a:`1. <b>Mass 0.500 g agarose</b> on a weigh boat with an electronic balance.<br>
2. Add it to a flask with <b>50.0 mL of 1X TAE buffer</b> (measured with a graduated cylinder).<br>
3. <b>Heat/boil</b> (microwave), swirling, until the solution is <b>completely clear</b> (agarose dissolved).<br>
4. Let it cool to about 55–60 °C (can hold the flask comfortably); add stain if your class stains in-gel.<br>
5. <b>Pour into a sealed casting tray with the comb</b> in place.<br>
6. <b>Let it solidify</b> (~20 min), then carefully remove the comb to leave the <b>wells</b>.<br>
7. Place in the chamber with wells at the <b>negative (black) end</b> and cover with 1X TAE.`,
k:["Mass 0.500 g agarose","Add to 50.0 mL 1X TAE","Boil until clear","Pour into casting tray with comb","Solidify, remove comb (wells at − end)"]},

{n:21,s:"gel",q:"How would you prepare 1500.0 mL of 1X TAE buffer from a 50X stock?",
a:`C₁V₁ = C₂V₂ → (50X)(V₁) = (1X)(1500.0 mL)<br>V₁ = <b>30.0 mL of 50X TAE</b><br>
Add <b>1470.0 mL dH₂O</b> (1500.0 − 30.0). Mix and label.`,
k:["C₁V₁ = C₂V₂ with X units","30.0 mL of 50X","+ 1470.0 mL water"]},

{n:22,s:"gel",q:"Towards which electrical pole does DNA migrate? Why?",
a:`Toward the <b>positive pole (anode, red)</b> — because DNA is <b>negatively charged</b> (phosphate backbone) and opposite charges attract. "Run to red."`,
k:["Positive (red) electrode","Because DNA is negative / opposites attract"]},

{n:23,s:"gel",q:"Why might a biotechnologist use a more concentrated agarose gel? A less concentrated gel?",
a:`<b>More concentrated</b> (e.g., 3–4%) → <b>smaller pores</b> → better <b>resolution of small fragments</b> (can separate fragments that are close in size; 4% can separate fragments only ~4 bp apart).<br>
<b>Less concentrated</b> (e.g., 0.8–1%) → <b>larger pores</b> → used for <b>large fragments</b>, which would barely move in a dense gel (also runs faster).`,
k:["More concentrated = smaller pores","→ better resolution of small/similar fragments","Less concentrated = bigger pores for large fragments"]},

{n:24,s:"pcr",q:"What does PCR stand for?",a:`<b>Polymerase Chain Reaction</b>`,k:["Polymerase Chain Reaction"]},

{n:25,s:"pcr",q:"What is the overall function/purpose of PCR?",
a:`To <b>amplify</b> (make millions–billions of copies of) a <b>specific target DNA sequence</b> in a tube (<b>in vitro</b>), starting from only a <b>tiny amount of DNA</b>. Each cycle doubles the target.`,
k:["Amplify / copy DNA","A specific target sequence","From a small starting amount (in vitro)"]},

{n:26,s:"pcr",q:"What are the 4 necessary reagents for a PCR reaction?",
a:`1. <b>Template DNA</b><br>2. <b>Primers</b> (forward + reverse)<br>3. <b>Taq DNA polymerase</b><br>4. <b>dNTPs</b> (A, T, C, G nucleotides)<br>
<i>(The master mix also has buffer and Mg²⁺, the cofactor Taq needs.)</i>`,
k:["Template DNA","Primers","Taq polymerase","dNTPs"]},

{n:27,s:"pcr",q:"What are the functions of each of the four reagents in PCR?",
a:`• <b>Template DNA</b> – contains the <b>target sequence</b> to be copied (e.g., your genomic DNA).<br>
• <b>Primers</b> – short single-stranded DNA (oligonucleotides) complementary to the sequences <b>flanking the target</b>; they define what gets copied and give the polymerase a <b>3′ end to start building from</b>.<br>
• <b>Taq DNA polymerase</b> – <b>heat-stable enzyme that builds the new strand</b> by adding nucleotides to the primer's 3′ end.<br>
• <b>dNTPs</b> – the <b>building blocks</b> (A, T, C, G) added complementary to the template.`,
k:["Template = has the target to copy","Primers = flank target, starting point for polymerase","Taq = heat-stable, synthesizes new strand","dNTPs = building blocks"]},

{n:28,s:"pcr",q:"Why is Taq polymerase called \"Taq\"?",
a:`It was isolated from <b><i>Thermus aquaticus</i></b> (<b>T</b>hermus <b>aq</b>uaticus), a <b>thermophilic bacterium</b> living in hot springs/steam vents in <b>Yellowstone</b>. That's why its enzyme is <b>heat-stable</b>.`,
k:["Thermus aquaticus","Thermophilic (hot-spring) bacterium → heat-stable"]},

{n:29,s:"pcr",q:"Why do nucleotides used in PCR have to be triphosphates?",
a:`When Taq adds a dNTP, it <b>cleaves off two phosphates</b> (pyrophosphate). Breaking those high-energy bonds <b>provides the energy to form the new phosphodiester bond</b>. The one remaining phosphate becomes part of the new strand's <b>sugar-phosphate backbone</b>.`,
k:["Two phosphates are cleaved off","Releases energy to form the phosphodiester bond","Remaining phosphate becomes part of backbone"]},

{n:30,s:"pcr",q:"What is a thermal cycler (thermocycler / PCR machine)?",
a:`An automated machine with an <b>aluminum block that rapidly heats and cools</b> the PCR tubes, cycling through the <b>three PCR temperatures</b> (≈94, 50–60, 72 °C) over and over (~30–40 cycles).`,
k:["Machine that rapidly heats and cools","Cycles through the 3 PCR temperatures repeatedly"]},

{n:31,s:"pcr",q:"How much DNA template is needed for a PCR reaction (minimum in theory)?",
a:`In theory, <b>a single copy (one molecule)</b> of the template/target sequence — PCR doubles it every cycle (2ⁿ). In practice we use "minute quantities."`,
k:["One copy / single molecule"]},

{n:32,s:"pcr",q:"Where do primers anneal? How does this allow isolation and amplification of a target sequence?",
a:`Primers anneal (hybridize by complementary base pairing) to the sequences <b>flanking each end of the target</b> — the <b>forward primer on one strand</b> and the <b>reverse primer on the opposite strand</b>, with their <b>3′ ends pointing toward each other</b>.<br><br>
Because Taq can only extend from a primer, <b>only the DNA between the two primers gets copied</b>. Newly made strands contain primer sites too, so that exact region gets copied exponentially while the rest of the genome doesn't → the target is <b>isolated and amplified</b>.`,
k:["Anneal to sequences flanking the target","On opposite strands, 3′ ends facing each other","Polymerase only copies between primers","Target amplified exponentially, rest isn't"]},

{n:33,s:"pcr",q:"Would any kind of DNA polymerase work for PCR? Why or why not?",
a:`<b>No.</b> The polymerase must be <b>heat-stable (thermostable)</b> to survive the repeated <b>~94 °C denaturation</b> step. A normal polymerase (human, <i>E. coli</i>) would <b>denature</b> in the first cycle and you'd have to add fresh enzyme every cycle. Taq works best at ~72 °C.`,
k:["No — needs heat-stable polymerase","Normal polymerase denatures at 94 °C","Would have to be re-added each cycle"]},

{n:34,s:"pcr",q:"How is DNA melted/separated in PCR?",
a:`By <b>heating to ~94 °C</b> (denaturing). The heat <b>breaks the hydrogen bonds</b> between complementary bases, separating the double helix into <b>two single strands</b>. (Covalent backbone bonds are NOT broken.)`,
k:["Heat to ~94 °C","Breaks hydrogen bonds between bases","dsDNA → two single strands"]},

{n:35,s:"pcr",q:"Expression for # of PCR products after n cycles starting with 1 copy?",
a:`<b>2ⁿ</b> &nbsp;(e.g., 30 cycles → 2³⁰ ≈ 1.07 billion copies)`,k:["2ⁿ"]},

{n:36,s:"pcr",q:"Expression for # of PCR products after n cycles starting with 3 copies?",
a:`<b>3 × 2ⁿ</b> &nbsp;(each of the 3 copies doubles every cycle)`,k:["3 × 2ⁿ"]},

{n:37,s:"pcr",q:"What is an oligonucleotide?",
a:`A <b>short, single-stranded chain of nucleotides</b> ("oligo" = few) — usually a few to ~30 bases. <b>PCR primers are oligonucleotides</b> (typically 15–30 nucleotides long), made synthetically in the lab.`,
k:["Short chain of nucleotides","Single-stranded; primers are oligos (~15–30 nt)"]},

{n:38,s:"pcr",q:"What are the 3 temperature steps in a PCR cycle?",
a:`1. <b>Denaturing</b><br>2. <b>Annealing / Hybridization</b><br>3. <b>Extension / Elongation</b>`,k:["Denaturing","Annealing","Extension"]},

{n:39,s:"pcr",q:"Approximate temperature of each step?",
a:`• Denaturing: <b>~94 °C</b><br>• Annealing: <b>~50–60 °C</b> (55 °C on the slide; 60 °C in the PV92 lab)<br>• Extension: <b>~72 °C</b> (Taq's optimum)`,
k:["94 °C","50–60 °C","72 °C"]},

{n:40,s:"pcr",q:"What happens during each step of a PCR cycle? Be specific.",
a:`<b>1. Denaturing (~94 °C):</b> heat breaks the <b>hydrogen bonds</b>; double-stranded template separates into <b>single strands</b>.<br>
<b>2. Annealing (~50–60 °C):</b> temperature drops so the <b>primers hydrogen-bond (hybridize)</b> to their complementary sequences <b>flanking the target</b> on each single strand.<br>
<b>3. Extension (~72 °C):</b> <b>Taq polymerase</b> binds at the primer and adds complementary <b>dNTPs to the primer's 3′ end</b> (5′→3′), building new strands. Result: the target is <b>doubled</b>, and the new dsDNA serves as template for the next cycle.`,
k:["Denature: H-bonds break, strands separate","Anneal: primers bind complementary flanking sequences","Extend: Taq adds dNTPs to 3′ end of primer","Amount of target doubles each cycle"]},

{n:41,s:"pv92",q:"Differentiate between the supernatant and the pellet from centrifugation.",
a:`• <b>Pellet:</b> the <b>dense solid packed at the bottom</b> of the tube (heavier stuff — cells, debris, Chelex beads).<br>
• <b>Supernatant:</b> the <b>liquid above the pellet</b> (lighter/dissolved stuff).<br><br>
PV92: after spinning the saline rinse, the <b>pellet = your cheek cells</b> (keep it, pour off saline supernatant). After boiling with Instagene and spinning again, the <b>supernatant contains your DNA</b> (used for PCR); beads/debris are in the pellet.`,
k:["Pellet = solid at the bottom","Supernatant = liquid on top","PV92 example (cells in pellet first; DNA in supernatant after boiling)"]},

{n:42,s:"pv92",q:"What is the function of the chelating agent used in the DNA extraction protocol?",
a:`The <b>Instagene matrix</b> contains <b>Chelex beads</b> — a chelating agent (binds metal ions). They <b>bind divalent cations like Mg²⁺</b>. Mg²⁺ is a <b>cofactor for DNases</b> (nucleases) that would <b>degrade the DNA</b>, so removing it protects your DNA.<br>
That's also why the beads must be <b>pelleted and left behind</b> before PCR: they'd steal the Mg²⁺ that <b>Taq needs</b>.`,
k:["Chelex beads bind divalent cations (Mg²⁺)","Mg²⁺ is a cofactor for DNases","Prevents DNA from being degraded","Beads must stay out of PCR (Taq needs Mg²⁺)"]},

{n:43,s:"pv92",q:"How are cells lysed open at 100 °C?",
a:`Boiling at 100 °C <b>ruptures the cell and nuclear membranes</b> (heat disrupts the lipid bilayer and denatures proteins), so the cells burst and <b>release their DNA</b> into the solution. The heat also helps inactivate DNases.`,
k:["Heat ruptures/breaks the cell (and nuclear) membranes","DNA is released into solution"]},

{n:44,s:"pv92",q:"What is the target sequence of the PV92 PCR reaction?",
a:`An <b>Alu element (insertion, ~300 bp)</b> located in an <b>intron</b> of the <b>PV92 region</b>. The primers bracket a region that is <b>641 bp without</b> the Alu insert or <b>941 bp with</b> it.`,
k:["Alu insertion/element","In an intron in the PV92 region","641 bp (no Alu) vs 941 bp (Alu)"]},

{n:45,s:"pv92",q:"On which chromosome is it located?",a:`<b>Chromosome 16</b>`,k:["Chromosome 16"]},

{n:46,s:"pcr",q:"Why is precise-length double-stranded target DNA not formed until cycle 3?",
a:`Taq has <b>no stop signal</b> — it keeps extending until it falls off.<br><br>
<b>Cycle 1:</b> primers bind the long original strands; new strands start at the primer but <b>run past the end of the target</b> → <b>longer-than-target</b> strands (only one end is defined).<br>
<b>Cycle 2:</b> those cycle-1 strands become templates. Copying them <b>stops at their 5′ end (the primer end)</b>, so the first <b>exact-length single strands</b> appear — but they're paired with longer strands.<br>
<b>Cycle 3:</b> the exact-length strands are used as templates, and their copies are exact length on both ends → <b>first exact-length double-stranded DNA</b> (2 of the 8 molecules).<br><br>
After that, exact-length products increase exponentially and quickly dominate (after ~20 cycles almost everything is the pure amplicon).
<pre style="font-size:11px;line-height:1.3;margin-top:8px">Cycle 1:  ══════════════  original
           ▶────────────→ (too long)
Cycle 2:  ▶────────────→  template
          ←────◀          exact! (but paired w/ long)
Cycle 3:  ▶────◀ + ▶────◀  exact dsDNA ✓</pre>`,
k:["Taq doesn't stop at the end of the target","Cycle 1 strands are longer than target","Cycle 2 makes first exact-length single strands","Cycle 3: exact-length strands copied → exact dsDNA"]},

{n:47,s:"gen",q:"Explain the difference between an intron and an exon.",
a:`Both are transcribed into pre-mRNA in eukaryotes.<br>
• <b>Introns</b> = <b>intervening, non-coding</b> sequences that are <b>spliced out</b> of the RNA in the nucleus.<br>
• <b>Exons</b> = <b>expressed (coding)</b> sequences that are <b>spliced together</b> to form mature mRNA, which is translated into protein.`,
k:["Intron = non-coding, spliced out","Exon = coding/expressed, spliced together into mRNA","Splicing happens in the nucleus"]},

{n:48,s:"gen",q:"What is a SINE?",
a:`<b>S</b>hort <b>I</b>nterspersed <b>N</b>uclear <b>E</b>lement — a <b>short, repetitive DNA sequence</b> that has been <b>randomly inserted</b> (copied and pasted) throughout the genome, often <b>within introns</b>, over millions of years. Alu is a SINE.`,
k:["Short Interspersed Nuclear Element","Short repetitive sequence randomly inserted (often in introns)"]},

{n:49,s:"gen",q:"What are the characteristics of the Alu sequence?",
a:`• A type of <b>SINE</b><br>• About <b>300 bp</b> long<br>• Repeated <b>~500,000 times</b> in the human genome (one copy at a time)<br>
• <b>Randomly inserted</b> over millions of years, often in <b>introns</b><br>• <b>Origin and function unknown</b> — doesn't code for a protein<br>
• Some (like PV92's) are <b>dimorphic</b> (present in some people, absent in others) → useful for studying genetic variation/relatedness.`,
k:["SINE, ~300 bp","~500,000 copies","Randomly inserted, in introns, no known function","Some are dimorphic → genetic variation"]},

{n:50,s:"gen",q:"Why is it called an Alu sequence? Does it code for anything? How long is it?",
a:`Named for the <b>AluI restriction enzyme recognition site</b> found in the sequence. It does <b>not code for anything</b> (no known protein/function). Length ≈ <b>300 bp</b>.`,
k:["AluI restriction enzyme site","Doesn't code for anything","~300 bp"]},

{n:51,s:"gen",q:"Approximately how many Alu elements are there in humans?",
a:`<b>~500,000</b> copies (class answer). <i>Fun fact: newer estimates are over a million — but write 500,000 on the test.</i>`,k:["~500,000"]},

{n:52,s:"qpcr",q:"Differentiate between PCR, RT-PCR, and qPCR.",
a:`• <b>PCR</b> – amplifies a target <b>DNA</b> sequence; product checked at the end (e.g., on a gel).<br>
• <b>RT-PCR</b> (reverse transcription PCR) – starts with <b>RNA</b>: <b>reverse transcriptase</b> first converts mRNA → <b>cDNA</b>, which is then amplified by PCR.<br>
• <b>qPCR</b> (quantitative / real-time PCR) – <b>measures fluorescence every cycle</b> as product forms, so you can <b>quantify how much target</b> was in the starting sample (in real time, no gel needed).`,
k:["PCR = amplify DNA","RT-PCR = RNA → cDNA with reverse transcriptase, then PCR","qPCR = fluorescence measured each cycle to quantify"]},

{n:53,s:"qpcr",q:"What is reverse transcriptase? How is it used in RT-PCR?",
a:`An enzyme (from <b>retroviruses</b>, like HIV) that <b>makes DNA from an RNA template</b> (RNA → DNA, "backwards" from transcription).<br>
In RT-PCR it converts <b>mRNA into cDNA</b>; Taq can't copy RNA, so the cDNA becomes the <b>template</b> for the PCR.`,
k:["Enzyme that makes DNA from RNA","Converts mRNA → cDNA","cDNA is then the PCR template"]},

{n:54,s:"qpcr",q:"What is cDNA?",
a:`<b>Complementary DNA</b> — DNA synthesized <b>from an mRNA template by reverse transcriptase</b>. Because it's copied from mature (spliced) mRNA, it <b>has no introns</b>.`,
k:["Complementary DNA","Made from mRNA by reverse transcriptase","No introns"]},

{n:55,s:"qpcr",q:"What is qPCR used for?",
a:`To <b>quantify</b> (measure the amount of) a specific DNA sequence in a sample in real time — e.g., <b>viral load</b>/infection testing (COVID), detecting pathogens, and (with RT) measuring <b>gene expression</b>.`,
k:["Quantify amount of a specific DNA","Examples: viral/bacterial detection, gene expression"]},

{n:56,s:"qpcr",q:"How is DNA quantitated in qPCR?",
a:`A <b>fluorescent dye</b> (e.g., SYBR Green, which binds dsDNA) or probe gives off fluorescence <b>proportional to the amount of PCR product</b>. The machine <b>measures fluorescence every cycle</b>.<br>
The <b>Ct (threshold cycle)</b> is the cycle where fluorescence crosses a set threshold. <b>More starting DNA → lower Ct</b> (reaches threshold sooner). Each 1-cycle difference ≈ <b>2× difference</b> in starting amount. Compare to a standard curve/known samples.`,
k:["Fluorescent dye binds product; signal ∝ amount","Measured every cycle (real time)","Ct: lower Ct = more starting DNA","1 Ct ≈ 2-fold difference"]},

{n:57,s:"qpcr",q:"What is RT-qPCR? How can it quantitate the amount of RNA transcript?",
a:`<b>Reverse transcription + quantitative PCR</b>: RNA is first converted to <b>cDNA</b> by reverse transcriptase, then the cDNA is amplified by <b>qPCR</b> with fluorescence measured each cycle.<br>
Since the amount of cDNA made reflects the amount of <b>mRNA</b> in the sample, the <b>Ct value</b> tells you how much of that specific <b>RNA transcript</b> was present (lower Ct = more transcript).`,
k:["RT converts RNA → cDNA, then qPCR","cDNA amount reflects mRNA amount","Ct value measures transcript amount (lower = more)"]},

{n:58,s:"qpcr",q:"How can RT-qPCR data be used to study gene expression?",
a:`The more a gene is expressed, the <b>more mRNA</b> it makes. RT-qPCR measures that mRNA, so you can <b>compare Ct values for a gene between samples</b> (e.g., treated vs. untreated, tumor vs. normal tissue, different times).<br>
Lower Ct → <b>higher expression</b>. Results are normalized to a <b>reference ("housekeeping") gene</b> that's expressed steadily, and the difference gives <b>fold change</b> (each Ct ≈ 2×; e.g., 3 Ct lower = 2³ = 8× more expression).`,
k:["More expression = more mRNA","Compare Ct between samples/conditions","Lower Ct = higher expression (≈2× per cycle)","Normalize to a reference/housekeeping gene"]}
];

// ---- MCQ bank: [tag, reviewQ#, question, CORRECT, wrong1, wrong2, wrong3, explanation]
// (options get shuffled at runtime; distractors are written to be as specific as the answer)
const MCQ = [
["sol",1,"Molarity is defined as…","moles of solute per liter of solution","grams of solute per liter of solution","moles of solute per kilogram of solvent","grams of solute per 100 mL of solution","Molarity = mol solute ÷ L of SOLUTION. (mol/kg solvent is molality — different thing.)"],
["sol",1,"Which setup gives the grams needed to make a solution of known molarity?","molarity × volume (L) × molar mass","molarity × molar mass ÷ volume (L)","volume (L) × molar mass ÷ molarity","molarity ÷ (volume × molar mass)","mass = M × V(L) × MM. The units cancel: (mol/L)(L)(g/mol) = g."],
["sol",2,"Grams of NaCl (58.44 g/mol) needed for 250. mL of 0.400 M?","5.84 g","5844 g","23.4 g","1.46 g","0.400 × 0.250 L × 58.44 = 5.84 g. 5844 g = forgot mL→L; 23.4 g = ignored volume."],
["sol",2,"How many grams of NaOH (40.0 g/mol) make 100 mL of 1 M NaOH?","4 g","40 g","400 g","0.4 g","1.0 mol/L × 0.1 L × 40 g/mol = 4 g (the lab packet's own example)."],
["sol",3,"In C₁V₁ = C₂V₂, V₁ represents…","the volume of stock you measure out","the final volume of the diluted solution","the volume of water you add","the total volume of the stock bottle","V₁ = volume taken FROM the stock. Water added = V₂ − V₁."],
["sol",3,"How much 3.50 M HCl is needed for 50.0 mL of 1.50 M HCl?","21.4 mL","117 mL","28.6 mL","10.5 mL","V₁ = (1.50)(50.0)/3.50 = 21.4 mL. 28.6 mL is the WATER you add."],
["sol",3,"Units of V₁ and V₂ in C₁V₁ = C₂V₂ must be…","the same as each other, any volume unit","liters, always","mL for V₁ and L for V₂","moles, since it is a molar equation","Any volume unit works as long as both match (the packet says this directly)."],
["sol",5,"700. mL of water is added to 150 mL of 0.750 M solution. New molarity?","0.132 M","0.161 M","3.50 M","0.643 M","V₂ = 150 + 700 = 850 mL. 0.161 M is the trap of using 700 mL as V₂."],
["sol",5,"10.0 mL of 2.0 M is diluted to a FINAL volume of 40.0 mL. New concentration?","0.50 M","0.40 M","8.0 M","0.25 M","(2.0)(10.0)/40.0 = 0.50 M. 0.40 M would be adding 40 mL water (50 mL total)."],
["sol",4,"A serial dilution is one where…","each dilution is made from the previous dilution","every dilution is made directly from the stock","solvent is added to the same tube repeatedly","the volume doubles with every step","Serial = chain (stock → A → B → C). Directly from stock = parallel."],
["sol",4,"A parallel dilution is one where…","each dilution is made directly from the stock","each dilution is made from the previous one","the dilution factor is always 1:10","two solutions are mixed in equal parts","Parallel dilutions are independent — all come straight from stock."],
["sol",4,"When is a serial dilution the better choice?","When the change is too large to measure the stock volume accurately in one step","When only a single small dilution is needed from a concentrated stock","When you want to avoid any error carrying over between tubes","When the stock solution is already very dilute and cheap","Big concentration drops (e.g., 10 M → 0.001 M) would need an unmeasurably tiny V₁ in one step."],
["sol",4,"A drawback of serial dilutions is that…","a pipetting error early on carries into every later tube","they always use more stock than parallel dilutions","they cannot be used for 1:10 dilutions","every tube must be made from a fresh stock bottle","Errors propagate down the chain — parallel dilutions avoid that."],
["sol",6,"Three serial 1:10 dilutions starting from a 10.0 M stock give a final tube of…","0.0100 M","0.100 M","0.00100 M","1.00 M","10.0 → 1.00 → 0.100 → 0.0100 M (count the steps!)."],
["sol",6,"To do a 1:10 dilution making 1.000 mL total, you combine…","0.100 mL of previous solution + 0.900 mL water","0.100 mL of previous solution + 1.000 mL water","1.00 mL of previous solution + 9.00 mL water, then use 0.1 mL","0.900 mL of previous solution + 0.100 mL water","1 part solution in 10 parts TOTAL: 0.100 + 0.900 = 1.000 mL."],
["sol",7,"A 1:2 serial dilution from 2.00 M produces which series?","1.00, 0.500, 0.250 M","1.00, 0.250, 0.0625 M","0.200, 0.0200, 0.00200 M","1.50, 1.00, 0.500 M","Each step halves the concentration."],
["sol",1,"Molar mass of CaCl₂ (Ca = 40.08, Cl = 35.45)?","110.98 g/mol","75.53 g/mol","146.43 g/mol","181.88 g/mol","40.08 + 2(35.45) = 110.98. Count each atom (like the CrO₂ example: 52.00 + 2·16.00)."],
["sol",1,"A mole of any substance contains…","6.02 × 10²³ particles","6.02 × 10⁻²³ particles","1.00 g of particles","22.4 particles per liter","Avogadro's number."],
["gel",21,"\"1X\" buffer means the buffer is at…","working concentration","its most concentrated stock form","1 mole per liter","one-tenth of normal strength","1X = working concentration; 50X = 50 times more concentrated than working."],
["gel",21,"To make 500 mL of 1X TAE from 50X TAE you use…","10.0 mL of 50X + 490 mL water","10.0 mL of 50X + 500 mL water","50.0 mL of 50X + 450 mL water","25.0 mL of 50X + 475 mL water","(50X)V₁ = (1X)(500) → 10.0 mL; water = 500 − 10 = 490 mL."],
["gel",21,"To make 1500.0 mL of 1X TAE from 50X TAE you use…","30.0 mL 50X + 1470.0 mL water","30.0 mL 50X + 1500.0 mL water","75.0 mL 50X + 1425.0 mL water","3.00 mL 50X + 1497.0 mL water","1500/50 = 30.0 mL; total must stay 1500.0 mL."],
["gel",19,"Percent m/v of a gel is calculated as…","grams of agarose ÷ mL of gel × 100","grams of agarose ÷ L of gel × 100","mL of gel ÷ grams of agarose × 100","moles of agarose ÷ L of gel × 100","% m/v = g/mL × 100."],
["gel",19,"Agarose needed for 50.0 mL of a 1.5% gel?","0.75 g","7.5 g","0.075 g","1.5 g","1.5/100 × 50.0 = 0.75 g."],
["gel",19,"Agarose needed for 50.0 mL of a 1.00% gel?","0.500 g","5.00 g","1.00 g","0.0500 g","1.00/100 × 50.0 = 0.500 g."],
["gel",8,"Agarose gel electrophoresis separates DNA mainly by…","size (length in base pairs)","overall electrical charge","order of the bases","the amount of GC base pairs","Charge per bp is constant, so SIZE determines speed."],
["gel",10,"DNA's overall charge is…","negative","positive","neutral","positive only at high pH","Negative, from the phosphate backbone."],
["gel",11,"The negative charge on DNA comes from…","phosphate groups in the backbone","the nitrogenous bases","hydroxyl groups on deoxyribose","hydrogen bonds between base pairs","Phosphates in the sugar-phosphate backbone are negatively charged."],
["gel",22,"In an electrophoresis chamber DNA migrates toward the…","positive (red) electrode","negative (black) electrode","wells at the top of the gel","side with more buffer","Negative DNA → positive pole. \"Run to red.\""],
["gel",15,"Samples should be loaded into wells at which end of the gel?","the negative (black) end","the positive (red) end","the middle of the gel","whichever end is closer to the power supply","Wells at the − end so DNA runs across the gel toward +."],
["gel",14,"Which DNA fragments travel the farthest from the wells?","the smallest fragments","the largest fragments","fragments with the most guanine","fragments with the greatest total charge","Small fragments slip through the pores fastest."],
["gel",12,"The function of agarose in the gel is to…","act as a porous matrix that sieves DNA by size","conduct electric current through the chamber","stain the DNA so the bands can be seen","make the DNA sample sink into the wells","Agarose = molecular sieve. Buffer conducts, SYBR stains, glycerol sinks."],
["gel",12,"Agarose is a…","polysaccharide purified from seaweed","protein purified from bacteria","synthetic plastic polymer","lipid extracted from algae","A complex carbohydrate (polysaccharide) from seaweed."],
["gel",23,"Increasing the agarose concentration of a gel…","shrinks pores, improving resolution of small fragments","enlarges pores, improving resolution of large fragments","makes every fragment migrate faster","has no effect on how fragments separate","Higher % = tighter mesh = better at telling small/similar fragments apart."],
["gel",23,"To separate a 50 bp fragment from a 60 bp fragment, choose…","a higher-percentage gel (e.g., 3–4%)","a lower-percentage gel (e.g., 0.5%)","a larger gel volume at the same percentage","more loading dye in each sample","Small, close sizes need small pores (4% can resolve ~4 bp differences)."],
["gel",23,"A very large fragment (~10,000 bp) is best run on…","a lower-percentage gel","a higher-percentage gel","a gel without buffer","a gel with no wells","Large fragments need bigger pores or they barely move."],
["gel",13,"SYBR Green's job in gel electrophoresis is to…","bind DNA and fluoresce so bands are visible","add color so you can watch the sample load","make the sample denser than the buffer","provide DNA fragments of known size","SYBR Green = fluorescent dsDNA stain viewed under UV/blue light."],
["gel",13,"SYBR Green-stained DNA is visualized using…","UV or blue light","normal white room light","a magnifying glass only","the tracking dye color","Bound SYBR fluoresces green when excited by UV/blue light."],
["gel",16,"Glycerol in loading dye is there to…","make the sample dense so it sinks into the well","stain the DNA so it shows up green","carry the current through the gel","keep the gel from melting while it runs","Density! Otherwise the sample floats out of the well."],
["gel",16,"Tracking dyes in loading dye let you…","monitor the run so DNA doesn't run off the gel","see the exact size of each DNA fragment","visualize the DNA bands after the run","make the DNA migrate faster through the gel","They co-migrate with certain sizes so you can see progress — they do not stain DNA."],
["gel",16,"Which statement about loading dye is TRUE?","It does not stain the DNA itself","It binds DNA and glows under UV light","It replaces the need for a DNA ladder","It conducts the current through the gel","Loading dye is just density + color; DNA still needs a stain."],
["gel",17,"A DNA ladder (marker) is used to…","estimate fragment sizes by comparison to known sizes","make DNA move toward the positive electrode","stain the DNA bands in each lane","keep the pH of the buffer constant","Ladder = fragments of known size for comparison."],
["gel",18,"The running buffer (1X TAE) in the chamber functions to…","conduct current with its ions and maintain pH","sieve the DNA fragments by size","make the samples sink into the wells","stain the DNA so it can be seen","Buffer ions carry the current; it also keeps pH stable."],
["gel",15,"Fragments of the same size in one lane…","migrate together as a single band","spread evenly down the whole lane","stay in the well","split into two bands","Same size = same speed = one band."],
["gel",14,"The rate a fragment migrates is ___ to its size.","inversely related","directly proportional","unrelated","equal","Bigger = slower."],
["gel",15,"The snake-like way DNA moves through agarose pores is called…","reptation","diffusion","osmosis","denaturation","From the slide: \"reptation — a reptile-like snaking action.\""],
["gel",20,"Correct order to make an agarose gel:","weigh agarose → add buffer → boil until clear → pour → solidify","add buffer → pour → weigh agarose → boil → solidify","weigh agarose → pour → add buffer → solidify → boil","boil buffer → pour → add agarose → solidify → weigh","Mass, add to buffer, dissolve by boiling, pour in casting tray, wait to polymerize."],
["gel",20,"Why is the agarose solution boiled?","to dissolve the agarose until the solution is clear","to sterilize the buffer before use","to activate the DNA stain","to remove ions from the buffer","Agarose won't dissolve cold; boil until clear."],
["gel",20,"The comb in the casting tray is used to…","form the wells that hold the samples","separate the fragments by size","measure how far bands traveled","seal the ends of the casting tray","The comb's teeth leave wells once the gel solidifies."],
["gel",9,"Which does NOT significantly affect how fast DNA migrates?","the color of the tracking dye","the voltage applied","the agarose concentration","the size of the DNA fragment","Size, % agarose, voltage, and time matter — dye color doesn't."],
["pcr",24,"PCR stands for…","Polymerase Chain Reaction","Primer Copy Reaction","Polymerase Copy Replication","Protein Chain Reaction","Polymerase Chain Reaction."],
["pcr",25,"The overall purpose of PCR is to…","amplify a specific target DNA sequence","separate DNA fragments by size","cut DNA at specific sequences","convert mRNA into cDNA","Make millions of copies of one target region."],
["pcr",26,"Which is NOT one of the four required PCR reagents?","restriction enzyme","primers","dNTPs","template DNA","The four: template, primers, Taq polymerase, dNTPs."],
["pcr",27,"PCR primers are…","short single-stranded DNA complementary to the target's flanks","short double-stranded DNA that caps the target's ends","enzymes that unwind the double helix","RNA molecules that carry the nucleotides","Primers = oligonucleotides that anneal flanking the target."],
["pcr",27,"Primers are needed because DNA polymerase…","can only add nucleotides onto an existing 3′ end","cannot recognize single-stranded DNA","needs them to separate the two strands","uses them as its energy source","Polymerase can't start from scratch — it extends a primer."],
["pcr",28,"Taq polymerase is named after…","Thermus aquaticus","Thermostable aqua polymerase","the Taq River in Yellowstone","the tag it leaves on new DNA","From the hot-spring bacterium Thermus aquaticus."],
["pcr",33,"Taq is used instead of human DNA polymerase because it…","stays functional after repeated heating to 94 °C","copies DNA much faster at body temperature","is the only polymerase that reads primers","does not need nucleotides to build DNA","Heat-stable! Human polymerase denatures in the first cycle."],
["pcr",33,"If human DNA polymerase were used in PCR…","it would denature at 94 °C and need re-adding each cycle","it would work identically to Taq","it would copy RNA instead of DNA","it would only copy the primers","Not thermostable."],
["pcr",29,"dNTP stands for…","deoxynucleoside triphosphate","deoxynitrogen triphosphate","dinucleotide phosphate","deoxyribonucleic phosphate","Deoxynucleoside triphosphate (A, T, C, G)."],
["pcr",29,"PCR nucleotides must be triphosphates because…","cleaving two phosphates powers the new phosphodiester bond","three phosphates are needed for hydrogen bonding","the extra phosphates hold the primer in place","triphosphates are the only form that dissolves in water","Two phosphates come off → energy for the bond; one stays in the backbone."],
["pcr",39,"The denaturing step occurs at about…","94 °C","72 °C","55 °C","37 °C","~94 °C melts the double helix."],
["pcr",39,"The annealing step occurs at about…","50–60 °C","94 °C","72 °C","25 °C","Cool to 50–60 °C so primers can bind."],
["pcr",39,"The extension step occurs at about…","72 °C","94 °C","55 °C","100 °C","72 °C is Taq's optimal temperature."],
["pcr",40,"What happens during annealing?","primers hydrogen-bond to their complementary flanking sequences","the two template strands separate","Taq adds nucleotides onto the primers","the PCR product is stained with dye","Annealing = hybridization of primers."],
["pcr",34,"During denaturing, heat breaks the…","hydrogen bonds between base pairs","phosphodiester bonds in the backbone","bonds between sugar and base","peptide bonds in Taq","Only H-bonds break; the strands stay intact."],
["pcr",40,"During extension, Taq polymerase…","adds dNTPs to the 3′ end of each primer","attaches primers to the 5′ end of the template","breaks hydrogen bonds between strands","removes the primers from the product","Builds 5′→3′ by extending the primer's 3′ end."],
["pcr",38,"Correct order of a PCR cycle:","denature → anneal → extend","anneal → denature → extend","extend → anneal → denature","denature → extend → anneal","Melt, bind primers, build."],
["pcr",35,"Starting with ONE copy, how many copies after 5 cycles?","32","10","25","64","2⁵ = 32."],
["pcr",36,"Expression for copies after n cycles starting with 3 copies:","3 × 2ⁿ","2³ⁿ","3ⁿ","2ⁿ + 3","Each of the 3 doubles every cycle."],
["pcr",35,"After 10 cycles from a single copy you'd have about…","1,024 copies","20 copies","100 copies","2,048 copies","2¹⁰ = 1024."],
["pcr",30,"A thermal cycler…","rapidly heats and cools tubes through the PCR temperatures","spins tubes to pellet cells and beads","measures the size of DNA fragments","applies current to move DNA through a gel","Aluminum block that cycles 94/55/72 °C automatically."],
["pcr",30,"The thermal cycler on the slides repeats the three steps about…","30 times","3 times","100 times","10 times","~30 cycles (the PV92 lab itself used 40)."],
["pv92",30,"How many cycles did the PV92 lab protocol use?","40","30","20","94","The lab handout says 40 cycles."],
["pcr",31,"In theory, the minimum template needed for PCR is…","a single copy of the target","1 microgram of DNA","one whole cell's genome per cycle","enough DNA to see on a gel","One molecule can be amplified exponentially."],
["pcr",37,"An oligonucleotide is…","a short single-stranded chain of nucleotides","a long double-stranded chromosome","a single free nucleotide","a protein that binds DNA","\"Oligo\" = few. Primers are oligonucleotides."],
["pcr",37,"Typical PCR primers are about how long?","15–30 nucleotides","2–3 nucleotides","300 nucleotides","1,000 nucleotides","From the notes: primers ~15–30 nt."],
["pcr",32,"Forward and reverse primers bind…","opposite strands at opposite ends, 3′ ends facing each other","the same strand at both ends of the target","the middle of the target on both strands","the opposite strands at the same end of the target","This geometry means only the region between them is copied."],
["pcr",32,"Why does PCR copy ONLY the target region?","polymerase extends only from primers, which flank the target","Taq can only read sequences it recognizes","the rest of the genome is destroyed at 94 °C","the master mix contains only the target's nucleotides","Primers define the endpoints."],
["pcr",46,"Exact-length double-stranded target DNA first appears in cycle…","3","1","2","4","Cycle 1 = too long; cycle 2 = first exact single strands; cycle 3 = exact dsDNA."],
["pcr",46,"Cycle 1 products are longer than the target because…","Taq keeps extending past the target's end on the long template","primers anneal outside the target region in cycle 1","Taq adds extra A's in the first cycle","the template is denatured only partway in cycle 1","Nothing tells Taq to stop on the original genomic template."],
["pcr",26,"The PV92 master mix contains everything EXCEPT…","template DNA","primers","Taq polymerase","dNTPs","Master mix = dNTPs, buffer, Mg²⁺, primers, Taq. Everyone adds their own template."],
["pcr",42,"Mg²⁺ in the PCR master mix is needed as a…","cofactor for Taq polymerase","primer for DNA synthesis","stain for the product","source of nucleotides","Taq requires Mg²⁺ — which is why Chelex must be kept out."],
["pcr",27,"Taq polymerase adds an extra ___ to the 3′ end of PCR products.","A","T","G","C","Hence T-vector plasmids (with T overhangs) for cloning PCR products."],
["pcr",27,"T-vector plasmids are used to clone PCR products because…","Taq's 3′ A overhangs pair with the vector's T overhangs","T-vectors contain thermostable genes from Thermus","T-vectors don't require primers","T stands for template DNA","A pairs with T."],
["pcr",25,"In PCR, an amplicon is…","the amplified target product","the primer","the template strand","the enzyme","Amplicon = the PCR product."],
["pcr",26,"Which reagents actually get used up as PCR proceeds?","primers and dNTPs","Taq and template","Taq and buffer","only the template","Primers and nucleotides get built into products (from the notes)."],
["pv92",42,"The Instagene matrix contains…","Chelex beads that bind divalent cations","enzymes that cut DNA at Alu sites","primers for the PV92 region","fluorescent dye that stains DNA","Chelex = chelating beads."],
["pv92",42,"Why is Mg²⁺ removed during DNA extraction?","it is a cofactor for DNases that would degrade the DNA","it makes the DNA positively charged","it prevents cheek cells from lysing","it would bind the primers too early","No Mg²⁺ → DNases can't chew up your DNA."],
["pv92",42,"Why must the Chelex beads be pelleted and left behind before PCR?","they would bind the Mg²⁺ that Taq needs","they would stain the PCR product","they are too large to fit in PCR tubes","they contain DNases that degrade primers","The beads would strip Mg²⁺ from the reaction."],
["pv92",42,"A chelating agent is a chemical that…","binds metal ions","cuts DNA at specific sites","breaks open cell membranes","fluoresces under UV light","Chelate = grab metal ions."],
["pv92",41,"After centrifuging the saline mouth rinse, the pellet contains…","your cheek cells","your purified DNA","the saline solution","the Chelex beads","Cells are dense → bottom. Pour off the saline supernatant."],
["pv92",41,"The supernatant is the…","liquid above the pellet","solid at the bottom of the tube","beads in the Instagene matrix","precipitate on the tube walls","Supernatant = liquid on top."],
["pv92",41,"After boiling cells in Instagene and centrifuging, the DNA is in the…","supernatant","pellet","tube cap","beads","DNA is dissolved in the liquid; beads and debris pellet."],
["pv92",43,"Boiling at 100 °C lyses cells by…","rupturing the cell and nuclear membranes","cutting the DNA into fragments","dissolving the Chelex beads","bonding Mg²⁺ to the DNA","Heat breaks open membranes so the DNA is released."],
["pv92",45,"The PV92 region is on chromosome…","16","1","7","21","Chromosome 16."],
["pv92",44,"The PV92 PCR targets…","an Alu insertion within an intron","an exon coding for a protein","the AluI enzyme gene","a mitochondrial gene","A dimorphic Alu element inside an intron."],
["pv92",44,"PV92 PCR products are…","641 bp without Alu, 941 bp with Alu","300 bp without Alu, 641 bp with Alu","941 bp without Alu, 641 bp with Alu","641 bp without Alu, 1241 bp with Alu","641 + 300 (Alu) = 941."],
["pv92",44,"The 300 bp size difference between PV92 products is due to…","the Alu insert","extra primers binding","Taq's 3′ A overhang","a deletion in the exon","Alu ≈ 300 bp."],
["pv92",44,"A student's lane shows bands at 941 bp and 641 bp. Their genotype is…","heterozygous (+/−)","homozygous with Alu (+/+)","homozygous without Alu (−/−)","impossible to determine","One chromosome with Alu, one without = two bands."],
["pv92",44,"A single band at 941 bp means…","Alu is on both copies of chromosome 16 (+/+)","Alu is on one copy of chromosome 16 (+/−)","Alu is on neither copy (−/−)","the PCR failed","Both alleles give 941 bp → one band."],
["pv92",44,"A single band at 641 bp means…","no Alu on either chromosome 16 (−/−)","Alu on both chromosomes 16 (+/+)","Alu on one chromosome 16 (+/−)","the gel was run backwards","Both alleles are 641 bp."],
["pv92",44,"Which PV92 band travels farther from the well?","the 641 bp band","the 941 bp band","they travel equally","depends on the genotype","Smaller → farther."],
["pv92",44,"The Alu at PV92 is dimorphic, meaning…","it is present in some people and absent in others","it has two different sequences in everyone","it appears on two different chromosomes","it codes for two different proteins","Present/absent across individuals → variation."],
["pv92",44,"Lacking the PV92 Alu insert is not a health concern because…","it lies in an intron that is spliced out","it lies in an exon that is rarely used","it is repaired during DNA replication","everyone has it on at least one chromosome","Intron → never used in your body."],
["gen",47,"An intron is…","a non-coding sequence spliced out of the RNA","a coding sequence joined into mature mRNA","a sequence that is never transcribed","a segment that codes for primers","Introns = intervening; spliced out in the nucleus."],
["gen",47,"Exons are…","expressed sequences spliced together into mature mRNA","non-coding sequences removed from pre-mRNA","repetitive sequences inserted randomly","regions where primers anneal","Exons are expressed."],
["gen",47,"In eukaryotes, introns are spliced out…","in the nucleus","in the cytoplasm","at the ribosome","in the mitochondria","While the RNA is still in the nucleus."],
["gen",48,"SINE stands for…","Short Interspersed Nuclear Element","Single Inserted Nucleotide Element","Short Intron Nuclear Exon","Small Inserted Noncoding Element","Short Interspersed Nuclear Element."],
["gen",48,"SINEs are best described as…","short repetitive sequences randomly inserted in the genome","long coding genes repeated in tandem","primers that occur naturally in cells","restriction sites found only in exons","Randomly inserted, often in introns, over millions of years."],
["gen",49,"The Alu sequence is an example of a…","SINE","exon","primer","restriction enzyme","Alu is a SINE."],
["gen",50,"The Alu element is about how long?","300 bp","30 bp","641 bp","3,000 bp","~300 bp."],
["gen",51,"About how many Alu copies are in the human genome (class answer)?","~500,000","~5,000","~50,000","~50,000,000","~500,000 per the lab handout."],
["gen",50,"The name \"Alu\" comes from…","the AluI restriction enzyme site in the sequence","an abbreviation for \"all lengths uniform\"","the first scientist to sequence it","its location on chromosome 16","AluI recognition site."],
["gen",50,"What does the Alu sequence code for?","nothing known — no known protein or function","the PV92 protein","Taq polymerase","the AluI restriction enzyme","Origin and function unknown; doesn't code."],
["qpcr",52,"RT-PCR begins with which molecule as the starting material?","RNA","DNA","protein","cDNA primers","RT-PCR starts with RNA, converted to cDNA."],
["qpcr",53,"Reverse transcriptase is an enzyme that…","makes DNA from an RNA template","makes RNA from a DNA template","cuts RNA into fragments","joins exons together","RNA → DNA (backwards from transcription)."],
["qpcr",53,"Reverse transcriptase originally comes from…","retroviruses (like HIV)","Thermus aquaticus","seaweed","human cheek cells","Retroviruses use it to copy their RNA genomes into DNA."],
["qpcr",54,"cDNA is…","DNA made from mRNA by reverse transcriptase","DNA cut with a restriction enzyme","circular DNA from bacteria","DNA containing all introns","Complementary DNA."],
["qpcr",54,"cDNA lacks introns because…","it is copied from mRNA that was already spliced","reverse transcriptase cuts introns out","introns cannot bind primers","Taq removes introns during PCR","Mature mRNA has no introns, so its copy doesn't either."],
["qpcr",53,"Why can't you just put mRNA straight into a normal PCR?","Taq copies DNA, not RNA — it needs cDNA first","mRNA is too short to bind primers","RNA is positively charged","mRNA melts at 94 °C and can't re-anneal","Taq is a DNA-dependent DNA polymerase."],
["qpcr",52,"What makes qPCR different from regular PCR?","fluorescence is measured each cycle to quantify the product","a gel is run after every cycle","it uses RNA polymerase instead of Taq","it runs at a single constant temperature","Quantitative / real-time."],
["qpcr",56,"Ct (threshold cycle) is…","the cycle at which fluorescence crosses the threshold","the total number of cycles run","the temperature for annealing","the number of copies at the end","Lower Ct = target detected sooner."],
["qpcr",56,"Sample A has Ct 18; Sample B has Ct 24. Which started with more target?","Sample A","Sample B","They started equal","Cannot compare Ct values","Lower Ct = more starting template."],
["qpcr",56,"A difference of 1 Ct corresponds to roughly…","a 2-fold difference in starting amount","a 10-fold difference in starting amount","a 1% difference in starting amount","no difference in starting amount","Each cycle doubles."],
["qpcr",58,"Gene X has a Ct 3 cycles LOWER in tumor than in normal tissue. Expression in tumor is…","8× higher","3× higher","8× lower","6× higher","2³ = 8, and lower Ct = more."],
["qpcr",56,"In qPCR, SYBR Green works by…","fluorescing when bound to dsDNA, so signal rises with product","binding RNA and converting it into DNA","making the sample sink into the well","breaking hydrogen bonds at 94 °C","More product → more bound dye → more fluorescence."],
["qpcr",57,"RT-qPCR measures the amount of…","a specific mRNA transcript","total protein","a restriction enzyme","the number of introns","RNA → cDNA → qPCR quantifies the transcript."],
["qpcr",58,"More mRNA from a gene means the gene is…","more highly expressed","less expressed","mutated","silenced","Gene expression ≈ how much mRNA is made."],
["qpcr",58,"A housekeeping (reference) gene is used in RT-qPCR to…","normalize for differences in total RNA between samples","amplify the target gene faster","convert RNA into cDNA","label the target with fluorescence","Steady-expression gene = baseline for fair comparison."],
["qpcr",55,"Which is a typical use of qPCR?","measuring viral load in a patient sample","separating DNA fragments by size","cloning a gene into a T-vector","visualizing bands under UV light","Quantifying DNA, e.g., virus amount."],
];

// ---- Anti-pattern pass: rebalance option lengths so the right answer is never "the long, specific one"
const FIX = {
11:["When the concentration drop is too big for one step","When only a single small dilution of the stock is needed","When you must prevent any error from carrying into later tubes","When the stock is already dilute and you have plenty of it"],
40:["compare against known sizes to estimate fragment size","pull the DNA toward the positive electrode faster","stain every band so it glows under UV light","keep the running buffer's pH from drifting"],
41:["carry current (ions) and hold pH steady","act as the sieve that separates fragments by size","weigh the samples down so they sink into the wells","bind the DNA so the bands fluoresce green"],
45:["weigh → add buffer → boil → pour → solidify","add buffer → pour into tray → weigh agarose → boil → solidify","weigh agarose → pour into tray → add buffer → solidify → boil","boil the buffer → pour into tray → stir in agarose → weigh → solidify"],
46:["to fully dissolve the agarose","to sterilize the buffer so no bacteria grow in the gel","to activate the stain so it can bind DNA later","to drive off excess ions so the gel conducts less"],
52:["short single-stranded DNA flanking the target","short double-stranded DNA pieces that cap both ends of the target","enzymes that unwind the double helix before each cycle","RNA molecules that carry free nucleotides to the polymerase"],
53:["can only extend an existing 3′ end","cannot recognize or bind to single-stranded template DNA","needs primers to pull the two template strands apart","uses the primers as its energy source for each bond"],
56:["it would denature at 94 °C","it would work exactly as well as Taq does at every step","it would start copying RNA instead of the DNA template","it would copy only the primers and not the target region"],
62:["primers base-pair to the target's flanks","the two template strands separate as hydrogen bonds break","Taq adds nucleotides onto the 3′ ends of the primers","the finished PCR product binds SYBR Green and glows"],
69:["cycles tubes through the PCR temperatures","spins tubes at high speed to pellet cells and Chelex beads","measures the sizes of DNA fragments after amplification","applies an electric current to move DNA through a gel"],
73:["a short single-stranded nucleotide chain","a long double-stranded chromosome found in the nucleus","a single free nucleotide floating in the master mix","a protein that binds DNA and unwinds the helix"],
75:["opposite strands, 3′ ends pointing at each other","the same strand, one at each end of the target region","the middle of the target on both strands at once","opposite strands, both at the same end of the target"],
78:["nothing tells Taq to stop at the target's end","primers anneal outside the target region during cycle 1 only","Taq adds several extra A nucleotides during the first cycle","the template is only partly denatured in the very first cycle"],
83:["the PCR product","the primer that starts each new strand","the original template strand from the cell","the heat-stable enzyme that builds DNA"],
86:["it's a cofactor for DNases","it gives the DNA a positive charge so it won't migrate","it keeps the cheek cells from bursting when boiled","it would bind the PCR primers too early and block them"],
92:["rupturing the cell and nuclear membranes","cutting the DNA into small fragments that leak out","dissolving the Chelex beads so they release enzymes","bonding Mg²⁺ ions to the DNA so it leaves the cell"],
104:["coding sequences joined into mature mRNA","non-coding sequences removed from the pre-mRNA in the nucleus","repetitive sequences randomly inserted over millions of years","the regions where PCR primers are designed to anneal"],
107:["short repeats randomly inserted in the genome","long protein-coding genes repeated one after another","primers that occur naturally inside human cells","restriction enzyme sites that are found only in exons"],
112:["nothing — it has no known function","the PV92 protein expressed from chromosome 16","the Taq polymerase enzyme used in PCR","the AluI restriction enzyme it is named after"],
116:["DNA copied from mRNA","DNA that has been cut into pieces by a restriction enzyme","small circular DNA molecules found in bacteria","DNA that still contains all of the gene's introns"],
117:["it's copied from already-spliced mRNA","reverse transcriptase cuts the introns out as it copies","introns cannot bind primers, so they never get copied","Taq polymerase skips over introns during the PCR step"],
119:["it reads fluorescence every cycle","a gel is run after every single cycle to check product","it uses RNA polymerase instead of Taq to copy DNA","it runs at one constant temperature instead of three"],
120:["when fluorescence crosses the threshold","the total number of cycles the machine was set to run","the temperature used for the annealing step","the number of copies present at the very end of the run"],
124:["glowing when bound to dsDNA product","binding RNA and converting it into cDNA for the reaction","making the sample dense enough to sink into the well","breaking the hydrogen bonds between strands at 94 °C"],
127:["normalize for total RNA differences","amplify the target gene faster so its Ct is lower","convert the sample's RNA into cDNA before the PCR","label the target gene so it fluoresces under UV light"]
};
Object.keys(FIX).forEach(k => MCQ[k].splice(3, 4, ...FIX[k]));
// second pass: one distractor per question resized so no option length gives the answer away
const FIX2 = {
12:"each later tube needs its own separate fresh bottle of the original stock",
31:"protein purified from heat-loving hot-spring bacteria",
36:"room light",
37:"stain the DNA so the fragments show up bright green under UV",
45:"weigh → pour → boil → add buffer → solidify",
46:"to sterilize it",
50:"separate a mixture of DNA fragments by their size in base pairs",
51:"the template DNA that contains the target sequence",
52:"RNA that binds Taq",
53:"can't read ssDNA",
54:"Taq River, Yellowstone",
55:"copies DNA much faster than human polymerase at 37 °C body temperature",
56:"it would copy RNA",
62:"strands separate",
69:"pellets cells",
73:"a lone nucleotide",
76:"Taq can only read and copy the sequences it was designed to recognize",
78:"Taq adds extra A's",
82:"T-vectors carry thermostable genes cloned from Thermus aquaticus",
83:"the primer",
86:"it charges DNA",
88:"stains DNA",
90:"solid",
92:"cutting the DNA",
101:"it has two different sequences in every person who carries it",
104:"intron copies",
111:"an abbreviation for \"all lengths uniform,\" since every copy is the same",
115:"the heat-loving Thermus aquaticus bacteria in hot springs",
116:"cut DNA",
117:"Taq skips them",
118:"mRNA is far too short for primers to bind to during annealing",
119:"it uses RNA",
124:"converting RNA",
126:"less expressed than its neighbors",
127:"speed up PCR",
128:"separating a mixture of DNA fragments by their size"
};
Object.keys(FIX2).forEach(k => { MCQ[k][4] = FIX2[k]; });

registerTopic({
  id: 'biotech',
  name: 'Biotech',
  sub: 'Solutions, gels, PCR, PV92, Alu, qPCR',
  icon: '🧬',
  key: 'studymaster_biotech_v2',   // existing save: keeps everyone's biotech progress
  SECTIONS, RQ, MCQ,
  rqLabel: 'review sheet',
  extras: {gel: true, calc: true},   // biotech-only: gel-reading pictures + calculation generators
  exam: {size: 45, mix: {sol:3, gel:10, pcr:12, pv92:5, gen:3, qpcr:4}, calc: 5, gel: 3,
    blurb: '45 multiple-choice questions spread across the whole review sheet: dilutions, gels, PCR, PV92, Alu, and qPCR, including calculation and gel-reading questions.'},
  buddy: {theme: 'dna', stages: [
    {min:1,  name:'Nucleotide',       col:'#5bc0ff', dk:'#2a7fc0'},
    {min:3,  name:'Oligo',            col:'#39ff88', dk:'#1a9c50'},
    {min:5,  name:'Taq Pup',          col:'#ffd166', dk:'#c99a2e'},
    {min:8,  name:'Taq Knight',       col:'#ff9a5d', dk:'#c4622a'},
    {min:11, name:'Thermus Rex',      col:'#ff5d6c', dk:'#b8283a'},
    {min:15, name:'Thermus Ascended', col:'#b388ff', dk:'#7a4fd0'},
    {min:18, name:'Helix Seraph',     col:'#7df9ff', dk:'#2bb3c0'},
    {min:21, name:'Genome Wyrm',      col:'#19e3a0', dk:'#0b7a55'},
    {min:25, name:'Central Dogma',    col:'#ff7ae0', dk:'#6a2bbf'}
  ], orbit: ['#5bc0ff', '#39ff88', '#ffd166']}
});
})();
