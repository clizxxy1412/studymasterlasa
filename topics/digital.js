// Study Master topic: Digital Electronics midterm.
// Bank questions (MCQ) cover the concepts; T.gen() makes fresh randomized problems for the
// computational items (conversions, resistor circuits, RC, LEDs, scope, gate circuits, K-maps,
// DeMorgan, CMOS transistor circuits, .meas statements, Arduino code).
(function () {
const SECTIONS = {
  elec: "Electricity, current & measuring",
  res: "Series & parallel resistor circuits",
  scope: "Oscilloscope & RC time constant",
  led: "LED circuits",
  cmos: "Transistors, CMOS gates & inverter speed",
  spice: "SPICE .meas statements",
  ard: "Arduino programming",
  num: "Binary, decimal & hex",
  bool: "Boolean algebra, SOP & DeMorgan",
  kmap: "Karnaugh maps"
};

// ---- Study notes: shown under "Full answer" after each question ----
const RQ = [
{n:1,s:"elec",q:"Electricity and current",
a:`<b>Charge</b> (Q) is measured in coulombs (C). One electron carries 1.6×10⁻¹⁹ C, so 1 C ≈ 6.24×10¹⁸ electrons.<br>
<b>Current</b> is the rate of flow of charge: <b>I = Q / t</b>. 1 ampere = 1 coulomb per second.<br>
In metal wires the moving charges are <b>electrons</b>. <b>Conventional current</b> is drawn flowing from + to − through the outside circuit (opposite to the electrons).<br>
<b>Voltage</b> (V) is energy per charge, the "push" (potential difference) between two points. <b>Resistance</b> (Ω) opposes current.<br>
<b>Ohm’s law: V = I·R.</b> Power: P = I·V = I²R = V²/R.`},
{n:2,s:"elec",q:"How to measure current and voltage",
a:`<b>Voltage:</b> meter in <b>parallel</b>, probes on both ends of the part. A voltmeter has very <b>high</b> resistance so it barely disturbs the circuit.<br>
<b>Current:</b> break the circuit and put the meter in <b>series</b> so the current flows through it. An ammeter has very <b>low</b> resistance. On a DMM, move the red lead to the <b>A or mA jack</b>. An ammeter placed in parallel acts like a short and can blow its fuse.<br>
<b>Resistance:</b> circuit <b>unpowered</b>, ideally with the part removed.<br>
An oscilloscope only measures voltage. To "see" current, look at the voltage across a known resistor and use I = V/R.`},
{n:3,s:"res",q:"Series and parallel resistors",
a:`<b>Series:</b> R<sub>eq</sub> = R1 + R2 + … The <b>current is the same</b> through each resistor; voltages add up to the source (KVL). Bigger R gets the bigger share of voltage. Voltage divider: V<sub>R2</sub> = V<sub>s</sub>·R2/(R1+R2).<br>
<b>Parallel:</b> 1/R<sub>eq</sub> = 1/R1 + 1/R2 + … (two resistors: R1·R2/(R1+R2)). R<sub>eq</sub> is always <b>smaller than the smallest</b> branch. The <b>voltage is the same</b> across each branch; branch currents add to the total (KCL). Smallest R carries the most current. Two equal resistors in parallel = R/2.<br>
<b>Combo:</b> collapse the parallel part first, then add the series part.`},
{n:4,s:"scope",q:"Oscilloscope",
a:`A scope draws <b>voltage (vertical) versus time (horizontal)</b>.<br>
<b>VOLTS/DIV</b> sets the vertical scale; <b>TIME/DIV</b> sets the horizontal scale. Count divisions and multiply.<br>
<b>Period</b> T = time for one full cycle. <b>Frequency f = 1/T</b> (1 ms → 1 kHz).<br>
<b>Peak-to-peak</b> = top to bottom; <b>amplitude</b> (peak) = center to top = half of pk-pk for a symmetric wave.<br>
The <b>trigger</b> makes a repeating wave hold still. The probe’s ground clip goes to circuit ground.`},
{n:5,s:"scope",q:"RC time constant",
a:`<b>τ = R·C</b> (ohms × farads = seconds). Watch prefixes: kΩ × µF = ms; kΩ × nF = µs; MΩ × µF = s.<br>
Charging from 0: after 1τ the capacitor is at <b>63%</b> of the supply; after 5τ it’s considered fully charged (~99%).<br>
Discharging: after 1τ it is down to <b>37%</b>.<br>
Bigger R or bigger C = slower.`},
{n:6,s:"led",q:"LED circuits",
a:`LED = light-emitting diode. Current flows only from <b>anode</b> (longer leg, +) to <b>cathode</b> (shorter leg, flat side, −). Backwards = off.<br>
When on, the LED holds about its <b>forward voltage V<sub>f</sub></b> (red ≈ 1.8–2.2 V, blue/white ≈ 3 V) and the series resistor takes the rest.<br>
<b>I = (V<sub>s</sub> − V<sub>f</sub>) / R</b> and <b>R = (V<sub>s</sub> − V<sub>f</sub>) / I</b>. Typical current 10–20 mA. The resistor is there to <b>limit the current</b>.`},
{n:7,s:"cmos",q:"CMOS gates, truth tables and transistor counts",
a:`<b>NMOS</b> conducts when its gate is <b>1</b> and pulls the output to GND. <b>PMOS</b> (bubble on gate) conducts when its gate is <b>0</b> and pulls the output to VDD.<br>
<b>Inverter:</b> 1 PMOS + 1 NMOS.<br>
<b>NAND:</b> NMOS in <b>series</b> (output 0 only when all inputs are 1), PMOS in parallel.<br>
<b>NOR:</b> NMOS in <b>parallel</b> (output 0 when any input is 1), PMOS in series.<br>
Resistor-load version: a pull-up resistor replaces the PMOS network; same logic.<br>
<b>Transistor counts (static CMOS):</b> NOT = 2, n-input NAND/NOR = 2n (2-input = 4), n-input AND/OR = 2n + 2 (NAND/NOR + inverter, 2-input = 6). Add 2 for every inverter in a circuit.<br>
<i>Assumption: the class uses standard static CMOS gates. If your notes count differently, trust your notes.</i>`},
{n:8,s:"cmos",q:"Making an inverter faster; delay and rise/fall time",
a:`An inverter is slow because its transistors must charge or discharge the <b>load capacitance</b> on the output.<br>
<b>Faster:</b> make the transistors <b>wider</b> (larger W/L → more current), <b>reduce the load capacitance</b> (less fan-out, shorter wires), use a <b>shorter channel length</b>, or a higher supply voltage.<br>
PMOS is usually made ~2× wider than NMOS because holes are less mobile than electrons.<br>
<b>Propagation delay</b> = 50% of input to 50% of output. t<sub>pHL</sub> = output going high→low, t<sub>pLH</sub> = output going low→high.<br>
<b>Rise time</b> = output 10% → 90%; <b>fall time</b> = 90% → 10%.`},
{n:9,s:"spice",q:"SPICE .meas statements (LTspice)",
a:`<code>.meas TRAN name TRIG V(node) VAL=x RISE|FALL=n TARG V(node) VAL=y RISE|FALL=n</code><br>
TRAN = measure in a transient (time) simulation. <b>TRIG</b> starts the stopwatch, <b>TARG</b> stops it; the result is the time between.<br>
RISE=1 = first time that signal crosses VAL going up; FALL=1 = first time going down.<br>
Inverter t<sub>pHL</sub> (VDD=5): <code>.meas TRAN tphl TRIG V(in) VAL=2.5 RISE=1 TARG V(out) VAL=2.5 FALL=1</code><br>
Rise time: <code>.meas TRAN trise TRIG V(out) VAL=0.5 RISE=1 TARG V(out) VAL=4.5 RISE=1</code><br>
Fall time: <code>.meas TRAN tfall TRIG V(out) VAL=4.5 FALL=1 TARG V(out) VAL=0.5 FALL=1</code><br>
Results go to the SPICE Error Log (View → SPICE Error Log).<br>
<i>Assumption: LTspice syntax with VDD = 5 V unless the question says otherwise.</i>`},
{n:10,s:"ard",q:"Arduino basics",
a:`Every sketch has <b>setup()</b> (runs once at power-up/reset) and <b>loop()</b> (repeats forever).<br>
<code>pinMode(13, OUTPUT);</code> makes a pin an output. <code>digitalWrite(13, HIGH);</code> drives it to 5 V (LOW = 0 V). <code>delay(500);</code> waits 500 <b>milliseconds</b>.<br>
<code>digitalRead(pin)</code> → HIGH/LOW. <code>analogRead(A0)</code> → 0–1023. <code>analogWrite(pin, x)</code> → PWM 0–255.<br>
<code>Serial.begin(9600);</code> starts serial at 9600 baud; <code>Serial.println(x);</code> prints.<br>
Statements end with <b>;</b>, comments start with <b>//</b>, compare with <b>==</b> (not =). <code>for (int i = 0; i &lt; 5; i++)</code> runs 5 times.<br>
Blink period = HIGH delay + LOW delay. Pin 13 is the built-in LED on an Uno.`},
{n:11,s:"num",q:"Binary, decimal and hex",
a:`Binary place values: 128 64 32 16 8 4 2 1. Hex digits: 0–9, A=10, B=11, C=12, D=13, E=14, F=15. One hex digit = 4 bits.<br>
<b>Binary → hex:</b> group bits in fours <b>from the right</b>; each group is one hex digit.<br>
<b>Hex → decimal:</b> first digit × 16 + second digit (e.g. 3C = 3·16 + 12 = 60).<br>
<b>Decimal → binary</b> (4-function calculator): divide by 2 repeatedly, write the remainders, read them <b>bottom to top</b>. Or subtract the biggest power of 2 that fits.<br>
<b>Decimal → hex:</b> divide by 16; quotient = first digit, remainder = second.<br>
n bits give 2ⁿ values (8 bits: 0–255).`},
{n:12,s:"bool",q:"Boolean laws and SOP",
a:`X+0=X · X·1=X · X+1=1 · X·0=0 · X+X=X · XX=X · X+X'=1 · XX'=0 · (X')'=X<br>
Distributive: X(Y+Z)=XY+XZ and X+YZ=(X+Y)(X+Z)<br>
Simplification: XY+XY'=X · X+XY=X · X(X+Y)=X · (X+Y')Y=XY · XY'+Y=X+Y<br>
<b>SOP</b> (sum of products): one AND term for each truth-table row where the output is <b>1</b>, all ORed together; then simplify (or use a K-map).<br>
<b>Truth table "hex" value</b> (class format): read the output column top (row 000) to bottom as a binary number, then convert to hex.`},
{n:13,s:"bool",q:"DeMorgan’s laws",
a:`<b>(X+Y+Z)' = X'Y'Z'</b> and <b>(XYZ)' = X'+Y'+Z'</b>. Break the bar, change the operator.<br>
Gates: NAND = OR with inverted inputs; NOR = AND with inverted inputs.<br>
<b>Bubble pushing:</b> moving a bubble across a gate swaps AND↔OR and puts bubbles on the other side (all inputs or the output). Two bubbles on one wire cancel.`},
{n:14,s:"kmap",q:"Karnaugh maps",
a:`Rows/columns go in <b>Gray code</b> order (00, 01, 11, 10) so neighbors differ by one bit. Edges wrap around (left↔right, top↔bottom, so the 4 corners are adjacent).<br>
For SOP circle the <b>1s</b> in rectangles of 1, 2, 4, 8 or 16. Make groups <b>as big as possible</b> and use <b>as few as possible</b>; overlapping is fine.<br>
Each group becomes one AND term: keep only the variables that <b>don’t change</b> inside the group. In a 4-variable map: a group of 2 → 3 letters, 4 → 2 letters, 8 → 1 letter.<br>
Class answer format: NOT = <b>!A</b>, letters alphabetical inside each term, terms with fewest letters first, " + " between terms.`}
];

// MCQ row: [tag, notes#, question, CORRECT, wrong1, wrong2, wrong3, explanation, [why wrong1, why wrong2, why wrong3]]
const MCQ = [
// ---------- electricity & measuring ----------
["elec",1,"What is electric current?","the rate at which charge flows past a point","the energy carried by each unit of charge","the opposition a material gives to charge flow","the total charge stored inside a wire","Current is charge per time, I = Q/t, measured in amperes.",["That’s voltage.","That’s resistance.","Current is a flow rate, not stored charge."]],
["elec",1,"Which equation defines current?","I = Q / t","I = Q · t","I = t / Q","I = V · R","Current = charge divided by time.",["Charge × time isn’t a rate.","Upside down.","Ohm’s law is I = V/R, not V·R."]],
["elec",1,"One ampere is equal to…","one coulomb per second","one joule per coulomb","one coulomb per volt","one watt per ohm","1 A = 1 C/s.",["J/C is a volt.","C/V is a farad.","Not a definition of the amp."]],
["elec",1,"In a metal wire, which particles actually move to make the current?","electrons","protons","positive ions","photons","Free electrons drift through the metal; the nuclei stay put.",["Protons are locked in the nuclei.","Ions move in liquids, not solid wires.","Photons are light."]],
["elec",1,"Conventional current is drawn flowing…","from + to − through the outside circuit","from − to + through the outside circuit","only inside the battery itself","back and forth, even in a DC circuit","Conventional current goes + → −; electrons actually move the other way.",["That’s the electron direction.","Current flows around the whole loop.","DC flows one way."]],
["elec",1,"What is voltage?","energy per charge between two points","charge moving past a point per second","the number of free electrons in a wire","resistance multiplied by time","Voltage (potential difference) = joules per coulomb.",["That’s current.","Not a count of electrons.","Not a real quantity here."]],
["elec",1,"What is the size of the charge on one electron?","1.6 × 10⁻¹⁹ C","6.24 × 10¹⁸ C","1.6 × 10¹⁹ C","9.1 × 10⁻³¹ C","e = 1.6×10⁻¹⁹ C; 6.24×10¹⁸ electrons make 1 C.",["That’s how many electrons are in 1 C.","Exponent sign is wrong.","That’s the electron’s mass in kg."]],
["elec",1,"Which is Ohm’s law?","V = I · R","I = V · R","R = V · I","V = I / R","V = IR, so I = V/R and R = V/I.",["I = V/R.","R = V/I.","Should be multiplied."]],
["elec",1,"Which gives the power used by a resistor?","P = I · V","P = V / I","P = I / V","P = I + V","P = IV = I²R = V²/R.",["V/I is resistance.","Upside down (that’s conductance).","Units can’t be added like that."]],
["elec",2,"How do you measure the current through a resistor with a multimeter?","break the circuit and put the meter in series","put the probes across the resistor in parallel","pull the resistor out and measure it alone","measure the battery and assume the same value","Current must flow through the meter, so it goes in series.",["Across = voltage (and can blow the fuse in amps mode).","That measures resistance.","Battery voltage isn’t the current."]],
["elec",2,"How do you measure the voltage across a resistor?","touch the probes to both ends of it (parallel)","break the circuit and insert the meter in series","connect one probe to it and leave the other free","move the red lead to the 10 A jack first","Voltage is a difference between two points, so measure across the part.",["Series is for current.","Needs two points.","The A jack is for current."]],
["elec",2,"An ideal ammeter should have what resistance?","nearly zero","extremely high","equal to the load","exactly 1 kΩ","In series, any meter resistance would reduce the current it’s measuring.",["That’s a voltmeter.","Would change the circuit.","No fixed value."]],
["elec",2,"An ideal voltmeter should have what resistance?","extremely high","nearly zero","equal to the load","exactly 1 Ω","In parallel, a high resistance draws almost no current, so the circuit isn’t disturbed.",["That would short the part.","Would draw half the current.","Way too low."]],
["elec",2,"What happens if you connect a multimeter set to measure amps in parallel across a powered resistor?","it acts like a short and can blow the meter’s fuse","it measures the resistor’s voltage correctly","it measures the resistor’s current correctly","nothing happens because the meter is protected","An ammeter is nearly 0 Ω, so in parallel it shorts the part.",["It’s on the amps setting.","Current must go through it in series.","The fuse is the protection, and it blows."]],
["elec",2,"What must be true when you measure a resistor with an ohmmeter?","the circuit is unpowered, with the part pulled out","the circuit is switched on at full supply voltage","the meter is wired in series with the power supply","the red lead is plugged into the 10 A current jack","The ohmmeter sends its own small current; outside voltage ruins the reading.",["Live voltage gives a wrong reading.","That’s an ammeter hookup.","Wrong jack."]],
["elec",2,"When you switch a DMM from volts to amps, what else do you usually change?","move the red lead to the A or mA jack","swap the red and black leads","move the black lead to the V jack","nothing else needs to change","Most DMMs have a separate fused jack for current.",["Polarity only flips the sign.","Black stays in COM.","The jack must change."]],
// ---------- series & parallel ----------
["res",3,"What is the equivalent resistance of resistors in series?","R1 + R2 + R3 + …","1 / (1/R1 + 1/R2 + …)","R1 · R2 · R3 · …","the average of the resistors","Series resistances simply add.",["That’s parallel.","Multiplying doesn’t give ohms.","Average isn’t a rule."]],
["res",3,"Two equal resistors R are connected in parallel. What is R<sub>eq</sub>?","R / 2","2R","R","R²","Two equal paths = half the resistance: R·R/(R+R) = R/2.",["That’s series.","Adding a path always lowers resistance.","Wrong units."]],
["res",3,"The equivalent resistance of a parallel group is always…","smaller than the smallest resistor","larger than the largest resistor","between the smallest and largest","equal to the average resistor","Every extra path lets more current through, so R<sub>eq</sub> drops below the smallest.",["That’s series.","Below the smallest, not between.","Not an average."]],
["res",3,"In a series circuit, what is the same for every resistor?","the current","the voltage","the power","the resistance","There is only one path, so the same current goes through each part.",["Voltage splits in series.","Power depends on R.","Resistors can differ."]],
["res",3,"In a parallel circuit, what is the same for every branch?","the voltage","the current","the power","the resistance","All branches connect across the same two nodes, so they share the voltage.",["Currents split in parallel.","Power depends on R.","Branches can differ."]],
["res",3,"In a series circuit, which resistor gets the largest voltage?","the largest resistor","the smallest resistor","the one closest to + terminal","they all get equal voltage","Same current through each, so V = IR is biggest where R is biggest.",["Smallest R gets the least.","Position doesn’t matter.","Only if they’re equal."]],
["res",3,"In a parallel circuit, which branch carries the most current?","the branch with the smallest resistance","the branch with the largest resistance","the branch closest to the battery","all branches carry equal current","Same voltage, so I = V/R is biggest where R is smallest.",["Biggest R carries the least.","Position doesn’t matter.","Only if they’re equal."]],
["res",3,"You add one more resistor in parallel. What happens to the total current from the source?","it increases","it decreases","it stays the same","it drops to zero","Another path lowers R<sub>eq</sub>, so more total current flows.",["That happens with series.","The new branch adds current.","The other branches still conduct."]],
["res",3,"You add one more resistor in series. What happens to the current?","it decreases","it increases","it stays the same","it doubles","R<sub>eq</sub> goes up, so I = V/R<sub>eq</sub> goes down.",["Series adds resistance.","The total R changed.","Not necessarily doubles; it decreases."]],
["res",3,"What does Kirchhoff’s voltage law (KVL) say?","voltages around any closed loop add to zero","currents into a node add to zero","V = IR for every closed loop","voltage is equal at every point in a loop","The source voltage equals the sum of the drops around the loop.",["That’s KCL.","Ohm’s law is for single parts.","Voltage drops across each part."]],
["res",3,"What does Kirchhoff’s current law (KCL) say?","current into a node equals current out","voltage around a loop adds to zero","current is the same in every branch","current is used up by each resistor","Charge isn’t created or lost at a junction.",["That’s KVL.","Branches can differ.","Current isn’t used up."]],
["res",3,"For a voltage divider (R1 on top, R2 on bottom), the voltage across R2 is…","V<sub>s</sub> · R2 / (R1 + R2)","V<sub>s</sub> · R1 / (R1 + R2)","V<sub>s</sub> · (R1 + R2) / R2","V<sub>s</sub> / (R1 + R2)","Each resistor gets its own share of the total resistance.",["That’s across R1.","Upside down; would exceed V<sub>s</sub>.","That’s the current, not a voltage."]],
// ---------- oscilloscope & RC ----------
["scope",4,"What does an oscilloscope display?","voltage (vertical) versus time (horizontal)","current (vertical) versus voltage (horizontal)","resistance (vertical) versus time (horizontal)","frequency (vertical) versus voltage (horizontal)","A scope plots a voltage over time.",["Scopes measure voltage, not current.","Not resistance.","Frequency is calculated from the wave."]],
["scope",4,"What does the VOLTS/DIV knob set?","the vertical scale","the horizontal scale","the trigger level","the probe’s ground","Volts per grid square vertically.",["That’s TIME/DIV.","Separate knob.","Not a setting."]],
["scope",4,"What does the TIME/DIV knob set?","the horizontal scale","the vertical scale","the signal’s frequency","the trigger level","Time per grid square horizontally.",["That’s VOLTS/DIV.","It changes the view, not the signal.","Separate knob."]],
["scope",4,"What is the scope’s trigger for?","making a repeating waveform hold still","setting the vertical volts-per-division scale","measuring the circuit’s current directly","switching the probe between 1× and 10×","Each sweep starts at the same point on the wave, so it looks stable.",["That’s VOLTS/DIV.","Scopes measure voltage.","Not what it does."]],
["scope",4,"How are frequency and period related?","f = 1 / T","f = T","f = 2T","f = T / 2","A 1 ms period is 1000 cycles per second (1 kHz).",["Different units.","Not doubled.","Not halved."]],
["scope",4,"A waveform goes from −2 V to +3 V. What is its peak-to-peak voltage?","5 V","3 V","1 V","2.5 V","Peak-to-peak = max − min = 3 − (−2) = 5 V.",["That’s just the top.","Added instead of subtracted.","That’s half."]],
["scope",4,"Can a standard oscilloscope measure current directly?","no, view the voltage on a known resistor, then I = V/R","yes, just put the probe in series with the circuit","yes, switch the channel into its amps mode","no, scopes can only show frequency and period","Scope inputs measure voltage; a known resistor converts current into voltage.",["The probe measures voltage.","There is no amps mode on a basic scope.","They show voltage waveforms."]],
["scope",4,"Where should the scope probe’s ground clip connect?","circuit ground","the signal you want to see","the +5 V supply","nothing; leave it floating","The clip is the reference (0 V) for the measurement.",["The tip goes there.","Would short the supply through the scope’s ground.","Gives a noisy, floating reading."]],
["scope",5,"What is the time constant of an RC circuit?","τ = R · C","τ = R / C","τ = C / R","τ = 1 / (R · C)","τ = RC, in seconds.",["Not a ratio.","Not a ratio.","That’s a rate, in 1/s."]],
["scope",5,"A capacitor charges from 0 V through a resistor. After one time constant it is at about…","63% of the supply","37% of the supply","50% of the supply","100% of the supply","1 − e⁻¹ ≈ 0.632.",["37% is what’s left when discharging.","50% happens at about 0.69τ.","Full takes about 5τ."]],
["scope",5,"About how long does a capacitor take to be considered fully charged?","5τ","1τ","2τ","0.5τ","After 5τ it’s at ~99.3%.",["Only 63%.","Only 86%.","Only 39%."]],
["scope",5,"A capacitor discharges through a resistor. After one time constant, its voltage is about…","37% of the start","63% of the start","0 V","50% of the start","e⁻¹ ≈ 0.368.",["That’s the charging value.","Takes ~5τ to be near 0.","That’s at 0.69τ."]],
["scope",5,"What are the units of R × C?","seconds","farads","ohms","hertz","Ω × F = s.",["Farads are C alone.","Ohms are R alone.","Hertz is 1/s."]],
["scope",5,"Which change makes an RC circuit charge twice as slowly?","double R","halve R","double the supply voltage","halve C","τ = RC; doubling R doubles τ.",["That makes it faster.","Voltage doesn’t change τ.","That makes it faster."]],
["scope",5,"What is 1 kΩ × 1 µF?","1 ms","1 s","1 µs","1 ns","10³ × 10⁻⁶ = 10⁻³ s.",["Off by 1000.","Off by 1000.","Off by 10⁶."]],
// ---------- LEDs ----------
["led",6,"What does LED stand for?","light-emitting diode","light-energy detector","low-energy diode","linear electronic driver","An LED is a diode that gives off light when forward biased.",["It emits light, it doesn’t detect.","Not the name.","Not the name."]],
["led",6,"Why put a resistor in series with an LED?","to limit the current so the LED isn’t destroyed","to raise the LED’s forward voltage above the supply","to change AC from the supply into steady DC","to let the LED change its color with brightness","Without it the current would be limited only by tiny resistances and burn out the LED.",["V<sub>f</sub> is set by the LED.","That would need a rectifier.","Color comes from the LED material."]],
["led",6,"Which LED lead is the anode?","the longer leg (toward +)","the shorter leg (toward +)","the leg by the flat edge","it doesn’t matter","Anode = long leg = +. Cathode = short leg, flat edge = −.",["Short leg is the cathode.","Flat edge marks the cathode.","Diodes conduct only one way."]],
["led",6,"What happens if an LED is put in backwards?","it blocks current and stays off","it still glows, but much dimmer","it glows in a different color","it shorts out the power supply","A diode only conducts from anode to cathode.",["No current flows at all.","Color doesn’t change.","Reverse-biased diodes block."]],
["led",6,"About what is the forward voltage of a typical red LED?","about 2 V","about 0.2 V","about 5 V","about 12 V","Red ≈ 1.8–2.2 V; blue/white ≈ 3 V.",["Too low; that’s nearer a Schottky diode.","That’s the whole supply.","Far too high."]],
["led",6,"Which formula gives the current in an LED + resistor circuit?","I = (V<sub>s</sub> − V<sub>f</sub>) / R","I = V<sub>s</sub> / R","I = (V<sub>s</sub> + V<sub>f</sub>) / R","I = V<sub>f</sub> / R","The resistor sees what’s left after the LED’s drop.",["Ignores the LED’s drop.","The drops subtract.","V<sub>f</sub> is across the LED, not R."]],
["led",6,"A 5 V supply drives an LED (V<sub>f</sub> = 2 V) through a resistor. What is the voltage across the resistor?","3 V","5 V","2 V","7 V","KVL: 5 − 2 = 3 V.",["The LED takes 2 V.","That’s across the LED.","Drops subtract."]],
["led",6,"What is a typical safe current for a small indicator LED?","about 10–20 mA","about 2 A","about 1 µA","about 500 mA","Small LEDs are rated around 20 mA.",["Would destroy it.","Too small to see much.","Way too much."]],
// ---------- transistors & CMOS ----------
["cmos",7,"An NMOS transistor conducts (switch closed) when its gate is…","HIGH (1)","LOW (0)","floating","either 1 or 0","NMOS: gate 1 = on.",["That’s PMOS.","Undefined.","Only one turns it on."]],
["cmos",7,"A PMOS transistor (bubble on the gate) conducts when its gate is…","LOW (0)","HIGH (1)","floating","either 1 or 0","PMOS: gate 0 = on.",["That’s NMOS.","Undefined.","Only one turns it on."]],
["cmos",7,"In a CMOS gate, the pull-up network is made of…","PMOS transistors connected to VDD","NMOS transistors connected to VDD","PMOS transistors connected to GND","resistors connected to VDD","PMOS pull up to VDD; NMOS pull down to GND.",["NMOS are the pull-down.","Pull-up goes to VDD.","That’s resistor-load logic, not CMOS."]],
["cmos",7,"NMOS in series in the pull-down, PMOS in parallel in the pull-up. Which gate is it?","NAND","NOR","AND","OR","Output goes low only when every series NMOS is on (all inputs 1).",["NOR has parallel NMOS.","One CMOS stage inverts; AND needs an extra inverter.","OR also needs an extra inverter."]],
["cmos",7,"NMOS in parallel in the pull-down, PMOS in series in the pull-up. Which gate is it?","NOR","NAND","AND","OR","Any input 1 turns on an NMOS and pulls the output low.",["NAND has series NMOS.","Needs an inverter.","Needs an inverter."]],
["cmos",7,"How many transistors are in a CMOS inverter?","2","1","4","6","One PMOS and one NMOS.",["Needs both pull-up and pull-down.","That’s a 2-input NAND/NOR.","That’s a 2-input AND/OR."]],
["cmos",7,"How many transistors are in a 2-input CMOS NAND?","4","2","6","8","2 PMOS (parallel) + 2 NMOS (series).",["That’s an inverter.","That’s AND (NAND + inverter).","Too many."]],
["cmos",7,"How many transistors are in a 2-input CMOS AND gate?","6","4","2","8","NAND (4) + inverter (2).",["That’s the NAND alone.","That’s an inverter.","Too many."]],
["cmos",7,"How many transistors are in a 3-input CMOS NOR?","6","3","8","4","2 per input: 3 PMOS + 3 NMOS.",["Needs PMOS and NMOS for each input.","That’s a 3-input OR (NOR + inverter).","That’s a 2-input NOR."]],
["cmos",7,"Why is a CMOS AND gate built as a NAND followed by an inverter?","one CMOS stage is naturally inverting","AND gates need resistors to work","NMOS can’t be connected in series","it uses fewer transistors overall","NMOS pull low and PMOS pull high, so a single stage gives NAND/NOR/NOT.",["CMOS doesn’t need resistors.","They are in series in a NAND.","It uses more (6 vs 4)."]],
["cmos",7,"Why are NAND and NOR called universal gates?","any logic circuit can be built from just one type","they are the fastest gates found on any chip","they can be built without any transistors","they work with both AC and DC signals equally","NOT, AND and OR can all be built from NANDs alone (or NORs alone).",["Not the meaning.","They use transistors.","Not related."]],
["cmos",7,"A resistor connects VDD to the output, and one NMOS connects the output to GND. The input is 1. What is the output?","0 (LOW)","1 (HIGH)","floating","exactly VDD/2","The NMOS turns on and pulls the output to GND. This is a resistor-load inverter.",["That’s when the input is 0.","The resistor holds it high when the NMOS is off.","The NMOS is much stronger than the resistor."]],
["cmos",8,"Which change makes a CMOS inverter switch faster?","making the transistors wider (larger W/L)","adding more load capacitance to the output","making the transistor channels longer","lowering the supply voltage","Wider transistors drive more current, so the load charges faster.",["More capacitance = slower.","Longer channel = less current.","Lower VDD = less current."]],
["cmos",8,"Why does a larger load capacitance slow an inverter down?","more charge must move to change the output","it raises the transistors’ threshold voltage","it lowers the supply voltage","it reverses the output logic","Charging C takes time: roughly C·ΔV/I.",["Thresholds don’t change.","Supply is unchanged.","Logic is unchanged."]],
["cmos",8,"Why are PMOS transistors often made about twice as wide as NMOS?","holes move slower than electrons, so PMOS are weaker","PMOS transistors have to carry twice the voltage","the extra width turns the inverter into a buffer","NMOS transistors would overheat if they were wider","Wider PMOS balance the rise and fall times.",["Same VDD.","Still an inverter.","Not the reason."]],
["cmos",8,"An inverter drives more gate inputs (higher fan-out). What happens?","it gets slower","it gets faster","its output inverts again","nothing changes","Each input adds capacitance to the load.",["More load = slower.","Logic is unchanged.","Load changes speed."]],
["cmos",8,"Propagation delay is measured between…","the 50% point on the input and the 50% point on the output","the 10% and 90% points on the output","the 0% point on the input and the 100% point on the output","the start of the simulation and the first output edge","t<sub>p</sub> = 50% in → 50% out.",["That’s rise time.","Not the standard points.","Not a delay between signals."]],
["cmos",8,"Rise time is usually measured…","from 10% to 90% of the output swing","from 50% of input to 50% of output","from 0% to 100% of the output swing","from 90% to 10% of the output swing","t<sub>r</sub> = 10% → 90% on the rising output.",["That’s propagation delay.","Ends are hard to find exactly.","That’s fall time."]],
["cmos",8,"What does t<sub>pHL</sub> mean?","delay when the output goes HIGH→LOW","delay when the input goes HIGH→LOW","time the output stays HIGH","time the output stays LOW","t<sub>pHL</sub> names the output’s transition. For an inverter the input is rising.",["Named for the output.","It’s a delay, not a width.","It’s a delay, not a width."]],
// ---------- SPICE ----------
["spice",9,"In a .meas statement, what does TRAN mean?","measure during a transient (time) simulation","measure the width of each transistor","measure the AC frequency response curve","measure the turns ratio of a transformer",".tran runs a time-domain simulation; .meas TRAN measures its results.",["Not a transistor setting.","That’s .meas AC.","Not related."]],
["spice",9,"In a .meas statement, what do TRIG and TARG do?","TRIG starts the timer and TARG stops it","TARG starts the timer and TRIG stops it","TRIG sets the voltage and TARG the current","both just name the nodes to plot","The result is the time from the TRIG event to the TARG event.",["Reversed.","They’re events in time.","They define the measurement."]],
["spice",9,"In <code>TRIG V(in) VAL=2.5 RISE=1</code>, what does RISE=1 mean?","the first time V(in) crosses 2.5 V going up","V(in) must rise by 1 V before it counts","the whole measurement is repeated once","the simulator waits 1 ns before measuring","RISE=n = the nth upward crossing of VAL.",["VAL is the level.","Not a repeat count.","Not a delay."]],
["spice",9,"Where does LTspice show the results of .meas statements?","the SPICE Error Log (View → SPICE Error Log)","printed on the schematic next to the part","in the title of the waveform window","in a pop-up after every run","Results are written to the .log file.",["Not on the schematic.","Not there.","No pop-up."]],
["spice",9,"With VDD = 5 V, which VAL levels measure the rise time of V(out)?","0.5 V then 4.5 V","2.5 V then 2.5 V","0 V then 5 V","4.5 V then 0.5 V","10% and 90% of 5 V.",["50% points are for delay.","Ends are too hard to find.","That order is fall time."]],
["spice",9,"Which pair measures an inverter’s t<sub>pLH</sub>?","TRIG V(in) … FALL=1, TARG V(out) … RISE=1","TRIG V(in) … RISE=1, TARG V(out) … RISE=1","TRIG V(out) … RISE=1, TARG V(in) … FALL=1","TRIG V(in) … FALL=1, TARG V(out) … FALL=1","Output goes low→high, which happens when the input falls.",["An inverter’s output can’t rise when the input rises.","Reversed TRIG/TARG.","Output must rise for LH."]],
// ---------- Arduino ----------
["ard",10,"Which two functions does every Arduino sketch need?","setup() and loop()","main() and run()","start() and repeat()","init() and update()","setup() runs once; loop() repeats forever.",["Arduino hides main().","Not Arduino names.","Not Arduino names."]],
["ard",10,"When does setup() run?","once, at power-up or reset","every time loop() finishes","only when you call it","once every second","Use it for pinMode and Serial.begin.",["That’s loop().","It runs automatically.","No timer."]],
["ard",10,"What does <code>pinMode(13, OUTPUT);</code> do?","sets pin 13 up to drive a signal out","turns pin 13 on at 5 V right away","reads the current value on pin 13","sets the LED brightness on pin 13","It only configures the pin; digitalWrite sets its level.",["digitalWrite does that.","That’s digitalRead.","analogWrite does PWM."]],
["ard",10,"On an Arduino Uno, what voltage does <code>digitalWrite(13, HIGH);</code> put on pin 13?","5 V","0 V","2.5 V","1 V","HIGH = 5 V on an Uno (3.3 V boards exist).",["That’s LOW.","Digital is all-or-nothing.","Not a logic level here."]],
["ard",10,"How long does <code>delay(500);</code> pause?","0.5 seconds","500 seconds","500 microseconds","5 seconds","delay() uses milliseconds.",["Not seconds.","That’s delayMicroseconds().","Off by 10."]],
["ard",10,"What range does <code>analogRead(A0)</code> return on an Uno?","0 to 1023","0 to 255","0 to 5","0 to 100","10-bit ADC: 2¹⁰ = 1024 levels.",["That’s analogWrite.","It returns a number, not volts.","Not a percentage."]],
["ard",10,"What range does <code>analogWrite(pin, value)</code> accept?","0 to 255","0 to 1023","0 to 5","0 to 100","8-bit PWM duty cycle.",["That’s analogRead.","Not volts.","Not a percentage."]],
["ard",10,"What does <code>Serial.begin(9600);</code> do?","starts serial communication at 9600 baud","prints the number 9600 to the monitor","waits 9600 milliseconds before going on","sets the serial pin to output 9600 mV","Put it in setup() before using Serial.print.",["That’s Serial.println(9600).","That’s delay(9600).","9600 is the baud rate, not a voltage."]],
["ard",10,"Which line correctly declares an integer variable?","int ledPin = 13;","integer ledPin = 13;","int ledPin == 13;","ledPin int = 13;","Type, name, =, value, semicolon.",["The type is int.","== compares; = assigns.","Type goes first."]],
["ard",10,"Which loop runs exactly 5 times?","for (int i = 0; i &lt; 5; i++)","for (int i = 0; i &lt;= 5; i++)","for (int i = 1; i &lt; 5; i++)","for (int i = 0; i &gt; 5; i++)","i = 0,1,2,3,4.",["Runs 6 times (0–5).","Runs 4 times (1–4).","Runs 0 times."]],
["ard",10,"What is wrong with <code>if (x = 5)</code>?","= assigns; comparing needs ==","nothing, it compares x with 5","if statements can’t use numbers","it needs a semicolon after the )","x = 5 sets x to 5 and is always true.",["It assigns.","They can.","A ; there would end the if."]],
["ard",10,"What do Arduino statements end with?","a semicolon ;","a period .","a colon :","nothing","Missing ; is the most common compile error.",["Not C++ syntax.","Not C++ syntax.","Required."]],
["ard",10,"What does <code>digitalRead(7)</code> return?","HIGH or LOW","a number from 0 to 1023","a voltage like 3.7","the pin’s mode","Digital = 1 or 0.",["That’s analogRead.","Returns a logic level.","Not that."]],
// ---------- number systems ----------
["num",11,"What is hex F in decimal?","15","16","14","10","A=10 … F=15.",["16 is hex 10.","That’s E.","That’s A."]],
["num",11,"How many bits does one hex digit stand for?","4","8","2","16","16 = 2⁴.",["Two hex digits.","That’s base 4.","Too many."]],
["num",11,"What is the largest unsigned value that fits in 8 bits?","255","256","128","127","2⁸ − 1 = 255 (11111111).",["256 values, but starting at 0.","That’s just the top bit.","That’s 7 bits."]],
["num",11,"With a 4-function calculator, how do you convert decimal to binary by division?","divide by 2 repeatedly; read remainders bottom to top","divide by 2 repeatedly; read remainders top to bottom","divide by 10 repeatedly; read remainders bottom to top","multiply by 2 repeatedly; read the answers top to bottom","The first remainder is the least significant bit, so read upward.",["That gives the bits reversed.","That gives decimal digits.","That’s for fractions."]],
["num",11,"How do you convert a binary number to hex?","group the bits in fours from the right","group the bits in fours from the left","group the bits in threes from the right","group the bits in eights from the right","Pad the leftmost group with zeros if needed.",["Groups line up with the right end.","Threes are octal.","Eights are bytes."]],
["num",11,"What is hex 10 in decimal?","16","10","2","1","1·16 + 0.",["Hex isn’t decimal.","That’s binary 10.","That’s 1."]],
["num",11,"How many different values can 6 bits represent?","64","63","32","12","2⁶ = 64 (0 to 63).",["That’s the largest value.","That’s 5 bits.","Not 2×6."]],
// ---------- Boolean algebra & DeMorgan ----------
["bool",12,"X + X' = ?","1","0","X","X'","A variable OR its complement is always true.",["That’s XX'.","Not a simplification.","Not a simplification."]],
["bool",12,"X + XY = ?","X","XY","Y","X + Y","Absorption: whenever XY is 1, X is already 1.",["Not absorption.","Y alone isn’t enough.","That’s X'Y + X."]],
["bool",12,"X'Y + X = ?","X + Y","X'Y","Y","XY","Law 11D: XY' + Y = X + Y.",["X itself is missing.","X=1,Y=0 gives 1.","Loses the X'Y cases."]],
["bool",12,"(X + Y)(X + Z) = ?","X + YZ","XY + XZ","X + Y + Z","XYZ","Law 8D.",["That’s X(Y+Z).","Too big.","Too small."]],
["bool",12,"XY + XY' = ?","X","Y","1","XY","X(Y + Y') = X·1 = X.",["Y changes, so it drops out.","Depends on X.","Not a simplification."]],
["bool",12,"What does SOP stand for?","sum of products","sequence of operations","sum of powers","standard output port","ORs of AND terms, like AB + A'C.",["Not a Boolean term.","Not a Boolean term.","Not a Boolean term."]],
["bool",12,"To write the SOP equation from a truth table, you…","write an AND term for each row whose output is 1","write an AND term for each row whose output is 0","OR together all of the input columns","AND together every row of the table","Each 1-row becomes a product; OR them all.",["0 rows are for POS.","Not the method.","Not the method."]],
["bool",12,"In a 3-input truth table, each SOP minterm contains how many variables?","3","1","2","8","A minterm names one row, so it uses every input.",["Too few.","Too few.","That’s the number of rows."]],
["bool",13,"By DeMorgan’s law, (XY)' = ?","X' + Y'","X'Y'","(X + Y)'","X + Y","Break the bar, change AND to OR.",["That’s (X+Y)'.","Same thing as X'Y'.","Missing the complements."]],
["bool",13,"By DeMorgan’s law, (X + Y)' = ?","X'Y'","X' + Y'","XY","X + Y'","Break the bar, change OR to AND.",["That’s (XY)'.","Missing complements.","Only one side complemented."]],
["bool",13,"A NAND gate is equivalent to…","an OR gate with both inputs inverted","an AND gate with both inputs inverted","an OR gate with its output inverted","a NOR gate with both inputs inverted","(AB)' = A' + B'.",["That’s NOR.","That’s NOR.","That’s AND."]],
["bool",13,"A NOR gate is equivalent to…","an AND gate with both inputs inverted","an OR gate with both inputs inverted","an AND gate with its output inverted","a NAND gate with its output inverted","(A+B)' = A'B'.",["That’s NAND.","That’s NAND.","That’s AND."]],
["bool",13,"When you push a bubble from a gate’s output back to its inputs, you must also…","swap AND↔OR and put a bubble on every input","keep the same gate and put bubbles on the inputs","swap AND↔OR and leave the inputs alone","add a second bubble to the output","That’s DeMorgan in picture form.",["Gate type must change.","Inputs must get bubbles.","Removes nothing."]],
["bool",13,"Two inversion bubbles in a row on the same wire…","cancel each other out","make the signal an XOR","double the gate delay but change nothing else","always force the signal to 0","(X')' = X.",["Not XOR.","Logically they cancel.","Not a constant."]],
// ---------- K-maps ----------
["kmap",14,"Why are K-map rows and columns ordered 00, 01, 11, 10?","so neighboring cells differ by one bit (Gray code)","because that is normal binary counting order","so the map matches hex digit order","so the 1s end up in the corners","Gray code makes adjacent cells combine.",["Binary is 00,01,10,11.","Not hex.","Not the reason."]],
["kmap",14,"Which group sizes are allowed in a K-map?","1, 2, 4, 8 or 16 cells","any number of cells","1, 3, 5 or 7 cells","2, 3, 4 or 6 cells","Groups must be powers of 2 in rectangles.",["Must be a power of 2.","Not powers of 2.","3 and 6 aren’t powers of 2."]],
["kmap",14,"How should you draw K-map groups?","as large as possible, using as few as possible","as small as possible, using as many as possible","exactly one group for every 1","only groups of two cells","Bigger groups = fewer letters; fewer groups = fewer terms.",["Gives a longer answer.","That’s just the canonical SOP.","Use bigger ones when possible."]],
["kmap",14,"Can a K-map group wrap around the edge of the map?","yes, opposite edges are adjacent","no, groups must stay inside","only left and right, never top and bottom","only the four corners, never edges","The map is like a donut.",["Edges are adjacent.","Top/bottom wrap too.","Edges wrap too."]],
["kmap",14,"In a 4-variable K-map, a group of 4 cells gives a term with how many variables?","2","4","3","1","Each doubling removes one variable: 4 − 2 = 2.",["That’s a single cell.","That’s a pair.","That’s a group of 8."]],
["kmap",14,"In a 4-variable K-map, a group of 8 cells gives a term with how many variables?","1","2","3","0","8 = 2³ removes three variables.",["That’s a group of 4.","That’s a pair.","That’s all 16 (always 1)."]],
["kmap",14,"Inside a group, which variables stay in the term?","the ones that don’t change across the group","the ones that do change across the group","all four variables, in every group","only the variables that equal 1 there","Variables that change get eliminated.",["Those drop out.","Only for a single cell.","0-valued ones stay too (as !X)."]],
["kmap",14,"Can one 1 be in more than one group?","yes, groups may overlap","no, each 1 is used once","only if it’s on an edge","only in a 3-variable map","Overlap lets groups be bigger.",["Overlap is allowed.","Anywhere.","Any size map."]],
["kmap",14,"Are two diagonal cells in a K-map adjacent?","no","yes","only in the corners","only in a 4-variable map","Diagonals differ by two bits.",["They differ by 2 bits.","Corners are adjacent by wrap, not diagonal.","Never."]],
["kmap",14,"Which answer follows the class K-map answer format?","B + !AC + A!C!D","!AC + B + A!C!D","B + C!A + A!C!D","B+!AC+A!C!D","Fewest letters first, letters alphabetical, one space each side of +.",["Fewest-letter term must come first.","Letters must be alphabetical (!AC).","Needs spaces around +."]]
];

// ===================== RANDOMIZED PROBLEMS =====================
const R_ = n => Math.floor(Math.random() * n);
const pk = a => a[R_(a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R_(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const LET = 'ABCD';
const FG = '#e6ebff', WIRE = '#8f9be0', BODY = '#1a2350';
const PRE = 'style="text-align:left;background:#0d1330;border:1px solid #2a3566;border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.45;overflow-x:auto;margin:0;color:#dfe5ff;white-space:pre"';

// Build an item: correct text + wrongs [{t, why}] (deduped, filled to 4 if needed)
function mk(tag, rq, q, right, wrongs, expl, svg, fill) {
  const seen = new Set([right]), opts = [{t: right, ok: 1}];
  for (const w of wrongs.concat(fill || [])) { if (opts.length >= 4) break; if (w && w.t && !seen.has(w.t)) { seen.add(w.t); opts.push({t: w.t, why: w.why}); } }
  return {tag, rq, q, svg: svg || '', opts: shuf(opts), expl, calc: 1};
}
// SI formatting: 4700 → "4.7 kΩ"
function si(x, u) {
  if (x === 0) return '0 ' + u;
  const P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
  const a = Math.abs(x); let i = P.findIndex(([f]) => a >= f * 0.99995); if (i < 0) i = P.length - 1;
  let v = +(x / P[i][0]).toPrecision(3);
  if (Math.abs(v) >= 1000 && i > 0) { i--; v = +(x / P[i][0]).toPrecision(3); }
  return v + ' ' + P[i][1] + u;
}
const ohm = x => si(x, 'Ω'), amp = x => si(x, 'A'), volt = x => si(x, 'V'), sec = x => si(x, 's'), hz = x => si(x, 'Hz');
const nice = x => +x.toPrecision(3);
// distractor fillers for numbers: off by 10/1000
const scaleFill = (x, f) => [{t: f(x * 1000), why: 'Off by 1000. Check the unit prefixes (k = 10³, m = 10⁻³, µ = 10⁻⁶, n = 10⁻⁹).'}, {t: f(x / 1000), why: 'Off by 1000. Check the unit prefixes.'}, {t: f(x * 10), why: 'Off by a factor of 10.'}, {t: f(x / 10), why: 'Off by a factor of 10.'}];

// ---------- 1. number conversions ----------
const bin = (v, w) => v.toString(2).padStart(w, '0');
const hex = v => v.toString(16).toUpperCase();
const grp = s => s.replace(/\B(?=(\d{4})+(?!\d))/g, ' ');
function genConv() {
  const v = 10 + R_(246), w = 8, b = bin(v, w), h = hex(v).padStart(2, '0'), type = pk(['b2d', 'd2b', 'b2h', 'h2b', 'h2d', 'd2h']);
  const rev = parseInt(b.split('').reverse().join(''), 2), flip = v ^ (1 << (1 + R_(6))), swapN = ((v & 15) << 4) | (v >> 4);
  const weights = b.split('').map((c, i) => c === '1' ? 2 ** (w - 1 - i) : 0).filter(Boolean).join(' + ');
  const hexMeth = `${h} = ${parseInt(h[0], 16)}·16 + ${parseInt(h[1], 16)} = ${v}`;
  const nib = `${b.slice(0, 4)} = ${h[0]}, ${b.slice(4)} = ${h[1]}`;
  const W = {
    rev: 'The bits are in reverse order (read the remainders bottom to top).',
    flip: 'One bit is wrong. Re-add the place values.',
    swap: 'The two hex digits (nibbles) are swapped.',
    plus: 'Off by one.',
    dec: 'Treated the hex digits like decimal digits.'
  };
  const fmt = {b: x => grp(bin(x, w)), d: x => '' + x, h: x => hex(x).padStart(2, '0')};
  const make = (from, to, shown, f) => {
    const q = `Convert ${from} <b>${shown}</b> to ${to}.`;
    const wr = [{t: f(rev), why: W.rev}, {t: f(flip), why: W.flip}, {t: f(swapN), why: W.swap}, {t: f(v + 1), why: W.plus}, {t: f(v - 1), why: W.plus}];
    return [q, f(v), wr];
  };
  let q, right, wr, ex;
  if (type === 'b2d') { [q, right, wr] = make('binary', 'decimal', grp(b), fmt.d); ex = `Add the place values of the 1 bits: ${weights} = <b>${v}</b>.`; }
  if (type === 'd2b') { [q, right, wr] = make('decimal', 'binary', v, fmt.b); ex = `Subtract powers of 2 (or divide by 2 and read remainders bottom-up): ${v} = ${weights} → <b>${grp(b)}</b>.`; }
  if (type === 'b2h') { [q, right, wr] = make('binary', 'hex', grp(b), fmt.h); ex = `Group in fours from the right: ${nib} → <b>${h}</b>.`; }
  if (type === 'h2b') { [q, right, wr] = make('hex', 'binary', h, fmt.b); ex = `Each hex digit becomes 4 bits: ${nib} → <b>${grp(b)}</b>.`; }
  if (type === 'h2d') { [q, right, wr] = make('hex', 'decimal', h, fmt.d); wr.unshift({t: '' + (parseInt(h[0], 16) * 10 + parseInt(h[1], 16)), why: W.dec}); ex = `${hexMeth}. Answer: <b>${v}</b>.`; }
  if (type === 'd2h') { [q, right, wr] = make('decimal', 'hex', v, fmt.h); ex = `${v} ÷ 16 = ${v >> 4} remainder ${v & 15} → digits ${hex(v >> 4)} and ${hex(v & 15)} → <b>${h}</b>.`; }
  return mk('num', 11, '🔢 ' + q, right, shuf(wr), ex);
}

// ---------- 2. resistor networks & circuits ----------
const EV = [100, 150, 220, 330, 470, 680, 1000, 1500, 2200, 3300, 4700, 6800, 10000];
const par = (...r) => 1 / r.reduce((s, x) => s + 1 / x, 0);
function genReq() {
  const t = pk(['s', 'p2', 'p3', 'combo', 'combo']);
  const r = shuf(EV.slice(2, 12)).slice(0, 3), [a, b, c] = r;
  const sum = r.reduce((s, x) => s + x, 0);
  if (t === 's') return mk('res', 3, `🔌 R1 = ${ohm(a)}, R2 = ${ohm(b)} and R3 = ${ohm(c)} are in <b>series</b>. What is R<sub>eq</sub>?`, ohm(sum),
    [{t: ohm(par(a, b, c)), why: 'That’s the parallel formula. Series resistances just add.'}, {t: ohm(sum / 3), why: 'That’s the average.'}, {t: ohm(a + b), why: 'Left out R3.'}],
    `Series: ${ohm(a)} + ${ohm(b)} + ${ohm(c)} = <b>${ohm(sum)}</b>.`);
  if (t === 'p2') { const eq = par(a, b);
    return mk('res', 3, `🔌 R1 = ${ohm(a)} and R2 = ${ohm(b)} are in <b>parallel</b>. What is R<sub>eq</sub>?`, ohm(eq),
      [{t: ohm(a + b), why: 'That’s series. Parallel is always smaller than the smallest resistor.'}, {t: ohm((a + b) / 2), why: 'The average isn’t the parallel value.'}, {t: ohm(a * b / Math.abs(a - b || 1)), why: 'Product over the difference; it should be product over the sum.'}],
      `R1·R2/(R1+R2) = ${a}·${b}/${a + b} = <b>${ohm(eq)}</b> (smaller than ${ohm(Math.min(a, b))}).`, '', scaleFill(eq, ohm)); }
  if (t === 'p3') { const eq = par(a, b, c);
    return mk('res', 3, `🔌 R1 = ${ohm(a)}, R2 = ${ohm(b)} and R3 = ${ohm(c)} are all in <b>parallel</b>. What is R<sub>eq</sub>?`, ohm(eq),
      [{t: ohm(sum), why: 'That’s series.'}, {t: ohm(sum / 3), why: 'That’s the average.'}, {t: ohm(par(a, b)), why: 'Left out R3.'}],
      `1/R<sub>eq</sub> = 1/${a} + 1/${b} + 1/${c} → R<sub>eq</sub> = <b>${ohm(eq)}</b>.`, '', scaleFill(eq, ohm)); }
  const pp = par(b, c), eq = a + pp;
  return mk('res', 3, `🔌 R1 = ${ohm(a)} is in series with the parallel pair R2 = ${ohm(b)} ∥ R3 = ${ohm(c)}. What is R<sub>eq</sub>?`, ohm(eq),
    [{t: ohm(sum), why: 'Treated all three as series.'}, {t: ohm(par(a, b, c)), why: 'Treated all three as parallel.'}, {t: ohm(par(a, b + c)), why: 'Swapped which part is series and which is parallel.'}],
    `R2∥R3 = ${b}·${c}/${b + c} = ${ohm(pp)}; plus R1 → <b>${ohm(eq)}</b>.`, '', scaleFill(eq, ohm));
}
function genCirc() {
  const Vs = pk([3.3, 5, 6, 9, 12]), r = shuf(EV.slice(3, 12)).slice(0, 2), [a, b] = r, t = pk(['sI', 'sV', 'pI', 'pT', 'pV']);
  if (t === 'sI') { const I = Vs / (a + b);
    return mk('res', 3, `🔌 A ${Vs} V source drives R1 = ${ohm(a)} and R2 = ${ohm(b)} in <b>series</b>. What is the current?`, amp(I),
      [{t: amp(Vs / a), why: 'Used only R1. In series the total R is R1 + R2.'}, {t: amp(Vs / par(a, b)), why: 'Used the parallel combination.'}, {t: amp(Vs / b), why: 'Used only R2.'}],
      `I = V/(R1+R2) = ${Vs}/${a + b} = <b>${amp(I)}</b>, the same through both resistors.`, '', scaleFill(I, amp)); }
  if (t === 'sV') { const V2 = Vs * b / (a + b);
    return mk('res', 3, `🔌 A ${Vs} V source drives R1 = ${ohm(a)} and R2 = ${ohm(b)} in <b>series</b>. What is the voltage across R2?`, volt(V2),
      [{t: volt(Vs * a / (a + b)), why: 'That’s the voltage across R1.'}, {t: volt(Vs), why: 'In series the source voltage is shared, not repeated.'}, {t: volt(Vs / 2), why: 'Only splits evenly if R1 = R2.'}],
      `Divider: V<sub>R2</sub> = ${Vs}·${b}/(${a}+${b}) = <b>${volt(V2)}</b>.`); }
  if (t === 'pI') { const I = Vs / a;
    return mk('res', 3, `🔌 A ${Vs} V source is connected to R1 = ${ohm(a)} and R2 = ${ohm(b)} in <b>parallel</b>. What is the current through R1?`, amp(I),
      [{t: amp(Vs / (a + b)), why: 'Treated it as series.'}, {t: amp(Vs / par(a, b)), why: 'That’s the total current, not R1’s branch.'}, {t: amp(Vs / b), why: 'That’s R2’s branch.'}],
      `Each branch gets the full ${Vs} V: I<sub>1</sub> = ${Vs}/${a} = <b>${amp(I)}</b>.`, '', scaleFill(I, amp)); }
  if (t === 'pT') { const I = Vs / a + Vs / b;
    return mk('res', 3, `🔌 A ${Vs} V source is connected to R1 = ${ohm(a)} and R2 = ${ohm(b)} in <b>parallel</b>. What is the total current from the source?`, amp(I),
      [{t: amp(Vs / (a + b)), why: 'Treated it as series.'}, {t: amp(Vs / a), why: 'That’s only R1’s branch.'}, {t: amp(Vs / b), why: 'That’s only R2’s branch.'}],
      `Branch currents add: ${amp(Vs / a)} + ${amp(Vs / b)} = <b>${amp(I)}</b> (same as V/R<sub>eq</sub>).`, '', scaleFill(I, amp)); }
  return mk('res', 3, `🔌 A ${Vs} V source is connected to R1 = ${ohm(a)} and R2 = ${ohm(b)} in <b>parallel</b>. What is the voltage across R2?`, volt(Vs),
    [{t: volt(Vs * b / (a + b)), why: 'That’s the series divider. Parallel branches all get the full voltage.'}, {t: volt(Vs / 2), why: 'Voltage doesn’t split in parallel.'}, {t: volt(Vs * a / (a + b)), why: 'Divider formula doesn’t apply to parallel.'}],
    `Parallel branches share the same voltage: <b>${volt(Vs)}</b>.`);
}
function genCharge() {
  const t = pk(['I', 'Q', 'n']);
  if (t === 'I') { const Q = pk([2, 3, 6, 12, 15, 30, 0.5]), s = pk([2, 4, 5, 10, 60]), I = Q / s;
    return mk('elec', 1, `⚡ ${Q} C of charge flows past a point in ${s} s. What is the current?`, amp(I),
      [{t: amp(Q * s), why: 'Multiplied; current is Q divided by t.'}, {t: amp(s / Q), why: 'Upside down: I = Q/t.'}, {t: amp(I * 2), why: 'Arithmetic slip.'}], `I = Q/t = ${Q}/${s} = <b>${amp(I)}</b>.`, '', scaleFill(I, amp)); }
  if (t === 'Q') { const I = pk([0.02, 0.5, 2, 1.5, 0.25]), s = pk([3, 10, 20, 60]), Q = I * s;
    return mk('elec', 1, `⚡ A current of ${amp(I)} flows for ${s} s. How much charge passes?`, si(Q, 'C'),
      [{t: si(I / s, 'C'), why: 'Divided; Q = I·t.'}, {t: si(s / I, 'C'), why: 'Q = I·t.'}, {t: si(Q * 60, 'C'), why: 'Time is already in seconds.'}], `Q = I·t = ${I}·${s} = <b>${si(Q, 'C')}</b>.`, '', scaleFill(Q, x => si(x, 'C'))); }
  const Q = pk([1, 2, 0.5, 3.2]), n = Q / 1.6e-19, e = x => { const p = Math.floor(Math.log10(x)); return `${+(x / 10 ** p).toPrecision(3)} × 10^${p}`; };
  return mk('elec', 1, `⚡ About how many electrons make up ${Q} C of charge? (e = 1.6 × 10⁻¹⁹ C)`, e(n),
    [{t: e(Q * 1.6e-19), why: 'Multiplied; divide the charge by the charge per electron.'}, {t: e(n * 10), why: 'Exponent is off by one.'}, {t: e(n / 10), why: 'Exponent is off by one.'}], `n = Q/e = ${Q}/(1.6×10⁻¹⁹) = <b>${e(n)}</b> electrons.`);
}

// ---------- 3. RC time constant ----------
function genRC() {
  const R = pk([1e3, 2.2e3, 4.7e3, 10e3, 22e3, 47e3, 100e3, 1e6]), C = pk([1e-9, 10e-9, 100e-9, 0.47e-6, 1e-6, 10e-6, 100e-6]), tau = R * C, t = pk(['tau', 'tau', 'five', 'v63', 'v37']);
  const Vs = pk([5, 9, 10, 12]);
  const hdr = `⏱️ R = ${ohm(R)}, C = ${si(C, 'F')}.`;
  if (t === 'tau') return mk('scope', 5, `${hdr} What is the time constant τ?`, sec(tau),
    [{t: sec(R / C), why: 'τ = R × C, not R ÷ C.'}, {t: sec(5 * tau), why: 'That’s 5τ (fully charged).'}, ...scaleFill(tau, sec)], `τ = RC = ${ohm(R)} × ${si(C, 'F')} = <b>${sec(tau)}</b>.`);
  if (t === 'five') return mk('scope', 5, `${hdr} About how long until the capacitor is essentially fully charged?`, sec(5 * tau),
    [{t: sec(tau), why: 'After 1τ it’s only at 63%.'}, {t: sec(2 * tau), why: 'After 2τ it’s only at 86%.'}, {t: sec(5 * tau * 1000), why: 'Prefix error (off by 1000).'}, {t: sec(5 * tau / 1000), why: 'Prefix error (off by 1000).'}],
    `τ = ${sec(tau)}; full ≈ 5τ = <b>${sec(5 * tau)}</b>.`);
  if (t === 'v63') return mk('scope', 5, `${hdr} It charges from 0 V toward ${Vs} V. What is the capacitor voltage after ${sec(tau)}?`, volt(nice(Vs * 0.632)),
    [{t: volt(nice(Vs * 0.368)), why: '37% is the discharging value.'}, {t: volt(Vs / 2), why: '50% happens at about 0.69τ.'}, {t: volt(Vs), why: 'Full charge takes about 5τ.'}],
    `${sec(tau)} is exactly one τ (RC), so V ≈ 63% × ${Vs} = <b>${volt(nice(Vs * 0.632))}</b>.`);
  return mk('scope', 5, `${hdr} It starts at ${Vs} V and discharges through R. What is the capacitor voltage after ${sec(tau)}?`, volt(nice(Vs * 0.368)),
    [{t: volt(nice(Vs * 0.632)), why: '63% is the charging value.'}, {t: volt(Vs / 2), why: '50% happens at about 0.69τ.'}, {t: '0 V', why: 'It takes about 5τ to empty.'}],
    `${sec(tau)} is one τ, so V ≈ 37% × ${Vs} = <b>${volt(nice(Vs * 0.368))}</b>.`);
}

// ---------- 4. LED circuits ----------
function genLED() {
  const led = pk([['red', 2], ['red', 1.8], ['green', 2.2], ['blue', 3.2], ['white', 3]]), Vf = led[1], t = pk(['I', 'I', 'R', 'VR']);
  let Vs = pk([5, 5, 9, 3.3, 12]); if (Vs - Vf < 1) Vs = 5;
  const R = pk([150, 220, 330, 470, 680, 1000]), I = (Vs - Vf) / R;
  const hdr = `💡 A ${Vs} V supply drives a ${led[0]} LED (V<sub>f</sub> = ${Vf} V) through a series resistor`;
  if (t === 'I') return mk('led', 6, `${hdr} R = ${ohm(R)}. What is the LED current?`, amp(I),
    [{t: amp(Vs / R), why: 'Ignored the LED’s forward drop. Use (V<sub>s</sub> − V<sub>f</sub>)/R.'}, {t: amp(Vf / R), why: 'V<sub>f</sub> is across the LED, not the resistor.'}, {t: amp((Vs + Vf) / R), why: 'The drops subtract, not add.'}],
    `I = (${Vs} − ${Vf}) / ${R} = <b>${amp(I)}</b>.`, '', scaleFill(I, amp));
  if (t === 'R') { const It = pk([0.01, 0.015, 0.02]), Rn = (Vs - Vf) / It;
    return mk('led', 6, `${hdr}. What resistor gives ${amp(It)}?`, ohm(Rn),
      [{t: ohm(Vs / It), why: 'Ignored the LED’s forward drop.'}, {t: ohm(Vf / It), why: 'Used the LED voltage instead of the resistor’s.'}, {t: ohm((Vs - Vf) * It), why: 'R = V/I, not V·I.'}],
      `R = (${Vs} − ${Vf}) / ${It} = <b>${ohm(Rn)}</b>.`, '', scaleFill(Rn, ohm)); }
  return mk('led', 6, `${hdr} R = ${ohm(R)}. The LED is lit. What is the voltage across the resistor?`, volt(nice(Vs - Vf)),
    [{t: volt(Vf), why: 'That’s across the LED.'}, {t: volt(Vs), why: 'The LED takes V<sub>f</sub> of it.'}, {t: volt(nice(Vs + Vf)), why: 'Drops can’t be more than the supply.'}],
    `KVL: ${Vs} − ${Vf} = <b>${volt(nice(Vs - Vf))}</b>.`);
}

// ---------- 5. oscilloscope ----------
function scopeSVG(per, amp, sq, off) {
  const W = 200, H = 160, d = 20; let s = `<svg width="260" viewBox="-4 -4 ${W + 8} ${H + 8}" style="max-width:100%"><rect x="0" y="0" width="${W}" height="${H}" rx="4" fill="#06140e" stroke="#2c5446"/>`;
  for (let i = 1; i < 10; i++) s += `<line x1="${i * d}" y1="0" x2="${i * d}" y2="${H}" stroke="#1d3a2e" stroke-width="${i === 5 ? 1.4 : .8}"/>`;
  for (let i = 1; i < 8; i++) s += `<line x1="0" y1="${i * d}" x2="${W}" y2="${i * d}" stroke="#1d3a2e" stroke-width="${i === 4 ? 1.4 : .8}"/>`;
  const y0 = H / 2 - off * d; let p = '';
  if (sq) { for (let x = 0; x < W; x += per * d) { const h = x + per * d / 2;
      p += `${x ? 'L' : 'M'}${x} ${y0 - amp * d} L${Math.min(h, W)} ${y0 - amp * d}` + (h < W ? ` L${h} ${y0 + amp * d} L${Math.min(x + per * d, W)} ${y0 + amp * d}` : ''); } }
  else for (let x = 0; x <= W; x += 2) p += `${x ? 'L' : 'M'}${x} ${(y0 - amp * d * Math.sin(2 * Math.PI * x / (per * d))).toFixed(1)}`;
  return s + `<path d="${p}" fill="none" stroke="#39ff88" stroke-width="2"/></svg>`;
}
function genScope() {
  const per = pk([2, 4, 5]), a = pk([1, 1.5, 2, 3]), sq = Math.random() < .5, tdiv = pk([10e-6, 50e-6, 0.1e-3, 0.2e-3, 0.5e-3, 1e-3, 2e-3]), vdiv = pk([0.5, 1, 2, 5]), t = pk(['f', 'T', 'pp', 'amp']);
  const T = per * tdiv, f = 1 / T, Vpp = 2 * a * vdiv;
  const q = `📟 TIME/DIV = ${sec(tdiv)}, VOLTS/DIV = ${volt(vdiv)}. `;
  const svg = scopeSVG(per, a, sq, 0), how = `One cycle = ${per} div × ${sec(tdiv)} = ${sec(T)}`;
  if (t === 'f') return mk('scope', 4, q + 'What is the frequency of the signal?', hz(f),
    [{t: hz(1 / tdiv), why: 'Used one division instead of one full period.'}, {t: hz(1 / (T / 2)), why: 'Used half a cycle as the period.'}, ...scaleFill(f, hz)], `${how}; f = 1/T = <b>${hz(f)}</b>.`, svg);
  if (t === 'T') return mk('scope', 4, q + 'What is the period of the signal?', sec(T),
    [{t: sec(tdiv), why: 'That’s one division, not one cycle.'}, {t: sec(T / 2), why: 'That’s only half a cycle.'}, {t: sec(T * 2), why: 'That’s two cycles.'}, ...scaleFill(T, sec)], `${how} = <b>${sec(T)}</b>.`, svg);
  if (t === 'pp') return mk('scope', 4, q + 'What is the peak-to-peak voltage?', volt(Vpp),
    [{t: volt(Vpp / 2), why: 'That’s the amplitude (center to peak).'}, {t: volt(2 * a), why: 'Counted divisions but forgot to multiply by VOLTS/DIV.'}, {t: volt(Vpp * 2), why: 'Counted the height twice.'}], `${2 * a} div × ${volt(vdiv)}/div = <b>${volt(Vpp)}</b>.`, svg,
    [{t: volt((2 * a + 1) * vdiv), why: 'Miscounted the divisions from top to bottom.'}, {t: volt((2 * a - 1) * vdiv), why: 'Miscounted the divisions from top to bottom.'}]);
  return mk('scope', 4, q + 'What is the amplitude (center to peak)?', volt(a * vdiv),
    [{t: volt(Vpp), why: 'That’s peak-to-peak.'}, {t: volt(a), why: 'Forgot to multiply by VOLTS/DIV.'}, {t: volt(a * vdiv / 2), why: 'Halved twice.'}], `${a} div × ${volt(vdiv)}/div = <b>${volt(a * vdiv)}</b>.`, svg,
    [{t: volt((a + 1) * vdiv), why: 'Miscounted the divisions from the center line.'}, {t: volt((a + .5) * vdiv), why: 'Miscounted the divisions from the center line.'}]);
}

// ---------- Boolean engine: truth tables, ASTs, minimal SOP ----------
const bitOf = (m, i, n) => (m >> (n - 1 - i)) & 1;
const V = i => ({t: 'v', i}), NOT = a => ({t: 'n', a}), AND = (...c) => ({t: '&', c}), OR = (...c) => ({t: '|', c});
function ev(x, m, n) {
  if (x.t === 'v') return bitOf(m, x.i, n);
  if (x.t === 'n') return 1 - ev(x.a, m, n);
  if (x.t === '&') return x.c.every(c => ev(c, m, n)) ? 1 : 0;
  return x.c.some(c => ev(c, m, n)) ? 1 : 0;
}
const tt = (x, n) => Array.from({length: 1 << n}, (_, m) => ev(x, m, n));
const same = (f, g) => f.every((v, i) => v === g[i]);
function pr(x, L) { // prime notation, e.g. (A + B')C
  if (x.t === 'v') return L[x.i];
  if (x.t === 'n') return x.a.t === 'v' ? L[x.a.i] + "'" : '(' + pr(x.a, L) + ")'";
  if (x.t === '&') return x.c.map(c => c.t === '|' ? '(' + pr(c, L) + ')' : pr(c, L)).join('');
  return x.c.map(c => pr(c, L)).join(' + ');
}
function pushNot(x, neg) {
  if (x.t === 'v') return neg ? NOT(x) : x;
  if (x.t === 'n') return pushNot(x.a, !neg);
  const c = x.c.map(k => pushNot(k, neg));
  return (x.t === '&') !== neg ? AND(...c) : OR(...c);
}
const pop = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
function primes(ones, n) {
  const N = 1 << n, on = new Set(ones), cubes = [];
  for (let mask = 0; mask < N; mask++) for (let val = 0; val < N; val++) {
    if (val & ~mask) continue;
    const ms = []; for (let m = 0; m < N; m++) if ((m & mask) === val) ms.push(m);
    if (ms.every(m => on.has(m))) cubes.push({mask, val, ms});
  }
  return cubes.filter(c => !cubes.some(d => d.ms.length > c.ms.length && c.ms.every(m => d.ms.includes(m))));
}
function minSOP(f, n) { // all minimal covers (fewest terms, then fewest letters)
  const ones = f.map((v, m) => v ? m : -1).filter(m => m >= 0);
  if (!ones.length) return [[]];
  if (ones.length === f.length) return [[{mask: 0, val: 0}]];
  const P = primes(ones, n);
  for (let k = 1; k <= P.length; k++) {
    let sols = [], best = 1e9;
    const rec = (start, pickd) => {
      if (pickd.length === k) {
        const cov = new Set(); pickd.forEach(i => P[i].ms.forEach(m => cov.add(m)));
        if (ones.every(m => cov.has(m))) { const lit = pickd.reduce((s, i) => s + pop(P[i].mask), 0);
          if (lit < best) { best = lit; sols = []; } if (lit === best) sols.push(pickd.map(i => ({mask: P[i].mask, val: P[i].val}))); }
        return; }
      for (let i = start; i < P.length; i++) rec(i + 1, pickd.concat(i));
    };
    rec(0, []);
    if (sols.length) return sols;
  }
}
const cubesTT = (cs, n) => Array.from({length: 1 << n}, (_, m) => cs.some(c => (m & c.mask) === c.val) ? 1 : 0);
function termStr(c, n, L, st) { let s = '';
  for (let i = 0; i < n; i++) { const b = 1 << (n - 1 - i); if (c.mask & b) s += st === 'bang' ? (c.val & b ? '' : '!') + L[i] : L[i] + (c.val & b ? '' : "'"); }
  return s || '1'; }
function sopStr(cs, n, L, st) {
  if (!cs.length) return st === 'bang' ? '0' : 'always 0';
  if (cs.some(c => !c.mask)) return st === 'bang' ? '1' : 'always 1';
  return cs.map(c => [pop(c.mask), termStr(c, n, L, st)]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).map(x => x[1]).join(' + ');
}
const rowName = (m, n, L) => Array.from({length: n}, (_, i) => `${L[i]}=${bitOf(m, i, n)}`).join(', ');
function counter(f, g, n, L, what = 'the correct answer') {
  const m = f.findIndex((v, i) => v !== g[i]);
  return m < 0 ? '' : `Check ${rowName(m, n, L)}: ${what} gives ${f[m]}, this gives ${g[m]}.`;
}
// wrong-but-plausible SOPs: missing group, wrong NOT, group too big/small
function sopWrongs(f, n, sol, L, st, what) {
  const by = {};
  const add = (cs, kind, why) => { const g = cubesTT(cs, n); if (same(g, f)) return; (by[kind] = by[kind] || []).push({t: sopStr(cs, n, L, st), why: why + ' ' + counter(f, g, n, L, what)}); };
  const rep = (i, c) => sol.map((d, j) => j === i ? c : d);
  sol.forEach((c, i) => {
    if (sol.length > 1) add(sol.filter((_, j) => j !== i), 'drop', 'A group is missing.');
    for (let b = 0; b < n; b++) { const bb = 1 << (n - 1 - b);
      if (c.mask & bb) { add(rep(i, {mask: c.mask, val: c.val ^ bb}), 'flip', 'A letter has the wrong NOT.');
        add(rep(i, {mask: c.mask & ~bb, val: c.val & ~bb}), 'big', 'A group is too big (it covers a 0).'); }
      else { add(rep(i, {mask: c.mask | bb, val: c.val}), 'small', 'A group is too small (it leaves out 1s).'); add(rep(i, {mask: c.mask | bb, val: c.val | bb}), 'small', 'A group is too small (it leaves out 1s).'); }
    }
  });
  const kinds = shuf(Object.keys(by)), out = [];
  kinds.forEach(k => out.push(pk(by[k])));
  kinds.forEach(k => shuf(by[k]).forEach(w => out.push(w)));
  return out;
}

// ---------- gate drawings ----------
function gateSVG(type, x, yc) {
  const and = type === 'AND' || type === 'NAND', inv = type[0] === 'N';
  const p = and ? `M${x} ${yc - 15} h20 a15 15 0 0 1 0 30 h-20 z` : `M${x - 3} ${yc - 15} q12 15 0 30 q30 0 44 -15 q-14 -15 -44 -15 z`;
  let s = `<path d="${p}" fill="${BODY}" stroke="${FG}" stroke-width="2"/>`, ox = x + (and ? 35 : 41);
  if (inv) { s += `<circle cx="${ox + 4}" cy="${yc}" r="4" fill="${BODY}" stroke="${FG}" stroke-width="2"/>`; ox += 8; }
  return {s, ox};
}
const wire = pts => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${WIRE}" stroke-width="2"/>`;
function circuitSVG(inv, lay, g1, g2) {
  const Y = [25, 62, 99], [ia, ib, io] = lay === 1 ? [0, 1, 2] : [1, 2, 0];
  let w = '', g = '';
  const xEnd = [];
  for (let i = 0; i < 3; i++) {
    g += `<rect x="2" y="${Y[i] - 11}" width="22" height="22" rx="4" fill="#24306a" stroke="${FG}" stroke-width="1.5"/><text x="13" y="${Y[i] + 5}" fill="${FG}" font-size="14" font-weight="800" text-anchor="middle">${LET[i]}</text>`;
    if (inv[i]) { w += wire([[24, Y[i]], [40, Y[i]]]);
      g += `<path d="M40 ${Y[i] - 8} L56 ${Y[i]} L40 ${Y[i] + 8} Z" fill="${BODY}" stroke="${FG}" stroke-width="2"/><circle cx="59.5" cy="${Y[i]}" r="3.5" fill="${BODY}" stroke="${FG}" stroke-width="2"/>`;
      w += wire([[63, Y[i]], [66, Y[i]]]); } else w += wire([[24, Y[i]], [66, Y[i]]]);
  }
  const yc1 = (Y[ia] + Y[ib]) / 2, G1 = gateSVG(g1, 108, yc1);
  w += wire([[66, Y[ia]], [92, Y[ia]], [92, yc1 - 8], [110, yc1 - 8]]) + wire([[66, Y[ib]], [92, Y[ib]], [92, yc1 + 8], [110, yc1 + 8]]);
  const yc2 = (yc1 + Y[io]) / 2, above = Y[io] < yc1, yG = above ? yc2 + 8 : yc2 - 8, yO = above ? yc2 - 8 : yc2 + 8, G2 = gateSVG(g2, 200, yc2);
  w += wire([[G1.ox, yc1], [176, yc1], [176, yG], [202, yG]]) + wire([[66, Y[io]], [186, Y[io]], [186, yO], [202, yO]]);
  w += wire([[G2.ox, yc2], [262, yc2]]);
  g += G1.s + G2.s + `<path d="M262 ${yc2 - 11} h22 l8 11 l-8 11 h-22 z" fill="#24306a" stroke="${FG}" stroke-width="1.5"/><text x="275" y="${yc2 + 5}" fill="${FG}" font-size="14" font-weight="800" text-anchor="middle">Z</text>`;
  return `<svg width="300" viewBox="0 0 296 124" style="max-width:100%">${w}${g}</svg>`;
}
const gateAst = (type, a, b) => { const base = type === 'AND' || type === 'NAND' ? AND(a, b) : OR(a, b); return type[0] === 'N' ? NOT(base) : base; };
const hexOf = f => f.reduce((v, b) => v * 2 + b, 0).toString(16).toUpperCase().padStart(Math.ceil(f.length / 4), '0');
const TCOUNT = {NAND: 4, NOR: 4, AND: 6, OR: 6};
function genGate(kind) {
  let inv, lay, g1, g2, ast, f;
  do { inv = [0, 1, 2].map(() => Math.random() < .4); lay = pk([1, 2]); g1 = pk(['AND', 'OR', 'NAND', 'NOR']); g2 = pk(['AND', 'OR', 'NAND', 'NOR']);
    const lit = i => inv[i] ? NOT(V(i)) : V(i);
    ast = lay === 1 ? gateAst(g2, gateAst(g1, lit(0), lit(1)), lit(2)) : gateAst(g2, lit(0), gateAst(g1, lit(1), lit(2)));
    f = tt(ast, 3); } while (f.every(v => v === f[0]));
  const svg = circuitSVG(inv, lay, g1, g2), L = 'ABC', bits = f.join(''), t = kind || pk(['hex', 'hex', 'sop', 'count']);
  const zEq = `Z = ${pr(ast, L)}`;
  if (t === 'hex') {
    const m = R_(8), f1 = f.slice(); f1[m] ^= 1;
    return mk('bool', 12, '🔣 What is the truth table "hex" value for this circuit? (Z column read from row ABC = 000 at the top as the most significant bit.)', hexOf(f),
      [{t: hexOf(f.map(x => 1 - x)), why: 'That’s the inverted output. Check every bubble.'}, {t: hexOf(f.slice().reverse()), why: 'Read the column bottom-to-top. Row 000 is the first (most significant) bit.'},
       {t: hexOf(f1), why: `Row ${bin(m, 3)} is wrong: Z there is ${f[m]}.`}, {t: hexOf([...f.slice(4), ...f.slice(0, 4)]), why: 'The two hex digits are swapped.'}],
      `${zEq}. Z for rows 000→111: ${grp(bits)} → <b>${hexOf(f)}</b>.`, svg);
  }
  if (t === 'sop') { const sol = minSOP(f, 3)[0];
    return mk('bool', 12, '🔣 What is the simplified SOP equation for Z? (!A = NOT A)', sopStr(sol, 3, L, 'bang'), sopWrongs(f, 3, sol, L, 'bang', 'the circuit'),
      `${zEq}. Z column (000→111): ${grp(bits)}. Put the 1s on a K-map and group them → <b>${sopStr(sol, 3, L, 'bang')}</b>.`, svg); }
  const ni = inv.filter(Boolean).length, tot = 2 * ni + TCOUNT[g1] + TCOUNT[g2];
  const parts = `${ni} inverter${ni === 1 ? '' : 's'} × 2${ni ? ` = ${2 * ni}` : ''}, ${g1} = ${TCOUNT[g1]}, ${g2} = ${TCOUNT[g2]}`;
  const as4 = 2 * ni + 4 + 4, noInv = TCOUNT[g1] + TCOUNT[g2];
  return mk('cmos', 7, '🔣 Built from standard CMOS gates, how many transistors are in this circuit?', '' + tot,
    [{t: '' + noInv, why: 'Forgot the inverters (2 transistors each).'}, {t: '' + as4, why: 'AND and OR need 6 (NAND/NOR + inverter), not 4.'}, {t: '' + (2 * (ni + 2)), why: 'Counted each gate as 2; only an inverter is 2.'}, {t: '' + (tot + 2), why: 'Counted one extra inverter.'}, {t: '' + (tot - 2), why: 'Missed 2 transistors.'}],
    `${parts} → <b>${tot}</b>. (Static CMOS: NOT 2, NAND/NOR 4, AND/OR 6.)`, svg);
}

// ---------- K-maps and SOP from a truth table ----------
const GRAY = ['00', '01', '11', '10'];
function kmapHTML(f, n) {
  const rows = n === 4 ? GRAY : ['0', '1'], hd = 'color:#97a3cf;font-weight:700;font-size:13px;padding:2px 6px;text-align:center';
  let h = `<table style="border-collapse:collapse;color:${FG};font-family:ui-monospace,monospace"><tr><td style="${hd};font-size:11px">${n === 4 ? 'CD' : 'C'}╲AB</td>${GRAY.map(g => `<td style="${hd}">${g}</td>`).join('')}</tr>`;
  rows.forEach(r => { h += `<tr><td style="${hd};text-align:right">${r}</td>`;
    GRAY.forEach(c => { const v = f[parseInt(c + r, 2)]; h += `<td style="border:1.5px solid #5a68a8;width:36px;height:32px;text-align:center;font-weight:800;font-size:17px;color:${v ? '#39ff88' : '#7f8ab8'}">${v}</td>`; });
    h += '</tr>'; });
  return h + '</table>';
}
function ttHTML(f, n, L, out = 'Z') {
  const c = 'border:1px solid #3a4680;padding:2px 9px;text-align:center';
  let h = `<table style="border-collapse:collapse;color:${FG};font-family:ui-monospace,monospace;font-size:14px"><tr>${L.slice(0, n).split('').map(x => `<th style="${c};color:#97a3cf">${x}</th>`).join('')}<th style="${c};color:#ffd166">${out}</th></tr>`;
  f.forEach((v, m) => { h += `<tr>${Array.from({length: n}, (_, i) => `<td style="${c}">${bitOf(m, i, n)}</td>`).join('')}<td style="${c};font-weight:800;color:${v ? '#39ff88' : '#7f8ab8'}">${v}</td></tr>`; });
  return h + '</table>';
}
function randFunc(n) {
  for (;;) {
    const N = 1 << n, f = Array(N).fill(0), k = 2 + R_(2);
    for (let j = 0; j < k; j++) { const l = pk(n === 4 ? [2, 2, 3, 3, 4] : [1, 2, 2, 3]), idx = shuf([...Array(n).keys()]).slice(0, l);
      let mask = 0, val = 0; idx.forEach(i => { const b = 1 << (n - 1 - i); mask |= b; if (Math.random() < .5) val |= b; });
      for (let m = 0; m < N; m++) if ((m & mask) === val) f[m] = 1; }
    const ones = f.filter(Boolean).length; if (ones < 3 || ones > N - 3) continue;
    const sols = minSOP(f, n); if (sols.length !== 1 || sols[0].length < 2) continue;
    return {f, sol: sols[0]};
  }
}
function genKmap() {
  const useTT = Math.random() < .3, n = useTT ? 3 : (Math.random() < .7 ? 4 : 3), L = 'ABCD', {f, sol} = randFunc(n);
  const ans = sopStr(sol, n, L, 'bang');
  const q = useTT ? '📋 What is the simplified SOP equation for this truth table? (!A = NOT A)' : `🗺️ Simplify this ${n}-variable K-map to an SOP equation. (!A = NOT A; columns are AB, rows are ${n === 4 ? 'CD' : 'C'})`;
  const groups = sol.map(c => `${termStr(c, n, L, 'bang')} (${2 ** (n - pop(c.mask))} cell${pop(c.mask) === n ? '' : 's'})`).join(', ');
  return mk(useTT ? 'bool' : 'kmap', useTT ? 12 : 14, q, ans, sopWrongs(f, n, sol, L, 'bang', 'the ' + (useTT ? 'table' : 'map')),
    `Groups: ${groups} → <b>${ans}</b>.`, useTT ? ttHTML(f, n, L) : kmapHTML(f, n));
}

// ---------- Boolean simplification (like the quiz) ----------
function genBool() {
  for (let tries = 0; tries < 400; tries++) {
    const L = pk(['ABC', 'XYZ', 'MNP']), n = pk([2, 3, 3]);
    const lit = () => { const i = R_(n); return Math.random() < .45 ? NOT(V(i)) : V(i); };
    const factor = () => { if (Math.random() < .5) return lit(); const a = lit(); let b = lit(); while ((b.t === 'v' ? b.i : b.a.i) === (a.t === 'v' ? a.i : a.a.i)) b = lit(); return OR(a, b); };
    const term = () => { const k = 1 + R_(2), fs = []; for (let i = 0; i < k; i++) fs.push(factor()); return fs.length === 1 ? fs[0] : AND(...fs); };
    const ast = OR(...Array.from({length: 2 + R_(2)}, term)), s = pr(ast, L);
    if (s.length < 9 || s.length > 32 || !s.includes('(')) continue;
    const f = tt(ast, n), sols = minSOP(f, n); if (sols.length !== 1) continue;
    const ans = sopStr(sols[0], n, L, 'prime'); if (ans.length >= s.length - 2) continue;
    const wr = sopWrongs(f, n, sols[0], L, 'prime', 'the original');
    const extra = [];
    for (let i = 0; i < n; i++) [V(i), NOT(V(i))].forEach(x => { const g = tt(x, n); if (!same(f, g)) extra.push({t: pr(x, L), why: 'Too simple. ' + counter(f, g, n, L, 'the original')}); });
    [['always 1', 1], ['always 0', 0]].forEach(([t, v]) => { const g = f.map(() => v); if (!same(f, g)) extra.push({t, why: counter(f, g, n, L, 'the original')}); });
    const wrongs = shuf(wr.slice(0, 4)).slice(0, 2).concat(shuf(extra));
    return mk('bool', 12, `➗ Find the simplified expression for <b>${s}</b>`, ans, wrongs.concat(wr),
      `Make a truth table (or expand and use the laws). The output column matches <b>${ans}</b>.`);
  }
  return genGate('sop');
}

// ---------- DeMorgan ----------
function genDem() {
  for (let tries = 0; tries < 200; tries++) {
    const nMax = 4, L = shuf(pk(['ABCD', 'WXYZ']).split('')).join(''), top = pk(['&', '|']), k = pk([2, 2, 3]);
    let vi = 0; const lit = () => { const v = V(vi++); return Math.random() < .35 ? NOT(v) : v; };
    const kids = []; for (let i = 0; i < k; i++) { if (i < 2 && Math.random() < .45 && vi + 2 <= nMax) { const a = lit(), b = lit(); kids.push(top === '&' ? OR(a, b) : AND(a, b)); } else kids.push(lit()); }
    if (vi > nMax) continue;
    const n = vi;
    const inner = top === '&' ? AND(...kids) : OR(...kids), E = NOT(inner), f = tt(E, n), ans = pushNot(inner, true);
    const opp = (cs) => top === '&' ? OR(...cs) : AND(...cs), sameOp = (cs) => top === '&' ? AND(...cs) : OR(...cs);
    const shallow = c => c.t === '&' ? AND(...c.c.map(x => pushNot(x, true))) : c.t === '|' ? OR(...c.c.map(x => pushNot(x, true))) : pushNot(c, true);
    const cand = [
      [sameOp(kids.map(c => pushNot(c, true))), 'Complemented the pieces but forgot to change the operator.'],
      [opp(kids), 'Changed the operator but forgot to complement the pieces.'],
      [opp(kids.map((c, i) => i ? c : pushNot(c, true))), 'Only complemented the first piece.'],
      [opp(kids.map(shallow)), 'Inside the grouped piece, the operator also has to flip.'],
      [sameOp(kids), 'That just drops the bar.']
    ];
    const wr = []; cand.forEach(([x, why]) => { const g = tt(x, n); if (!same(g, f)) wr.push({t: pr(x, L), why: why + ' ' + counter(f, g, n, L)}); });
    if (wr.length < 3) continue;
    return mk('bool', 13, `🔁 Use DeMorgan’s law. Which expression is equal to <b>${pr(E, L)}</b>?`, pr(ans, L), shuf(wr),
      `Break the bar and flip the operator (${top === '&' ? 'AND→OR' : 'OR→AND'}), complementing every piece; any grouped piece flips too → <b>${pr(ans, L)}</b>.`);
  }
}

// ---------- CMOS / resistor-load transistor circuits ----------
function mosSVG(x, y, p, lab) {
  const st = `stroke="${FG}" stroke-width="1.8" fill="none"`;
  return `<path d="M${x} ${y} V${y + 8} H${x - 7} M${x} ${y + 30} V${y + 22} H${x - 7}" ${st}/><line x1="${x - 7}" y1="${y + 5}" x2="${x - 7}" y2="${y + 25}" stroke="${FG}" stroke-width="2.6"/><line x1="${x - 12}" y1="${y + 8}" x2="${x - 12}" y2="${y + 22}" stroke="${FG}" stroke-width="2"/>` +
    (p ? `<circle cx="${x - 15.5}" cy="${y + 15}" r="3.5" ${st}/><line x1="${x - 19}" y1="${y + 15}" x2="${x - 27}" y2="${y + 15}" ${st}/>` : `<line x1="${x - 12}" y1="${y + 15}" x2="${x - 27}" y2="${y + 15}" ${st}/>`) +
    `<text x="${x - 30}" y="${y + 20}" fill="#ffd166" font-size="13" font-weight="800" text-anchor="end">${lab}</text>`;
}
function netSVG(kind, k, cx, y, p) { // returns {s, y: bottom}
  const ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${FG}" stroke-width="1.8"/>`;
  if (kind === 'res') {
    return {s: `<path d="M${cx} ${y} v6 l6 3 l-12 4 l12 4 l-12 4 l12 4 l-12 4 l6 3 v6" fill="none" stroke="${FG}" stroke-width="1.8"/><text x="${cx + 12}" y="${y + 22}" fill="${FG}" font-size="12">R</text>`, y: y + 38}; }
  if (kind === 'ser') { let s = ''; for (let i = 0; i < k; i++) s += mosSVG(cx, y + i * 30, p, LET[i]); return {s, y: y + 30 * k}; }
  const xs = Array.from({length: k}, (_, i) => cx + (i - (k - 1) / 2) * 62 + 8);
  let s = ln(Math.min(cx, xs[0]), y + 6, xs[k - 1], y + 6) + ln(cx, y, cx, y + 6) + ln(Math.min(cx, xs[0]), y + 42, xs[k - 1], y + 42) + ln(cx, y + 42, cx, y + 48);
  xs.forEach((x, i) => s += mosSVG(x, y + 9, p, LET[i]) + ln(x, y + 6, x, y + 9) + ln(x, y + 39, x, y + 42));
  return {s, y: y + 48};
}
function transSVG(gate, k, style) {
  const cx = 118; let s = `<line x1="${cx - 34}" y1="12" x2="${cx + 34}" y2="12" stroke="${FG}" stroke-width="2.4"/><text x="${cx + 40}" y="16" fill="#ff8a8a" font-size="12" font-weight="700">VDD</text><line x1="${cx}" y1="12" x2="${cx}" y2="18" stroke="${FG}" stroke-width="1.8"/>`;
  const pun = style === 'res' ? 'res' : gate === 'NOT' ? 'ser' : gate === 'NAND' ? 'par' : 'ser', pdn = gate === 'NOT' ? 'ser' : gate === 'NAND' ? 'ser' : 'par', kk = gate === 'NOT' ? 1 : k;
  const U = netSVG(pun, kk, cx, 18, true); s += U.s;
  const yo = U.y + 10; s += `<line x1="${cx}" y1="${U.y}" x2="${cx}" y2="${yo + 8}" stroke="${FG}" stroke-width="1.8"/><circle cx="${cx}" cy="${yo}" r="3" fill="${FG}"/><line x1="${cx}" y1="${yo}" x2="${cx + 78}" y2="${yo}" stroke="${FG}" stroke-width="1.8"/><text x="${cx + 82}" y="${yo + 5}" fill="#39ff88" font-size="14" font-weight="800">Y</text>`;
  const D = netSVG(pdn, kk, cx, yo + 8, false); s += D.s;
  const g = D.y + 6; s += `<line x1="${cx}" y1="${D.y}" x2="${cx}" y2="${g}" stroke="${FG}" stroke-width="1.8"/><path d="M${cx - 14} ${g} h28 M${cx - 9} ${g + 5} h18 M${cx - 4} ${g + 10} h8" stroke="${FG}" stroke-width="2"/><text x="${cx + 20}" y="${g + 10}" fill="#97a3cf" font-size="11">GND</text>`;
  return `<svg width="270" viewBox="0 0 250 ${g + 16}" style="max-width:100%">${s}</svg>`;
}
function genCMOS() {
  const gate = pk(['NOT', 'NAND', 'NAND', 'NOR', 'NOR']), k = gate === 'NOT' ? 1 : pk([2, 2, 3]), style = Math.random() < .7 ? 'cmos' : 'res';
  const svg = transSVG(gate, k, style), N = 1 << k, rows = Array.from({length: N}, (_, m) => m);
  const fn = {NOT: m => 1 - m, NAND: m => m === N - 1 ? 0 : 1, NOR: m => m === 0 ? 1 : 0, AND: m => m === N - 1 ? 1 : 0, OR: m => m ? 1 : 0, BUF: m => m};
  const col = g => rows.map(fn[g]).join(' ');
  const how = gate === 'NOT' ? 'Input 1 turns the NMOS on and pulls Y to GND; input 0 lets Y go high. It inverts.'
    : gate === 'NAND' ? `The NMOS are in <b>series</b>, so Y is pulled to GND only when ${LET.slice(0, k).split('').join(' and ')} are all 1 → NAND.`
    : `The NMOS are in <b>parallel</b>, so any input at 1 pulls Y to GND → NOR.`;
  const desc = style === 'res' ? 'This NMOS circuit has a pull-up resistor.' : 'This is a CMOS transistor circuit.';
  const t = gate === 'NOT' ? pk(['gate', 'tt']) : pk(['gate', 'tt', 'tt', 'low', style === 'cmos' ? 'count' : 'gate']);
  const kn = gate === 'NOT' ? '' : k + '-input ';
  if (t === 'gate') {
    const opts = gate === 'NOT' ? [['NOT (inverter)'], ['buffer', 'A buffer would need two inverting stages.'], ['2-input NAND', 'There is only one input.'], ['2-input NOR', 'There is only one input.']]
      : [[kn + gate], [kn + (gate === 'NAND' ? 'NOR' : 'NAND'), gate === 'NAND' ? 'NOR has the NMOS in parallel.' : 'NAND has the NMOS in series.'], [kn + (gate === 'NAND' ? 'AND' : 'OR'), 'One transistor stage inverts; AND/OR need an extra inverter.'], [kn + (gate === 'NAND' ? 'OR' : 'AND'), 'Wrong gate and not inverting.']];
    return mk('cmos', 7, `🔬 ${desc} Which logic gate is it?`, opts[0][0], opts.slice(1).map(([t, why]) => ({t, why})), how, svg);
  }
  if (t === 'tt') {
    const others = gate === 'NOT' ? [['BUF', 'That’s a buffer (Y = input).']] : [[gate === 'NAND' ? 'NOR' : 'NAND', gate === 'NAND' ? 'That’s NOR.' : 'That’s NAND.'], [gate === 'NAND' ? 'AND' : 'OR', 'That’s the non-inverted version.'], [gate === 'NAND' ? 'OR' : 'AND', 'Wrong gate.']];
    const extra = gate === 'NOT' ? [{t: '1 1', why: 'Y can’t be 1 for both.'}, {t: '0 0', why: 'Y can’t be 0 for both.'}] : [];
    const head = LET.slice(0, k);
    return mk('cmos', 7, `🔬 ${desc} What is Y for inputs ${head} = ${rows.map(m => bin(m, k)).join(', ')} (in that order)?`, col(gate), others.map(([g, why]) => ({t: col(g), why})).concat(extra), how + ` Y = ${col(gate)}.`, svg);
  }
  if (t === 'low') {
    const r = gate === 'NAND' ? 'only when every input is 1' : 'when any input is 1';
    return mk('cmos', 7, `🔬 ${desc} When is the output Y LOW (0)?`, r,
      [{t: gate === 'NAND' ? 'when any input is 1' : 'only when every input is 1', why: gate === 'NAND' ? 'Series NMOS all have to be on.' : 'Parallel NMOS: one is enough.'}, {t: 'only when every input is 0', why: 'Inputs at 0 turn the NMOS off.'}, {t: 'when any input is 0', why: 'A 0 turns an NMOS off, not on.'}], how, svg);
  }
  return mk('cmos', 7, `🔬 How many transistors are in this ${kn}CMOS gate?`, '' + 2 * k,
    [{t: '' + k, why: 'Each input needs one PMOS and one NMOS.'}, {t: '' + (2 * k + 2), why: 'That’s the AND/OR version (with an output inverter).'}, {t: '' + 4 * k, why: 'Too many: 2 per input.'}, {t: '' + (k + 1), why: 'Count both networks.'}],
    `${k} PMOS + ${k} NMOS = <b>${2 * k}</b>.`, svg);
}

// ---------- SPICE .meas ----------
function genMeas() {
  const VDD = pk([5, 5, 5, 3.3, 1.8]), h = nice(VDD / 2), lo = nice(VDD * .1), hi = nice(VDD * .9), t = pk(['tphl', 'tplh', 'trise', 'tfall']);
  const S = (nm, a, av, ad, b, bv, bd) => `<code>.meas TRAN ${nm} TRIG V(${a}) VAL=${av} ${ad}=1 TARG V(${b}) VAL=${bv} ${bd}=1</code>`;
  const what = {tphl: 'the high-to-low propagation delay t<sub>pHL</sub>', tplh: 'the low-to-high propagation delay t<sub>pLH</sub>', trise: 'the rise time of the output', tfall: 'the fall time of the output'}[t];
  const q = `📐 An inverter runs on VDD = ${VDD} V, input V(in), output V(out). Which statement measures ${what}?`;
  let right, wr, ex;
  if (t === 'tphl') { right = S(t, 'in', h, 'RISE', 'out', h, 'FALL');
    wr = [[S(t, 'in', h, 'FALL', 'out', h, 'FALL'), 'An inverter’s output falls when its input RISES.'], [S(t, 'out', h, 'FALL', 'in', h, 'RISE'), 'TRIG and TARG are swapped (TRIG starts the timer at the input).'], [S(t, 'in', lo, 'RISE', 'out', hi, 'FALL'), 'Propagation delay uses the 50% points, not 10%/90%.'], [S(t, 'in', h, 'RISE', 'out', h, 'RISE'), 'For t<sub>pHL</sub> the output must FALL.']];
    ex = `t<sub>pHL</sub>: output falls, so start when the input RISES through 50% (${h} V) and stop when the output FALLS through ${h} V.`; }
  if (t === 'tplh') { right = S(t, 'in', h, 'FALL', 'out', h, 'RISE');
    wr = [[S(t, 'in', h, 'RISE', 'out', h, 'RISE'), 'An inverter’s output rises when its input FALLS.'], [S(t, 'out', h, 'RISE', 'in', h, 'FALL'), 'TRIG and TARG are swapped.'], [S(t, 'in', lo, 'FALL', 'out', hi, 'RISE'), 'Propagation delay uses the 50% points.'], [S(t, 'in', h, 'FALL', 'out', h, 'FALL'), 'For t<sub>pLH</sub> the output must RISE.']];
    ex = `t<sub>pLH</sub>: output rises, so TRIG on the input FALLING through ${h} V and TARG on the output RISING through ${h} V.`; }
  if (t === 'trise') { right = S(t, 'out', lo, 'RISE', 'out', hi, 'RISE');
    wr = [[S(t, 'out', hi, 'RISE', 'out', lo, 'RISE'), 'Thresholds are backwards: a rising signal hits 10% first.'], [S(t, 'in', h, 'FALL', 'out', h, 'RISE'), 'That’s t<sub>pLH</sub>, not rise time.'], [S(t, 'out', hi, 'FALL', 'out', lo, 'FALL'), 'That’s the fall time.'], [S(t, 'out', 0, 'RISE', 'out', VDD, 'RISE'), 'Use 10% and 90%; the exact ends are hard to detect.']];
    ex = `Rise time = output from 10% (${lo} V) to 90% (${hi} V), both RISE=1.`; }
  if (t === 'tfall') { right = S(t, 'out', hi, 'FALL', 'out', lo, 'FALL');
    wr = [[S(t, 'out', lo, 'FALL', 'out', hi, 'FALL'), 'Thresholds are backwards: a falling signal hits 90% first.'], [S(t, 'in', h, 'RISE', 'out', h, 'FALL'), 'That’s t<sub>pHL</sub>, not fall time.'], [S(t, 'out', lo, 'RISE', 'out', hi, 'RISE'), 'That’s the rise time.'], [S(t, 'out', VDD, 'FALL', 'out', 0, 'FALL'), 'Use 90% and 10%.']];
    ex = `Fall time = output from 90% (${hi} V) down to 10% (${lo} V), both FALL=1.`; }
  return mk('spice', 9, q, right, shuf(wr).map(([t, why]) => ({t, why})), ex + ' (LTspice syntax; results appear in the SPICE Error Log.)');
}

// ---------- Arduino ----------
function genArd() {
  const t = pk(['per', 'freq', 'on', 'count', 'count']);
  if (t === 'count') {
    const N = pk([3, 4, 5, 6, 10]), form = pk(['lt', 'le', 'one']);
    const head = form === 'lt' ? `for (int i = 0; i &lt; ${N}; i++)` : form === 'le' ? `for (int i = 0; i &lt;= ${N}; i++)` : `for (int i = 1; i &lt; ${N}; i++)`;
    const ans = form === 'lt' ? N : form === 'le' ? N + 1 : N - 1;
    const code = `void setup() {\n  pinMode(13, OUTPUT);\n  ${head} {\n    digitalWrite(13, HIGH);\n    delay(200);\n    digitalWrite(13, LOW);\n    delay(200);\n  }\n}\n\nvoid loop() {\n}`;
    return mk('ard', 10, '🤖 How many times does the LED blink?', '' + ans,
      [{t: '' + (ans + 1), why: 'Count the loop values carefully.'}, {t: '' + (ans - 1), why: 'Count the loop values carefully.'}, {t: 'forever', why: 'The loop is in setup(), which runs once; loop() is empty.'}, {t: '' + N, why: 'Look at the start value and the comparison (&lt; vs &lt;=).'}],
      `i takes ${ans} values (${form === 'lt' ? `0 to ${N - 1}` : form === 'le' ? `0 to ${N}` : `1 to ${N - 1}`}), so it blinks <b>${ans}</b> times, then stops because setup() runs once.`, `<pre ${PRE}>${code}</pre>`);
  }
  const a = pk([100, 200, 250, 300, 500, 1000]), b = pk([100, 250, 500, 750, 1000, 1500]), P = a + b;
  const code = `void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(${a});\n  digitalWrite(13, LOW);\n  delay(${b});\n}`, svg = `<pre ${PRE}>${code}</pre>`;
  if (t === 'per') return mk('ard', 10, '🤖 What is the period of the LED blink?', `${P} ms`,
    [{t: `${a} ms`, why: 'That’s only the ON time.'}, {t: `${b} ms`, why: 'That’s only the OFF time.'}, {t: `${P} s`, why: 'delay() is in milliseconds.'}, {t: `${2 * P} ms`, why: 'One cycle is one ON + one OFF.'}], `Period = ON + OFF = ${a} + ${b} = <b>${P} ms</b>.`, svg);
  if (t === 'freq') return mk('ard', 10, '🤖 How many times per second does the LED blink?', `${nice(1000 / P)} Hz`,
    [{t: `${nice(1000 / a)} Hz`, why: 'Used only the ON delay; the period is ON + OFF.'}, {t: `${P} Hz`, why: 'That’s the period in ms, not the frequency.'}, {t: `${nice(1 / P)} Hz`, why: 'Forgot to convert ms to seconds.'}, {t: `${nice(2000 / P)} Hz`, why: 'One blink is a whole ON + OFF cycle.'}], `Period = ${P} ms = ${P / 1000} s; f = 1/T = <b>${nice(1000 / P)} Hz</b>.`, svg);
  return mk('ard', 10, '🤖 What fraction of the time is the LED on?', `${nice(100 * a / P)}%`,
    [{t: `${nice(100 * b / P)}%`, why: 'That’s the OFF fraction.'}, {t: `${nice(100 * a / b)}%`, why: 'Divide ON by the whole period (ON + OFF), not by OFF.'}, {t: '50%', why: 'Only if the two delays are equal.'}, {t: `${nice(100 * a / (P + a))}%`, why: 'Arithmetic slip.'}, {t: `${nice(100 * (a + 100) / (P + 100))}%`, why: 'Arithmetic slip.'}, {t: '25%', why: 'Divide ON by ON + OFF.'}, {t: '75%', why: 'Divide ON by ON + OFF.'}], `ON / (ON + OFF) = ${a}/${P} = <b>${nice(100 * a / P)}%</b>.`, svg);
}

const GEN = {conv: genConv, req: genReq, circ: genCirc, charge: genCharge, rc: genRC, led: genLED, scope: genScope, gate: genGate, kmap: genKmap, bool: genBool, dem: genDem, cmos: genCMOS, meas: genMeas, ard: genArd};
const GEN_W = {conv: 3, req: 2, circ: 2, charge: 1, rc: 2, led: 2, scope: 2, gate: 3, kmap: 3, bool: 2, dem: 2, cmos: 2, meas: 1, ard: 1};
function gen(kind) {
  if (!kind) { let x = Math.random() * Object.values(GEN_W).reduce((a, b) => a + b, 0); for (const k in GEN_W) { x -= GEN_W[k]; if (x <= 0) { kind = k; break; } } kind = kind || 'conv'; }
  return kind === 'gate' ? genGate() : GEN[kind]();
}

// ===================== BUDDY: the "Circuit" line =====================
// Nine forms that follow the course: electron → resistor → LED → RC → transistor → logic gate →
// oscilloscope → Arduino → full processor. Each form keeps pieces of the earlier ones and adds more.
function buddySVG(stage, size, mood, STAGES) {
  const st = STAGES[stage], u = 'd' + Math.random().toString(36).slice(2, 8), cy = 74;
  const k = Math.min(stage, 6), rx = 20 + k * 2.4, ry = 18 + k * 2;
  const an = (attr, vals, dur) => `<animate attributeName="${attr}" values="${vals}" dur="${dur}s" repeatCount="indefinite"/>`;
  let defs = '', back = '', g = '', front = '';
  // ---------- auras (4+) ----------
  if (stage >= 4) {
    defs += `<radialGradient id="${u}a"><stop offset="0" stop-color="${st.col}" stop-opacity=".5"/><stop offset="1" stop-color="${st.col}" stop-opacity="0"/></radialGradient>`;
    back += `<circle cx="60" cy="${cy - 4}" r="56" fill="url(#${u}a)">${an('r', '50;58;50', 2.4)}</circle>`;
  }
  // 6 Scope Wraith: oscilloscope screen behind with a running square wave
  if (stage === 6) {
    back += `<rect x="6" y="${cy - 52}" width="108" height="70" rx="6" fill="#06140e" stroke="#2c5446" stroke-width="2"/>`;
    for (let i = 1; i < 6; i++) back += `<line x1="${6 + i * 18}" y1="${cy - 52}" x2="${6 + i * 18}" y2="${cy + 18}" stroke="#1d3a2e"/>`;
    for (let i = 1; i < 4; i++) back += `<line x1="6" y1="${cy - 52 + i * 17.5}" x2="114" y2="${cy - 52 + i * 17.5}" stroke="#1d3a2e"/>`;
    let p = ''; for (let x = -36; x < 150; x += 36) p += `${x === -36 ? 'M' : 'L'}${x} ${cy - 40} L${x + 18} ${cy - 40} L${x + 18} ${cy - 22} L${x + 36} ${cy - 22} `;
    defs += `<clipPath id="${u}s"><rect x="8" y="${cy - 50}" width="104" height="66"/></clipPath>`;
    back += `<g clip-path="url(#${u}s)"><path d="${p}L${150} ${cy - 40}" fill="none" stroke="#39ff88" stroke-width="2.2"><animateTransform attributeName="transform" type="translate" from="0 0" to="-36 0" dur="1.2s" repeatCount="indefinite"/></path></g>`;
  }
  // 7 Arduino Mech: trace "wings" with pulses
  if (stage === 7) {
    [-1, 1].forEach(sd => { const X = x => 60 + sd * x;
      const p = `M${X(rx - 2)} ${cy - 4} H${X(rx + 10)} L${X(rx + 22)} ${cy - 16} H${X(56)} M${X(rx - 2)} ${cy + 6} H${X(rx + 14)} L${X(rx + 24)} ${cy - 4} H${X(58)} M${X(rx - 2)} ${cy + 14} H${X(rx + 18)} L${X(rx + 26)} ${cy + 8} H${X(54)}`;
      back += `<path d="${p}" fill="none" stroke="#e0b84a" stroke-width="2.2" stroke-linecap="round"/>`;
      [[56, -16], [58, -4], [54, 8]].forEach(([x, dy]) => back += `<circle cx="${X(x)}" cy="${cy + dy}" r="3" fill="#ffd166" stroke="#8a6a10"/>`);
      back += `<path d="${p}" fill="none" stroke="#fff6c4" stroke-width="2.4" stroke-dasharray="4 26">${an('stroke-dashoffset', sd > 0 ? '30;0' : '0;30', .9)}</path>`;
    });
  }
  // 8 Silicon Sovereign: rainbow ring, radiating traces with data pulses
  if (stage === 8) {
    defs += `<linearGradient id="${u}r" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ff5d6c"/><stop offset=".33" stop-color="#ffd166"/><stop offset=".66" stop-color="#39ff88"/><stop offset="1" stop-color="#7df9ff"/></linearGradient>`;
    back += `<g><animateTransform attributeName="transform" type="rotate" from="0 60 ${cy}" to="360 60 ${cy}" dur="9s" repeatCount="indefinite"/><circle cx="60" cy="${cy}" r="54" fill="none" stroke="url(#${u}r)" stroke-width="2.5" stroke-dasharray="14 6"/></g>`;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .26, x1 = 60 + Math.cos(a) * 32, y1 = cy + Math.sin(a) * 32, x2 = 60 + Math.cos(a) * 50, y2 = cy + Math.sin(a) * 50;
      back += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#c9a2ff" stroke-width="1.6" opacity=".7"/><circle r="2" fill="#fff"><animateMotion path="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" dur="${.8 + (i % 4) * .25}s" repeatCount="indefinite"/></circle>`; }
  }
  // 3–4: RC charging curve glowing behind
  if (stage === 3 || stage === 4) back += `<path d="M14 ${cy + 26} C 26 ${cy - 30}, 50 ${cy - 40}, 106 ${cy - 42}" fill="none" stroke="#5bc0ff" stroke-width="3" stroke-linecap="round" stroke-dasharray="160" opacity=".8">${an('stroke-dashoffset', '160;0;0', 2.4)}</path>`;
  // 0–2: electron orbit; later stages keep an electron circling
  if (stage <= 2 || stage === 5) {
    back += `<ellipse cx="60" cy="${cy}" rx="${rx + 14}" ry="${ry * .45}" fill="none" stroke="#7df9ff" stroke-width="1.2" opacity=".6" transform="rotate(-18 60 ${cy})"/>`;
    front += `<g transform="rotate(-18 60 ${cy})"><circle r="3.4" fill="#7df9ff" stroke="#fff" stroke-width="1"><animateMotion dur="2.2s" repeatCount="indefinite" path="M${60 + rx + 14} ${cy} A${rx + 14} ${ry * .45} 0 1 1 ${60 - rx - 14} ${cy} A${rx + 14} ${ry * .45} 0 1 1 ${60 + rx + 14} ${cy}"/></circle></g>`;
  }
  // 0: sparks
  if (stage === 0) for (let i = 0; i < 6; i++) { const x = 28 + i * 13, y = 98 - (i % 3) * 5;
    back += `<path d="M${x} ${y} l3 -5 l-2 0 l3 -5" fill="none" stroke="#ffe36e" stroke-width="1.4" opacity=".8"><animate attributeName="opacity" values=".9;0;.9" dur="${.8 + i * .2}s" repeatCount="indefinite"/></path>`; }
  // 1–3: wire leads with little feet (resistor legs)
  if (stage >= 1 && stage <= 3) [-1, 1].forEach(sd => g += `<path d="M${60 + sd * (rx - 2)} ${cy + 4} h${sd * 14} v14 h${sd * 5}" fill="none" stroke="#b8c2d8" stroke-width="2.6" stroke-linecap="round"/>`);
  // 3: capacitor-plate arms
  if (stage === 3) [-1, 1].forEach(sd => { const x = 60 + sd * (rx + 8);
    front += `<line x1="${x}" y1="${cy - 16}" x2="${x}" y2="${cy}" stroke="#e6ebff" stroke-width="3.2"/><line x1="${x + sd * 6}" y1="${cy - 16}" x2="${x + sd * 6}" y2="${cy}" stroke="#e6ebff" stroke-width="3.2"/><line x1="${60 + sd * (rx - 2)}" y1="${cy - 8}" x2="${x}" y2="${cy - 8}" stroke="#b8c2d8" stroke-width="2"/>`; });
  // 4: three MOSFET terminal legs G D S
  if (stage === 4) ['G', 'D', 'S'].forEach((l, i) => { const x = 60 + (i - 1) * 14;
    g += `<line x1="${x}" y1="${cy + ry - 4}" x2="${x}" y2="${cy + ry + 18}" stroke="#c7cedd" stroke-width="3" stroke-linecap="round"/><text x="${x}" y="${cy + ry + 28}" fill="${st.col}" font-size="8" font-weight="800" text-anchor="middle">${l}</text>`; });
  // 5: logic-gate golem, input wires with pulses running into the body
  if (stage === 5) [-10, 10].forEach((dy, i) => { back += `<line x1="4" y1="${cy + dy}" x2="${60 - rx + 4}" y2="${cy + dy}" stroke="#8f9be0" stroke-width="2.4"/><circle r="2.6" fill="#39ff88"><animateMotion path="M4 ${cy + dy} L${60 - rx + 4} ${cy + dy}" dur="${1 + i * .35}s" repeatCount="indefinite"/></circle>`; });
  // 7–8 header pins / chip pins
  if (stage === 7) for (let i = 0; i < 8; i++) g += `<rect x="${60 - 26 + i * 6.6}" y="${cy - ry - 9}" width="4" height="9" fill="#1a1a1a" stroke="#555"/><rect x="${60 - 25.2 + i * 6.6}" y="${cy - ry - 13}" width="2.4" height="5" fill="#ffd166"/>`;
  if (stage === 8) for (let i = 0; i < 6; i++) { const o = -20 + i * 8;
    g += `<rect x="${60 + o - 2}" y="${cy - ry - 8}" width="4" height="8" fill="#e0b84a"/><rect x="${60 + o - 2}" y="${cy + ry}" width="4" height="8" fill="#e0b84a"/><rect x="${60 - rx - 8}" y="${cy + o - 2}" width="8" height="4" fill="#e0b84a"/><rect x="${60 + rx}" y="${cy + o - 2}" width="8" height="4" fill="#e0b84a"/>`; }
  // ---------- body ----------
  let fill = st.col;
  if (stage >= 4) { defs += `<radialGradient id="${u}b" cx=".38" cy=".3"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".45" stop-color="${st.col}"/><stop offset="1" stop-color="${st.dk}"/></radialGradient>`; fill = `url(#${u}b)`; }
  if (stage === 0) g += `<circle cx="60" cy="${cy}" r="${ry + 2}" fill="${fill}" stroke="${st.dk}" stroke-width="3"/>`;
  else if (stage <= 3 || stage === 6) g += `<rect x="${60 - rx}" y="${cy - ry}" width="${rx * 2}" height="${ry * 2}" rx="${ry}" fill="${fill}" stroke="${st.dk}" stroke-width="3"/>`;
  else if (stage === 4) g += `<path d="M${60 - rx} ${cy + ry} V${cy - ry * .2} A${rx} ${ry * 1.2} 0 0 1 ${60 + rx} ${cy - ry * .2} V${cy + ry} Z" fill="${fill}" stroke="${st.dk}" stroke-width="3"/>`;
  else if (stage === 5) g += `<path d="M${60 - rx} ${cy - ry} H${60} A${rx} ${ry} 0 0 1 ${60} ${cy + ry} H${60 - rx} Z" fill="${fill}" stroke="${st.dk}" stroke-width="3"/><circle cx="${60 + rx + 5}" cy="${cy}" r="5" fill="${st.col}" stroke="${st.dk}" stroke-width="2.5"/>`;
  else g += `<rect x="${60 - rx}" y="${cy - ry}" width="${rx * 2}" height="${ry * 2}" rx="${stage === 8 ? 5 : 9}" fill="${fill}" stroke="${st.dk}" stroke-width="3"/>`;
  // resistor color bands (1–2), still faintly on 3
  if (stage >= 1 && stage <= 3) ['#8b4513', '#111', '#e53935', '#d4af37'].forEach((c, i) => { const x = 60 - rx + 7 + i * 5 + (i === 3 ? rx * 2 - 34 : 0);
    g += `<rect x="${x}" y="${cy - ry + 3}" width="3.4" height="${ry * 2 - 6}" rx="1" fill="${c}" opacity="${stage === 3 ? .45 : .9}"/>`; });
  // PCB details (7)
  if (stage === 7) { g += `<rect x="${60 + rx - 4}" y="${cy - 8}" width="10" height="14" rx="1.5" fill="#c0c6d0" stroke="#666"/>`;
    g += `<rect x="${60 - rx + 5}" y="${cy + ry - 12}" width="5" height="4" fill="#ffd166">${an('opacity', '1;.1;1', 1)}</rect><text x="${60 - rx + 12}" y="${cy + ry - 8}" fill="#cfeee9" font-size="5" font-weight="700">L</text>`; }
  // chip die (8)
  if (stage === 8) g += `<rect x="${60 - rx + 6}" y="${cy - ry + 6}" width="${rx * 2 - 12}" height="${ry * 2 - 12}" rx="3" fill="none" stroke="#e0b84a" stroke-width="1.2" opacity=".7"/>`;
  g += `<ellipse cx="${60 - rx * .4}" cy="${cy - ry * .55}" rx="${rx * .22}" ry="${ry * .13}" fill="#fff" opacity=".35"/>`;
  // ---------- head gear ----------
  // LED dome (2+), keeps blinking; gets brighter and rainbow at 8
  if (stage >= 2) {
    const lc = stage === 8 ? '#fff' : stage >= 6 ? '#39ff88' : '#ff4d5e', ty = cy - ry - (stage === 7 ? 13 : 1);
    defs += `<radialGradient id="${u}l"><stop offset="0" stop-color="${lc}" stop-opacity=".9"/><stop offset="1" stop-color="${lc}" stop-opacity="0"/></radialGradient>`;
    back += `<circle cx="60" cy="${ty - 12}" r="${16 + stage}" fill="url(#${u}l)">${an('opacity', '1;.25;1', 1.4)}</circle>`;
    g += `<path d="M${60 - 7} ${ty} V${ty - 12} A7 7 0 0 1 ${60 + 7} ${ty - 12} V${ty} Z" fill="${lc}" stroke="#fff" stroke-width="1.2" opacity=".95">${an('opacity', '.95;.6;.95', 1.4)}</path><rect x="${60 - 9}" y="${ty - 1}" width="18" height="3" rx="1" fill="#ddd"/>`;
    if (stage === 8) g += `<path d="M${60 - 7} ${ty} V${ty - 12} A7 7 0 0 1 ${60 + 7} ${ty - 12} V${ty} Z" fill="url(#${u}r)" opacity=".8"/>`;
  }
  // transistor visor (4)
  if (stage === 4) g += `<rect x="${60 - rx + 6}" y="${cy - 9}" width="${rx * 2 - 12}" height="13" rx="6" fill="#0b1020" opacity=".55"/>`;
  // K-map crown (8)
  if (stage === 8) { const x0 = 60 - 16, y0 = cy - ry - 34; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const on = (r + c) % 3 !== 1;
      g += `<rect x="${x0 + c * 8}" y="${y0 + r * 8}" width="8" height="8" fill="${on ? '#39ff88' : '#1a2350'}" stroke="#c9a2ff" stroke-width="1"/>`; }
    g += `<rect x="${x0 - 1}" y="${y0 - 1}" width="18" height="18" rx="4" fill="none" stroke="#ffd166" stroke-width="1.8">${an('opacity', '1;.4;1', 1.6)}</rect>`; }
  // ---------- face ----------
  const ey = cy - 2, ex = 8 + k * .6, sad = mood === 'sad';
  if (stage === 4) {
    g += `<rect x="${60 - ex - 5}" y="${ey - 3}" width="10" height="5" rx="2" fill="#7df9ff">${an('opacity', '1;.5;1', 1.8)}</rect><rect x="${60 + ex - 5}" y="${ey - 3}" width="10" height="5" rx="2" fill="#7df9ff">${an('opacity', '1;.5;1', 1.8)}</rect>`;
  } else {
    g += `<circle cx="${60 - ex}" cy="${ey}" r="6.3" fill="#fff"/><circle cx="${60 + ex}" cy="${ey}" r="6.3" fill="#fff"/>`;
    const pc = stage === 8 ? '#7a3dff' : stage >= 6 ? '#0b5a3a' : '#111';
    g += `<circle cx="${60 - ex + 1.5}" cy="${ey + 1}" r="3.4" fill="${pc}"/><circle cx="${60 + ex + 1.5}" cy="${ey + 1}" r="3.4" fill="${pc}"/><circle cx="${60 - ex + 2.6}" cy="${ey - .3}" r="1.1" fill="#fff"/><circle cx="${60 + ex + 2.6}" cy="${ey - .3}" r="1.1" fill="#fff"/>`;
    if (stage === 8) g += `<text x="${60 - ex + 1.5}" y="${ey + 2.6}" fill="#fff" font-size="4.5" font-weight="900" text-anchor="middle">1</text><text x="${60 + ex + 1.5}" y="${ey + 2.6}" fill="#fff" font-size="4.5" font-weight="900" text-anchor="middle">0</text>`;
  }
  if (sad) g += `<path d="M${60 - ex - 6} ${ey - 10} l9 4 M${60 + ex + 6} ${ey - 10} l-9 4" stroke="#111" stroke-width="2.2" stroke-linecap="round"/><path d="M52 ${cy + 13} q8 -7 16 0" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>`;
  else g += `<path d="M51 ${cy + 8} q9 9 18 0" fill="${mood === 'happy' || stage >= 6 ? '#7a1f2b' : 'none'}" stroke="#111" stroke-width="2.5" stroke-linecap="round"/><circle cx="${60 - ex - 6}" cy="${ey + 9}" r="3" fill="#ff7aa2" opacity=".45"/><circle cx="${60 + ex + 6}" cy="${ey + 9}" r="3" fill="#ff7aa2" opacity=".45"/>`;
  if (stage === 0) g += `<text x="60" y="${cy - ry + 9}" fill="${st.dk}" font-size="12" font-weight="900" text-anchor="middle">−</text>`;
  // ---------- orbiting bits (8) ----------
  if (stage === 8) {
    front += `<g><animateTransform attributeName="transform" type="rotate" from="0 60 ${cy}" to="-360 60 ${cy}" dur="6s" repeatCount="indefinite"/>`;
    ['0', '1', 'F', '1', '0', 'A'].forEach((b, i) => { const a = i * Math.PI / 3; front += `<text x="${(60 + Math.cos(a) * 46).toFixed(1)}" y="${(cy + 4 + Math.sin(a) * 46).toFixed(1)}" fill="${i % 2 ? '#7df9ff' : '#ffd166'}" font-size="11" font-weight="900" font-family="monospace" text-anchor="middle">${b}</text>`; });
    front += `</g>`;
  }
  return `<svg class="sprite ${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" style="overflow:visible"><defs>${defs}</defs>${back}${g}${front}</svg>`;
}

registerTopic({
  id: 'digital',
  name: 'Digital Electronics',
  sub: 'Circuits, scopes, CMOS, Arduino, Boolean & K-maps',
  icon: '⚡',
  key: 'studymaster_digital_v1',
  SECTIONS, RQ, MCQ,
  rqLabel: 'study notes',
  gen, genRate: .5, // half of training questions are freshly generated problems
  exam: {size: 32,
    mix: {elec: 2, res: 1, scope: 2, led: 1, cmos: 3, spice: 1, ard: 2, bool: 1, kmap: 1},
    gen: ['conv', 'conv', 'req', 'circ', 'rc', 'led', 'scope', 'gate', 'gate', 'kmap', 'kmap', 'bool', 'dem', 'cmos', 'cmos', 'meas', 'ard', 'charge'],
    blurb: '32 multiple-choice questions across all 17 midterm items: 14 concept questions plus 18 fresh problems (conversions, resistor circuits, RC, LEDs, scope readings, gate circuits, K-maps, DeMorgan, CMOS, .meas and Arduino). Same length as the real test. Open notes, so keep a scratch sheet and a 4-function calculator.'},
  buddy: {theme: 'circuit', draw: buddySVG, stages: [
    {min:1,  name:'Stray Electron',    col:'#7df9ff', dk:'#2a8fa8', quote:'I = Q / t'},
    {min:3,  name:'Resistor Bug',      col:'#e8c99a', dk:'#9a7a48', quote:'V = I · R'},
    {min:5,  name:'LED Sprite',        col:'#ffb3b3', dk:'#c45a5a', quote:'long leg is the anode'},
    {min:8,  name:'RC Charger',        col:'#9fd8ff', dk:'#2a6fa8', quote:'τ = RC, 63% and rising'},
    {min:11, name:'Transistor Knight', col:'#9aa7ff', dk:'#3a46a8', quote:'wider is faster'},
    {min:15, name:'Gate Golem',        col:'#39ff88', dk:'#138a4a', quote:'NAND is universal'},
    {min:18, name:'Scope Wraith',      col:'#5bffc8', dk:'#0b7a5a', quote:'volts per div, time per div'},
    {min:21, name:'Arduino Mech',      col:'#19b5a5', dk:'#0b5f57', quote:'void loop() { forever(); }'},
    {min:25, name:'Silicon Sovereign', col:'#c9a2ff', dk:'#5a2bbf', quote:'!(AB) = !A + !B'}
  ]}
});
})();
