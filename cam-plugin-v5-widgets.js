// cam-plugin-v5-widgets.js - interactive diagrams for the v5 wiki pages (generated)
// ---------------------------------------------------------------- widget texts (en / fr / ar)
window.CPW_I18N = {
  en: {
    "w.pause": "Pause", "w.play": "Play", "w.restart": "Restart", "w.back": "Back", "w.next": "Next", "w.auto": "Auto",

    "pf.title": "⚡ Follow the electricity", "pf.hint": "Try it: plug in USB-C, flip the switch, turn the motors on. Watch the battery.",
    "pf.charger": "charger", "pf.switch": "Switch", "pf.plug": "Plug in USB-C", "pf.unplug": "Unplug USB-C", "pf.sw": "Switch",
    "pf.motors": "Motors",
    "pf.charging": "🔌 <b>Charging:</b> USB-C → TP4056 → battery. The red light means “filling up”.",
    "pf.full": "✅ <b>Battery full:</b> the charger stops and the light turns green.",
    "pf.on": "🔋 <b>Robot on:</b> the battery feeds VCC (motors, RGB LEDs) and the 3.3 V regulator (ESP32 and the rest).",
    "pf.motorsOn": "The motors are the biggest eaters: see the battery drop faster!",
    "pf.empty": "🪫 <b>Battery empty.</b> Everything stops. Plug in USB-C to charge it.",
    "pf.off": "💤 Switch off, no USB: nothing moves. Nothing on the board runs straight from USB, everything comes from the battery.",

    "cc.title": "🔌 Why two tiny resistors make USB-C work", "cc.hint": "Try it: remove R10/R11 and see what the charger does.",
    "cc.charger": "Charger", "cc.board": "Our board", "cc.fitted": "R10 + R11 fitted", "cc.missing": "R10 + R11 missing",
    "cc.yes": "“I see a device: 5 V on!”", "cc.no": "“Anybody there? …no: 0 V.”",
    "cc.sayYes": "A USB-C charger first <b>checks the CC wire</b>. It finds 5.1 kΩ to ground, so it knows a device is plugged in and switches on 5 V.",
    "cc.sayNo": "No resistors: the charger thinks the cable is empty and <b>never turns 5 V on</b>. It's a safety rule: a bare USB-C plug must stay dead.",

    "chg.title": "🔋 How a lithium battery is charged", "chg.hint": "Watch the two curves: red = voltage, blue = current.",
    "chg.cc": "constant current", "chg.cv": "constant voltage", "chg.full": "full", "chg.time": "time →  (about 2 hours for 1000 mAh)",
    "chg.sayCC": "Phase 1: the TP4056 pushes a <b>steady 500 mA</b> (set by R17). The voltage climbs.",
    "chg.sayCV": "Phase 2: the battery reached <b>4.2 V</b>. The charger holds the voltage and the current slowly falls.",
    "chg.sayFull": "The current fell below about 50 mA: <b>full!</b> The charger stops and the LED turns green.",

    "ldo.title": "📉 The regulator: always 3.3 V", "ldo.hint": "Try it: move the battery voltage, or press “Drain” and watch the ESP32's face.",
    "ldo.in": "battery (in)", "ldo.out": "3V3 (out)", "ldo.batt": "Battery", "ldo.drain": "Drain the battery",
    "ldo.ok": "In: {0} V → out: <b>exactly 3.3 V</b>. The extra {1} V is turned into a little heat 🔥.",
    "ldo.drop": "The battery is too low ({0} V): the regulator needs ~0.25 V extra, so the output follows the battery down: <b>{1} V</b>. Still working…",
    "ldo.reset": "Only {0} V left: the ESP32's <b>brown-out detector resets it</b>. Time to charge!",

    "hb.title": "🔀 The H-bridge: make a motor turn both ways", "hb.hint": "Try it: press each button and follow the current (orange dots).",
    "hb.b.fwd": "Forward", "hb.b.back": "Back", "hb.b.off": "Coast", "hb.b.brake": "Brake", "hb.b.short": "Short!",
    "hb.fwd": "S1 and S4 closed: current goes <b>left → right</b> through the motor. It turns forward.",
    "hb.back": "S2 and S3 closed: current goes <b>right → left</b>. Same motor, opposite direction!",
    "hb.off": "All switches open: no current. The wheel <b>coasts</b> and slowly stops.",
    "hb.brake": "Both motor wires tied together: the spinning motor fights itself and <b>stops fast</b>. That's the firmware's brake.",
    "hb.short": "⚠️ S1 and S3 together connect VCC straight to GND: a <b>short circuit</b>! The L9110 chip is built so this can never happen.",

    "pwm.title": "〰️ PWM: fake a lower voltage by blinking fast", "pwm.hint": "Try it: move the slider. (Slowed down 1000×: the real thing blinks 5000 times a second.)",
    "pwm.duty": "On time", "pwm.avg": "average {0} V",
    "pwm.say": "The motor is on <b>{0} %</b> of the time. It is too heavy to follow each blink, so it feels the average: <b>{1} V</b>. More on-time = faster wheel.",

    "np.title": "🌈 One wire, four colours: the RGB LED train", "np.hint": "Try it: pick colours, send them. Then break D2 and send again.",
    "np.send": "Send colours", "np.break": "Break D2", "np.broken": "D2 is broken",
    "np.sending": "The ESP32 sends <b>4 × 24 bits</b> on GPIO4. Each LED keeps the <b>first 24 bits</b> it sees and passes the rest on.",
    "np.dead": "💀 D2 is dead: it doesn't pass the data on, so <b>D1 and D4 stay dark</b>. On a real board, check the first dark LED!",
    "np.done": "✅ Every LED got its colour. A short pause tells them all: “show it now!”",

    "i2c.title": "📮 I²C: two wires, many chips, one address each", "i2c.hint": "Try it: send a message to each address. Who answers?",
    "i2c.boss": "the boss", "i2c.asking": "The ESP32 shouts the address <b>{0}</b> on SDA. Every chip listens…",
    "i2c.me": "it's me!", "i2c.notme": "not me",
    "i2c.ack": "The chip at <b>{0}</b> answers “ACK” by pulling SDA low for one clock tick. Now they can talk.",
    "i2c.nack": "Nobody lives at <b>{0}</b>: no ACK (“NACK”). The production test uses exactly this to check that each chip is soldered!",

    "pcf.title": "💡 Why writing 0 lights an LED", "pcf.hint": "Try it: click a column to flip its bit.",
    "pcf.all0": "All 0", "pcf.all1": "All 1", "pcf.count": "+1",
    "pcf.say": "A <b>0</b> closes the switch inside the PCF8574A: current flows 3V3 → LED → 220 Ω → pin → GND, and the LED lights. A <b>1</b> leaves the pin almost floating: dark. {0} LED(s) on, about {1} mA.",

    "bz.title": "🎵 The buzzer: a square wave you can hear", "bz.hint": "Try it: hold a key or the button (turn your sound on).",
    "bz.freq": "Frequency", "bz.hold": "Hold to play", "bz.tune": "Boot tune",
    "bz.say": "<b>{0} Hz</b> ≈ note <b>{1}</b>: the pin flips {0} times a second (one wave every {2} ms). Higher frequency = higher note.",

    "g0.title": "🕵️ Reading a button on a 20 MHz clock pin", "g0.hint": "Try it: hold the switch, then turn the camera off.",
    "g0.hold": "Hold the switch", "g0.camon": "Camera clock ON", "g0.camoff": "Camera OFF",
    "g0.pressed": "200 zeros: PRESSED", "g0.notpressed": "saw ~{0} ones: not pressed",
    "g0.sayN": "The clock flips the pin all the time, so the firmware <b>looks 200 times</b>. If it sees even one 1, nobody is pressing.",
    "g0.sayP": "A pressed switch holds the line at 0: <b>every sample is 0</b>. That's a press!",
    "g0.sayOff": "No camera, no clock: R4 pulls the pin up to 1. Still not pressed.",

    "sp.title": "🚦 Reset: the ESP32 checks four pins before it starts", "sp.hint": "Try it: press Reset. Then hold SW1, or wire GPIO12 wrong, and reset again.",
    "sp.pin": "Pin", "sp.part": "On the board", "sp.level": "Level", "sp.check": "OK?",
    "sp.sw1on": "SW1 held", "sp.sw1off": "Hold SW1", "sp.bad12on": "GPIO12 pulled high", "sp.bad12off": "Wire GPIO12 wrong",
    "sp.reset": "Reset", "sp.high": "high", "sp.low": "low", "sp.checking": "The ESP32 reads GPIO0, 2, 12 and 15 once…",
    "sp.rok": "🚀 GPIO0 high, GPIO12 low: <b>normal boot</b>, the firmware runs.",
    "sp.rdl": "📥 GPIO0 low: <b>download mode</b>. The ESP32 waits for new firmware over the serial pins. That's how the first flash is done!",
    "sp.r12": "😵 GPIO12 high = “my flash runs at 1.8 V”. Wrong! <b>The board won't boot.</b> That's why the buzzer (a piezo, no DC path) is a safe choice.",
    "sp.idle": "Press <b>Reset</b> to watch the start-up checks.",

    "pipe.title": "🏭 From YAML to a running robot", "pipe.hint": "Try it: press Build and follow the file through each step.",
    "pipe.build": "Build!", "pipe.s0": "YAML", "pipe.s1": "ESPHome", "pipe.s2": "PlatformIO", "pipe.s3": "firmware.bin", "pipe.s4": "Upload", "pipe.s5": "Board",
    "pipe.d0": "You write <b>what</b> the board has: a button called “Forward” that runs the <code>drive</code> script.",
    "pipe.d1": "ESPHome checks the YAML and <b>writes C++ for you</b>: one object per button, light, sensor…",
    "pipe.d2": "PlatformIO <b>compiles</b> thousands of C++ files into ESP32 machine code. Coffee time: about 3 minutes the first time.",
    "pipe.d3": "One file: <b>firmware.bin</b>, 1.46 MB of instructions the ESP32 understands.",
    "pipe.d4": "Sent over USB the first time, then <b>over Wi-Fi</b>. The OLED shows the progress.",
    "pipe.d5": "The ESP32 restarts into the new firmware, joins Wi-Fi and serves its web page. 🎉",

    "ml.title": "🔄 The main loop: one thing at a time", "ml.hint": "Try it: turn on the slow code and see what freezes.",
    "ml.core1": "core 1", "ml.core0": "core 0 (in parallel)", "ml.capture": "camera capture", "ml.decoder": "JPEG decoder",
    "ml.slowOn": "Slow code: ON (200 ms)", "ml.slowOff": "Add slow code", "ml.laps": "{0} laps", "ml.frozen": "motors & page frozen!", "ml.fine": "all smooth",
    "ml.say": "Core 1 visits every component in turn, hundreds of times a second (slowed down here). Core 0 handles Wi-Fi and the camera decoding <b>at the same time</b>.",
    "ml.sayFrozen": "One slow lambda <b>blocks the whole loop</b>: no motor update, no web page, no OLED until it's done. That's why the camera decoding moved to core 0!",

    "cf.title": "🖱️➡️🛞 From a click to the wheels", "cf.hint": "Try it: press Next (or Auto) and follow the orange ball.",
    "cf.0": "You click <b>Forward</b>. The browser sends <code>POST /button/Forward/press</code> over Wi-Fi.",
    "cf.1": "The board's <b>web server</b> finds the entity called “Forward” and presses it.",
    "cf.2": "The button's <code>on_press</code> runs: <code>script.execute: drive(x = 0, y = 1)</code>.",
    "cf.3": "The <b>drive</b> script only writes down the wish: “x = 0, y = 1, at this time”. It doesn't touch the motors!",
    "cf.4": "The wish waits in <b>global variables</b>: <code>drive_x</code>, <code>drive_y</code>, <code>last_cmd</code>.",
    "cf.5": "Every <b>40 ms</b> the drive loop wakes up: checks the timeout, mixes x/y into left/right, ramps up smoothly.",
    "cf.6": "The <b>hbridge</b> component turns “60 % forward” into two PWM signals on GPIO13/2 and 15/14.",
    "cf.7": "The <b>L9110</b> chips switch the battery onto the motors: the wheels turn! 1 s later, with no new click, everything stops.",

    "js.title": "🕹️ The joystick maths: (x, y) → left and right wheels", "js.hint": "Try it: drag the blue knob. Watch the wheel bars, the formulas and the robot.",
    "js.idle": "Let go = x = 0, y = 0 = stop. The wheels stop <b>at once</b> (only speeding up is smooth).",
    "js.spin": "Only x: left wheel forward, right wheel backward. The robot <b>spins on the spot</b>!",
    "js.drive": "L = y + x, R = y − x. When one wheel turns faster than the other, the robot <b>curves</b>. The bars climb slowly: that's the <b>ramp</b> (+10 % every 40 ms).",

    "wd.title": "⏱️ The watchdog: no news = stop", "wd.hint": "Try it: click Forward once. Then turn the Drive pad on, and cut the Wi-Fi.",
    "wd.wifiOk": "Wi-Fi OK", "wd.wifiLost": "Wi-Fi lost", "wd.since": "since last command: {0} s",
    "wd.click": "One click = drive for <b>1 second</b>. Click again to keep going.",
    "wd.pad": "The Drive pad sends a command <b>6 times a second</b>, so the timer never reaches 1 s.",
    "wd.lost": "📵 The phone lost Wi-Fi: no more commands, so after 1 s the robot <b>stops by itself</b>. No runaway robot!",
    "wd.stopped": "More than 1 s without a command: <b>stop</b>, wheels braked.",

    "lb.title": "💡 The two LED rings: 16 bits, 16 LEDs", "lb.hint": "Try it: change the mode and the step time. Watch the 16-bit number. (The firmware calls the two rings the “LED bar”.)",
    "lb.say": "Each frame, the firmware computes a <b>16-bit number</b>: bit = 1 → LED on. Bits 0–7 = the yellow ring (U3), bits 8–15 = the green ring (U5), clockwise from the top. Same maths as on the board (loops.yaml). Binary counter step: {0}",

    "dt.title": "🖼️ Grey picture on a black-and-white screen", "dt.hint": "Try it: change the brightness, or paint on the grey picture with your finger/mouse.",
    "dt.grey": "camera (grey)", "dt.thr": "black or white?", "dt.fs": "Floyd–Steinberg dithering", "dt.bright": "Brightness", "dt.clear": "Clean",
    "dt.say": "The OLED pixels are only <b>on or off</b>. Cutting at 50 % loses the details. Dithering passes each pixel's error to its neighbours, so <b>grey becomes a dot pattern</b>: your eye mixes it back to grey. That's the viewfinder!",

    "tu.title": "🐢 Turtle: program the robot", "tu.hint": "Try it: pick an example or write your own (F, B, L, R, W, BEEP, SPEED, REPEAT n [ … ]).",
    "tu.examples": "Examples", "tu.run": "Run", "tu.stop": "Stop", "tu.running": "Running {0} steps…", "tu.done": "Done: {0} steps.",
    "tu.e1": "“]” without “[”", "tu.e2": "“[” without REPEAT", "tu.e3": "{0} needs a number", "tu.e4": "REPEAT n needs “[”",
    "tu.e5": "REPEAT takes 1 to 400", "tu.e6": "more than 400 steps", "tu.e7": "unknown command: {0}", "tu.e8": "missing “]”",

    "mo.title": "📡 Morse code: text → beeps and flashes", "mo.hint": "Try it: type a word and send it (sound on!).",
    "mo.send": "Send", "mo.sound": "Sound",
    "mo.say": "Dot = 1 unit, dash = 3 units, gap between letters = 3, between words = 7. The robot does the same with its buzzer and RGB LEDs, and can <b>read</b> Morse from its switch!",

    "ey.title": "👀 The robot's eyes", "ey.hint": "Try it: pick a mood and move your mouse (or finger) over the screen.",
    "ey.mood": "Mood", "ey.say": "Mood: <b>{0}</b>. Two rounded rectangles + a few shapes cut out in black (cheeks, brows, lids). Same drawing code as the OLED, 128 × 64 pixels.",
  },

  fr: {
    "w.pause": "Pause", "w.play": "Lecture", "w.restart": "Recommencer", "w.back": "Retour", "w.next": "Suivant", "w.auto": "Auto",

    "pf.title": "⚡ Suis l'électricité", "pf.hint": "Essaie : branche l'USB-C, bascule l'interrupteur, allume les moteurs. Regarde la batterie.",
    "pf.charger": "chargeur", "pf.switch": "Interr.", "pf.plug": "Brancher l'USB-C", "pf.unplug": "Débrancher l'USB-C", "pf.sw": "Interrupteur",
    "pf.motors": "Moteurs",
    "pf.charging": "🔌 <b>En charge :</b> USB-C → TP4056 → batterie. La lumière rouge veut dire « ça se remplit ».",
    "pf.full": "✅ <b>Batterie pleine :</b> le chargeur s'arrête et la lumière passe au vert.",
    "pf.on": "🔋 <b>Robot allumé :</b> la batterie alimente VCC (moteurs, LED RGB) et le régulateur 3,3 V (ESP32 et le reste).",
    "pf.motorsOn": "Les moteurs sont les plus gourmands : regarde la batterie baisser plus vite !",
    "pf.empty": "🪫 <b>Batterie vide.</b> Tout s'arrête. Branche l'USB-C pour la charger.",
    "pf.off": "💤 Interrupteur sur arrêt, pas d'USB : rien ne bouge. Rien sur la carte ne tourne directement sur l'USB, tout vient de la batterie.",

    "cc.title": "🔌 Pourquoi deux minuscules résistances font marcher l'USB-C", "cc.hint": "Essaie : enlève R10/R11 et regarde ce que fait le chargeur.",
    "cc.charger": "Chargeur", "cc.board": "Notre carte", "cc.fitted": "R10 + R11 soudées", "cc.missing": "R10 + R11 absentes",
    "cc.yes": "« Je vois un appareil : 5 V ! »", "cc.no": "« Il y a quelqu'un ? …non : 0 V. »",
    "cc.sayYes": "Un chargeur USB-C <b>vérifie d'abord le fil CC</b>. Il trouve 5,1 kΩ vers la masse : il sait qu'un appareil est branché et allume le 5 V.",
    "cc.sayNo": "Pas de résistances : le chargeur croit que le câble est vide et <b>n'allume jamais le 5 V</b>. C'est une règle de sécurité : une prise USB-C nue doit rester morte.",

    "chg.title": "🔋 Comment on charge une batterie lithium", "chg.hint": "Regarde les deux courbes : rouge = tension, bleu = courant.",
    "chg.cc": "courant constant", "chg.cv": "tension constante", "chg.full": "plein", "chg.time": "temps →  (environ 2 heures pour 1000 mAh)",
    "chg.sayCC": "Phase 1 : le TP4056 pousse <b>500 mA constants</b> (réglés par R17). La tension monte.",
    "chg.sayCV": "Phase 2 : la batterie atteint <b>4,2 V</b>. Le chargeur tient la tension et le courant baisse doucement.",
    "chg.sayFull": "Le courant passe sous environ 50 mA : <b>plein !</b> Le chargeur s'arrête et la LED passe au vert.",

    "ldo.title": "📉 Le régulateur : toujours 3,3 V", "ldo.hint": "Essaie : bouge la tension de la batterie, ou appuie sur « Vider » et regarde la tête de l'ESP32.",
    "ldo.in": "batterie (entrée)", "ldo.out": "3V3 (sortie)", "ldo.batt": "Batterie", "ldo.drain": "Vider la batterie",
    "ldo.ok": "Entrée : {0} V → sortie : <b>exactement 3,3 V</b>. Les {1} V en trop deviennent un peu de chaleur 🔥.",
    "ldo.drop": "La batterie est trop basse ({0} V) : le régulateur a besoin d'environ 0,25 V de plus, donc la sortie suit la batterie : <b>{1} V</b>. Ça marche encore…",
    "ldo.reset": "Plus que {0} V : le <b>détecteur de sous-tension redémarre l'ESP32</b>. Il faut charger !",

    "hb.title": "🔀 Le pont en H : faire tourner un moteur dans les deux sens", "hb.hint": "Essaie : appuie sur chaque bouton et suis le courant (points orange).",
    "hb.b.fwd": "Avant", "hb.b.back": "Arrière", "hb.b.off": "Roue libre", "hb.b.brake": "Frein", "hb.b.short": "Court-circuit !",
    "hb.fwd": "S1 et S4 fermés : le courant traverse le moteur <b>de gauche à droite</b>. Il tourne en avant.",
    "hb.back": "S2 et S3 fermés : le courant va <b>de droite à gauche</b>. Même moteur, sens inverse !",
    "hb.off": "Tous les interrupteurs ouverts : pas de courant. La roue <b>continue sur sa lancée</b> et ralentit doucement.",
    "hb.brake": "Les deux fils du moteur reliés ensemble : le moteur qui tourne se freine lui-même et <b>s'arrête vite</b>. C'est le frein du firmware.",
    "hb.short": "⚠️ S1 et S3 ensemble relient VCC directement à GND : un <b>court-circuit</b> ! Le L9110 est conçu pour que ça n'arrive jamais.",

    "pwm.title": "〰️ La PWM : imiter une tension plus basse en clignotant vite", "pwm.hint": "Essaie : bouge le curseur. (Ralenti 1000 fois : en vrai ça clignote 5000 fois par seconde.)",
    "pwm.duty": "Temps allumé", "pwm.avg": "moyenne {0} V",
    "pwm.say": "Le moteur est alimenté <b>{0} %</b> du temps. Il est trop lourd pour suivre chaque clignotement, il ressent donc la moyenne : <b>{1} V</b>. Plus de temps allumé = roue plus rapide.",

    "np.title": "🌈 Un fil, quatre couleurs : le train des LED RGB", "np.hint": "Essaie : choisis des couleurs, envoie-les. Puis casse D2 et renvoie.",
    "np.send": "Envoyer les couleurs", "np.break": "Casser D2", "np.broken": "D2 est cassée",
    "np.sending": "L'ESP32 envoie <b>4 × 24 bits</b> sur GPIO4. Chaque LED garde les <b>24 premiers bits</b> qu'elle voit et passe le reste.",
    "np.dead": "💀 D2 est morte : elle ne transmet plus les données, donc <b>D1 et D4 restent éteintes</b>. Sur une vraie carte, vérifie la première LED éteinte !",
    "np.done": "✅ Chaque LED a reçu sa couleur. Une courte pause leur dit à toutes : « affichez maintenant ! »",

    "i2c.title": "📮 L'I²C : deux fils, plusieurs puces, une adresse chacune", "i2c.hint": "Essaie : envoie un message à chaque adresse. Qui répond ?",
    "i2c.boss": "le chef", "i2c.asking": "L'ESP32 crie l'adresse <b>{0}</b> sur SDA. Toutes les puces écoutent…",
    "i2c.me": "c'est moi !", "i2c.notme": "pas moi",
    "i2c.ack": "La puce à <b>{0}</b> répond « ACK » en tirant SDA à 0 pendant un coup d'horloge. Ils peuvent maintenant parler.",
    "i2c.nack": "Personne n'habite à <b>{0}</b> : pas d'ACK (« NACK »). Le test de production utilise exactement ça pour vérifier que chaque puce est soudée !",

    "pcf.title": "💡 Pourquoi écrire 0 allume une LED", "pcf.hint": "Essaie : clique sur une colonne pour changer son bit.",
    "pcf.all0": "Tout à 0", "pcf.all1": "Tout à 1", "pcf.count": "+1",
    "pcf.say": "Un <b>0</b> ferme l'interrupteur dans le PCF8574A : le courant va 3V3 → LED → 220 Ω → broche → GND, et la LED s'allume. Un <b>1</b> laisse la broche presque flottante : éteinte. {0} LED allumée(s), environ {1} mA.",

    "bz.title": "🎵 Le buzzer : un signal carré qu'on entend", "bz.hint": "Essaie : maintiens une touche ou le bouton (mets le son !).",
    "bz.freq": "Fréquence", "bz.hold": "Maintenir pour jouer", "bz.tune": "Mélodie de démarrage",
    "bz.say": "<b>{0} Hz</b> ≈ note <b>{1}</b> : la broche bascule {0} fois par seconde (une onde toutes les {2} ms). Fréquence plus haute = note plus aiguë.",

    "g0.title": "🕵️ Lire un bouton sur une broche d'horloge à 20 MHz", "g0.hint": "Essaie : maintiens l'interrupteur, puis coupe la caméra.",
    "g0.hold": "Maintenir l'interrupteur", "g0.camon": "Horloge caméra ON", "g0.camoff": "Caméra OFF",
    "g0.pressed": "200 zéros : APPUYÉ", "g0.notpressed": "vu ~{0} uns : pas appuyé",
    "g0.sayN": "L'horloge fait basculer la broche tout le temps, alors le firmware <b>regarde 200 fois</b>. S'il voit un seul 1, personne n'appuie.",
    "g0.sayP": "Un interrupteur appuyé tient la ligne à 0 : <b>chaque échantillon vaut 0</b>. C'est un appui !",
    "g0.sayOff": "Pas de caméra, pas d'horloge : R4 tire la broche à 1. Toujours pas appuyé.",

    "sp.title": "🚦 Reset : l'ESP32 vérifie quatre broches avant de démarrer", "sp.hint": "Essaie : appuie sur Reset. Puis maintiens SW1, ou câble mal GPIO12, et recommence.",
    "sp.pin": "Broche", "sp.part": "Sur la carte", "sp.level": "Niveau", "sp.check": "OK ?",
    "sp.sw1on": "SW1 maintenu", "sp.sw1off": "Maintenir SW1", "sp.bad12on": "GPIO12 tirée en haut", "sp.bad12off": "Mal câbler GPIO12",
    "sp.reset": "Reset", "sp.high": "haut", "sp.low": "bas", "sp.checking": "L'ESP32 lit une fois GPIO0, 2, 12 et 15…",
    "sp.rok": "🚀 GPIO0 en haut, GPIO12 en bas : <b>démarrage normal</b>, le firmware tourne.",
    "sp.rdl": "📥 GPIO0 en bas : <b>mode téléchargement</b>. L'ESP32 attend un nouveau firmware par les broches série. C'est comme ça qu'on fait le premier flash !",
    "sp.r12": "😵 GPIO12 en haut = « ma flash tourne en 1,8 V ». Faux ! <b>La carte ne démarre pas.</b> C'est pour ça que le buzzer (un piézo, sans chemin pour le courant continu) est un choix sûr.",
    "sp.idle": "Appuie sur <b>Reset</b> pour voir les vérifications du démarrage.",

    "pipe.title": "🏭 Du YAML au robot qui roule", "pipe.hint": "Essaie : appuie sur Compiler et suis le fichier à chaque étape.",
    "pipe.build": "Compiler !", "pipe.s0": "YAML", "pipe.s1": "ESPHome", "pipe.s2": "PlatformIO", "pipe.s3": "firmware.bin", "pipe.s4": "Envoi", "pipe.s5": "Carte",
    "pipe.d0": "Tu écris <b>ce que</b> la carte possède : un bouton « Forward » qui lance le script <code>drive</code>.",
    "pipe.d1": "ESPHome vérifie le YAML et <b>écrit le C++ pour toi</b> : un objet par bouton, lumière, capteur…",
    "pipe.d2": "PlatformIO <b>compile</b> des milliers de fichiers C++ en code machine ESP32. Pause café : environ 3 minutes la première fois.",
    "pipe.d3": "Un seul fichier : <b>firmware.bin</b>, 1,46 Mo d'instructions que l'ESP32 comprend.",
    "pipe.d4": "Envoyé par USB la première fois, puis <b>par Wi-Fi</b>. L'OLED montre la progression.",
    "pipe.d5": "L'ESP32 redémarre sur le nouveau firmware, rejoint le Wi-Fi et sert sa page web. 🎉",

    "ml.title": "🔄 La boucle principale : une chose à la fois", "ml.hint": "Essaie : active le code lent et regarde ce qui gèle.",
    "ml.core1": "cœur 1", "ml.core0": "cœur 0 (en parallèle)", "ml.capture": "capture caméra", "ml.decoder": "décodeur JPEG",
    "ml.slowOn": "Code lent : ON (200 ms)", "ml.slowOff": "Ajouter du code lent", "ml.laps": "{0} tours", "ml.frozen": "moteurs et page gelés !", "ml.fine": "tout est fluide",
    "ml.say": "Le cœur 1 visite chaque composant à tour de rôle, des centaines de fois par seconde (ralenti ici). Le cœur 0 s'occupe du Wi-Fi et du décodage caméra <b>en même temps</b>.",
    "ml.sayFrozen": "Un seul lambda lent <b>bloque toute la boucle</b> : pas de mise à jour des moteurs, ni de la page web, ni de l'OLED avant qu'il finisse. C'est pour ça que le décodage caméra est parti sur le cœur 0 !",

    "cf.title": "🖱️➡️🛞 D'un clic aux roues", "cf.hint": "Essaie : appuie sur Suivant (ou Auto) et suis la balle orange.",
    "cf.0": "Tu cliques sur <b>Forward</b>. Le navigateur envoie <code>POST /button/Forward/press</code> par le Wi-Fi.",
    "cf.1": "Le <b>serveur web</b> de la carte trouve l'entité « Forward » et l'appuie.",
    "cf.2": "Le <code>on_press</code> du bouton s'exécute : <code>script.execute: drive(x = 0, y = 1)</code>.",
    "cf.3": "Le script <b>drive</b> note seulement le souhait : « x = 0, y = 1, à cette heure ». Il ne touche pas aux moteurs !",
    "cf.4": "Le souhait attend dans des <b>variables globales</b> : <code>drive_x</code>, <code>drive_y</code>, <code>last_cmd</code>.",
    "cf.5": "Toutes les <b>40 ms</b>, la boucle de conduite se réveille : vérifie le délai, mélange x/y en gauche/droite, accélère en douceur.",
    "cf.6": "Le composant <b>hbridge</b> transforme « 60 % en avant » en deux signaux PWM sur GPIO13/2 et 15/14.",
    "cf.7": "Les <b>L9110</b> envoient la batterie dans les moteurs : les roues tournent ! 1 s plus tard, sans nouveau clic, tout s'arrête.",

    "js.title": "🕹️ Les maths du joystick : (x, y) → roues gauche et droite", "js.hint": "Essaie : fais glisser le bouton bleu. Regarde les barres, les formules et le robot.",
    "js.idle": "Lâcher = x = 0, y = 0 = arrêt. Les roues s'arrêtent <b>tout de suite</b> (seule l'accélération est progressive).",
    "js.spin": "Seulement x : roue gauche en avant, roue droite en arrière. Le robot <b>tourne sur place</b> !",
    "js.drive": "L = y + x, R = y − x. Quand une roue tourne plus vite que l'autre, le robot <b>fait un virage</b>. Les barres montent doucement : c'est la <b>rampe</b> (+10 % toutes les 40 ms).",

    "wd.title": "⏱️ Le chien de garde : pas de nouvelles = arrêt", "wd.hint": "Essaie : clique une fois sur Forward. Puis active le Drive pad, et coupe le Wi-Fi.",
    "wd.wifiOk": "Wi-Fi OK", "wd.wifiLost": "Wi-Fi perdu", "wd.since": "depuis la dernière commande : {0} s",
    "wd.click": "Un clic = rouler pendant <b>1 seconde</b>. Reclique pour continuer.",
    "wd.pad": "Le Drive pad envoie une commande <b>6 fois par seconde</b> : le chrono n'atteint jamais 1 s.",
    "wd.lost": "📵 Le téléphone a perdu le Wi-Fi : plus de commandes, donc après 1 s le robot <b>s'arrête tout seul</b>. Pas de robot fugueur !",
    "wd.stopped": "Plus d'1 s sans commande : <b>arrêt</b>, roues freinées.",

    "lb.title": "💡 Les deux anneaux de LED : 16 bits, 16 LED", "lb.hint": "Essaie : change le mode et le pas. Regarde le nombre de 16 bits. (Le firmware appelle les deux anneaux la « LED bar ».)",
    "lb.say": "À chaque image, le firmware calcule un <b>nombre de 16 bits</b> : bit = 1 → LED allumée. Bits 0–7 = l'anneau jaune (U3), bits 8–15 = l'anneau vert (U5), dans le sens des aiguilles d'une montre depuis le haut. Mêmes calculs que sur la carte (loops.yaml). Compteur binaire : {0}",

    "dt.title": "🖼️ Une image grise sur un écran noir et blanc", "dt.hint": "Essaie : change la luminosité, ou peins sur l'image grise avec ton doigt ou ta souris.",
    "dt.grey": "caméra (gris)", "dt.thr": "noir ou blanc ?", "dt.fs": "tramage Floyd–Steinberg", "dt.bright": "Luminosité", "dt.clear": "Effacer",
    "dt.say": "Les pixels de l'OLED sont seulement <b>allumés ou éteints</b>. Couper à 50 % perd les détails. Le tramage passe l'erreur de chaque pixel à ses voisins : <b>le gris devient un motif de points</b>, et ton œil le remélange en gris. C'est le viseur !",

    "tu.title": "🐢 La Tortue : programme le robot", "tu.hint": "Essaie : choisis un exemple ou écris le tien (F, B, L, R, W, BEEP, SPEED, REPEAT n [ … ]).",
    "tu.examples": "Exemples", "tu.run": "Lancer", "tu.stop": "Stop", "tu.running": "En cours : {0} étapes…", "tu.done": "Fini : {0} étapes.",
    "tu.e1": "« ] » sans « [ »", "tu.e2": "« [ » sans REPEAT", "tu.e3": "{0} a besoin d'un nombre", "tu.e4": "REPEAT n a besoin de « [ »",
    "tu.e5": "REPEAT prend 1 à 400", "tu.e6": "plus de 400 étapes", "tu.e7": "commande inconnue : {0}", "tu.e8": "il manque « ] »",

    "mo.title": "📡 Le Morse : du texte en bips et en flashs", "mo.hint": "Essaie : tape un mot et envoie-le (mets le son !).",
    "mo.send": "Envoyer", "mo.sound": "Son",
    "mo.say": "Point = 1 unité, trait = 3 unités, pause entre lettres = 3, entre mots = 7. Le robot fait pareil avec son buzzer et ses LED RGB, et sait même <b>lire</b> le Morse tapé sur son interrupteur !",

    "ey.title": "👀 Les yeux du robot", "ey.hint": "Essaie : choisis une humeur et passe ta souris (ou ton doigt) sur l'écran.",
    "ey.mood": "Humeur", "ey.say": "Humeur : <b>{0}</b>. Deux rectangles arrondis + quelques formes découpées en noir (joues, sourcils, paupières). Le même code de dessin que sur l'OLED, 128 × 64 pixels.",
  },

  ar: {
    "w.pause": "إيقاف مؤقت", "w.play": "تشغيل", "w.restart": "من البداية", "w.back": "رجوع", "w.next": "التالي", "w.auto": "تلقائي",

    "pf.title": "⚡ اتبع الكهرباء", "pf.hint": "جرّب: صِل USB-C، اقلب المفتاح، شغّل المحرّكات. وراقب البطارية.",
    "pf.charger": "شاحن", "pf.switch": "المفتاح", "pf.plug": "صِل USB-C", "pf.unplug": "افصل USB-C", "pf.sw": "المفتاح",
    "pf.motors": "المحرّكات",
    "pf.charging": "🔌 <b>يشحن:</b> USB-C ← TP4056 ← البطارية. الضوء الأحمر يعني «تمتلئ».",
    "pf.full": "✅ <b>البطارية ممتلئة:</b> يتوقف الشاحن ويصير الضوء أخضر.",
    "pf.on": "🔋 <b>الروبوت يعمل:</b> البطارية تغذّي VCC (المحرّكات ومصابيح RGB) ومنظّم 3.3 V (ESP32 والباقي).",
    "pf.motorsOn": "المحرّكات أكثر ما يستهلك الطاقة: انظر كيف تنزل البطارية أسرع!",
    "pf.empty": "🪫 <b>البطارية فارغة.</b> يتوقف كل شيء. صِل USB-C لشحنها.",
    "pf.off": "💤 المفتاح على الإيقاف ولا USB: لا شيء يتحرّك. لا شيء على اللوحة يعمل من USB مباشرة، كل شيء يأتي من البطارية.",

    "cc.title": "🔌 لماذا تجعل مقاومتان صغيرتان USB-C يعمل", "cc.hint": "جرّب: أزل R10/R11 وانظر ماذا يفعل الشاحن.",
    "cc.charger": "الشاحن", "cc.board": "لوحتنا", "cc.fitted": "R10 + R11 ملحومتان", "cc.missing": "R10 + R11 غائبتان",
    "cc.yes": "«أرى جهازًا: 5 V!»", "cc.no": "«هل من أحد؟ …لا: 0 V.»",
    "cc.sayYes": "شاحن USB-C <b>يفحص سلك CC أولًا</b>. يجد 5.1 kΩ إلى الأرضي، فيعرف أن جهازًا موصول ويشغّل 5 V.",
    "cc.sayNo": "بلا مقاومات يظنّ الشاحن أن الكابل فارغ و<b>لا يشغّل 5 V أبدًا</b>. إنها قاعدة أمان: قابس USB-C عارٍ يجب أن يبقى بلا جهد.",

    "chg.title": "🔋 كيف تُشحن بطارية الليثيوم", "chg.hint": "راقب المنحنيين: الأحمر = الجهد، الأزرق = التيار.",
    "chg.cc": "تيار ثابت", "chg.cv": "جهد ثابت", "chg.full": "ممتلئة", "chg.time": "الزمن ←  (نحو ساعتين لبطارية 1000 mAh)",
    "chg.sayCC": "المرحلة 1: يدفع TP4056 <b>تيارًا ثابتًا 500 mA</b> (تحدّده R17). والجهد يصعد.",
    "chg.sayCV": "المرحلة 2: بلغت البطارية <b>4.2 V</b>. يثبّت الشاحن الجهد، والتيار ينزل ببطء.",
    "chg.sayFull": "نزل التيار تحت نحو 50 mA: <b>ممتلئة!</b> يتوقف الشاحن ويصير الضوء أخضر.",

    "ldo.title": "📉 المنظّم: 3.3 V دائمًا", "ldo.hint": "جرّب: حرّك جهد البطارية، أو اضغط «فرّغ» وراقب وجه ESP32.",
    "ldo.in": "البطارية (الدخل)", "ldo.out": "3V3 (الخرج)", "ldo.batt": "البطارية", "ldo.drain": "فرّغ البطارية",
    "ldo.ok": "الدخل: {0} V ← الخرج: <b>3.3 V بالضبط</b>. الـ{1} V الزائدة تتحوّل إلى قليل من الحرارة 🔥.",
    "ldo.drop": "البطارية منخفضة جدًا ({0} V): يحتاج المنظّم نحو 0.25 V زيادة، فيتبع الخرجُ البطاريةَ: <b>{1} V</b>. ما زال يعمل…",
    "ldo.reset": "لم يبقَ إلا {0} V: <b>كاشف انخفاض الجهد يعيد تشغيل ESP32</b>. حان وقت الشحن!",

    "hb.title": "🔀 جسر H: تدوير المحرّك في الاتجاهين", "hb.hint": "جرّب: اضغط كل زرّ واتبع التيار (النقاط البرتقالية).",
    "hb.b.fwd": "أمام", "hb.b.back": "خلف", "hb.b.off": "دوران حرّ", "hb.b.brake": "فرملة", "hb.b.short": "قصر!",
    "hb.fwd": "S1 وS4 مغلقان: يمرّ التيار في المحرّك <b>من اليسار إلى اليمين</b>. يدور إلى الأمام.",
    "hb.back": "S2 وS3 مغلقان: يمرّ التيار <b>من اليمين إلى اليسار</b>. المحرّك نفسه، والاتجاه معاكس!",
    "hb.off": "كل المفاتيح مفتوحة: لا تيار. العجلة <b>تدور حرّة</b> ثم تبطئ شيئًا فشيئًا.",
    "hb.brake": "سلكا المحرّك موصولان معًا: المحرّك الدائر يقاوم نفسه و<b>يتوقف بسرعة</b>. هذه فرملة البرنامج الثابت.",
    "hb.short": "⚠️ S1 وS3 معًا يصلان VCC بـGND مباشرة: <b>قصر كهربائي</b>! شريحة L9110 مصمّمة بحيث لا يحدث هذا أبدًا.",

    "pwm.title": "〰️ PWM: تقليد جهد أقل بالوميض السريع", "pwm.hint": "جرّب: حرّك المؤشّر. (مبطّأ 1000 مرة: في الحقيقة يومض 5000 مرة في الثانية.)",
    "pwm.duty": "زمن التشغيل", "pwm.avg": "المتوسط {0} V",
    "pwm.say": "المحرّك يعمل <b>{0} %</b> من الوقت. هو أثقل من أن يتبع كل ومضة، فيشعر بالمتوسط: <b>{1} V</b>. زمن تشغيل أطول = عجلة أسرع.",

    "np.title": "🌈 سلك واحد وأربعة ألوان: قطار مصابيح RGB", "np.hint": "جرّب: اختر ألوانًا وأرسلها. ثم اكسر D2 وأرسل من جديد.",
    "np.send": "أرسل الألوان", "np.break": "اكسر D2", "np.broken": "D2 مكسور",
    "np.sending": "يرسل ESP32 ‏<b>4 × 24 بتًّا</b> على GPIO4. كل مصباح يحتفظ بـ<b>أول 24 بتًّا</b> يراها ويمرّر الباقي.",
    "np.dead": "💀 D2 تالف: لا يمرّر البيانات، فـ<b>يبقى D1 وD4 مطفأين</b>. في لوحة حقيقية افحص أول مصباح مطفأ!",
    "np.done": "✅ أخذ كل مصباح لونه. توقّف قصير يقول لها كلها: «اعرضي الآن!»",

    "i2c.title": "📮 I²C: سلكان، شرائح كثيرة، ولكل منها عنوان", "i2c.hint": "جرّب: أرسل رسالة إلى كل عنوان. من يجيب؟",
    "i2c.boss": "الرئيس", "i2c.asking": "ينادي ESP32 العنوان <b>{0}</b> على SDA. كل الشرائح تسمع…",
    "i2c.me": "هذا أنا!", "i2c.notme": "لست أنا",
    "i2c.ack": "الشريحة عند <b>{0}</b> تجيب «ACK» بسحب SDA إلى 0 مدة نبضة ساعة. الآن يمكنهما التحدّث.",
    "i2c.nack": "لا أحد عند <b>{0}</b>: لا ACK (أي «NACK»). اختبار الإنتاج يستعمل هذا بالضبط ليتحقّق من لحام كل شريحة!",

    "pcf.title": "💡 لماذا كتابة 0 تضيء المصباح", "pcf.hint": "جرّب: انقر على عمود لتقلب بتّه.",
    "pcf.all0": "الكل 0", "pcf.all1": "الكل 1", "pcf.count": "+1",
    "pcf.say": "الـ<b>0</b> يغلق المفتاح داخل PCF8574A: يمرّ التيار 3V3 ← المصباح ← 220 Ω ← الطرف ← GND، فيضيء المصباح. والـ<b>1</b> يترك الطرف شبه عائم: مطفأ. {0} مصباح مضاء، نحو {1} mA.",

    "bz.title": "🎵 الطنّان: موجة مربّعة تسمعها", "bz.hint": "جرّب: اضغط مطوّلًا على مفتاح أو على الزرّ (شغّل الصوت!).",
    "bz.freq": "التردد", "bz.hold": "اضغط للعزف", "bz.tune": "لحن الإقلاع",
    "bz.say": "<b>{0} Hz</b> ≈ النغمة <b>{1}</b>: يتبدّل الطرف {0} مرة في الثانية (موجة كل {2} ms). تردد أعلى = نغمة أحدّ.",

    "g0.title": "🕵️ قراءة زرّ على طرف ساعة بتردد 20 MHz", "g0.hint": "جرّب: اضغط على المفتاح مطوّلًا، ثم أطفئ الكاميرا.",
    "g0.hold": "اضغط على المفتاح", "g0.camon": "ساعة الكاميرا تعمل", "g0.camoff": "الكاميرا مطفأة",
    "g0.pressed": "200 صفر: مضغوط", "g0.notpressed": "رأى نحو {0} واحدًا: غير مضغوط",
    "g0.sayN": "الساعة تقلب الطرف طوال الوقت، لذلك <b>ينظر البرنامج 200 مرة</b>. إن رأى 1 واحدًا فلا أحد يضغط.",
    "g0.sayP": "المفتاح المضغوط يُمسك الخط على 0: <b>كل العيّنات أصفار</b>. هذه ضغطة!",
    "g0.sayOff": "لا كاميرا ولا ساعة: R4 تسحب الطرف إلى 1. ما زال غير مضغوط.",

    "sp.title": "🚦 إعادة التشغيل: يفحص ESP32 أربعة أطراف قبل أن يبدأ", "sp.hint": "جرّب: اضغط Reset. ثم اضغط SW1 أو صِل GPIO12 خطأً وأعد.",
    "sp.pin": "الطرف", "sp.part": "على اللوحة", "sp.level": "المستوى", "sp.check": "سليم؟",
    "sp.sw1on": "SW1 مضغوط", "sp.sw1off": "اضغط SW1", "sp.bad12on": "GPIO12 مرفوع", "sp.bad12off": "صِل GPIO12 خطأً",
    "sp.reset": "Reset", "sp.high": "مرتفع", "sp.low": "منخفض", "sp.checking": "يقرأ ESP32 الأطراف GPIO0 و2 و12 و15 مرة واحدة…",
    "sp.rok": "🚀 GPIO0 مرتفع وGPIO12 منخفض: <b>إقلاع عادي</b>، والبرنامج الثابت يعمل.",
    "sp.rdl": "📥 GPIO0 منخفض: <b>وضع التحميل</b>. ينتظر ESP32 برنامجًا جديدًا عبر الأطراف التسلسلية. هكذا يتمّ التحميل الأول!",
    "sp.r12": "😵 GPIO12 مرتفع = «ذاكرتي تعمل بـ1.8 V». خطأ! <b>اللوحة لن تقلع.</b> لهذا كان الطنّان الكهرضغطي (بلا مسار للتيار المستمر) خيارًا آمنًا.",
    "sp.idle": "اضغط <b>Reset</b> لترى فحوص الإقلاع.",

    "pipe.title": "🏭 من YAML إلى روبوت يعمل", "pipe.hint": "جرّب: اضغط «ابنِ» واتبع الملف في كل خطوة.",
    "pipe.build": "ابنِ!", "pipe.s0": "YAML", "pipe.s1": "ESPHome", "pipe.s2": "PlatformIO", "pipe.s3": "firmware.bin", "pipe.s4": "الرفع", "pipe.s5": "اللوحة",
    "pipe.d0": "تكتب <b>ما</b> في اللوحة: زرّ اسمه «Forward» يشغّل سكربت <code>drive</code>.",
    "pipe.d1": "يفحص ESPHome ملف YAML و<b>يكتب لك C++</b>: كائن لكل زرّ وضوء وحسّاس…",
    "pipe.d2": "يبني PlatformIO آلاف ملفات C++ <b>ويحوّلها</b> إلى شيفرة آلة لـESP32. استراحة: نحو 3 دقائق في المرة الأولى.",
    "pipe.d3": "ملف واحد: <b>firmware.bin</b>، فيه 1.46 MB من التعليمات التي يفهمها ESP32.",
    "pipe.d4": "يُرسل عبر USB أول مرة، ثم <b>عبر Wi-Fi</b>. والشاشة تعرض التقدّم.",
    "pipe.d5": "يعيد ESP32 التشغيل على البرنامج الجديد، وينضم إلى Wi-Fi ويقدّم صفحته. 🎉",

    "ml.title": "🔄 الحلقة الرئيسية: شيء واحد في كل مرة", "ml.hint": "جرّب: شغّل الشيفرة البطيئة وانظر ماذا يتجمّد.",
    "ml.core1": "النواة 1", "ml.core0": "النواة 0 (بالتوازي)", "ml.capture": "التقاط الكاميرا", "ml.decoder": "مفكّك JPEG",
    "ml.slowOn": "شيفرة بطيئة: تعمل (200 ms)", "ml.slowOff": "أضف شيفرة بطيئة", "ml.laps": "{0} دورة", "ml.frozen": "المحرّكات والصفحة متجمّدة!", "ml.fine": "كل شيء سلس",
    "ml.say": "تزور النواة 1 كل مكوّن بدوره، مئات المرات في الثانية (مبطّأة هنا). والنواة 0 تتولّى Wi-Fi وفكّ ترميز الكاميرا <b>في الوقت نفسه</b>.",
    "ml.sayFrozen": "lambda بطيئة واحدة <b>توقف الحلقة كلها</b>: لا تحديث للمحرّكات ولا للصفحة ولا للشاشة حتى تنتهي. لهذا نُقل فكّ ترميز الكاميرا إلى النواة 0!",

    "cf.title": "🖱️⬅️🛞 من النقرة إلى العجلات", "cf.hint": "جرّب: اضغط «التالي» (أو «تلقائي») واتبع الكرة البرتقالية.",
    "cf.0": "تنقر <b>Forward</b>. يرسل المتصفح <code>POST /button/Forward/press</code> عبر Wi-Fi.",
    "cf.1": "<b>خادم الويب</b> في اللوحة يجد الكيان المسمّى «Forward» ويضغطه.",
    "cf.2": "يعمل <code>on_press</code> الخاص بالزرّ: <code>script.execute: drive(x = 0, y = 1)</code>.",
    "cf.3": "سكربت <b>drive</b> يكتب الرغبة فقط: «x = 0، y = 1، في هذا الوقت». لا يلمس المحرّكين!",
    "cf.4": "تنتظر الرغبة في <b>متغيّرات عامة</b>: <code>drive_x</code> و<code>drive_y</code> و<code>last_cmd</code>.",
    "cf.5": "كل <b>40 ms</b> تستيقظ حلقة القيادة: تفحص المهلة، وتمزج x/y إلى يسار/يمين، وتسرّع بنعومة.",
    "cf.6": "مكوّن <b>hbridge</b> يحوّل «60 % إلى الأمام» إلى إشارتَي PWM على GPIO13/2 و15/14.",
    "cf.7": "شريحتا <b>L9110</b> توصلان البطارية بالمحرّكين: العجلات تدور! وبعد ثانية بلا نقرة جديدة يتوقف كل شيء.",

    "js.title": "🕹️ رياضيات عصا التحكم: (x، y) ← العجلة اليسرى واليمنى", "js.hint": "جرّب: اسحب المقبض الأزرق. راقب الأعمدة والمعادلات والروبوت.",
    "js.idle": "الإفلات = x = 0، y = 0 = توقف. تتوقف العجلتان <b>فورًا</b> (التسارع وحده تدريجي).",
    "js.spin": "x فقط: العجلة اليسرى إلى الأمام واليمنى إلى الخلف. الروبوت <b>يدور في مكانه</b>!",
    "js.drive": "L = y + x و R = y − x. حين تدور عجلة أسرع من الأخرى <b>ينعطف</b> الروبوت. الأعمدة تصعد ببطء: هذا هو <b>التدرّج</b> (+10 % كل 40 ms).",

    "wd.title": "⏱️ كلب الحراسة: لا أخبار = توقف", "wd.hint": "جرّب: انقر Forward مرة. ثم شغّل Drive pad، واقطع Wi-Fi.",
    "wd.wifiOk": "Wi-Fi يعمل", "wd.wifiLost": "انقطع Wi-Fi", "wd.since": "منذ آخر أمر: {0} s",
    "wd.click": "نقرة واحدة = سير <b>ثانية واحدة</b>. انقر مجددًا لتستمر.",
    "wd.pad": "يرسل Drive pad أمرًا <b>6 مرات في الثانية</b>، فلا يبلغ المؤقّت ثانية أبدًا.",
    "wd.lost": "📵 فقد الهاتف Wi-Fi: لا أوامر بعد الآن، فبعد ثانية <b>يتوقف الروبوت وحده</b>. لا روبوت هارب!",
    "wd.stopped": "أكثر من ثانية بلا أمر: <b>توقف</b> والعجلات مفرملة.",

    "lb.title": "💡 حلقتا المصابيح: 16 بتًّا، 16 مصباحًا", "lb.hint": "جرّب: غيّر الوضع وزمن الخطوة. وراقب العدد ذا الـ16 بتًّا. (يسمّي البرنامج الحلقتين «LED bar».)",
    "lb.say": "في كل إطار يحسب البرنامج <b>عددًا من 16 بتًّا</b>: البتّ = 1 ← المصباح مضاء. البتّات 0–7 = الحلقة الصفراء (U3)، والبتّات 8–15 = الحلقة الخضراء (U5)، باتجاه عقارب الساعة من الأعلى. الحساب نفسه الذي على اللوحة (loops.yaml). العدّاد الثنائي: {0}",

    "dt.title": "🖼️ صورة رمادية على شاشة أبيض وأسود", "dt.hint": "جرّب: غيّر السطوع، أو ارسم على الصورة الرمادية بإصبعك أو بالفأرة.",
    "dt.grey": "الكاميرا (رمادي)", "dt.thr": "أسود أم أبيض؟", "dt.fs": "تنقيط Floyd–Steinberg", "dt.bright": "السطوع", "dt.clear": "امسح",
    "dt.say": "بكسلات الشاشة إمّا <b>مضاءة أو مطفأة</b>. القطع عند 50 % يُضيع التفاصيل. التنقيط يمرّر خطأ كل بكسل إلى جيرانه، فـ<b>يصير الرمادي نمطًا من النقاط</b> تمزجه عينك رماديًا من جديد. هذه هي العدسة!",

    "tu.title": "🐢 السلحفاة: برمج الروبوت", "tu.hint": "جرّب: اختر مثالًا أو اكتب برنامجك (F، B، L، R، W، BEEP، SPEED، REPEAT n [ … ]).",
    "tu.examples": "أمثلة", "tu.run": "شغّل", "tu.stop": "أوقف", "tu.running": "يعمل: {0} خطوة…", "tu.done": "انتهى: {0} خطوة.",
    "tu.e1": "«]» بلا «[»", "tu.e2": "«[» بلا REPEAT", "tu.e3": "{0} يحتاج إلى عدد", "tu.e4": "REPEAT n يحتاج إلى «[»",
    "tu.e5": "REPEAT يأخذ من 1 إلى 400", "tu.e6": "أكثر من 400 خطوة", "tu.e7": "أمر مجهول: {0}", "tu.e8": "ينقص «]»",

    "mo.title": "📡 شيفرة مورس: من النص إلى صفير وومضات", "mo.hint": "جرّب: اكتب كلمة بالحروف اللاتينية وأرسلها (شغّل الصوت!).",
    "mo.send": "أرسل", "mo.sound": "الصوت",
    "mo.say": "النقطة = وحدة، والشرطة = 3 وحدات، والفاصل بين الحروف = 3، وبين الكلمات = 7. الروبوت يفعل الشيء نفسه بطنّانه ومصابيح RGB، ويستطيع <b>قراءة</b> مورس من مفتاحه!",

    "ey.title": "👀 عيون الروبوت", "ey.hint": "جرّب: اختر مزاجًا وحرّك الفأرة (أو إصبعك) فوق الشاشة.",
    "ey.mood": "المزاج", "ey.say": "المزاج: <b>{0}</b>. مستطيلان مستديرا الزوايا + أشكال تُقصّ بالأسود (خدود، حواجب، جفون). شيفرة الرسم نفسها التي على الشاشة، 128 × 64 بكسل.",
  },
};

// ---------------------------------------------------------------- widget texts, part 2 (en / fr / ar)
(function () {
  const X = {
    en: {
      "bm.title": "🗺️ Explore the real board", "bm.hint": "Try it: tap any part. Flip to the back. Show one family at a time.",
      "bm.side": "side", "bm.front": "Front", "bm.back": "Back", "bm.show": "Show",
      "bm.c.all": "everything", "bm.c.power": "power", "bm.c.motors": "motors", "bm.c.lights": "lights", "bm.c.brain": "brain & I²C", "bm.c.inputs": "switches",
      "bm.tap": "👆 tap a part", "bm.say": "Every rectangle is a real part, at its real place, read from the KiCad file. Colours = families.",
      "bm.r.esp": "The brain: ESP32-CAM module (ESP32 + camera + PSRAM). Plugged into two 8-pin headers.",
      "bm.r.l9110": "Motor driver (H-bridge): turns two logic signals into power for one motor.",
      "bm.r.pcf": "I²C port expander: 8 extra outputs, one LED each (active low).",
      "bm.r.sw": "Power slide switch: joins the battery to the rest of the board.",
      "bm.r.chg": "Li-ion charger: USB-C 5 V → battery, 500 mA.",
      "bm.r.ldo": "3.3 V regulator: battery (3.0–4.2 V) → steady 3.3 V for the ESP32 and the chips.",
      "bm.r.oled": "0.96″ OLED screen, 128 × 64 pixels, on the I²C bus.",
      "bm.r.bz": "Piezo buzzer: the ESP32 makes notes with a PWM square wave.",
      "bm.r.btn": "Push button: a click shows the IP; held at reset it starts download mode.",
      "bm.r.micro": "Micro switch (lever): a bumper. In parallel with SW1.",
      "bm.r.mot": "Motor connector (screw terminal).", "bm.r.usb": "USB-C socket, power only (charging).",
      "bm.r.batt": "Battery connector. Use J4 or J5, not both.", "bm.r.jp1": "Solder jumper: the module's extra GND pin. Open or closed both work.",
      "bm.r.jp2": "Solder jumper: battery straight to 3.3 V. LEAVE IT OPEN!", "bm.r.chgled": "Charge LED: red = charging, green = full (lit from USB).",
      "bm.r.pwrled": "Power LED: on when 3.3 V is there.", "bm.r.cc": "5.1 kΩ on a CC pin: tells a USB-C charger “a device is here, send 5 V”.",
      "bm.r.pull": "10 kΩ I²C pull-up: chips pull the line low, this pulls it back high.",
      "bm.r.pull0": "10 kΩ pull-up on the switch line: reads 1 when no switch is pressed.",
      "bm.r.ser0": "1 kΩ between IO0 (camera clock) and the switches: no short when a switch is pressed.",
      "bm.r.ledr": "LED resistor: limits the current of a status LED.", "bm.r.prog": "2.4 kΩ on PROG: sets the charge current to 500 mA.",
      "bm.r.en": "10 kΩ: keeps the regulator switched on.", "bm.r.bulk": "470 µF reservoir: absorbs the motors' and Wi-Fi's current spikes.",
      "bm.r.ldoc": "Regulator capacitor: keeps the 3.3 V stable.", "bm.r.dec": "100 nF decoupling: a tiny local reservoir for fast spikes.",
      "bm.r.usbc": "USB input capacitor.", "bm.r.batc": "Charger output capacitor.",
      "bm.r.rgb": "TX1812 RGB LED (WS2812-type): keeps 24 bits, passes the rest on.",
      "bm.r.ly": "Yellow LED of the right ring, driven by U3.", "bm.r.lg": "Green LED of the left ring, driven by U5.",
      "bm.r.lr": "220 Ω resistor of a ring LED: about 6 mA.", "bm.r.other": "",

      "iw.title": "📈 I²C on an oscilloscope", "iw.hint": "Try it: pick a chip and a data byte, watch the red cursor read the bits.",
      "iw.byte": "Data", "iw.start": "<b>START:</b> SDA falls while SCL is high. Every chip wakes up and listens.",
      "iw.addr": "<b>Address bits</b>, most significant first. SDA changes only while SCL is low; it is read when SCL goes high.",
      "iw.rw": "<b>R/W bit:</b> 0 = the ESP32 wants to write.",
      "iw.ack": "<b>ACK:</b> the chip that recognised its address (or got the byte) pulls SDA low for one clock: “got it!”",
      "iw.data": "<b>Data byte:</b> for a PCF8574A, one bit per pin: 0 = LED on (active low).",
      "iw.stop": "<b>STOP:</b> SDA rises while SCL is high. The bus is free again. Whole message: about 200 µs.",

      "ws.title": "⏱️ RGB LED timing: zeros and ones made of time", "ws.hint": "Try it: pick a colour and watch its 24 bits go out.",
      "ws.zero": "a 0 bit", "ws.one": "a 1 bit", "ws.axis": "each bit = 1.25 µs · 24 bits = 30 µs per LED · 4 LEDs = 120 µs",
      "ws.say": "Bit {0} of 24: {1}. Same 1.25 µs for every bit; only the width of the high part changes.",
      "ws.latch": "24 bits in: the LED keeps them. Then the line stays low for a while: “show it now!” — and the colour appears.",

      "bl.title": "🔋 How long will the battery last?", "bl.hint": "Try it: tick what is on and change the battery size.",
      "bl.esp": "ESP32 with Wi-Fi", "bl.cam": "camera running", "bl.oled": "OLED", "bl.bar": "16 ring LEDs all on", "bl.rgbs": "RGB status colour",
      "bl.rgbw": "RGB white, full brightness", "bl.mot": "two motors driving", "bl.cap": "Battery",
      "bl.say": "{0} mAh ÷ {1} mA ≈ <b>{2} h</b> (keeping 15 % in reserve). The 3.3 V regulator is linear: 100 mA on 3V3 also takes 100 mA from the battery — the extra volts become heat.",

      "lc.title": "🧮 LED + resistor: how much current?", "lc.hint": "Try it: change the LED colour, the voltage and the resistor. Board values: yellow, 3.3 V, 220 Ω.",
      "lc.red": "red", "lc.yellow": "yellow", "lc.green": "green", "lc.blue": "blue", "lc.white": "white", "lc.batt": "full battery", "lc.heat": "heat in the resistor",
      "lc.ok": "Ohm's law: I = (V − Vf) / R = {0} V / {1} Ω = <b>{2} mA</b>. Bright enough, safe for the LED and the PCF8574A.",
      "lc.much": "⚠️ Too much current: over 20 mA the LED and the PCF8574A pin get hurt. Use a bigger resistor.",
      "lc.dim": "Under 1 mA: the LED barely glows. Blue and white LEDs need about 3.2 V, so on 3.3 V almost nothing is left for the resistor: that's why the rings use yellow and green.",
      "lc.none": "The LED needs {0} V just to start, and the supply is only {1} V: <b>no light at all</b>. That's why the rings use yellow and green LEDs on 3.3 V, not blue or white.",

      "ct.title": "🔬 One click, through the real code", "ct.hint": "Try it: press Next and watch the code, the memory and the capture change.",
      "ct.l0": "Browser", "ct.l4": "Motors", "ct.mem": "in the ESP32's memory",
      "ct.0": "You click <b>Forward</b>. The page's JavaScript sends an HTTP request. Nothing has happened on the robot yet.",
      "ct.1": "The request travels over Wi-Fi. It is tiny: the URL itself says what to do.",
      "ct.2": "ESPHome's web server finds the button called “Forward”. It does <b>not</b> press it here: it <b>defers</b> the press to the main loop (the web server runs in another task) and answers “200 OK” at once.",
      "ct.3": "Next pass of the main loop: <code>press()</code> calls every <code>on_press</code> automation attached to the button.",
      "ct.4": "This is the YAML you wrote: on press, run the <code>drive</code> script with x = 0, y = 1.",
      "ct.5": "…which ESPHome turned into these C++ objects when it compiled: a button, an automation, an action with two little lambdas returning 0 and 1. Real code from this board's build.",
      "ct.6": "The <code>drive</code> script's lambda, as compiled: <code>id(drive_y)</code> has become <code>drive_y->value()</code>. It only writes the wish into memory (see the yellow cells).",
      "ct.7": "Within 40 ms the drive loop wakes up. First the watchdog: the last command is 40 ms old, under the 1 s timeout. Carry on.",
      "ct.8": "<code>mix()</code> turns (x, y) into left and right wheels, scaled by the Speed slider: both 0.6.",
      "ct.9": "<code>ramp()</code> lets each wheel grow by only 0.10 per tick: 0.1 now, 0.6 after 240 ms. Gentle on the battery and the gears.",
      "ct.10": "<code>apply()</code> sends each wheel to its motor. Motor A is wired backwards, so it gets −0.1 (REVERSE). A motor is only touched when something changed.",
      "ct.11": "ESPHome's H-bridge fan turns “10 %, reverse” into two levels. Slow decay: one input stays high, the other is high 90 % of the time; the motor is powered only while they differ.",
      "ct.12": "The LEDC output converts 0.90 into a 13-bit duty (7372 of 8191) and hands it to the LEDC hardware. From now on the pin toggles by itself, with no CPU.",
      "ct.13": "What an oscilloscope would show on the pins, 5000 times a second. Six ramp ticks later, 60 %.",
      "ct.14": "The L9110 chips switch the battery onto the motors while IA ≠ IB. The robot moves.",
      "ct.15": "Meanwhile the 250 ms status loop turned the RGB LEDs amber, and ESPHome pushed that change to every open page through <code>/events</code>.",
      "ct.16": "No new click for 1 s: the same drive loop calls <code>stop_all</code> and logs it. Wheels off and braked.",

      "tl.title": "🎼 One second in the life of the main loop", "tl.hint": "Try it: watch the rhythm (10× slower), then turn on the OLED redraw.",
      "tl.oledOff": "OLED redraw: off", "tl.oledOn": "OLED redraw: on (100 ms)",
      "tl.say": "Each interval fires on its own rhythm. They all share core 1, one after the other, so each must be quick.",
      "tl.sayBlock": "A full OLED frame takes ~100 ms on the 100 kHz I²C bus. While it is sent, the other intervals <b>wait</b> (red): that's why the firmware redraws the OLED only when something changed.",

      "mm.title": "🗄️ The memory map", "mm.hint": "Try it: tap the blocks.",
      "mm.ram": "RAM 320 KB", "mm.used": "39 % used by the firmware's variables", "mm.say": "Flash keeps things when the power is off; RAM and PSRAM forget everything at each restart.",
      "mm.f.bootloader": "<b>Bootloader</b> (at 0x1000): the first code the ESP32 runs. It reads <i>otadata</i> to choose app0 or app1.",
      "mm.f.partition": "<b>Partition table</b>: the map of the flash itself.",
      "mm.f.otadata": "<b>otadata</b>: one small note, “boot app0” or “boot app1”. Written at the very end of an update.",
      "mm.f.phy_init": "<b>phy_init</b>: Wi-Fi radio calibration.", "mm.f.free": "Unused gap (apps must start on a 64 KB boundary).",
      "mm.f.app0": "<b>app0</b>, 1.75 MB: one firmware slot. The yellow bar is this firmware: 1.46 MB, 80 % of the slot.",
      "mm.f.app1": "<b>app1</b>, 1.75 MB: the other slot. The next Wi-Fi update is written here while app0 keeps running.",
      "mm.f.eeprom": "<b>eeprom</b>: legacy Arduino storage (unused).", "mm.f.spiffs": "<b>spiffs</b>: a small file area (unused).",
      "mm.f.nvs": "<b>nvs</b>, 384 KB: the saved settings — Speed, Start in, the Turtle program, the battery test minutes… written at most once a minute.",
      "mm.r.static": "variables", "mm.r.heap": "heap (free)",
      "mm.r.static.d": "<b>Static RAM, 39 %:</b> every global, every component object, the OLED's 1 KB picture buffer, the Wi-Fi and web server buffers.",
      "mm.r.heap.d": "<b>Heap:</b> taken and given back while running: HTTP requests, JSON for the page, the tasks' stacks.",
      "mm.p.fb": "camera frames", "mm.p.dec": "decoder", "mm.p.job": "copy", "mm.p.free": "free",
      "mm.p.fb.d": "<b>Camera frame buffers</b> (about): the OV2640 writes each JPEG here by DMA, without the CPU.",
      "mm.p.dec.d": "<b>Decoder buffer</b>: the JPEG unpacked to RGB565 (160 × 120 × 2 bytes ≈ 38 KB at 1/2 scale).",
      "mm.p.job.d": "<b>Job copy</b>: the frame copied for the background decoder on core 0, so the camera can carry on.",
      "mm.p.free.d": "<b>Free PSRAM</b>: lots of room. PSRAM is slower than internal RAM, so only big buffers go there.",

      "ot.title": "🔁 A Wi-Fi update that can't brick the board", "ot.hint": "Try it: start an update. Then try again and cut the power halfway.",
      "ot.empty": "(empty)", "ot.start": "Start an update", "ot.cut": "Cut the power!",
      "ot.idle": "The board runs from one slot. An update always goes into the <b>other</b> one.",
      "ot.up": "Receiving: {0} %, written into <b>{1}</b> while the robot keeps running from the other slot. The LED rings show the progress.",
      "ot.swap": "All received and checked: only now is <i>otadata</i> changed to point to the new slot. Restarting…",
      "ot.done": "Running <b>{0}</b> from <b>{1}</b>. The next update will go into the other slot.",
      "ot.cutSay": "💥 Power cut halfway: the new slot is incomplete, but <i>otadata</i> still points to <b>{0}</b>. At power-on the board simply starts the old firmware. Nothing is broken.",

      "fm.title": "🗺️ Disco mode: which files change", "fm.hint": "Try it: tap a file to see its job.",
      "fm.say": "Lines = “uses”. The 20 ms loop is the heart: it reads the state and drives the buzzer, the RGB LEDs, the LED rings, the OLED and the wheels.",
      "fm.page": "<b>Web page:</b> nothing to write! ESPHome adds the new switch and slider to the 🎮 Demos card by itself.",
      "fm.controls": "<b>controls.yaml:</b> the <i>Disco mode</i> and <i>wiggle</i> switches, the <i>Disco BPM</i> slider.",
      "fm.help": "<b>drive.js:</b> three lines in the ❓ Help panel.",
      "fm.scripts": "<b>scripts.yaml:</b> <code>disco_start</code> borrows the LEDs, <code>disco_stop</code> gives them back; one line in <code>stop_all</code>.",
      "fm.state": "<b>state.yaml:</b> three globals: on/off, beat counter, time of the next beat.",
      "fm.loops": "<b>loops.yaml:</b> the beat (every 20 ms), plus three one-line changes: OLED owner, page rotation, night light.",
      "fm.logic": "<b>demo_logic.h:</b> the pure maths (beat length, LED pattern, colours), tested on a PC.",
      "fm.display": "<b>display.yaml:</b> the DISCO page on the OLED.",

      "ck.title": "✅ Test it on the robot", "ck.hint": "Tick each line when it works. (Saved in this browser.)", "ck.reset": "Clear",
      "ck.0": "<code>./launch.sh pctest</code> says <b>PASS: 174 checks</b>.",
      "ck.1": "<code>./launch.sh config</code> says “✔ The config is valid”.",
      "ck.2": "<code>./launch.sh compile</code> succeeds.",
      "ck.3": "Flashed (<code>./launch.sh ota</code>); the OLED showed “Updated”.",
      "ck.4": "The 🎮 Demos card shows <i>Disco mode 🪩</i>, <i>Disco BPM</i> and <i>wiggle the wheels</i>.",
      "ck.5": "Disco on: ticks, colours change every beat, the LED rings bounce, the OLED says DISCO.",
      "ck.6": "Disco BPM at 180 then 60: the beat follows.",
      "ck.7": "Wiggle on (robot on the floor!): the wheels dance on the beat.",
      "ck.8": "<i>Stop</i> ends everything: switch off, wheels braked, status colours back.",
      "ck.9": "Disco off: the ring animation and the status colours come back.",
      "ck.10": "Disco off for 30 s: the DISCO page never shows in the rotation.",
      "ck.11": "Restart the board: Disco is off.",
      "ck.say": "{0} / {1} checked.", "ck.done": "🎉 All {1} checked: you built a feature from the logic to the robot!",
    },

    fr: {
      "bm.title": "🗺️ Explore la vraie carte", "bm.hint": "Essaie : touche un composant. Retourne la carte. Affiche une famille à la fois.",
      "bm.side": "face", "bm.front": "Dessus", "bm.back": "Dessous", "bm.show": "Afficher",
      "bm.c.all": "tout", "bm.c.power": "alimentation", "bm.c.motors": "moteurs", "bm.c.lights": "lumières", "bm.c.brain": "cerveau & I²C", "bm.c.inputs": "interrupteurs",
      "bm.tap": "👆 touche un composant", "bm.say": "Chaque rectangle est un vrai composant, à sa vraie place, lu dans le fichier KiCad. Couleurs = familles.",
      "bm.r.esp": "Le cerveau : module ESP32-CAM (ESP32 + caméra + PSRAM). Enfiché sur deux connecteurs de 8 broches.",
      "bm.r.l9110": "Driver de moteur (pont en H) : transforme deux signaux logiques en puissance pour un moteur.",
      "bm.r.pcf": "Extenseur de ports I²C : 8 sorties en plus, une LED chacune (active à l'état bas).",
      "bm.r.sw": "Interrupteur à glissière : relie la batterie au reste de la carte.",
      "bm.r.chg": "Chargeur Li-ion : USB-C 5 V → batterie, 500 mA.",
      "bm.r.ldo": "Régulateur 3,3 V : batterie (3,0–4,2 V) → 3,3 V stable pour l'ESP32 et les puces.",
      "bm.r.oled": "Écran OLED 0,96″, 128 × 64 pixels, sur le bus I²C.",
      "bm.r.bz": "Buzzer piézo : l'ESP32 fait des notes avec un signal carré PWM.",
      "bm.r.btn": "Bouton-poussoir : un clic affiche l'IP ; maintenu au reset il lance le mode téléchargement.",
      "bm.r.micro": "Micro-interrupteur (à levier) : un pare-chocs. En parallèle avec SW1.",
      "bm.r.mot": "Connecteur de moteur (bornier à vis).", "bm.r.usb": "Prise USB-C, alimentation seule (charge).",
      "bm.r.batt": "Connecteur de batterie. J4 ou J5, pas les deux.", "bm.r.jp1": "Pont de soudure : la broche GND en plus du module. Ouvert ou fermé, les deux marchent.",
      "bm.r.jp2": "Pont de soudure : batterie directement sur le 3,3 V. LAISSE-LE OUVERT !", "bm.r.chgled": "LED de charge : rouge = en charge, vert = pleine (alimentée par l'USB).",
      "bm.r.pwrled": "Témoin d'alimentation : allumé quand le 3,3 V est là.", "bm.r.cc": "5,1 kΩ sur une broche CC : dit au chargeur USB-C « un appareil est là, envoie le 5 V ».",
      "bm.r.pull": "Pull-up I²C 10 kΩ : les puces tirent la ligne vers le bas, elle la remonte.",
      "bm.r.pull0": "Pull-up 10 kΩ de la ligne des interrupteurs : lit 1 quand rien n'est appuyé.",
      "bm.r.ser0": "1 kΩ entre IO0 (horloge caméra) et les interrupteurs : pas de court-circuit quand on appuie.",
      "bm.r.ledr": "Résistance de LED : limite le courant d'un témoin.", "bm.r.prog": "2,4 kΩ sur PROG : fixe le courant de charge à 500 mA.",
      "bm.r.en": "10 kΩ : garde le régulateur allumé.", "bm.r.bulk": "Réservoir de 470 µF : absorbe les pics de courant des moteurs et du Wi-Fi.",
      "bm.r.ldoc": "Condensateur du régulateur : garde le 3,3 V stable.", "bm.r.dec": "Découplage 100 nF : un minuscule réservoir local pour les pics rapides.",
      "bm.r.usbc": "Condensateur d'entrée USB.", "bm.r.batc": "Condensateur de sortie du chargeur.",
      "bm.r.rgb": "LED RGB TX1812 (type WS2812) : garde 24 bits, passe le reste.",
      "bm.r.ly": "LED jaune de l'anneau de droite, commandée par U3.", "bm.r.lg": "LED verte de l'anneau de gauche, commandée par U5.",
      "bm.r.lr": "Résistance 220 Ω d'une LED d'anneau : environ 6 mA.", "bm.r.other": "",

      "iw.title": "📈 L'I²C à l'oscilloscope", "iw.hint": "Essaie : choisis une puce et un octet, regarde le curseur rouge lire les bits.",
      "iw.byte": "Donnée", "iw.start": "<b>START :</b> SDA descend pendant que SCL est haut. Toutes les puces se réveillent et écoutent.",
      "iw.addr": "<b>Bits d'adresse</b>, le plus fort d'abord. SDA ne change que quand SCL est bas ; il est lu quand SCL monte.",
      "iw.rw": "<b>Bit R/W :</b> 0 = l'ESP32 veut écrire.",
      "iw.ack": "<b>ACK :</b> la puce qui a reconnu son adresse (ou reçu l'octet) tire SDA à 0 pendant un coup d'horloge : « reçu ! »",
      "iw.data": "<b>Octet de données :</b> pour un PCF8574A, un bit par broche : 0 = LED allumée (active à l'état bas).",
      "iw.stop": "<b>STOP :</b> SDA monte pendant que SCL est haut. Le bus est libre. Message entier : environ 200 µs.",

      "ws.title": "⏱️ Le timing des LED RGB : des 0 et des 1 faits de temps", "ws.hint": "Essaie : choisis une couleur et regarde ses 24 bits partir.",
      "ws.zero": "un bit 0", "ws.one": "un bit 1", "ws.axis": "chaque bit = 1,25 µs · 24 bits = 30 µs par LED · 4 LED = 120 µs",
      "ws.say": "Bit {0} sur 24 : {1}. Toujours 1,25 µs par bit ; seule la largeur de la partie haute change.",
      "ws.latch": "24 bits reçus : la LED les garde. Puis la ligne reste basse un moment : « affiche maintenant ! » — et la couleur apparaît.",

      "bl.title": "🔋 Combien de temps tient la batterie ?", "bl.hint": "Essaie : coche ce qui est allumé et change la taille de la batterie.",
      "bl.esp": "ESP32 avec Wi-Fi", "bl.cam": "caméra en marche", "bl.oled": "OLED", "bl.bar": "16 LED des anneaux allumées", "bl.rgbs": "couleur d'état RGB",
      "bl.rgbw": "RGB blanc, à fond", "bl.mot": "deux moteurs qui roulent", "bl.cap": "Batterie",
      "bl.say": "{0} mAh ÷ {1} mA ≈ <b>{2} h</b> (en gardant 15 % de réserve). Le régulateur 3,3 V est linéaire : 100 mA sur le 3V3 prennent aussi 100 mA à la batterie — les volts en trop deviennent de la chaleur.",

      "lc.title": "🧮 LED + résistance : quel courant ?", "lc.hint": "Essaie : change la couleur, la tension et la résistance. Valeurs de la carte : jaune, 3,3 V, 220 Ω.",
      "lc.red": "rouge", "lc.yellow": "jaune", "lc.green": "verte", "lc.blue": "bleue", "lc.white": "blanche", "lc.batt": "batterie pleine", "lc.heat": "chaleur dans la résistance",
      "lc.ok": "Loi d'Ohm : I = (V − Vf) / R = {0} V / {1} Ω = <b>{2} mA</b>. Assez lumineux, sans danger pour la LED et le PCF8574A.",
      "lc.much": "⚠️ Trop de courant : au-delà de 20 mA, la LED et la broche du PCF8574A souffrent. Prends une plus grosse résistance.",
      "lc.dim": "Moins d'1 mA : la LED brille à peine. Les LED bleues et blanches demandent environ 3,2 V : sur 3,3 V il ne reste presque rien pour la résistance. C'est pour ça que les anneaux utilisent du jaune et du vert.",
      "lc.none": "La LED a besoin de {0} V juste pour démarrer, et l'alimentation n'a que {1} V : <b>aucune lumière</b>. C'est pour ça que les anneaux utilisent des LED jaunes et vertes sur le 3,3 V, pas bleues ni blanches.",

      "ct.title": "🔬 Un clic, à travers le vrai code", "ct.hint": "Essaie : appuie sur Suivant et regarde le code, la mémoire et la capture changer.",
      "ct.l0": "Navigateur", "ct.l4": "Moteurs", "ct.mem": "dans la mémoire de l'ESP32",
      "ct.0": "Tu cliques sur <b>Forward</b>. Le JavaScript de la page envoie une requête HTTP. Rien ne s'est encore passé sur le robot.",
      "ct.1": "La requête voyage par Wi-Fi. Elle est minuscule : l'URL dit elle-même quoi faire.",
      "ct.2": "Le serveur web d'ESPHome trouve le bouton « Forward ». Il ne l'appuie <b>pas</b> ici : il <b>reporte</b> l'appui à la boucle principale (le serveur web tourne dans une autre tâche) et répond « 200 OK » tout de suite.",
      "ct.3": "Passage suivant de la boucle principale : <code>press()</code> appelle chaque automatisation <code>on_press</code> du bouton.",
      "ct.4": "C'est le YAML que tu as écrit : à l'appui, lancer le script <code>drive</code> avec x = 0, y = 1.",
      "ct.5": "…qu'ESPHome a transformé en ces objets C++ à la compilation : un bouton, une automatisation, une action avec deux petits lambdas qui renvoient 0 et 1. Du vrai code de la compilation de cette carte.",
      "ct.6": "Le lambda du script <code>drive</code>, tel que compilé : <code>id(drive_y)</code> est devenu <code>drive_y->value()</code>. Il écrit seulement le souhait en mémoire (voir les cases jaunes).",
      "ct.7": "Dans les 40 ms, la boucle de conduite se réveille. D'abord le chien de garde : la dernière commande a 40 ms, moins que le délai d'1 s. On continue.",
      "ct.8": "<code>mix()</code> transforme (x, y) en roues gauche et droite, multipliées par le curseur Speed : 0,6 chacune.",
      "ct.9": "<code>ramp()</code> ne laisse chaque roue monter que de 0,10 par passage : 0,1 maintenant, 0,6 après 240 ms. Doux pour la batterie et les engrenages.",
      "ct.10": "<code>apply()</code> envoie chaque roue à son moteur. Le moteur A est câblé à l'envers : il reçoit −0,1 (REVERSE). Un moteur n'est touché que si quelque chose a changé.",
      "ct.11": "Le fan H-bridge d'ESPHome transforme « 10 %, arrière » en deux niveaux. Slow decay : une entrée reste haute, l'autre est haute 90 % du temps ; le moteur n'est alimenté que quand elles diffèrent.",
      "ct.12": "La sortie LEDC convertit 0,90 en un rapport sur 13 bits (7372 sur 8191) et le confie au matériel LEDC. À partir de là, la broche bascule toute seule, sans le processeur.",
      "ct.13": "Ce qu'un oscilloscope montrerait sur les broches, 5000 fois par seconde. Six passages de rampe plus tard, 60 %.",
      "ct.14": "Les L9110 envoient la batterie dans les moteurs tant que IA ≠ IB. Le robot avance.",
      "ct.15": "Pendant ce temps, la boucle d'état de 250 ms a mis les LED RGB en orange, et ESPHome a poussé ce changement vers chaque page ouverte par <code>/events</code>.",
      "ct.16": "Pas de nouveau clic pendant 1 s : la même boucle de conduite appelle <code>stop_all</code> et l'écrit dans le log. Roues coupées et freinées.",

      "tl.title": "🎼 Une seconde dans la vie de la boucle principale", "tl.hint": "Essaie : regarde le rythme (10× plus lent), puis active le rafraîchissement de l'OLED.",
      "tl.oledOff": "Rafraîchir l'OLED : non", "tl.oledOn": "Rafraîchir l'OLED : oui (100 ms)",
      "tl.say": "Chaque interval bat à son propre rythme. Ils partagent tous le cœur 1, l'un après l'autre : chacun doit être rapide.",
      "tl.sayBlock": "Une image OLED complète prend ~100 ms sur le bus I²C à 100 kHz. Pendant ce temps, les autres intervals <b>attendent</b> (en rouge) : c'est pour ça que le firmware ne redessine l'OLED que si quelque chose a changé.",

      "mm.title": "🗄️ La carte de la mémoire", "mm.hint": "Essaie : touche les blocs.",
      "mm.ram": "RAM 320 Ko", "mm.used": "39 % utilisés par les variables du firmware", "mm.say": "La flash garde tout quand le courant est coupé ; la RAM et la PSRAM oublient tout à chaque redémarrage.",
      "mm.f.bootloader": "<b>Bootloader</b> (à 0x1000) : le premier code que l'ESP32 exécute. Il lit <i>otadata</i> pour choisir app0 ou app1.",
      "mm.f.partition": "<b>Table des partitions</b> : le plan de la flash elle-même.",
      "mm.f.otadata": "<b>otadata</b> : une petite note, « démarrer app0 » ou « démarrer app1 ». Écrite tout à la fin d'une mise à jour.",
      "mm.f.phy_init": "<b>phy_init</b> : calibrage de la radio Wi-Fi.", "mm.f.free": "Trou inutilisé (les applis doivent commencer sur une limite de 64 Ko).",
      "mm.f.app0": "<b>app0</b>, 1,75 Mo : un emplacement de firmware. La barre jaune est ce firmware : 1,46 Mo, 80 % de l'emplacement.",
      "mm.f.app1": "<b>app1</b>, 1,75 Mo : l'autre emplacement. La prochaine mise à jour Wi-Fi s'écrit ici pendant que app0 continue de tourner.",
      "mm.f.eeprom": "<b>eeprom</b> : ancien stockage Arduino (inutilisé).", "mm.f.spiffs": "<b>spiffs</b> : une petite zone de fichiers (inutilisée).",
      "mm.f.nvs": "<b>nvs</b>, 384 Ko : les réglages sauvegardés — Speed, Start in, le programme Tortue, les minutes du test de batterie… écrits au plus une fois par minute.",
      "mm.r.static": "variables", "mm.r.heap": "tas (libre)",
      "mm.r.static.d": "<b>RAM statique, 39 % :</b> chaque global, chaque objet composant, l'image de 1 Ko de l'OLED, les tampons du Wi-Fi et du serveur web.",
      "mm.r.heap.d": "<b>Tas :</b> pris et rendu en marche : requêtes HTTP, JSON pour la page, piles des tâches.",
      "mm.p.fb": "images caméra", "mm.p.dec": "décodeur", "mm.p.job": "copie", "mm.p.free": "libre",
      "mm.p.fb.d": "<b>Tampons d'images de la caméra</b> (environ) : l'OV2640 y écrit chaque JPEG par DMA, sans le processeur.",
      "mm.p.dec.d": "<b>Tampon du décodeur</b> : le JPEG décompressé en RGB565 (160 × 120 × 2 octets ≈ 38 Ko à l'échelle 1/2).",
      "mm.p.job.d": "<b>Copie de travail</b> : l'image copiée pour le décodeur sur le cœur 0, pour que la caméra continue.",
      "mm.p.free.d": "<b>PSRAM libre</b> : beaucoup de place. La PSRAM est plus lente que la RAM interne, donc seuls les gros tampons y vont.",

      "ot.title": "🔁 Une mise à jour Wi-Fi qui ne peut pas casser la carte", "ot.hint": "Essaie : lance une mise à jour. Puis recommence et coupe le courant au milieu.",
      "ot.empty": "(vide)", "ot.start": "Lancer une mise à jour", "ot.cut": "Couper le courant !",
      "ot.idle": "La carte tourne depuis un emplacement. Une mise à jour va toujours dans <b>l'autre</b>.",
      "ot.up": "Réception : {0} %, écrite dans <b>{1}</b> pendant que le robot continue de tourner depuis l'autre emplacement. Les anneaux de LED montrent la progression.",
      "ot.swap": "Tout reçu et vérifié : c'est seulement maintenant qu'<i>otadata</i> pointe vers le nouvel emplacement. Redémarrage…",
      "ot.done": "<b>{0}</b> tourne depuis <b>{1}</b>. La prochaine mise à jour ira dans l'autre emplacement.",
      "ot.cutSay": "💥 Courant coupé au milieu : le nouvel emplacement est incomplet, mais <i>otadata</i> pointe toujours vers <b>{0}</b>. Au démarrage, la carte lance simplement l'ancien firmware. Rien n'est cassé.",

      "fm.title": "🗺️ Mode Disco : quels fichiers changent", "fm.hint": "Essaie : touche un fichier pour voir son rôle.",
      "fm.say": "Traits = « utilise ». La boucle de 20 ms est le cœur : elle lit l'état et commande le buzzer, les LED RGB, les anneaux de LED, l'OLED et les roues.",
      "fm.page": "<b>Page web :</b> rien à écrire ! ESPHome ajoute tout seul le nouvel interrupteur et le curseur à la carte 🎮 Demos.",
      "fm.controls": "<b>controls.yaml :</b> les interrupteurs <i>Disco mode</i> et <i>wiggle</i>, le curseur <i>Disco BPM</i>.",
      "fm.help": "<b>drive.js :</b> trois lignes dans le panneau ❓ Aide.",
      "fm.scripts": "<b>scripts.yaml :</b> <code>disco_start</code> emprunte les LED, <code>disco_stop</code> les rend ; une ligne dans <code>stop_all</code>.",
      "fm.state": "<b>state.yaml :</b> trois globals : marche/arrêt, compteur de temps, heure du prochain temps.",
      "fm.loops": "<b>loops.yaml :</b> le rythme (toutes les 20 ms), plus trois changements d'une ligne : propriétaire de l'OLED, rotation des pages, veilleuse.",
      "fm.logic": "<b>demo_logic.h :</b> les calculs purs (durée d'un temps, motif des LED, couleurs), testés sur PC.",
      "fm.display": "<b>display.yaml :</b> la page DISCO sur l'OLED.",

      "ck.title": "✅ Teste-le sur le robot", "ck.hint": "Coche chaque ligne quand ça marche. (Gardé dans ce navigateur.)", "ck.reset": "Effacer",
      "ck.0": "<code>./launch.sh pctest</code> dit <b>PASS: 174 checks</b>.",
      "ck.1": "<code>./launch.sh config</code> dit « ✔ The config is valid ».",
      "ck.2": "<code>./launch.sh compile</code> réussit.",
      "ck.3": "Flashé (<code>./launch.sh ota</code>) ; l'OLED a affiché « Updated ».",
      "ck.4": "La carte 🎮 Demos montre <i>Disco mode 🪩</i>, <i>Disco BPM</i> et <i>wiggle the wheels</i>.",
      "ck.5": "Disco allumé : des tics, les couleurs changent à chaque temps, les anneaux de LED rebondissent, l'OLED dit DISCO.",
      "ck.6": "Disco BPM à 180 puis 60 : le rythme suit.",
      "ck.7": "Wiggle allumé (robot par terre !) : les roues dansent en rythme.",
      "ck.8": "<i>Stop</i> arrête tout : interrupteur éteint, roues freinées, couleurs d'état de retour.",
      "ck.9": "Disco éteint : l'animation des anneaux et les couleurs d'état reviennent.",
      "ck.10": "Disco éteint pendant 30 s : la page DISCO n'apparaît jamais dans la rotation.",
      "ck.11": "Redémarre la carte : Disco est éteint.",
      "ck.say": "{0} / {1} cochées.", "ck.done": "🎉 Les {1} sont cochées : tu as construit une fonction, des calculs jusqu'au robot !",
    },

    ar: {
      "bm.title": "🗺️ استكشف اللوحة الحقيقية", "bm.hint": "جرّب: المس أيّ مكوّن. اقلب اللوحة. اعرض عائلة واحدة في كل مرة.",
      "bm.side": "الوجه", "bm.front": "الأمام", "bm.back": "الخلف", "bm.show": "اعرض",
      "bm.c.all": "الكل", "bm.c.power": "التغذية", "bm.c.motors": "المحرّكات", "bm.c.lights": "الأضواء", "bm.c.brain": "العقل وI²C", "bm.c.inputs": "المفاتيح",
      "bm.tap": "👆 المس مكوّنًا", "bm.say": "كل مستطيل مكوّن حقيقي في مكانه الحقيقي، مقروء من ملف KiCad. الألوان = العائلات.",
      "bm.r.esp": "العقل: وحدة ESP32-CAM ‏(ESP32 + كاميرا + PSRAM). مركّبة في موصّلين بثمانية أطراف.",
      "bm.r.l9110": "مشغّل محرّك (جسر H): يحوّل إشارتين منطقيتين إلى طاقة لمحرّك واحد.",
      "bm.r.pcf": "موسّع منافذ I²C: ثمانية مخارج إضافية، مصباح لكلّ منها (فعّال عند المستوى المنخفض).",
      "bm.r.sw": "مفتاح التشغيل الانزلاقي: يصل البطارية بباقي اللوحة.",
      "bm.r.chg": "شاحن ليثيوم: من USB-C ‏5 V إلى البطارية، 500 mA.",
      "bm.r.ldo": "منظّم 3.3 V: من البطارية (3.0–4.2 V) إلى 3.3 V ثابتة لـESP32 والشرائح.",
      "bm.r.oled": "شاشة OLED ‏0.96″ بدقة 128 × 64، على ناقل I²C.",
      "bm.r.bz": "طنّان كهرضغطي: يصنع ESP32 النغمات بموجة PWM مربّعة.",
      "bm.r.btn": "زرّ ضغط: النقرة تعرض العنوان، والضغط أثناء إعادة التشغيل يبدأ وضع التحميل.",
      "bm.r.micro": "مفتاح صغير بذراع: مصدّ. على التوازي مع SW1.",
      "bm.r.mot": "موصّل المحرّك (مربط بلولب).", "bm.r.usb": "مقبس USB-C للتغذية فقط (الشحن).",
      "bm.r.batt": "موصّل البطارية. J4 أو J5، لا كلاهما.", "bm.r.jp1": "جسر لحام: طرف GND الإضافي في الوحدة. يعمل مفتوحًا أو مغلقًا.",
      "bm.r.jp2": "جسر لحام: البطارية مباشرة إلى 3.3 V. اتركه مفتوحًا!", "bm.r.chgled": "ضوء الشحن: أحمر = يشحن، أخضر = ممتلئة (يتغذّى من USB).",
      "bm.r.pwrled": "ضوء التغذية: مضاء حين يوجد 3.3 V.", "bm.r.cc": "5.1 kΩ على طرف CC: تقول لشاحن USB-C «هنا جهاز، أرسل 5 V».",
      "bm.r.pull": "مقاومة سحب I²C ‏10 kΩ: الشرائح تسحب الخط إلى الأسفل، وهي تعيده إلى الأعلى.",
      "bm.r.pull0": "مقاومة سحب 10 kΩ لخط المفاتيح: يُقرأ 1 حين لا يُضغط شيء.",
      "bm.r.ser0": "1 kΩ بين IO0 (ساعة الكاميرا) والمفاتيح: لا قصر عند الضغط.",
      "bm.r.ledr": "مقاومة مصباح: تحدّ تيار ضوء الحالة.", "bm.r.prog": "2.4 kΩ على PROG: تحدّد تيار الشحن بـ500 mA.",
      "bm.r.en": "10 kΩ: تُبقي المنظّم يعمل.", "bm.r.bulk": "خزّان 470 µF: يمتصّ قمم تيار المحرّكات وWi-Fi.",
      "bm.r.ldoc": "مكثّف المنظّم: يُبقي 3.3 V مستقرًا.", "bm.r.dec": "فصل 100 nF: خزّان محلي صغير للقمم السريعة.",
      "bm.r.usbc": "مكثّف مدخل USB.", "bm.r.batc": "مكثّف مخرج الشاحن.",
      "bm.r.rgb": "مصباح RGB من نوع TX1812 (مثل WS2812): يحتفظ بـ24 بتًّا ويمرّر الباقي.",
      "bm.r.ly": "مصباح أصفر في الحلقة اليمنى، تتحكّم به U3.", "bm.r.lg": "مصباح أخضر في الحلقة اليسرى، تتحكّم به U5.",
      "bm.r.lr": "مقاومة 220 Ω لمصباح في الحلقة: نحو 6 mA.", "bm.r.other": "",

      "iw.title": "📈 I²C على مرسمة الذبذبات", "iw.hint": "جرّب: اختر شريحة وبايت بيانات، وراقب المؤشّر الأحمر يقرأ البتّات.",
      "iw.byte": "البيانات", "iw.start": "<b>START:</b> ينخفض SDA بينما SCL مرتفع. تستيقظ كل الشرائح وتسمع.",
      "iw.addr": "<b>بتّات العنوان</b>، الأعلى قيمة أولًا. لا يتغيّر SDA إلا وSCL منخفض، ويُقرأ حين يرتفع SCL.",
      "iw.rw": "<b>بتّ R/W:</b> ‏0 = يريد ESP32 أن يكتب.",
      "iw.ack": "<b>ACK:</b> الشريحة التي عرفت عنوانها (أو استلمت البايت) تسحب SDA إلى 0 مدة نبضة: «وصل!»",
      "iw.data": "<b>بايت البيانات:</b> في PCF8574A بتّ لكل طرف: 0 = المصباح مضاء (فعّال عند المستوى المنخفض).",
      "iw.stop": "<b>STOP:</b> يرتفع SDA بينما SCL مرتفع. الناقل حرّ من جديد. الرسالة كلها: نحو 200 µs.",

      "ws.title": "⏱️ توقيت مصابيح RGB: أصفار وآحاد مصنوعة من الزمن", "ws.hint": "جرّب: اختر لونًا وراقب بتّاته الـ24 تخرج.",
      "ws.zero": "بتّ 0", "ws.one": "بتّ 1", "ws.axis": "كل بتّ = 1.25 µs · ‏24 بتًّا = 30 µs لكل مصباح · 4 مصابيح = 120 µs",
      "ws.say": "البتّ {0} من 24: {1}. المدة نفسها 1.25 µs لكل بتّ؛ يتغيّر عرض الجزء المرتفع فقط.",
      "ws.latch": "وصلت 24 بتًّا: يحتفظ بها المصباح. ثم يبقى الخط منخفضًا لحظة: «اعرض الآن!» — فيظهر اللون.",

      "bl.title": "🔋 كم تدوم البطارية؟", "bl.hint": "جرّب: علّم ما هو مشغّل وغيّر سعة البطارية.",
      "bl.esp": "ESP32 مع Wi-Fi", "bl.cam": "الكاميرا تعمل", "bl.oled": "الشاشة", "bl.bar": "مصابيح الحلقتين الـ16 مضاءة", "bl.rgbs": "لون الحالة RGB",
      "bl.rgbw": "RGB أبيض بأقصى سطوع", "bl.mot": "المحرّكان يسيران", "bl.cap": "البطارية",
      "bl.say": "{0} mAh ÷ {1} mA ≈ <b>{2} h</b> (مع إبقاء 15 % احتياطًا). منظّم 3.3 V خطّي: 100 mA على 3V3 تأخذ أيضًا 100 mA من البطارية — والفولتات الزائدة تصير حرارة.",

      "lc.title": "🧮 مصباح + مقاومة: كم التيار؟", "lc.hint": "جرّب: غيّر لون المصباح والجهد والمقاومة. قيم اللوحة: أصفر، 3.3 V، 220 Ω.",
      "lc.red": "أحمر", "lc.yellow": "أصفر", "lc.green": "أخضر", "lc.blue": "أزرق", "lc.white": "أبيض", "lc.batt": "بطارية ممتلئة", "lc.heat": "الحرارة في المقاومة",
      "lc.ok": "قانون أوم: I = (V − Vf) / R = {0} V / {1} Ω = <b>{2} mA</b>. ضوء كافٍ وآمن للمصباح ولـPCF8574A.",
      "lc.much": "⚠️ تيار كبير جدًا: فوق 20 mA يتضرّر المصباح وطرف PCF8574A. استعمل مقاومة أكبر.",
      "lc.dim": "أقل من 1 mA: بالكاد يضيء المصباح. المصابيح الزرقاء والبيضاء تحتاج نحو 3.2 V، فعلى 3.3 V لا يبقى للمقاومة شيء تقريبًا: لهذا تستعمل الحلقتان الأصفر والأخضر.",
      "lc.none": "يحتاج المصباح {0} V ليبدأ فقط، والتغذية {1} V لا غير: <b>لا ضوء أبدًا</b>. لهذا تستعمل الحلقتان مصابيح صفراء وخضراء على 3.3 V، لا زرقاء ولا بيضاء.",

      "ct.title": "🔬 نقرة واحدة عبر الشيفرة الحقيقية", "ct.hint": "جرّب: اضغط «التالي» وراقب الشيفرة والذاكرة والالتقاط تتغيّر.",
      "ct.l0": "المتصفح", "ct.l4": "المحرّكات", "ct.mem": "في ذاكرة ESP32",
      "ct.0": "تنقر <b>Forward</b>. ترسل JavaScript في الصفحة طلب HTTP. لم يحدث شيء على الروبوت بعد.",
      "ct.1": "يسافر الطلب عبر Wi-Fi. إنه صغير جدًا: العنوان نفسه يقول ماذا نفعل.",
      "ct.2": "يجد خادم الويب في ESPHome الزرّ المسمّى «Forward». <b>لا</b> يضغطه هنا: بل <b>يؤجّل</b> الضغط إلى الحلقة الرئيسية (خادم الويب يعمل في مهمة أخرى) ويجيب «200 OK» فورًا.",
      "ct.3": "المرور التالي للحلقة الرئيسية: تستدعي <code>press()</code> كل أتمتة <code>on_press</code> مربوطة بالزرّ.",
      "ct.4": "هذا هو YAML الذي كتبته: عند الضغط شغّل سكربت <code>drive</code> بالقيم x = 0 وy = 1.",
      "ct.5": "…الذي حوّله ESPHome عند البناء إلى كائنات C++ هذه: زرّ، وأتمتة، وفعل مع دالتين صغيرتين تعيدان 0 و1. شيفرة حقيقية من بناء هذه اللوحة.",
      "ct.6": "كتلة lambda في سكربت <code>drive</code> كما بُنيت: صار <code>id(drive_y)</code> هو <code>drive_y->value()</code>. إنها تكتب الرغبة في الذاكرة فقط (انظر الخانات الصفراء).",
      "ct.7": "خلال 40 ms تستيقظ حلقة القيادة. أولًا كلب الحراسة: عمر آخر أمر 40 ms، أقل من مهلة الثانية. تابع.",
      "ct.8": "تحوّل <code>mix()</code> القيمتين (x، y) إلى العجلة اليسرى واليمنى، مضروبتين في شريط Speed: ‏0.6 لكلّ منهما.",
      "ct.9": "لا تسمح <code>ramp()</code> لكل عجلة بالزيادة إلا 0.10 في كل مرور: 0.1 الآن و0.6 بعد 240 ms. لطيف على البطارية والتروس.",
      "ct.10": "ترسل <code>apply()</code> كل عجلة إلى محرّكها. المحرّك A موصول بالعكس، فيأخذ −0.1 (REVERSE). لا يُلمس المحرّك إلا إذا تغيّر شيء.",
      "ct.11": "مكوّن H-bridge في ESPHome يحوّل «10 % إلى الخلف» إلى مستويين. وضع slow decay: مدخل يبقى مرتفعًا، والآخر مرتفع 90 % من الوقت؛ ولا يتغذّى المحرّك إلا حين يختلفان.",
      "ct.12": "يحوّل مخرج LEDC القيمة 0.90 إلى نسبة من 13 بتًّا (7372 من 8191) ويسلّمها لعتاد LEDC. من الآن يتبدّل الطرف وحده، بلا معالج.",
      "ct.13": "ما كانت ستُظهره مرسمة الذبذبات على الأطراف، 5000 مرة في الثانية. بعد ستّ مرورات للتدرّج: 60 %.",
      "ct.14": "توصل شريحتا L9110 البطارية بالمحرّكين ما دام IA ≠ IB. الروبوت يتحرّك.",
      "ct.15": "في الأثناء جعلت حلقة الحالة (كل 250 ms) مصابيح RGB برتقالية، ودفع ESPHome هذا التغيير إلى كل صفحة مفتوحة عبر <code>/events</code>.",
      "ct.16": "لا نقرة جديدة مدة ثانية: تستدعي حلقة القيادة نفسها <code>stop_all</code> وتكتبه في السجلّ. العجلات مطفأة ومفرملة.",

      "tl.title": "🎼 ثانية واحدة من حياة الحلقة الرئيسية", "tl.hint": "جرّب: راقب الإيقاع (أبطأ 10 مرات)، ثم شغّل إعادة رسم الشاشة.",
      "tl.oledOff": "إعادة رسم الشاشة: لا", "tl.oledOn": "إعادة رسم الشاشة: نعم (100 ms)",
      "tl.say": "كل فاصل زمني يدقّ بإيقاعه. تتشارك كلها النواة 1 واحدًا بعد الآخر، فيجب أن يكون كلٌّ منها سريعًا.",
      "tl.sayBlock": "الصورة الكاملة للشاشة تأخذ نحو 100 ms على ناقل I²C بتردد 100 kHz. أثناء إرسالها <b>تنتظر</b> الفواصل الأخرى (بالأحمر): لهذا لا يعيد البرنامج رسم الشاشة إلا إذا تغيّر شيء.",

      "mm.title": "🗄️ خريطة الذاكرة", "mm.hint": "جرّب: المس الكتل.",
      "mm.ram": "RAM ‏320 KB", "mm.used": "39 % تستعملها متغيّرات البرنامج", "mm.say": "الفلاش يحفظ الأشياء حين تنقطع الكهرباء؛ أما RAM وPSRAM فتنسيان كل شيء عند كل إعادة تشغيل.",
      "mm.f.bootloader": "<b>محمّل الإقلاع</b> (عند 0x1000): أول شيفرة ينفّذها ESP32. يقرأ <i>otadata</i> ليختار app0 أو app1.",
      "mm.f.partition": "<b>جدول الأقسام</b>: خريطة الفلاش نفسه.",
      "mm.f.otadata": "<b>otadata</b>: ملاحظة صغيرة: «أقلع من app0» أو «أقلع من app1». تُكتب في آخر التحديث تمامًا.",
      "mm.f.phy_init": "<b>phy_init</b>: معايرة راديو Wi-Fi.", "mm.f.free": "فراغ غير مستعمل (يجب أن تبدأ التطبيقات عند حدّ 64 KB).",
      "mm.f.app0": "<b>app0</b>، ‏1.75 MB: خانة برنامج. الشريط الأصفر هو هذا البرنامج: 1.46 MB، أي 80 % من الخانة.",
      "mm.f.app1": "<b>app1</b>، ‏1.75 MB: الخانة الأخرى. يُكتب التحديث القادم عبر Wi-Fi هنا بينما يستمر app0 في العمل.",
      "mm.f.eeprom": "<b>eeprom</b>: تخزين Arduino قديم (غير مستعمل).", "mm.f.spiffs": "<b>spiffs</b>: مساحة ملفات صغيرة (غير مستعملة).",
      "mm.f.nvs": "<b>nvs</b>، ‏384 KB: الإعدادات المحفوظة — Speed وStart in وبرنامج السلحفاة ودقائق اختبار البطارية… تُكتب مرة في الدقيقة على الأكثر.",
      "mm.r.static": "المتغيّرات", "mm.r.heap": "الكومة (حرّة)",
      "mm.r.static.d": "<b>RAM الثابتة، 39 %:</b> كل متغيّر عام، وكل كائن مكوّن، وصورة الشاشة (1 KB)، ومخازن Wi-Fi وخادم الويب.",
      "mm.r.heap.d": "<b>الكومة:</b> تؤخذ وتُعاد أثناء العمل: طلبات HTTP، وJSON للصفحة، ومكدّسات المهام.",
      "mm.p.fb": "صور الكاميرا", "mm.p.dec": "المفكّك", "mm.p.job": "نسخة", "mm.p.free": "حرّة",
      "mm.p.fb.d": "<b>مخازن صور الكاميرا</b> (تقريبًا): تكتب OV2640 كل صورة JPEG هنا عبر DMA، بلا معالج.",
      "mm.p.dec.d": "<b>مخزن المفكّك</b>: صورة JPEG مفكوكة إلى RGB565 ‏(160 × 120 × 2 بايت ≈ 38 KB بمقياس 1/2).",
      "mm.p.job.d": "<b>نسخة العمل</b>: الصورة منسوخة لمفكّك الخلفية على النواة 0، حتى تتابع الكاميرا عملها.",
      "mm.p.free.d": "<b>PSRAM حرّة</b>: مكان كثير. ‏PSRAM أبطأ من RAM الداخلية، فلا يذهب إليها إلا المخازن الكبيرة.",

      "ot.title": "🔁 تحديث عبر Wi-Fi لا يستطيع إتلاف اللوحة", "ot.hint": "جرّب: ابدأ تحديثًا. ثم أعد واقطع الكهرباء في المنتصف.",
      "ot.empty": "(فارغة)", "ot.start": "ابدأ تحديثًا", "ot.cut": "اقطع الكهرباء!",
      "ot.idle": "تعمل اللوحة من خانة واحدة. والتحديث يذهب دائمًا إلى الخانة <b>الأخرى</b>.",
      "ot.up": "الاستقبال: {0} %، يُكتب في <b>{1}</b> بينما يستمر الروبوت في العمل من الخانة الأخرى. حلقتا المصابيح تُظهران التقدّم.",
      "ot.swap": "وصل كل شيء وفُحص: الآن فقط يتغيّر <i>otadata</i> ليشير إلى الخانة الجديدة. إعادة التشغيل…",
      "ot.done": "يعمل <b>{0}</b> من <b>{1}</b>. التحديث القادم سيذهب إلى الخانة الأخرى.",
      "ot.cutSay": "💥 انقطعت الكهرباء في المنتصف: الخانة الجديدة ناقصة، لكن <i>otadata</i> ما زال يشير إلى <b>{0}</b>. عند التشغيل تقلع اللوحة بالبرنامج القديم ببساطة. لا شيء تلف.",

      "fm.title": "🗺️ وضع الديسكو: أيّ الملفات تتغيّر", "fm.hint": "جرّب: المس ملفًا لترى عمله.",
      "fm.say": "الخطوط = «يستعمل». حلقة الـ20 ms هي القلب: تقرأ الحالة وتتحكّم بالطنّان ومصابيح RGB وحلقتي المصابيح والشاشة والعجلات.",
      "fm.page": "<b>صفحة الويب:</b> لا شيء تكتبه! يضيف ESPHome المفتاح الجديد وشريط التمرير إلى بطاقة 🎮 Demos وحده.",
      "fm.controls": "<b>controls.yaml:</b> مفتاحا <i>Disco mode</i> و<i>wiggle</i>، وشريط <i>Disco BPM</i>.",
      "fm.help": "<b>drive.js:</b> ثلاثة أسطر في لوحة ❓ المساعدة.",
      "fm.scripts": "<b>scripts.yaml:</b> ‏<code>disco_start</code> يستعير المصابيح، و<code>disco_stop</code> يعيدها؛ وسطر واحد في <code>stop_all</code>.",
      "fm.state": "<b>state.yaml:</b> ثلاثة متغيّرات عامة: تشغيل/إيقاف، وعدّاد النبضات، ووقت النبضة التالية.",
      "fm.loops": "<b>loops.yaml:</b> الإيقاع (كل 20 ms)، وثلاثة تغييرات بسطر واحد: مالك الشاشة، وتدوير الصفحات، وضوء الليل.",
      "fm.logic": "<b>demo_logic.h:</b> الحساب الخالص (طول النبضة، ونمط المصابيح، والألوان)، مختبَر على حاسوب.",
      "fm.display": "<b>display.yaml:</b> صفحة DISCO على الشاشة.",

      "ck.title": "✅ جرّبه على الروبوت", "ck.hint": "علّم كل سطر حين يعمل. (يُحفظ في هذا المتصفح.)", "ck.reset": "امسح",
      "ck.0": "‏<code>./launch.sh pctest</code> يقول <b>PASS: 174 checks</b>.",
      "ck.1": "‏<code>./launch.sh config</code> يقول «✔ The config is valid».",
      "ck.2": "‏<code>./launch.sh compile</code> ينجح.",
      "ck.3": "حُمّل البرنامج (<code>./launch.sh ota</code>)، وأظهرت الشاشة «Updated».",
      "ck.4": "تُظهر بطاقة 🎮 Demos ‏<i>Disco mode 🪩</i> و<i>Disco BPM</i> و<i>wiggle the wheels</i>.",
      "ck.5": "الديسكو يعمل: نقرات، والألوان تتغيّر مع كل نبضة، وحلقتا المصابيح تقفزان، والشاشة تقول DISCO.",
      "ck.6": "‏Disco BPM على 180 ثم 60: الإيقاع يتبع.",
      "ck.7": "‏wiggle يعمل (الروبوت على الأرض!): العجلات ترقص مع الإيقاع.",
      "ck.8": "‏<i>Stop</i> ينهي كل شيء: المفتاح مطفأ، والعجلات مفرملة، وألوان الحالة عادت.",
      "ck.9": "الديسكو مطفأ: عاد تحريك الحلقتين وألوان الحالة.",
      "ck.10": "الديسكو مطفأ 30 ثانية: لا تظهر صفحة DISCO أبدًا في التدوير.",
      "ck.11": "أعد تشغيل اللوحة: الديسكو مطفأ.",
      "ck.say": "{0} / {1} مُعلَّمة.", "ck.done": "🎉 كل الـ{1} مُعلَّمة: بنيت ميزة من الحساب إلى الروبوت!",
    },
  };
  window.CPW_I18N = window.CPW_I18N || {};
  for (const l in X) window.CPW_I18N[l] = Object.assign(window.CPW_I18N[l] || {}, X[l]);
})();

// ---------------------------------------------------------------- widget texts, part 3: the demo modes (en / fr / ar)
(function () {
  const X = {
    en: {
      "mx.title": "🤖 Explorer: drive, bump, escape", "mx.hint": "Watch it explore. Drive it into the corner: three bumps in 6 s and it makes a half turn.",
      "mx.s0": "FORWARD", "mx.s1": "BACK UP", "mx.s2": "TURN", "mx.s5": "LOOK AROUND", "mx.e02": "3–8 s", "mx.e20": "done", "mx.e05": "1 in 4", "mx.bump": "bump!", "mx.e12": "0.6 s",
      "mx.corner": "3 bumps in 6 s: <b>a corner!</b> Back up 1 s, then about half a turn.", "mx.again": "Bumped again within 3 s: that side is blocked, <b>turn the other way</b>.",
      "mx.bumped": "Bump! Back up 0.6 s, then turn 0.4–0.9 s.", "mx.bored": "Driven straight long enough: a short random turn.", "mx.go": "Off again, straight ahead.",
      "mx.look": "Curious: stop and look left, right, back, then a pause.", "mx.bumps": "bumps",

      "mo2.title": "🦋 Moth: find the light", "mo2.hint": "Tap the arena to move the lamp. Switch it off and watch the robot search.",
      "mo2.s0": "LOOK", "mo2.s1": "TURN", "mo2.s2": "STEP", "mo2.s3": "SEARCH", "mo2.s4": "ARRIVED", "mo2.side": "|x| > 0.15", "mo2.ahead": "ahead", "mo2.none": "no light",
      "mo2.big": "wide > 0.5", "mo2.e40": "3 s", "mo2.lampOn": "Lamp on", "mo2.lampOff": "Lamp off",
      "mo2.where": "No bright spot in the picture: turn 450 ms towards where it was last seen.", "mo2.found": "The light fills the picture: <b>arrived!</b> A tune and a happy wiggle.",
      "mo2.msgSide": "Spot at x = {0}: turn {1} ms towards it (further out = longer turn).", "mo2.msgAhead": "Spot at x = {0}, nearly straight ahead: a step forward.",
      "mo2.nolight": "no light (max − mean < 40)",

      "fo.title": "👋 Follow: turn towards what moves", "fo.hint": "Move your mouse (or finger) over the arena: the hand follows it. Leave it and the hand waves by itself.",
      "fo.s0": "WATCH", "fo.s1": "TURN", "fo.s2": "STEP", "fo.side": "2 × same side", "fo.ahead": "2 × ahead", "fo.reset": "reset grid",
      "fo.autoOn": "Hand waves by itself", "fo.autoOff": "Hand still", "fo.vote": "picture says {1} — {0} in a row (2 needed)",
      "fo.grid": "motion grid: which columns changed",

      "su.title": "🥊 Sumo: find it, charge, push", "su.hint": "Drag the orange robot. The round lasts 60 s after a 3 s countdown.",
      "su.s0": "3-2-1", "su.s1": "SPIN", "su.s2": "PUSH!", "su.s3": "CHARGE", "su.s4": "LOOK", "su.s5": "AIM",
      "su.e01": "3 s", "su.seen": "it moved", "su.nothing": "nothing", "su.touch": "touch!", "su.free": "let go",
      "su.win": "Pushed out of the ring! 🏆", "su.out": "Oops, our robot left the ring (it has no edge sensor).", "su.count": "SUMO in {0}…",
      "su.target": "Something moved: aim at it and charge.", "su.dash": "Nothing moved: a short dash.", "su.push": "Switch pressed: push at full speed while it stays pressed.",
      "su.over": "Round over: {0} pushes! Victory dance.",

      "li.title": "🛣️ Line follower: P or PD?", "li.hint": "Switch between P and PD and compare the red zig-zag graph. Add a gap in the tape. The chequered strip is the finish line.",
      "li.s0": "FOLLOW", "li.s1": "GAP: ON", "li.s2": "SEARCH", "li.e01": "tape gone", "li.e10": "tape back", "li.e12": "> 0.35 s", "li.e20": "found",
      "li.gapOn": "Gap in the tape", "li.gapOff": "Add a gap", "li.msg": "tape at x = {0} → steer {1}", "li.gapMsg": "Tape lost for a moment: carry on slowly.",
      "li.lost": "Tape lost: turn towards the side it was last seen on.", "li.graph": "x over time", "li.strip": "On the finish strip: straight across, and the lap clock ticks.",

      "cs.title": "📷 The camera as a sensor", "cs.hint": "Move the lamp with the slider. Move your mouse over the picture: you are the hand.",
      "cs.pic": "grey picture", "cs.col": "brightest pixel of each column", "cs.grid": "motion grid (red = changed)", "cs.lamp": "Lamp",
      "cs.say": "Bright spot: x = <b>{0}</b>, wide = {1} (Moth) · changed: <b>{2} %</b> of the grid (Guard dog, Follow, Sumo)",

      "gd.title": "🚨 Guard dog: the motion grid", "gd.hint": "Move your mouse over the picture, or let the person walk by. Then press “flicker” and compare one picture vs two in a row.",
      "gd.two": "2 pictures in a row", "gd.one": "1 picture is enough", "gd.walkOn": "Somebody walks by", "gd.walkOff": "Nobody", "gd.flicker": "Lamp flicker", "gd.arm": "Arm again",
      "gd.hits": "pictures over the threshold: {0} / {1}", "gd.false": "{0} false", "gd.arming": "Armed in a few seconds: time to walk away!",
      "gd.alarm": "<b>Alarm!</b> Bark (or siren), police lights, the intruder's photo, a lunge. Then 8 s rest.",
      "gd.over": "Over the threshold ({0} in a row): one more picture and it barks.", "gd.calm": "Watching. Cells that changed by more than 18 are red.",
      "gd.growl": "Something small moved (over half the threshold): a warning <b>growl</b>.",

      "sd.title": "🐶 Bark, siren, growl: notes over time", "sd.hint": "Press a button to hear it (sound on!) and see its notes.",
      "sd.bark": "<b>Bark:</b> each yap slides from 1900 Hz down to 660 Hz in 8 steps of 16 ms. A piezo can't make noise, so the slide fakes a bark. yap-yap, pause, yap-yap-yap.",
      "sd.siren": "<b>Siren:</b> two notes, C6 and G5, back and forth: an RTTTL tune.", "sd.both": "<b>Both:</b> the siren, then 3 yaps.",
      "sd.growl": "<b>Growl:</b> two low notes (380 and 470 Hz) swapped every 35 ms: a wobbly “grrr” — the warning.",

      "tt.title": "🐢 Turtle: how long does each step last?", "tt.hint": "Change the step and the settings: watch the time bar.",
      "tt.say": "The robot has no wheel encoders: it <b>times</b> each move. cm/s and °/s are measured at the Speed slider. A tired battery makes the motors slower, so the same time goes less far.",

      "mp.title": "⚡ Max power: how long does the battery last?", "mp.hint": "Press start: 1 second here = 20 minutes on the robot.", "mp.start": "Start the test",
      "mp.result": "Next boot: “Last max-power run: {0} h {1} min (until power off)”", "mp.running": "forward · left · right · back, 5 s each · everything on",
      "mp.say": "Every minute the counter is saved to flash 💾, so it survives the power cut at the end.", "mp.sayDead": "The battery died. At the next power-on the board reads the reset reason and the saved minutes, and shows the result.",
      "mp.idle": "All loads on: camera, decoding, LEDs white, OLED white, wheels turning. Lift the robot!",
    },
    fr: {
      "mx.title": "🤖 Explorer : rouler, cogner, s'échapper", "mx.hint": "Regarde-le explorer. Pousse-le dans le coin : trois chocs en 6 s et il fait un demi-tour.",
      "mx.s0": "AVANCER", "mx.s1": "RECULER", "mx.s2": "TOURNER", "mx.s5": "REGARDER", "mx.e02": "3–8 s", "mx.e20": "fini", "mx.e05": "1 fois / 4", "mx.bump": "choc !", "mx.e12": "0,6 s",
      "mx.corner": "3 chocs en 6 s : <b>un coin !</b> Reculer 1 s, puis environ un demi-tour.", "mx.again": "Encore un choc en moins de 3 s : ce côté est bouché, <b>tourner de l'autre côté</b>.",
      "mx.bumped": "Choc ! Reculer 0,6 s, puis tourner 0,4–0,9 s.", "mx.bored": "Assez roulé tout droit : un petit virage au hasard.", "mx.go": "C'est reparti, tout droit.",
      "mx.look": "Curieux : il s'arrête et regarde à gauche, à droite, encore à gauche, puis une pause.", "mx.bumps": "chocs",

      "mo2.title": "🦋 Papillon : trouver la lumière", "mo2.hint": "Touche l'arène pour déplacer la lampe. Éteins-la et regarde le robot chercher.",
      "mo2.s0": "REGARDER", "mo2.s1": "TOURNER", "mo2.s2": "AVANCER", "mo2.s3": "CHERCHER", "mo2.s4": "ARRIVÉ", "mo2.side": "|x| > 0,15", "mo2.ahead": "devant", "mo2.none": "pas de lumière",
      "mo2.big": "wide > 0,5", "mo2.e40": "3 s", "mo2.lampOn": "Lampe allumée", "mo2.lampOff": "Lampe éteinte",
      "mo2.where": "Pas de tache claire dans l'image : tourner 450 ms vers là où on l'a vue en dernier.", "mo2.found": "La lumière remplit l'image : <b>arrivé !</b> Une mélodie et un petit dandinement.",
      "mo2.msgSide": "Tache à x = {0} : tourner {1} ms vers elle (plus elle est loin sur le côté, plus on tourne).", "mo2.msgAhead": "Tache à x = {0}, presque en face : un pas en avant.",
      "mo2.nolight": "pas de lumière (max − moyenne < 40)",

      "fo.title": "👋 Suivre : se tourner vers ce qui bouge", "fo.hint": "Bouge ta souris (ou ton doigt) sur l'arène : la main la suit. Laisse-la et la main s'agite toute seule.",
      "fo.s0": "OBSERVER", "fo.s1": "TOURNER", "fo.s2": "AVANCER", "fo.side": "2 × même côté", "fo.ahead": "2 × devant", "fo.reset": "grille remise à zéro",
      "fo.autoOn": "La main s'agite seule", "fo.autoOff": "Main immobile", "fo.vote": "l'image dit {1} — {0} de suite (il en faut 2)",
      "fo.grid": "grille de mouvement : colonnes qui ont changé",

      "su.title": "🥊 Sumo : trouver, charger, pousser", "su.hint": "Déplace le robot orange. Le combat dure 60 s après un compte à rebours de 3 s.",
      "su.s0": "3-2-1", "su.s1": "TOURNER", "su.s2": "POUSSER !", "su.s3": "CHARGER", "su.s4": "REGARDER", "su.s5": "VISER",
      "su.e01": "3 s", "su.seen": "ça a bougé", "su.nothing": "rien", "su.touch": "contact !", "su.free": "relâché",
      "su.win": "Poussé hors du cercle ! 🏆", "su.out": "Oups, notre robot est sorti du cercle (il n'a pas de capteur de bord).", "su.count": "SUMO dans {0}…",
      "su.target": "Quelque chose a bougé : viser et charger.", "su.dash": "Rien n'a bougé : une petite pointe.", "su.push": "Interrupteur appuyé : pousser à fond tant qu'il reste appuyé.",
      "su.over": "Fin du combat : {0} poussées ! Danse de la victoire.",

      "li.title": "🛣️ Suiveur de ligne : P ou PD ?", "li.hint": "Passe de P à PD et compare le zigzag du graphe rouge. Ajoute un trou dans le ruban. La bande à damier est la ligne d'arrivée.",
      "li.s0": "SUIVRE", "li.s1": "TROU : CONTINUER", "li.s2": "CHERCHER", "li.e01": "ruban perdu", "li.e10": "ruban revu", "li.e12": "> 0,35 s", "li.e20": "trouvé",
      "li.gapOn": "Trou dans le ruban", "li.gapOff": "Ajouter un trou", "li.msg": "ruban à x = {0} → direction {1}", "li.gapMsg": "Ruban perdu un instant : continuer doucement.",
      "li.lost": "Ruban perdu : tourner du côté où on l'a vu en dernier.", "li.graph": "x dans le temps", "li.strip": "Sur la bande d'arrivée : tout droit, et le chrono du tour tourne.",

      "cs.title": "📷 La caméra comme capteur", "cs.hint": "Déplace la lampe avec le curseur. Passe ta souris sur l'image : tu es la main.",
      "cs.pic": "image en gris", "cs.col": "pixel le plus clair de chaque colonne", "cs.grid": "grille de mouvement (rouge = changé)", "cs.lamp": "Lampe",
      "cs.say": "Tache claire : x = <b>{0}</b>, wide = {1} (Papillon) · changé : <b>{2} %</b> de la grille (Chien de garde, Suivre, Sumo)",

      "gd.title": "🚨 Chien de garde : la grille de mouvement", "gd.hint": "Passe ta souris sur l'image, ou laisse la personne passer. Puis appuie sur « scintillement » et compare une image contre deux de suite.",
      "gd.two": "2 images de suite", "gd.one": "1 image suffit", "gd.walkOn": "Quelqu'un passe", "gd.walkOff": "Personne", "gd.flicker": "Lampe qui clignote", "gd.arm": "Réarmer",
      "gd.hits": "images au-dessus du seuil : {0} / {1}", "gd.false": "{0} fausses", "gd.arming": "Armé dans quelques secondes : le temps de s'éloigner !",
      "gd.alarm": "<b>Alarme !</b> Aboiement (ou sirène), gyrophare, la photo de l'intrus, un bond. Puis 8 s de repos.",
      "gd.over": "Au-dessus du seuil ({0} de suite) : encore une image et il aboie.", "gd.calm": "Il surveille. Les cases qui ont changé de plus de 18 sont rouges.",
      "gd.growl": "Quelque chose de petit a bougé (plus de la moitié du seuil) : un <b>grognement</b> d'avertissement.",

      "sd.title": "🐶 Aboiement, sirène, grognement : les notes dans le temps", "sd.hint": "Appuie sur un bouton pour l'entendre (mets le son !) et voir ses notes.",
      "sd.bark": "<b>Aboiement :</b> chaque « wouf » glisse de 1900 Hz à 660 Hz en 8 pas de 16 ms. Un piézo ne sait pas faire de bruit : la glissade imite l'aboiement. wouf-wouf, pause, wouf-wouf-wouf.",
      "sd.siren": "<b>Sirène :</b> deux notes, do6 et sol5, en alternance : une mélodie RTTTL.", "sd.both": "<b>Les deux :</b> la sirène, puis 3 « wouf ».",
      "sd.growl": "<b>Grognement :</b> deux notes graves (380 et 470 Hz) échangées toutes les 35 ms : un « grrr » tremblant — l'avertissement.",

      "tt.title": "🐢 Tortue : combien dure chaque pas ?", "tt.hint": "Change le pas et les réglages : regarde la barre de temps.",
      "tt.say": "Le robot n'a pas de capteurs de roue : il <b>chronomètre</b> chaque mouvement. cm/s et °/s sont mesurés au curseur Speed. Une batterie fatiguée ralentit les moteurs : le même temps va moins loin.",

      "mp.title": "⚡ Max power : combien de temps tient la batterie ?", "mp.hint": "Appuie sur démarrer : 1 seconde ici = 20 minutes sur le robot.", "mp.start": "Lancer le test",
      "mp.result": "Au démarrage suivant : « Last max-power run: {0} h {1} min (until power off) »", "mp.running": "avant · gauche · droite · arrière, 5 s chacun · tout allumé",
      "mp.say": "Chaque minute, le compteur est sauvé en flash 💾 : il survit à la coupure de courant à la fin.", "mp.sayDead": "La batterie est vide. Au prochain allumage, la carte lit la raison du redémarrage et les minutes sauvées, et affiche le résultat.",
      "mp.idle": "Tout allumé : caméra, décodage, LED blanches, OLED blanc, roues qui tournent. Soulève le robot !",
    },
    ar: {
      "mx.title": "🤖 المستكشف: يسير ويصطدم ويهرب", "mx.hint": "راقبه يستكشف. ادفعه إلى الزاوية: ثلاثة اصطدامات في 6 ثوانٍ فيدور نصف دورة.",
      "mx.s0": "إلى الأمام", "mx.s1": "إلى الخلف", "mx.s2": "يدور", "mx.s5": "يتلفّت", "mx.e02": "3–8 s", "mx.e20": "انتهى", "mx.e05": "مرة من 4", "mx.bump": "اصطدام!", "mx.e12": "0.6 s",
      "mx.corner": "3 اصطدامات في 6 ثوانٍ: <b>زاوية!</b> يتراجع ثانية ثم يدور نحو نصف دورة.", "mx.again": "اصطدام آخر خلال 3 ثوانٍ: هذه الجهة مسدودة، <b>فليدر إلى الجهة الأخرى</b>.",
      "mx.bumped": "اصطدام! يتراجع 0.6 s ثم يدور 0.4–0.9 s.", "mx.bored": "سار مستقيمًا بما يكفي: انعطافة قصيرة عشوائية.", "mx.go": "ينطلق من جديد إلى الأمام.",
      "mx.look": "فضولي: يقف وينظر يسارًا ثم يمينًا ثم يسارًا، ثم يتوقف قليلًا.", "mx.bumps": "اصطدامات",

      "mo2.title": "🦋 الفراشة: تجد الضوء", "mo2.hint": "المس الساحة لتحريك المصباح. أطفئه وراقب الروبوت يبحث.",
      "mo2.s0": "ينظر", "mo2.s1": "يدور", "mo2.s2": "يتقدّم", "mo2.s3": "يبحث", "mo2.s4": "وصل", "mo2.side": "|x| > 0.15", "mo2.ahead": "أمامه", "mo2.none": "لا ضوء",
      "mo2.big": "wide > 0.5", "mo2.e40": "3 s", "mo2.lampOn": "المصباح مضاء", "mo2.lampOff": "المصباح مطفأ",
      "mo2.where": "لا بقعة مضيئة في الصورة: يدور 450 ms نحو آخر مكان رآها فيه.", "mo2.found": "الضوء يملأ الصورة: <b>وصل!</b> لحن ورقصة صغيرة.",
      "mo2.msgSide": "البقعة عند x = {0}: يدور {1} ms نحوها (كلما ابتعدت إلى الجانب طال الدوران).", "mo2.msgAhead": "البقعة عند x = {0}، أمامه تقريبًا: خطوة إلى الأمام.",
      "mo2.nolight": "لا ضوء (الأقصى − المتوسط < 40)",

      "fo.title": "👋 التتبّع: يدور نحو ما يتحرّك", "fo.hint": "حرّك الفأرة (أو إصبعك) فوق الساحة: اليد تتبعها. اتركها فتلوّح اليد وحدها.",
      "fo.s0": "يراقب", "fo.s1": "يدور", "fo.s2": "يتقدّم", "fo.side": "مرتان نفس الجهة", "fo.ahead": "مرتان أمامه", "fo.reset": "تصفير الشبكة",
      "fo.autoOn": "اليد تلوّح وحدها", "fo.autoOff": "اليد ساكنة", "fo.vote": "الصورة تقول {1} — {0} متتالية (يلزم 2)",
      "fo.grid": "شبكة الحركة: الأعمدة التي تغيّرت",

      "su.title": "🥊 السومو: يجد، يهجم، يدفع", "su.hint": "اسحب الروبوت البرتقالي. الجولة 60 ثانية بعد عدّ تنازلي من 3.",
      "su.s0": "3-2-1", "su.s1": "يدور", "su.s2": "يدفع!", "su.s3": "يهجم", "su.s4": "ينظر", "su.s5": "يصوّب",
      "su.e01": "3 s", "su.seen": "تحرّك", "su.nothing": "لا شيء", "su.touch": "تلامس!", "su.free": "انفصلا",
      "su.win": "دُفع خارج الحلقة! 🏆", "su.out": "خرج روبوتنا من الحلقة (لا حسّاس حافة لديه).", "su.count": "السومو بعد {0}…",
      "su.target": "شيء تحرّك: يصوّب نحوه ويهجم.", "su.dash": "لم يتحرّك شيء: اندفاعة قصيرة.", "su.push": "المفتاح مضغوط: يدفع بأقصى سرعة ما دام مضغوطًا.",
      "su.over": "انتهت الجولة: {0} دفعات! رقصة النصر.",

      "li.title": "🛣️ متتبّع الخط: P أم PD؟", "li.hint": "بدّل بين P وPD وقارن تعرّج المنحنى الأحمر. أضف فجوة في الشريط. الشريط المربّع هو خط النهاية.",
      "li.s0": "يتبع", "li.s1": "فجوة: يتابع", "li.s2": "يبحث", "li.e01": "ضاع الشريط", "li.e10": "عاد الشريط", "li.e12": "> 0.35 s", "li.e20": "وجده",
      "li.gapOn": "فجوة في الشريط", "li.gapOff": "أضف فجوة", "li.msg": "الشريط عند x = {0} ← التوجيه {1}", "li.gapMsg": "ضاع الشريط لحظة: يتابع ببطء.",
      "li.lost": "ضاع الشريط: يدور نحو آخر جهة رآه فيها.", "li.graph": "x مع الزمن", "li.strip": "على خط النهاية: مستقيمًا، وساعة اللفّة تعمل.",

      "cs.title": "📷 الكاميرا كحسّاس", "cs.hint": "حرّك المصباح بالمؤشّر. مرّر الفأرة فوق الصورة: أنت اليد.",
      "cs.pic": "صورة رمادية", "cs.col": "أسطع بكسل في كل عمود", "cs.grid": "شبكة الحركة (الأحمر = تغيّر)", "cs.lamp": "المصباح",
      "cs.say": "البقعة المضيئة: x = <b>{0}</b>، wide = {1} (الفراشة) · تغيّر: <b>{2} %</b> من الشبكة (كلب الحراسة، التتبّع، السومو)",

      "gd.title": "🚨 كلب الحراسة: شبكة الحركة", "gd.hint": "مرّر الفأرة فوق الصورة، أو دع الشخص يمرّ. ثم اضغط «وميض» وقارن صورة واحدة بصورتين متتاليتين.",
      "gd.two": "صورتان متتاليتان", "gd.one": "تكفي صورة واحدة", "gd.walkOn": "شخص يمرّ", "gd.walkOff": "لا أحد", "gd.flicker": "وميض المصباح", "gd.arm": "أعد التسليح",
      "gd.hits": "صور فوق العتبة: {0} / {1}", "gd.false": "{0} كاذبة", "gd.arming": "يتسلّح بعد ثوانٍ: وقت للابتعاد!",
      "gd.alarm": "<b>إنذار!</b> نباح (أو صفّارة)، أضواء شرطة، صورة الدخيل، اندفاعة. ثم راحة 8 ثوانٍ.",
      "gd.over": "فوق العتبة ({0} متتالية): صورة أخرى وينبح.", "gd.calm": "يراقب. الخانات التي تغيّرت بأكثر من 18 حمراء.",
      "gd.growl": "شيء صغير تحرّك (أكثر من نصف العتبة): <b>زمجرة</b> تحذير.",

      "sd.title": "🐶 نباح، صفّارة، زمجرة: النغمات مع الزمن", "sd.hint": "اضغط زرًا لتسمعه (شغّل الصوت!) وترى نغماته.",
      "sd.bark": "<b>النباح:</b> كل «هوهو» تنزلق من 1900 Hz إلى 660 Hz في 8 خطوات من 16 ms. الطنّان الكهرضغطي لا يصدر ضجيجًا، فالانزلاق يقلّد النباح. هو-هو، توقّف، هو-هو-هو.",
      "sd.siren": "<b>الصفّارة:</b> نغمتان، C6 وG5، ذهابًا وإيابًا: لحن RTTTL.", "sd.both": "<b>كلاهما:</b> الصفّارة ثم 3 «هوهو».",
      "sd.growl": "<b>الزمجرة:</b> نغمتان منخفضتان (380 و470 Hz) تتبادلان كل 35 ms: «غررر» مرتجفة — التحذير.",

      "tt.title": "🐢 السلحفاة: كم تدوم كل خطوة؟", "tt.hint": "غيّر الخطوة والإعدادات: راقب شريط الزمن.",
      "tt.say": "ليس للروبوت حسّاسات عجلات: إنه <b>يوقّت</b> كل حركة. ‏cm/s و°/s تُقاس عند شريط Speed. البطارية المتعبة تبطئ المحرّكات، فيقطع الزمن نفسه مسافة أقل.",

      "mp.title": "⚡ Max power: كم تدوم البطارية؟", "mp.hint": "اضغط ابدأ: ثانية هنا = 20 دقيقة على الروبوت.", "mp.start": "ابدأ الاختبار",
      "mp.result": "عند الإقلاع التالي: «Last max-power run: {0} h {1} min (until power off)»", "mp.running": "أمام · يسار · يمين · خلف، 5 ثوانٍ لكلّ منها · كل شيء يعمل",
      "mp.say": "كل دقيقة يُحفظ العدّاد في الفلاش 💾، فيبقى بعد انقطاع الكهرباء في النهاية.", "mp.sayDead": "فرغت البطارية. عند التشغيل التالي تقرأ اللوحة سبب إعادة التشغيل والدقائق المحفوظة وتعرض النتيجة.",
      "mp.idle": "كل الأحمال تعمل: الكاميرا، فكّ الترميز، المصابيح بيضاء، الشاشة بيضاء، العجلات تدور. ارفع الروبوت!",
    },
  };
  window.CPW_I18N = window.CPW_I18N || {};
  for (const l in X) window.CPW_I18N[l] = Object.assign(window.CPW_I18N[l] || {}, X[l]);
})();

// board_data.js - generated from esp32_cam_plugin.kicad_pcb (outline, holes, part boxes in mm)
window.CPW_BOARD = {"bb":[70.37,51.86,94.35,100.19],"outline":"M138.8 52.0 L139.8 52.2 L140.3 52.6 L140.8 53.0 L141.3 53.9 L141.5 54.8 L141.5 59.8 L143.3 60.1 L144.5 60.6 L146.2 62.1 L147.2 64.0 L149.3 64.1 L150.0 64.6 L150.4 65.3 L150.6 65.8 L150.6 84.2 L150.2 85.1 L149.5 85.8 L148.8 86.0 L147.2 86.0 L146.6 87.3 L145.7 88.4 L144.6 89.3 L143.5 89.8 L141.7 90.2 L135.1 90.3 L135.1 93.4 L135.6 93.8 L136.2 94.4 L136.6 95.5 L136.5 100.1 L136.0 101.2 L135.1 102.0 L135.1 106.3 L137.6 106.3 L137.6 104.2 L137.8 103.8 L138.3 103.3 L139.1 103.3 L141.8 99.5 L141.6 98.3 L141.7 97.1 L142.0 96.1 L142.8 94.9 L143.8 94.2 L145.1 93.7 L146.4 93.6 L147.4 93.8 L148.4 94.2 L149.1 94.8 L150.1 96.2 L150.6 98.0 L150.5 98.8 L150.2 99.8 L149.7 100.8 L149.1 101.4 L147.8 102.2 L146.9 102.5 L145.8 102.6 L144.1 102.1 L141.9 105.2 L141.8 106.3 L145.6 106.3 L147.0 105.2 L148.5 104.4 L150.0 103.8 L151.6 103.5 L153.2 103.4 L154.8 103.5 L157.4 104.2 L158.9 104.9 L160.3 105.8 L161.5 107.0 L162.9 108.8 L163.7 110.2 L164.2 111.8 L164.6 113.4 L164.6 115.5 L164.4 117.2 L163.9 118.7 L163.3 120.2 L162.4 121.6 L161.2 122.9 L159.5 124.3 L158.1 125.1 L156.6 125.7 L154.0 126.2 L151.4 126.1 L149.9 125.7 L148.4 125.1 L146.9 124.3 L145.6 123.3 L141.8 123.3 L141.9 124.5 L144.1 127.5 L145.7 127.0 L147.5 127.3 L148.5 127.7 L149.3 128.3 L150.2 129.8 L150.6 131.5 L150.4 132.6 L150.0 133.6 L148.9 135.0 L148.2 135.5 L147.2 135.9 L145.9 136.0 L144.8 135.8 L143.6 135.3 L142.7 134.6 L142.1 133.7 L141.7 132.6 L141.6 131.5 L141.8 130.1 L139.1 126.3 L138.4 126.3 L137.8 125.9 L137.6 125.4 L137.6 123.3 L135.1 123.3 L135.1 125.7 L136.1 126.5 L136.4 127.2 L136.6 127.9 L136.5 132.5 L136.1 133.5 L135.1 134.2 L135.1 135.9 L139.2 136.8 L140.0 137.2 L140.8 137.9 L141.7 139.1 L142.1 140.8 L141.9 142.3 L141.3 143.4 L143.9 146.0 L144.3 146.2 L145.7 146.2 L146.4 145.8 L146.5 145.3 L146.5 142.7 L146.6 142.2 L147.1 141.8 L155.6 141.8 L156.1 141.9 L156.4 142.3 L156.5 142.7 L156.5 150.8 L156.4 151.3 L156.0 151.7 L155.5 151.8 L147.1 151.7 L146.6 151.2 L146.4 149.9 L146.1 149.4 L145.6 149.3 L142.9 149.2 L138.9 145.2 L135.1 146.0 L135.1 149.1 L134.8 150.2 L133.8 151.4 L132.6 151.9 L102.8 151.9 L101.9 151.7 L101.3 151.4 L100.3 150.2 L100.1 149.4 L100.0 146.0 L96.4 145.3 L92.5 149.2 L89.6 149.3 L89.2 149.5 L88.8 150.0 L88.7 151.2 L88.2 151.7 L79.8 151.8 L79.3 151.6 L78.9 151.2 L78.8 150.9 L78.8 142.7 L79.2 142.0 L79.7 141.8 L88.2 141.8 L88.6 142.1 L88.8 142.5 L88.8 145.4 L89.0 145.8 L89.6 146.2 L91.0 146.2 L91.4 146.0 L93.9 143.5 L93.2 142.2 L93.0 140.8 L93.4 139.3 L94.1 138.0 L95.0 137.3 L96.0 136.7 L100.0 135.9 L100.0 134.2 L99.3 133.8 L98.8 133.0 L98.6 132.4 L98.5 130.9 L98.6 127.5 L99.1 126.4 L100.0 125.7 L100.0 123.3 L97.5 123.3 L97.4 125.8 L96.8 126.3 L96.0 126.3 L93.3 130.1 L93.5 131.0 L93.5 132.3 L93.0 133.7 L92.3 134.7 L91.3 135.4 L90.3 135.8 L89.2 136.0 L88.1 135.9 L87.1 135.6 L86.3 135.1 L85.7 134.5 L85.1 133.6 L84.7 132.8 L84.5 131.6 L84.6 130.8 L84.9 129.7 L85.3 129.0 L86.0 128.2 L87.6 127.3 L89.3 127.0 L91.0 127.5 L93.1 124.5 L93.3 123.3 L89.5 123.3 L88.1 124.3 L86.6 125.2 L85.1 125.8 L83.5 126.1 L80.8 126.2 L78.6 125.7 L76.1 124.6 L74.7 123.7 L73.5 122.5 L71.8 120.2 L71.2 118.7 L70.7 117.1 L70.5 115.5 L70.6 113.3 L71.0 111.2 L71.7 109.7 L72.5 108.3 L73.9 106.6 L75.2 105.5 L77.0 104.5 L78.4 103.9 L79.9 103.5 L81.4 103.4 L83.0 103.4 L84.9 103.8 L86.4 104.3 L88.2 105.3 L89.5 106.3 L93.3 106.3 L93.2 105.1 L91.0 102.1 L89.4 102.6 L87.6 102.3 L86.2 101.5 L85.0 100.0 L84.5 98.3 L84.6 97.5 L84.9 96.4 L85.8 94.9 L86.5 94.4 L87.5 93.8 L88.6 93.6 L90.1 93.7 L91.3 94.2 L92.2 94.9 L92.9 95.7 L93.4 97.0 L93.5 98.1 L93.3 99.5 L96.0 103.3 L96.9 103.4 L97.4 103.8 L97.5 106.3 L100.0 106.3 L100.0 102.0 L99.4 101.6 L98.8 100.8 L98.6 100.1 L98.5 98.7 L98.6 95.3 L99.1 94.2 L100.0 93.4 L100.0 90.5 L93.8 90.5 L91.9 90.2 L90.6 89.6 L89.4 88.7 L88.5 87.6 L87.9 86.2 L86.3 86.2 L85.8 86.1 L85.0 85.5 L84.7 84.9 L84.5 84.3 L84.5 66.1 L84.8 65.2 L85.4 64.6 L86.0 64.3 L87.9 64.2 L88.9 62.3 L89.5 61.6 L90.7 60.8 L91.9 60.2 L93.6 60.0 L93.6 55.0 L93.7 54.1 L94.2 53.2 L94.7 52.6 L96.0 52.0Z","holes":["M103.5 147.4 L102.9 147.5 L102.4 147.8 L102.0 148.4 L102.0 149.0 L102.1 149.7 L102.5 150.2 L103.0 150.5 L103.7 150.6 L104.2 150.4 L104.7 150.0 L105.1 149.5 L105.2 148.9 L105.0 148.3 L104.6 147.8 L104.1 147.4Z","M131.5 147.4 L130.9 147.5 L130.4 147.8 L130.1 148.4 L129.9 149.0 L130.1 149.7 L130.5 150.2 L131.0 150.5 L131.7 150.6 L132.2 150.4 L132.7 150.0 L133.1 149.5 L133.2 148.9 L133.0 148.3 L132.6 147.8 L132.1 147.4Z","M117.0 141.7 L116.3 142.0 L116.1 142.6 L116.1 148.9 L116.3 149.3 L116.7 149.7 L118.4 149.7 L119.0 149.4 L119.3 148.8 L119.3 142.6 L119.0 142.1 L118.6 141.8Z","M81.8 146.6 L81.2 146.8 L81.0 147.4 L81.2 148.0 L81.8 148.2 L82.3 148.0 L82.6 147.3 L82.3 146.8Z","M85.8 146.6 L85.2 146.8 L85.0 147.4 L85.2 148.0 L85.8 148.2 L86.3 148.0 L86.6 147.3 L86.3 146.8Z","M149.5 146.6 L148.9 146.8 L148.7 147.4 L149.0 148.0 L149.5 148.2 L150.1 147.9 L150.3 147.3 L150.0 146.7Z","M153.5 146.6 L152.9 146.8 L152.7 147.4 L153.0 148.0 L153.5 148.2 L154.1 147.9 L154.3 147.3 L154.0 146.7Z","M103.5 139.4 L102.7 139.6 L102.0 140.5 L102.0 141.4 L102.5 142.2 L103.2 142.5 L103.9 142.5 L104.5 142.2 L105.0 142.5 L105.7 142.6 L106.4 142.3 L106.8 141.9 L107.1 141.2 L107.1 140.6 L106.8 140.0 L106.5 139.6 L105.4 139.4 L104.5 139.7 L104.0 139.4Z","M129.5 139.4 L128.6 139.7 L128.0 140.6 L128.0 141.4 L128.6 142.2 L129.2 142.5 L129.7 142.6 L130.6 142.2 L131.0 142.5 L131.7 142.6 L132.2 142.4 L132.8 141.9 L133.1 141.2 L133.1 140.6 L132.8 140.0 L132.5 139.6 L131.4 139.4 L130.6 139.7 L130.1 139.4Z","M137.5 139.5 L136.9 139.6 L136.4 140.0 L136.2 140.4 L136.1 141.0 L136.2 141.6 L136.6 142.1 L137.0 142.4 L137.7 142.4 L138.3 142.2 L138.8 141.8 L139.0 141.3 L139.0 140.7 L138.8 140.2 L138.4 139.7Z","M97.5 139.5 L96.9 139.6 L96.4 140.0 L96.2 140.4 L96.0 141.0 L96.2 141.6 L96.6 142.1 L97.0 142.4 L97.7 142.4 L98.3 142.2 L98.7 141.9 L99.0 141.4 L99.0 140.9 L98.9 140.3 L98.6 139.8 L98.0 139.5Z","M117.5 137.4 L116.7 137.7 L116.5 138.5 L116.8 139.3 L117.7 139.6 L118.3 139.2 L118.7 138.3 L118.3 137.7Z","M89.0 129.9 L88.3 130.1 L87.9 130.4 L87.6 130.9 L87.5 131.5 L87.5 132.0 L87.9 132.6 L88.5 133.0 L89.0 133.1 L89.7 133.0 L90.3 132.6 L90.6 132.0 L90.7 131.3 L90.2 130.4 L89.6 130.0Z","M146.0 129.9 L145.4 130.1 L144.9 130.4 L144.5 131.0 L144.4 131.6 L144.6 132.2 L145.0 132.7 L146.1 133.1 L146.8 132.9 L147.2 132.6 L147.6 132.0 L147.7 131.4 L147.5 130.8 L147.1 130.3 L146.7 130.0Z","M101.0 127.0 L100.4 127.2 L100.1 127.8 L100.1 132.2 L100.3 132.6 L100.7 132.9 L102.3 132.9 L102.8 132.6 L103.0 132.1 L103.0 127.7 L102.8 127.3 L102.4 127.0Z","M133.0 127.0 L132.4 127.2 L132.1 127.8 L132.1 132.2 L132.3 132.6 L132.8 132.9 L134.4 132.9 L134.8 132.6 L135.1 132.1 L135.0 127.7 L134.8 127.3 L134.4 127.0Z","M117.5 122.4 L116.7 122.7 L116.5 123.5 L116.8 124.3 L117.7 124.5 L118.4 124.1 L118.7 123.3 L118.2 122.6Z","M81.8 114.3 L81.5 114.5 L81.4 114.9 L81.5 115.2 L81.9 115.3 L82.2 115.2 L82.4 114.8 L82.2 114.4Z","M153.2 114.3 L152.9 114.4 L152.7 114.8 L152.9 115.2 L153.3 115.3 L153.6 115.1 L153.7 114.8 L153.6 114.4Z","M101.0 94.7 L100.4 95.0 L100.1 95.6 L100.1 100.0 L100.3 100.4 L100.8 100.7 L102.3 100.7 L102.8 100.4 L103.0 99.8 L103.0 95.4 L102.8 95.0 L102.3 94.8Z","M133.0 94.7 L132.3 95.0 L132.1 95.6 L132.1 100.0 L132.3 100.4 L132.8 100.7 L134.3 100.7 L134.8 100.4 L135.1 99.8 L135.0 95.4 L134.8 95.0 L134.3 94.8Z","M89.0 96.5 L88.4 96.6 L87.9 97.0 L87.5 97.6 L87.5 98.2 L87.6 98.8 L88.0 99.3 L88.5 99.6 L89.1 99.7 L89.8 99.5 L90.3 99.1 L90.6 98.7 L90.7 98.0 L90.5 97.4 L90.1 96.9 L89.6 96.6Z","M146.0 96.5 L145.4 96.6 L144.9 96.9 L144.5 97.5 L144.4 98.1 L144.6 98.8 L144.9 99.2 L145.5 99.6 L146.1 99.7 L146.7 99.5 L147.2 99.2 L147.6 98.5 L147.6 97.9 L147.5 97.4 L147.1 96.9 L146.6 96.6Z","M93.8 83.1 L93.0 83.5 L92.7 84.3 L93.1 85.1 L93.9 85.3 L94.6 85.0 L94.9 84.1 L94.5 83.4Z","M141.2 82.9 L140.5 83.3 L140.2 84.1 L140.6 84.9 L141.4 85.1 L142.1 84.7 L142.4 83.9 L142.0 83.1Z","M104.5 77.5 L103.9 77.7 L103.4 78.0 L103.0 78.6 L103.0 79.2 L103.1 79.9 L103.5 80.3 L104.0 80.6 L104.5 80.7 L105.1 80.6 L105.7 80.2 L106.0 79.7 L106.2 79.0 L106.0 78.3 L105.6 77.9 L105.1 77.6Z","M130.5 77.5 L129.9 77.7 L129.4 78.0 L129.1 78.5 L128.9 79.1 L129.1 79.7 L129.4 80.2 L130.0 80.6 L130.6 80.7 L131.2 80.6 L131.7 80.2 L132.1 79.7 L132.2 78.9 L132.0 78.4 L131.6 77.9 L131.1 77.6Z","M99.6 71.9 L98.9 72.2 L98.6 72.8 L98.7 77.2 L98.9 77.6 L99.3 77.8 L100.9 77.9 L101.4 77.6 L101.6 77.0 L101.6 72.7 L101.4 72.2 L101.0 72.0Z","M134.3 71.9 L133.7 72.2 L133.4 72.8 L133.4 77.2 L133.6 77.5 L134.0 77.8 L135.6 77.9 L136.1 77.6 L136.3 77.0 L136.3 72.7 L136.1 72.2 L135.8 72.0Z","M104.5 69.5 L103.9 69.7 L103.4 70.0 L103.0 70.6 L103.0 71.2 L103.1 71.9 L103.5 72.3 L104.0 72.6 L104.5 72.7 L105.1 72.6 L105.7 72.2 L106.0 71.7 L106.2 71.0 L106.0 70.3 L105.6 69.9 L105.1 69.6Z","M130.5 69.5 L129.9 69.7 L129.4 70.0 L129.1 70.5 L128.9 71.1 L129.1 71.7 L129.4 72.2 L130.0 72.6 L130.6 72.7 L131.2 72.6 L131.7 72.2 L132.1 71.7 L132.2 70.9 L132.0 70.4 L131.6 69.9 L131.1 69.6Z","M93.8 65.1 L93.0 65.5 L92.7 66.3 L93.1 67.0 L93.9 67.3 L94.7 66.9 L94.9 66.1 L94.5 65.4Z","M141.2 64.9 L140.5 65.2 L140.2 66.1 L140.6 66.9 L141.4 67.1 L142.1 66.8 L142.4 65.9 L142.1 65.2Z","M117.4 53.8 L116.2 54.0 L115.0 54.9 L114.3 56.1 L114.0 57.3 L114.3 58.6 L115.0 59.7 L116.3 60.5 L117.5 60.8 L119.1 60.4 L120.2 59.5 L120.9 58.4 L121.0 57.1 L120.7 55.8 L119.8 54.6 L118.8 54.0Z"],"fps":[["C5","1uF","F",120.59,63.42,2.01,3.81],["U6","SK12D07VG4","F",94.67,52.01,10.4,6.53],["J4","Conn_01x02_Pin","F",123.19,51.67,6.95,8.65],["R9","220","F",138.72,106.69,3.75,1.95],["BB1","oled_128x32","F",104.27,77.64,26.12,28.12],["D14","GN","F",79.33,104.19,4.89,4.47],["R26","1K","F",132.66,102.6,1.95,3.75],["D11","YE","F",142.54,112.32,4.47,4.89],["C8","100nF","F",80.31,109.53,3.81,2.01],["D7","YE","F",159.34,112.32,4.47,4.89],["R17","2.4K","F",98.6,61.23,1.95,3.75],["C3","100nF","F",98.7,107.48,3.81,2.01],["D23","RED","F",130.68,61.43,3.79,2.04],["C6","10uF 10V","F",104.91,65.82,3.81,2.01],["U7","TP4056-42-ESOP8","F",100.72,60.17,8.25,5.58],["R25","220","F",92.44,121.04,3.75,1.95],["R1","220","F",138.72,120.89,3.75,1.95],["D4","led_tx1812db_5050","F",149.66,111.85,7.42,5.62],["D20","GN","F",72.54,117.47,6.6,6.6],["U1","ESP32-CAM","F",103.95,106.58,27.1,40.1],["SW1","SW_Omron_B3FS","F",112.0,127.84,11.35,6.85],["R23","220","F",92.44,116.97,3.75,1.95],["D22","GN","F",72.54,105.59,6.6,6.6],["U3","PCF8574AM","F",130.05,109.42,8.65,10.62],["C7","2.2uF","F",127.69,63.56,2.01,3.81],["R27","1K","F",126.84,61.45,3.75,1.95],["D10","YE","F",143.94,117.41,6.6,6.6],["R16","220","F",92.44,106.73,3.75,1.95],["D19","GN","F",79.33,120.99,4.89,4.47],["J5","Screw_Terminal_01x02","F",105.53,51.36,6.59,7.87],["R12","10K","F",120.08,83.03,1.95,3.75],["R10","5.1K","F",129.79,63.56,1.95,3.75],["R6","220","F",138.72,112.84,3.75,1.95],["R18","1K","F",111.29,64.24,1.95,3.75],["R13","10K","F",118.0,83.06,1.95,3.75],["D3","led_tx1812db_5050","F",78.4,112.03,7.42,5.62],["U5","PCF8574AM","F",96.23,109.53,8.65,10.62],["D17","GN","F",87.94,112.38,4.47,4.89],["D16","GN","F",84.42,105.59,6.6,6.6],["R15","10K","F",122.92,61.44,3.75,1.95],["D13","RED","F",109.17,60.41,2.04,3.79],["SW3","DS037-01C-30-C","F",79.2,142.43,9.25,14.05],["SW2","DS037-01C-30-C","F",146.93,142.45,9.25,14.05],["U2","L9110","F",115.4,69.75,4.95,7.86],["C4","10uF 10V","F",100.49,65.78,3.81,2.01],["R7","220","F",138.72,110.78,3.75,1.95],["R19","220","F",92.44,108.73,3.75,1.95],["J1","Screw_Terminal_01x02","F",120.55,70.66,7.25,6.59],["R24","220","F",92.44,119.01,3.75,1.95],["C1","100nF","F",132.44,107.5,3.81,2.01],["D5","YE","F",150.73,104.13,4.89,4.47],["U8","AP2112K-3.3","F",122.81,63.51,4.81,3.77],["R11","5.1K","F",131.81,63.56,1.95,3.75],["D9","YE","F",150.73,120.93,4.89,4.47],["R2","220","F",138.72,118.9,3.75,1.95],["J2","Screw_Terminal_01x02","F",107.83,70.62,7.25,6.59],["J3","USB_C_Receptacle_PowerOnly_6P","F",130.18,52.12,10.69,9.03],["D21","GN","F",71.14,112.38,4.47,4.89],["R8","220","F",138.72,108.75,3.75,1.95],["D6","YE","F",155.81,105.53,6.6,6.6],["R20","220","F",92.44,110.74,3.75,1.95],["D8","YE","F",155.81,117.41,6.6,6.6],["R22","220","F",92.44,114.88,3.75,1.95],["C9","470uF 10V","F",101.83,82.91,7.15,11.05],["D12","YE","F",143.94,105.53,6.6,6.6],["U4","L9110","F",115.43,61.4,4.95,7.86],["bz1","BUZZER","F",110.15,87.89,13.01,12.75],["R14","1K","F",111.34,60.46,1.95,3.75],["R3","220","F",138.72,116.89,3.75,1.95],["C2","470uF 10V","F",125.64,82.89,7.15,11.05],["R21","220","F",92.44,112.8,3.75,1.95],["R5","220","F",138.72,114.86,3.75,1.95],["D18","GN","F",84.42,117.47,6.6,6.6],["R4","10K","F",130.65,102.61,1.95,3.75],["D15","GREEN","F",109.14,64.22,2.04,3.79],["JP1","SolderJumper_2_Open","B",127.83,130.57,2.18,3.45],["JP2","SolderJumper_2_Open","B",115.81,61.4,3.35,2.55],["D1","led_tx1812db_5050","B",149.59,111.86,7.42,5.62],["D2","led_tx1812db_5050","B",78.27,112.01,7.42,5.62]]};

// ---------------------------------------------------------------- core helpers
const CPW = (function () {
  "use strict";
  const LANG = (document.documentElement.lang || "en").slice(0, 2);
  const RTL = LANG === "ar";
  const I = window.CPW_I18N || {};

  // t("key", a, b) -> text with {0}, {1} replaced
  function t(k, ...a) {
    let s = (I[LANG] && I[LANG][k]) || (I.en && I.en[k]) || k;
    a.forEach((v, i) => { s = s.split("{" + i + "}").join(v); });
    return s;
  }

  const SVGNS = "http://www.w3.org/2000/svg";
  const SVG_TAGS = new Set(["svg", "g", "path", "rect", "circle", "line", "polyline", "polygon", "text",
    "ellipse", "defs", "marker", "tspan", "linearGradient", "radialGradient", "stop", "title"]);
  // h("rect", {x: 1}, parent, "text") -> element (SVG or HTML from the tag name)
  function h(tag, attrs, parent, text) {
    const svgParent = parent && parent.namespaceURI === SVGNS;
    const e = (SVG_TAGS.has(tag) && (tag !== "title" || svgParent)) ? document.createElementNS(SVGNS, tag)
                                                                     : document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "on") { for (const ev in v) e.addEventListener(ev, v[ev]); }
      else e.setAttribute(k, v === true ? "" : v);
    }
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  const attr = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); return e; };

  // The widget frame: title, "try this" hint, stage (always left to right), controls, explanation
  function frame(root, key) {
    root.classList.add("cpw-box");
    root.setAttribute("dir", RTL ? "rtl" : "ltr");
    h("div", { class: "cpw-title" }, root, t(key + ".title"));
    h("div", { class: "cpw-hint" }, root, t(key + ".hint"));
    const stage = h("div", { class: "cpw-stage", dir: "ltr" }, root);
    const ctrl = h("div", { class: "cpw-ctrl" }, root);
    const say = h("div", { class: "cpw-say" }, root);
    return { stage, ctrl, say };
  }
  function button(parent, label, fn, cls) {
    const b = h("button", { class: "cpw-btn " + (cls || ""), type: "button" }, parent, label);
    b.addEventListener("click", fn);
    return b;
  }
  // A toggle button: label(on) -> text; fn(on)
  function toggle(parent, label, on, fn) {
    const b = h("button", { class: "cpw-btn", type: "button" }, parent);
    const set = (v) => { on = v; b.textContent = label(on); b.classList.toggle("on", on); b.classList.toggle("off", !on); };
    b.addEventListener("click", () => { set(!on); fn(on); });
    set(on);
    return { el: b, set: (v) => { set(v); fn(v); }, get: () => on };
  }
  function slider(parent, label, min, max, step, val, fn) {
    const w = h("label", { class: "cpw-lab" }, parent);
    h("span", {}, w, label);
    const s = h("input", { type: "range", min, max, step, value: val }, w);
    const o = h("span", { class: "cpw-out" }, w);
    const upd = () => { const r = fn(+s.value); o.textContent = r == null ? s.value : r; };
    s.addEventListener("input", upd);
    upd();
    return { input: s, out: o, set: (v) => { s.value = v; upd(); } };
  }
  function select(parent, label, options, val, fn) {
    const w = h("label", { class: "cpw-lab" }, parent);
    if (label) h("span", {}, w, label);
    const s = h("select", { class: "cpw-sel" }, w);
    options.forEach((o) => { const op = h("option", { value: o[0] }, s, o[1]); if (o[0] == val) op.selected = true; });
    s.addEventListener("change", () => fn(s.value));
    return s;
  }

  // Run fn(dt, seconds) every frame while the widget is on screen
  function animate(root, fn) {
    let vis = false, last = 0;
    const step = (ts) => {
      const dt = last ? Math.min(0.1, (ts - last) / 1000) : 0;
      last = ts;
      fn(dt, ts / 1000);
      if (vis) requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { vis = true; requestAnimationFrame(step); return; }
    new IntersectionObserver((es) => {
      es.forEach((e) => {
        const was = vis;
        vis = e.isIntersecting;
        if (vis && !was) { last = 0; requestAnimationFrame(step); }
      });
    }).observe(root);
  }

  // Dots travelling along an SVG path (current, data). step(dt, speed px/s, on)
  function dots(parent, path, n, color, r) {
    const len = path.getTotalLength();
    const cs = [];
    for (let i = 0; i < n; i++) cs.push(h("circle", { r: r || 4, fill: color, "pointer-events": "none" }, parent));
    let off = 0;
    return {
      step(dt, speed, on) {
        if (on) off = (off + dt * speed / len) % 1;
        cs.forEach((c, i) => {
          c.style.display = on ? "" : "none";
          if (!on) return;
          const p = path.getPointAtLength(((i / n + off) % 1) * len);
          c.setAttribute("cx", p.x);
          c.setAttribute("cy", p.y);
        });
      },
    };
  }

  // Sound (Web Audio). beep(hz, ms); tone(hz) / tone(0) for a held note
  let AC = null, held = null;
  function ac() {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    return AC;
  }
  function beep(hz, ms, vol) {
    try {
      const a = ac(), o = a.createOscillator(), g = a.createGain();
      o.type = "square"; o.frequency.value = hz; g.gain.value = vol || 0.035;
      o.connect(g); g.connect(a.destination);
      o.start(); o.stop(a.currentTime + ms / 1000);
    } catch (e) { /* no audio */ }
  }
  function tone(hz) {
    try {
      if (hz <= 0) { if (held) { held.o.stop(); held = null; } return; }
      const a = ac();
      if (!held) {
        const o = a.createOscillator(), g = a.createGain();
        o.type = "square"; g.gain.value = 0.035; o.connect(g); g.connect(a.destination); o.start();
        held = { o, g };
      }
      held.o.frequency.setValueAtTime(hz, a.currentTime);
    } catch (e) { /* no audio */ }
  }

  const css = `
  .cpw-box{border:1px solid #c8d3e0;border-radius:16px;background:linear-gradient(180deg,#f7fbff,#edf3fa);
    padding:14px 16px 12px;margin:18px 0;box-shadow:0 3px 12px #1d3a5f14;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
  .cpw-title{font-weight:800;font-size:1.08rem;color:#17375e}
  .cpw-hint{font-size:.9rem;color:#4a5a6a;margin:3px 0 10px}
  .cpw-stage{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
  .cpw-stage svg,.cpw-stage canvas{max-width:100%;height:auto;display:block}
  .cpw-stage svg{background:#fff;border-radius:12px;border:1px solid #dbe3ec}
  .cpw-ctrl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin-top:10px}
  .cpw-btn{border:0;border-radius:22px;padding:8px 15px;background:#1565c0;color:#fff;font:600 .9rem system-ui,sans-serif;
    cursor:pointer;box-shadow:0 2px 0 #0d47a1;transition:transform .08s}
  .cpw-btn:active{transform:translateY(2px);box-shadow:none}
  .cpw-btn.on{background:#2e7d32;box-shadow:0 2px 0 #1b5e20}
  .cpw-btn.off{background:#e3e8ee;color:#223;box-shadow:0 2px 0 #c2cad4}
  .cpw-btn.warn{background:#c62828;box-shadow:0 2px 0 #8e0000}
  .cpw-btn.sel{outline:3px solid #ffb300}
  .cpw-lab{display:inline-flex;align-items:center;gap:6px;font-size:.88rem;color:#223}
  .cpw-out{font:600 .9rem ui-monospace,Menlo,Consolas,monospace;background:#fff;border:1px solid #d0d7de;border-radius:8px;padding:2px 8px;min-width:3em;text-align:center}
  .cpw-sel,.cpw-box textarea,.cpw-box input[type=text]{font:.9rem ui-monospace,Menlo,Consolas,monospace;border:1px solid #b8c4d0;border-radius:8px;padding:5px 8px;background:#fff}
  .cpw-say{margin-top:10px;font-size:.95rem;line-height:1.45;color:#1f2d3a;background:#fff;border-radius:10px;padding:8px 12px;border-left:5px solid #1565c0;min-height:1.4em}
  html[dir=rtl] .cpw-say{border-left:0;border-right:5px solid #1565c0}
  .cpw-say:empty{display:none}
  .cpw-say b{color:#0d47a1}
  .cpw-mono{font-family:ui-monospace,Menlo,Consolas,monospace}
  .cpw-code{font:12px/1.45 ui-monospace,Menlo,Consolas,monospace;background:#0f1b2a;color:#d6e6ff;border-radius:10px;padding:10px 12px;
    white-space:pre;overflow:auto;max-width:100%;min-height:7em;text-align:left;direction:ltr}
  .cpw-tbl{border-collapse:collapse;font-size:.9rem;background:#fff;border-radius:10px;overflow:hidden}
  .cpw-tbl td,.cpw-tbl th{border:1px solid #dbe3ec;padding:5px 10px;text-align:center}
  .cpw-tbl th{background:#e8f0fa}
  .cpw-key{display:inline-block;width:34px;height:90px;border:1px solid #888;border-radius:0 0 6px 6px;background:#fff;cursor:pointer;
    font:600 11px system-ui;padding-top:66px;box-sizing:border-box;text-align:center;user-select:none}
  .cpw-key:active,.cpw-key.down{background:#ffe082}
  @media (prefers-reduced-motion: reduce){.cpw-btn{transition:none}}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const W = {};
  return { LANG, RTL, t, h, attr, frame, button, toggle, slider, select, animate, dots, beep, tone, W };
})();

// ---------------------------------------------------------------- hardware widgets
(function () {
  "use strict";
  const { t, h, attr, frame, button, toggle, slider, animate, dots, beep, tone, W } = CPW;
  const RED = "#d32f2f", BLUE = "#1565c0", GREEN = "#2e7d32", GREY = "#90a4ae", AMBER = "#ff8f00";

  const boxG = (svg, x, y, w, hh, title, sub, fill) => {
    const g = h("g", {}, svg);
    h("rect", { x, y, width: w, height: hh, rx: 10, fill: fill || "#fff", stroke: "#546e7a", "stroke-width": 1.5 }, g);
    h("text", { x: x + w / 2, y: y + (sub ? 22 : hh / 2 + 5), "text-anchor": "middle", "font-weight": 700, "font-size": 14, fill: "#1f2d3a" }, g, title);
    const s = sub ? h("text", { x: x + w / 2, y: y + 40, "text-anchor": "middle", "font-size": 11.5, fill: "#55636f" }, g, sub) : null;
    return { g, sub: s };
  };
  const wheel = (svg, cx, cy, r) => {
    const g = h("g", {}, svg);
    h("circle", { cx, cy, r, fill: "#263238" }, g);
    h("circle", { cx, cy, r: r * 0.72, fill: "#90a4ae" }, g);
    const sp = h("g", {}, g);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 4;
      h("line", { x1: cx - Math.cos(a) * r * 0.7, y1: cy - Math.sin(a) * r * 0.7, x2: cx + Math.cos(a) * r * 0.7,
        y2: cy + Math.sin(a) * r * 0.7, stroke: "#37474f", "stroke-width": 3 }, sp);
    }
    h("circle", { cx, cy, r: r * 0.18, fill: "#37474f" }, g);
    let ang = 0;
    return { g, spin(d) { ang += d; sp.setAttribute("transform", `rotate(${ang} ${cx} ${cy})`); } };
  };

  // ============================================================ 1. power flow
  W.powerflow = (root) => {
    const { stage, ctrl, say } = frame(root, "pf");
    const s = h("svg", { viewBox: "0 0 720 265", width: 720 }, stage);
    const paths = {
      usb: "M130 55H340", bat: "M450 55H660V140", rail: "M660 140H110",
      mot: "M110 140V185", rgb: "M300 140V185", ldo: "M500 140V185", v33: "M560 212H600",
    };
    const P = {};
    for (const k in paths) P[k] = h("path", { d: paths[k], stroke: k === "v33" ? BLUE : (k === "usb" ? AMBER : RED), "stroke-width": 4, fill: "none", "stroke-linecap": "round", opacity: 0.35 }, s);
    const dg = h("g", {}, s);
    const D = {};
    for (const k in P) D[k] = dots(dg, P[k], Math.max(3, Math.round(P[k].getTotalLength() / 28)), k === "v33" ? BLUE : (k === "usb" ? AMBER : RED), 4.5);
    boxG(s, 10, 30, 120, 52, "USB-C", "5 V");
    const ch = boxG(s, 170, 30, 140, 52, "TP4056", t("pf.charger"));
    const led = h("circle", { cx: 296, cy: 42, r: 7, fill: "#ccc", stroke: "#666" }, s);
    // battery
    h("rect", { x: 340, y: 28, width: 110, height: 56, rx: 8, fill: "#fff", stroke: "#546e7a", "stroke-width": 1.5 }, s);
    h("rect", { x: 450, y: 46, width: 7, height: 20, rx: 2, fill: "#546e7a" }, s);
    const fill = h("rect", { x: 345, y: 33, width: 100, height: 46, rx: 5, fill: GREEN }, s);
    const pct = h("text", { x: 395, y: 61, "text-anchor": "middle", "font-weight": 800, "font-size": 15, fill: "#111" }, s, "60%");
    h("text", { x: 395, y: 100, "text-anchor": "middle", "font-size": 11.5, fill: "#55636f" }, s, "Li-ion 3.0–4.2 V");
    // switch
    h("rect", { x: 500, y: 30, width: 110, height: 52, rx: 10, fill: "#fff", stroke: "#546e7a", "stroke-width": 1.5 }, s);
    h("text", { x: 555, y: 48, "text-anchor": "middle", "font-weight": 700, "font-size": 13 }, s, t("pf.switch") + " U6");
    h("rect", { x: 530, y: 58, width: 50, height: 16, rx: 8, fill: "#cfd8dc" }, s);
    const knob = h("circle", { cx: 540, cy: 66, r: 10, fill: "#455a64" }, s);
    const swt = h("text", { x: 555, y: 99, "text-anchor": "middle", "font-weight": 700, "font-size": 12 }, s, "OFF");
    h("text", { x: 680, y: 132, "font-weight": 700, "font-size": 12, fill: RED }, s, "VCC");
    const mb = boxG(s, 30, 185, 160, 66, "2 × L9110", " ");
    const wl = wheel(s, 110, 232, 14);
    const rb = boxG(s, 220, 185, 160, 66, "4 × RGB", " ");
    const rgbs = [0, 1, 2, 3].map((i) => h("circle", { cx: 255 + i * 30, cy: 234, r: 9, fill: "#333" }, s));
    boxG(s, 440, 185, 120, 66, "AP2112K", "3.3 V");
    const eb = boxG(s, 600, 185, 110, 66, "ESP32", " ");
    const wifi = h("text", { x: 655, y: 240, "text-anchor": "middle", "font-size": 16 }, s, "📶");
    h("text", { x: 568, y: 205, "font-weight": 700, "font-size": 11, fill: BLUE }, s, "3V3");
    mb.g.appendChild(wl.g);
    const st = { usb: false, sw: false, mot: false, lvl: 0.6 };
    const bUsb = toggle(ctrl, (on) => (on ? "🔌 " + t("pf.unplug") : "🔌 " + t("pf.plug")), false, (v) => (st.usb = v));
    const bSw = toggle(ctrl, (on) => "🔘 " + t("pf.sw") + (on ? " ON" : " OFF"), false, (v) => (st.sw = v));
    const bMot = toggle(ctrl, (on) => "🚗 " + t("pf.motors") + (on ? " ON" : " OFF"), false, (v) => (st.mot = v));
    animate(root, (dt, now) => {
      const charging = st.usb && st.lvl < 1;
      if (charging) st.lvl = Math.min(1, st.lvl + dt * 0.04);
      const powered = st.sw && st.lvl > 0;
      if (powered) st.lvl = Math.max(0, st.lvl - dt * (st.mot ? 0.035 : 0.012));
      const sp = 70;
      D.usb.step(dt, sp, charging);
      D.bat.step(dt, sp * (st.mot ? 1.8 : 1), powered);
      D.rail.step(dt, sp * (st.mot ? 1.8 : 1), powered);
      D.mot.step(dt, sp, powered && st.mot);
      D.rgb.step(dt, sp, powered);
      D.ldo.step(dt, sp, powered);
      D.v33.step(dt, sp, powered);
      attr(fill, { width: 100 * st.lvl, fill: st.lvl < 0.2 ? RED : st.lvl < 0.5 ? AMBER : GREEN });
      pct.textContent = Math.round(st.lvl * 100) + "%";
      led.setAttribute("fill", !st.usb ? "#ccc" : charging ? "#e53935" : "#43a047");
      attr(knob, { cx: st.sw ? 570 : 540, fill: st.sw ? GREEN : "#455a64" });
      swt.textContent = st.sw ? "ON" : "OFF";
      if (powered && st.mot) wl.spin(dt * 400);
      rgbs.forEach((c, i) => c.setAttribute("fill", powered ? `hsl(${(now * 90 + i * 90) % 360},90%,55%)` : "#333"));
      wifi.style.opacity = powered ? (0.4 + 0.6 * Math.abs(Math.sin(now * 3))) : 0.15;
      const m = [];
      if (st.usb) m.push(charging ? t("pf.charging") : t("pf.full"));
      if (powered) m.push(t("pf.on") + (st.mot ? " " + t("pf.motorsOn") : ""));
      else if (st.sw) m.push(t("pf.empty"));
      if (!st.usb && !st.sw) m.push(t("pf.off"));
      say.innerHTML = m.join(" ");
    });
  };

  // ============================================================ 2. USB-C CC resistors
  W.usbcc = (root) => {
    const { stage, ctrl, say } = frame(root, "cc");
    const s = h("svg", { viewBox: "0 0 640 190", width: 640 }, stage);
    const vbus = h("path", { d: "M170 70H450", stroke: RED, "stroke-width": 4, fill: "none", opacity: 0.3 }, s);
    const cc = h("path", { d: "M170 120H450", stroke: "#7e57c2", "stroke-width": 3, fill: "none", "stroke-dasharray": "6 5" }, s);
    h("text", { x: 300, y: 62, "text-anchor": "middle", "font-size": 12, fill: RED, "font-weight": 700 }, s, "VBUS");
    h("text", { x: 300, y: 140, "text-anchor": "middle", "font-size": 12, fill: "#7e57c2", "font-weight": 700 }, s, "CC1 / CC2");
    const dg = h("g", {}, s);
    const dv = dots(dg, vbus, 8, RED, 5);
    boxG(s, 10, 40, 160, 110, t("cc.charger"), "USB-C");
    const lamp = h("circle", { cx: 90, cy: 122, r: 12, fill: "#ccc", stroke: "#555" }, s);
    const lampT = h("text", { x: 90, y: 126, "text-anchor": "middle", "font-size": 9, "font-weight": 700 }, s, "5V");
    boxG(s, 450, 40, 180, 110, t("cc.board"), " ");
    const rg = h("g", {}, s);
    for (let i = 0; i < 2; i++) {
      const x = 500 + i * 70;
      h("path", { d: `M${x} 95v8l-7 4l14 6l-14 6l14 6l-7 4v8`, stroke: "#333", "stroke-width": 2, fill: "none" }, rg);
      h("path", { d: `M${x - 10} 140h20M${x - 6} 144h12M${x - 2} 148h4`, stroke: "#333", "stroke-width": 2 }, rg);
      h("text", { x: x + 12, y: 112, "font-size": 11, "font-weight": 700 }, rg, i ? "R10" : "R11");
    }
    h("text", { x: 540, y: 172, "text-anchor": "middle", "font-size": 11, fill: "#55636f" }, rg, "5.1 kΩ → GND");
    const bub = h("text", { x: 90, y: 28, "text-anchor": "middle", "font-size": 13, "font-weight": 700 }, s, "");
    const probe = h("circle", { r: 6, fill: "#7e57c2" }, s);
    let fitted = true, ph = 0;
    toggle(ctrl, (on) => (on ? "✅ " + t("cc.fitted") : "❌ " + t("cc.missing")), true, (v) => (fitted = v));
    animate(root, (dt) => {
      ph = (ph + dt * 0.6) % 1;
      const p = cc.getPointAtLength((ph < 0.5 ? ph * 2 : 2 - ph * 2) * cc.getTotalLength());
      attr(probe, { cx: p.x, cy: p.y });
      rg.style.opacity = fitted ? 1 : 0.12;
      dv.step(dt, 90, fitted);
      vbus.setAttribute("opacity", fitted ? 0.8 : 0.2);
      lamp.setAttribute("fill", fitted ? "#ffd54f" : "#ccc");
      lampT.textContent = fitted ? "5V" : "0V";
      bub.textContent = fitted ? t("cc.yes") : t("cc.no");
      say.innerHTML = fitted ? t("cc.sayYes") : t("cc.sayNo");
    });
  };

  // ============================================================ 3. charge curve
  W.charge = (root) => {
    const { stage, ctrl, say } = frame(root, "chg");
    const s = h("svg", { viewBox: "0 0 640 250", width: 640 }, stage);
    const X0 = 60, X1 = 560, Y0 = 210, Y1 = 30;
    const V = (x) => x < 0.55 ? 3.0 + 1.2 * (1 - Math.pow(1 - x / 0.55, 2)) : 4.2;
    const A = (x) => { if (x < 0.55) return 0.5; const a = 0.5 * Math.exp(-(x - 0.55) * 7); return a < 0.05 ? 0 : a; };
    const vy = (v) => Y0 - (v - 2.8) / 1.6 * (Y0 - Y1), ay = (a) => Y0 - a / 0.6 * (Y0 - Y1), xx = (x) => X0 + x * (X1 - X0);
    h("rect", { x: X0, y: Y1, width: X1 - X0, height: Y0 - Y1, fill: "#fafcff", stroke: "#cfd8dc" }, s);
    const cvx = xx(0.55);
    h("rect", { x: X0, y: Y1, width: cvx - X0, height: Y0 - Y1, fill: "#e3f2fd", opacity: 0.6 }, s);
    h("rect", { x: cvx, y: Y1, width: xx(0.88) - cvx, height: Y0 - Y1, fill: "#fff3e0", opacity: 0.7 }, s);
    h("text", { x: (X0 + cvx) / 2, y: Y1 + 16, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: BLUE }, s, t("chg.cc"));
    h("text", { x: (cvx + xx(0.88)) / 2, y: Y1 + 16, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#e65100" }, s, t("chg.cv"));
    h("text", { x: (xx(0.88) + X1) / 2, y: Y1 + 16, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: GREEN }, s, t("chg.full"));
    let pv = "", pa = "";
    for (let i = 0; i <= 200; i++) { const x = i / 200; pv += (i ? "L" : "M") + xx(x) + " " + vy(V(x)); pa += (i ? "L" : "M") + xx(x) + " " + ay(A(x)); }
    h("path", { d: pv, stroke: RED, "stroke-width": 3, fill: "none" }, s);
    h("path", { d: pa, stroke: BLUE, "stroke-width": 3, fill: "none" }, s);
    [3.0, 3.6, 4.2].forEach((v) => h("text", { x: X0 - 6, y: vy(v) + 4, "text-anchor": "end", "font-size": 11, fill: RED }, s, v.toFixed(1) + " V"));
    [0, 0.25, 0.5].forEach((a) => h("text", { x: X1 + 6, y: ay(a) + 4, "font-size": 11, fill: BLUE }, s, Math.round(a * 1000) + " mA"));
    h("text", { x: (X0 + X1) / 2, y: 240, "text-anchor": "middle", "font-size": 12, fill: "#55636f" }, s, t("chg.time"));
    const cur = h("line", { y1: Y1, y2: Y0, stroke: "#111", "stroke-width": 2, "stroke-dasharray": "4 3" }, s);
    const cv = h("circle", { r: 6, fill: RED }, s), ca = h("circle", { r: 6, fill: BLUE }, s);
    const led = h("circle", { cx: 610, cy: 40, r: 12, fill: "#e53935", stroke: "#333" }, s);
    let x = 0, run = true;
    toggle(ctrl, (on) => (on ? "⏸ " + t("w.pause") : "▶ " + t("w.play")), true, (v) => (run = v));
    button(ctrl, "⏮ " + t("w.restart"), () => (x = 0), "off");
    animate(root, (dt) => {
      if (run) x += dt / 12;
      if (x > 1.08) x = 0;
      const xc = Math.min(1, x);
      attr(cur, { x1: xx(xc), x2: xx(xc) });
      attr(cv, { cx: xx(xc), cy: vy(V(xc)) });
      attr(ca, { cx: xx(xc), cy: ay(A(xc)) });
      const full = A(xc) === 0;
      led.setAttribute("fill", full ? "#43a047" : "#e53935");
      const phase = xc < 0.55 ? t("chg.sayCC") : full ? t("chg.sayFull") : t("chg.sayCV");
      say.innerHTML = `<b>${V(xc).toFixed(2)} V · ${Math.round(A(xc) * 1000)} mA</b> — ${phase}`;
    });
  };

  // ============================================================ 4. LDO regulator
  W.ldo = (root) => {
    const { stage, ctrl, say } = frame(root, "ldo");
    const s = h("svg", { viewBox: "0 0 640 220", width: 640 }, stage);
    const bar = (x, label, color) => {
      h("rect", { x, y: 30, width: 70, height: 150, rx: 8, fill: "#eceff1", stroke: "#90a4ae" }, s);
      const f = h("rect", { x: x + 4, width: 62, rx: 5, fill: color }, s);
      const v = h("text", { x: x + 35, y: 22, "text-anchor": "middle", "font-weight": 800, "font-size": 15 }, s, "");
      h("text", { x: x + 35, y: 200, "text-anchor": "middle", "font-size": 12, fill: "#55636f" }, s, label);
      return (val) => { const hh = Math.max(0, (val - 2.5) / 2) * 146; attr(f, { y: 178 - hh, height: hh }); v.textContent = val.toFixed(2) + " V"; };
    };
    const bin = bar(90, t("ldo.in"), RED), bout = bar(470, t("ldo.out"), BLUE);
    h("path", { d: "M160 105H260M380 105H470", stroke: "#546e7a", "stroke-width": 4 }, s);
    boxG(s, 260, 70, 120, 70, "AP2112K", "LDO 3.3 V");
    const heat = h("text", { x: 320, y: 60, "text-anchor": "middle", "font-size": 20 }, s, "🔥");
    const esp = h("text", { x: 600, y: 110, "text-anchor": "middle", "font-size": 30 }, s, "🙂");
    h("text", { x: 600, y: 140, "text-anchor": "middle", "font-size": 11, fill: "#55636f" }, s, "ESP32");
    let vin = 4.0, drain = false;
    const sl = slider(ctrl, "🔋 " + t("ldo.batt"), 2.8, 4.2, 0.05, vin, (v) => { vin = v; return v.toFixed(2) + " V"; });
    toggle(ctrl, (on) => (on ? "⏸ " : "▶ ") + t("ldo.drain"), false, (v) => { drain = v; if (v && vin < 2.9) sl.set(4.2); });
    animate(root, (dt) => {
      if (drain) { const nv = Math.max(2.8, vin - dt * 0.15); if (nv !== vin) sl.set(nv); }
      const vout = vin >= 3.55 ? 3.3 : vin - 0.25;
      bin(vin); bout(vout);
      heat.setAttribute("font-size", 10 + (vin - vout) * 14);
      heat.style.opacity = vin - vout > 0.3 ? 1 : 0.3;
      const reset = vout < 2.8;
      esp.textContent = reset ? "😵" : vout < 3.3 ? "😬" : "🙂";
      say.innerHTML = reset ? t("ldo.reset", vout.toFixed(2)) : vout < 3.3 ? t("ldo.drop", vin.toFixed(2), vout.toFixed(2))
        : t("ldo.ok", vin.toFixed(2), (vin - 3.3).toFixed(2));
    });
  };

  // ============================================================ 5. H-bridge
  W.hbridge = (root) => {
    const { stage, ctrl, say } = frame(root, "hb");
    const s = h("svg", { viewBox: "0 0 600 320", width: 600 }, stage);
    h("path", { d: "M90 30H510", stroke: RED, "stroke-width": 5 }, s);
    h("path", { d: "M90 290H510", stroke: "#455a64", "stroke-width": 5 }, s);
    h("text", { x: 60, y: 35, "font-weight": 800, fill: RED }, s, "VCC");
    h("text", { x: 55, y: 295, "font-weight": 800, fill: "#455a64" }, s, "GND");
    const curG = h("g", {}, s);
    const sw = {};
    const mkSw = (name, x, y1, y2) => {
      h("line", { x1: x, y1, x2: x, y2: y1 + 20, stroke: "#333", "stroke-width": 3 }, s);
      h("line", { x1: x, y1: y2 - 20, x2: x, y2, stroke: "#333", "stroke-width": 3 }, s);
      h("circle", { cx: x, cy: y1 + 20, r: 4, fill: "#333" }, s);
      h("circle", { cx: x, cy: y2 - 20, r: 4, fill: "#333" }, s);
      const blade = h("line", { x1: x, y1: y1 + 20, stroke: "#333", "stroke-width": 4, "stroke-linecap": "round" }, s);
      h("text", { x: x + (x < 300 ? -40 : 18), y: (y1 + y2) / 2 + 4, "font-weight": 800, "font-size": 15 }, s, name);
      sw[name] = (closed) => attr(blade, closed ? { x2: x, y2: y2 - 20, stroke: GREEN } : { x2: x + (x < 300 ? -22 : 22), y2: y2 - 28, stroke: "#333" });
    };
    mkSw("S1", 150, 30, 140); mkSw("S2", 450, 30, 140);
    mkSw("S3", 150, 180, 290); mkSw("S4", 450, 180, 290);
    h("path", { d: "M150 140V180M450 140V180M150 160H252M348 160H450", stroke: "#333", "stroke-width": 3, fill: "none" }, s);
    h("circle", { cx: 300, cy: 160, r: 48, fill: "#fff", stroke: "#333", "stroke-width": 3 }, s);
    const wl = wheel(s, 300, 160, 38);
    h("text", { x: 300, y: 232, "text-anchor": "middle", "font-weight": 800 }, s, "M");
    const spark = h("text", { x: 150, y: 168, "text-anchor": "middle", "font-size": 40 }, s, "💥");
    const P = {
      fwd: h("path", { d: "M150 30V160H450V290", fill: "none" }, curG),
      back: h("path", { d: "M450 30V160H150V290", fill: "none" }, curG),
      short: h("path", { d: "M150 30V290", fill: "none" }, curG),
    };
    const D = { fwd: dots(curG, P.fwd, 12, AMBER, 5), back: dots(curG, P.back, 12, AMBER, 5), short: dots(curG, P.short, 10, RED, 6) };
    const tbl = h("div", { class: "cpw-out cpw-mono" }, ctrl);
    const modes = {
      fwd: ["S1", "S4"], back: ["S2", "S3"], off: [], brake: ["S3", "S4"], short: ["S1", "S3"],
    };
    const inputs = { fwd: "IA = 1−speed (PWM) · IB = 1", back: "IA = 1 · IB = 1−speed (PWM)", off: "IA = 0 · IB = 0", brake: "IA = 1 · IB = 1", short: "—" };   // slow decay, as hbridge_fan.cpp
    let mode = "off", w = 0;
    const btns = {};
    const set = (m) => {
      mode = m;
      ["S1", "S2", "S3", "S4"].forEach((k) => sw[k](modes[m].includes(k)));
      for (const k in btns) btns[k].classList.toggle("sel", k === m);
      tbl.textContent = inputs[m];
      say.innerHTML = t("hb." + m);
    };
    [["fwd", "⬆️"], ["back", "⬇️"], ["off", "💤"], ["brake", "🛑"], ["short", "⚠️"]].forEach(([m, ic]) => {
      btns[m] = button(ctrl, ic + " " + t("hb.b." + m), () => set(m), m === "short" ? "warn" : "");
    });
    set("off");
    animate(root, (dt, now) => {
      const target = mode === "fwd" ? 1 : mode === "back" ? -1 : 0;
      const k = target !== 0 ? 2.5 : mode === "brake" ? 8 : 0.6;
      w += (target - w) * Math.min(1, dt * k);
      wl.spin(w * dt * 500);
      D.fwd.step(dt, 120, mode === "fwd");
      D.back.step(dt, 120, mode === "back");
      D.short.step(dt, 400, mode === "short");
      spark.style.display = mode === "short" && Math.sin(now * 25) > 0 ? "" : "none";
    });
  };

  // ============================================================ 6. PWM
  W.pwm = (root) => {
    const { stage, ctrl, say } = frame(root, "pwm");
    const s = h("svg", { viewBox: "0 0 620 200", width: 620 }, stage);
    const X0 = 40, X1 = 440, HI = 50, LO = 150;
    h("rect", { x: X0, y: 30, width: X1 - X0, height: 140, fill: "#fafcff", stroke: "#cfd8dc" }, s);
    h("text", { x: X0 - 6, y: HI + 4, "text-anchor": "end", "font-size": 11, fill: RED }, s, "4.2V");
    h("text", { x: X0 - 6, y: LO + 4, "text-anchor": "end", "font-size": 11 }, s, "0V");
    const wave = h("path", { stroke: AMBER, "stroke-width": 3, fill: "none" }, s);
    const avg = h("line", { x1: X0, x2: X1, stroke: BLUE, "stroke-width": 2, "stroke-dasharray": "6 4" }, s);
    const avgT = h("text", { x: X1 - 4, "text-anchor": "end", "font-size": 11, fill: BLUE, "font-weight": 700 }, s, "");
    const wl = wheel(s, 530, 100, 55);
    let duty = 50, off = 0;
    const per = 60;
    slider(ctrl, "⚡ " + t("pwm.duty"), 0, 100, 5, duty, (v) => { duty = v; return v + " %"; });
    animate(root, (dt) => {
      off = (off + dt * 40) % per;
      let d = "";
      for (let p = -per; p < X1 - X0 + per; p += per) {
        const a = X0 + p - off, on = per * duty / 100;
        const cl = (v) => Math.max(X0, Math.min(X1, v));
        d += `M${cl(a)} ${LO}L${cl(a)} ${duty ? HI : LO}L${cl(a + on)} ${duty ? HI : LO}L${cl(a + on)} ${LO}L${cl(a + per)} ${LO}`;
      }
      wave.setAttribute("d", d);
      const y = LO - (LO - HI) * duty / 100;
      attr(avg, { y1: y, y2: y });
      attr(avgT, { y: y - 5 });
      avgT.textContent = t("pwm.avg", (4.2 * duty / 100).toFixed(1));
      wl.spin(dt * duty * 9);
      say.innerHTML = t("pwm.say", duty, (4.2 * duty / 100).toFixed(1));
    });
  };

  // ============================================================ 7. RGB LED chain
  W.neopixel = (root) => {
    const { stage, ctrl, say } = frame(root, "np");
    const s = h("svg", { viewBox: "0 0 660 190", width: 660 }, stage);
    h("path", { d: "M95 95H640", stroke: "#2e7d32", "stroke-width": 3 }, s);
    boxG(s, 10, 65, 85, 60, "ESP32", "GPIO4");
    const names = ["D3", "D2", "D1", "D4"], LX = [190, 320, 450, 580];
    const leds = LX.map((x, i) => {
      h("rect", { x: x - 30, y: 65, width: 60, height: 60, rx: 8, fill: "#f5f5f5", stroke: "#555" }, s);
      const glow = h("circle", { cx: x, cy: 95, r: 20, fill: "#222" }, s);
      h("text", { x, y: 145, "text-anchor": "middle", "font-weight": 700, "font-size": 13 }, s, names[i]);
      h("text", { x, y: 160, "text-anchor": "middle", "font-size": 11, fill: "#55636f" }, s, "#" + (i + 1));
      const x2 = h("text", { x, y: 103, "text-anchor": "middle", "font-size": 22 }, s, "");
      return { glow, x2 };
    });
    const train = h("g", {}, s);
    const bits = h("div", { class: "cpw-code", style: "min-height:0" }, root);
    root.insertBefore(bits, root.querySelector(".cpw-say"));
    const cols = ["#ff0000", "#00ff00", "#0000ff", "#ffffff"];
    const pick = cols.map((c, i) => {
      const w = h("label", { class: "cpw-lab" }, ctrl, "#" + (i + 1) + " ");
      return h("input", { type: "color", value: c }, w);
    });
    let broken = false, packets = [], headX = 0, got = 0, latch = 0;
    const bin = (n) => n.toString(2).padStart(8, "0");
    const showBits = (hex, n) => {
      const r = parseInt(hex.substr(1, 2), 16), g = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16);
      bits.textContent = `#${n} (${hex}) →  G ${bin(g)}  R ${bin(r)}  B ${bin(b)}   = 24 bits`;
    };
    const send = () => {
      leds.forEach((l) => { l.glow.setAttribute("fill", "#222"); l.x2.textContent = ""; });
      packets = pick.map((p) => p.value);
      headX = 95; got = 0; latch = 0;
      showBits(packets[0], 1);
      say.innerHTML = t("np.sending");
    };
    button(ctrl, "📤 " + t("np.send"), send);
    toggle(ctrl, (on) => "💥 " + (on ? t("np.broken") : t("np.break")), false, (v) => { broken = v; send(); });
    send();
    animate(root, (dt) => {
      while (train.firstChild) train.removeChild(train.firstChild);
      if (packets.length && got < 4) {
        headX += dt * 110;
        if (headX >= LX[got] - 4) {
          if (broken && got === 1) {
            leds[1].x2.textContent = "✖";
            packets = [];
            say.innerHTML = t("np.dead");
          } else {
            leds[got].glow.setAttribute("fill", packets.shift());
            got++;
            if (packets.length) showBits(packets[0], got + 1);
            headX = LX[got - 1] + 34;
          }
        }
        packets.forEach((c, i) => {
          const x = headX - i * 34;
          if (x > 95) {
            h("rect", { x: x - 30, y: 84, width: 28, height: 22, rx: 4, fill: c, stroke: "#333" }, train);
            h("text", { x: x - 16, y: 99, "text-anchor": "middle", "font-size": 9, fill: c === "#ffffff" ? "#000" : "#fff" }, train, "24b");
          }
        });
        if (got === 4) say.innerHTML = t("np.done");
      } else if (got === 4) {
        latch += dt;
      }
    });
  };

  // ============================================================ 8. I2C addresses
  W.i2c = (root) => {
    const { stage, ctrl, say } = frame(root, "i2c");
    const s = h("svg", { viewBox: "0 0 660 240", width: 660 }, stage);
    const sda = h("path", { d: "M110 80H640", stroke: BLUE, "stroke-width": 3 }, s);
    const scl = h("path", { d: "M110 110H640", stroke: "#7e57c2", "stroke-width": 3, "stroke-dasharray": "8 6" }, s);
    h("text", { x: 620, y: 72, "font-size": 11, "font-weight": 700, fill: BLUE }, s, "SDA");
    h("text", { x: 620, y: 128, "font-size": 11, "font-weight": 700, fill: "#7e57c2" }, s, "SCL");
    boxG(s, 10, 55, 100, 80, "ESP32", t("i2c.boss"));
    const chips = [["0x38", "PCF8574A", 250], ["0x39", "PCF8574A", 400], ["0x3C", "OLED", 550]].map(([a, n, x]) => {
      h("path", { d: `M${x - 10} 80V160M${x + 10} 110V160`, stroke: "#555", "stroke-width": 2 }, s);
      const r = h("rect", { x: x - 55, y: 160, width: 110, height: 60, rx: 10, fill: "#fff", stroke: "#546e7a", "stroke-width": 2 }, s);
      h("text", { x, y: 182, "text-anchor": "middle", "font-weight": 700, "font-size": 13 }, s, n);
      h("text", { x, y: 202, "text-anchor": "middle", "font-size": 13, class: "cpw-mono" }, s, a);
      const bub = h("text", { x, y: 150, "text-anchor": "middle", "font-size": 12, "font-weight": 700 }, s, "");
      return { a, x, r, bub };
    });
    const pkt = h("g", {}, s);
    const pr = h("rect", { y: 68, width: 64, height: 24, rx: 6, fill: "#ffca28", stroke: "#333" }, pkt);
    const pt = h("text", { y: 85, "text-anchor": "middle", "font-size": 12, "font-weight": 700 }, pkt, "");
    const bits = h("div", { class: "cpw-code", style: "min-height:0" }, root);
    root.insertBefore(bits, root.querySelector(".cpw-say"));
    let addr = null, x = 0;
    const go = (a) => {
      addr = a; x = 110;
      chips.forEach((c) => { c.bub.textContent = ""; attr(c.r, { fill: "#fff" }); });
      const v = parseInt(a, 16);
      bits.textContent = `${a} = ${v.toString(2).padStart(7, "0")}  + W(0)  → ${((v << 1) | 0).toString(2).padStart(8, "0")}`;
      say.innerHTML = t("i2c.asking", a);
    };
    ["0x38", "0x39", "0x3C", "0x50"].forEach((a) => button(ctrl, "📨 " + a, () => go(a), a === "0x50" ? "off" : ""));
    go("0x39");
    animate(root, (dt, now) => {
      scl.setAttribute("stroke-dashoffset", addr && x < 650 ? -now * 60 : 0);
      if (!addr) return;
      if (x < 650) {
        x += dt * 220;
        attr(pr, { x: Math.min(x, 610) - 32 }); attr(pt, { x: Math.min(x, 610) });
        pt.textContent = addr;
        chips.forEach((c) => { if (x > c.x && !c.bub.textContent) c.bub.textContent = c.a === addr ? "✋ " + t("i2c.me") : "🙅 " + t("i2c.notme"); });
        if (x >= 650) {
          const hit = chips.find((c) => c.a === addr);
          chips.forEach((c) => attr(c.r, { fill: c === hit ? "#c8e6c9" : "#eceff1" }));
          say.innerHTML = hit ? t("i2c.ack", addr) : t("i2c.nack", addr);
        }
      }
      pkt.style.display = x < 650 ? "" : "none";
    });
  };

  // ============================================================ 9. PCF8574 active low
  W.pcf = (root) => {
    const { stage, ctrl, say } = frame(root, "pcf");
    const s = h("svg", { viewBox: "0 0 600 285", width: 600 }, stage);
    h("path", { d: "M30 30H570", stroke: BLUE, "stroke-width": 4 }, s);
    h("text", { x: 30, y: 22, "font-weight": 800, fill: BLUE, "font-size": 12 }, s, "3V3");
    h("rect", { x: 25, y: 165, width: 550, height: 75, rx: 10, fill: "#eceff1", stroke: "#78909c" }, s);
    h("text", { x: 300, y: 276, "text-anchor": "middle", "font-weight": 700, "font-size": 13, fill: "#455a64" }, s, "PCF8574A U3 · 0x38  →  GND");
    h("path", { d: "M30 255H570", stroke: "#455a64", "stroke-width": 3 }, s);
    let byte = 0xff;
    const cols = [];
    for (let i = 0; i < 8; i++) {
      const x = 65 + i * 67;
      const g = h("g", { style: "cursor:pointer" }, s);
      h("path", { d: `M${x} 30V48M${x} 92V108M${x} 140V165`, stroke: "#333", "stroke-width": 2 }, g);
      const led = h("circle", { cx: x, cy: 70, r: 20, fill: "#fff8e1", stroke: "#8d6e63", "stroke-width": 2 }, g);
      h("path", { d: `M${x - 8} 62L${x + 8} 62L${x} 76Z M${x - 8} 77H${x + 8}`, fill: "#8d6e63", stroke: "#8d6e63" }, g);
      h("rect", { x: x - 7, y: 108, width: 14, height: 32, fill: "#d7ccc8", stroke: "#6d4c41" }, g);
      h("text", { x: x + 11, y: 128, "font-size": 9 }, g, "220");
      h("text", { x, y: 182, "text-anchor": "middle", "font-weight": 700, "font-size": 12 }, g, "P" + i);
      const bit = h("text", { x, y: 205, "text-anchor": "middle", "font-weight": 800, "font-size": 18, class: "cpw-mono" }, g, "1");
      const swl = h("line", { x1: x, y1: 210, stroke: "#333", "stroke-width": 3 }, g);
      h("line", { x1: x, y1: 240, x2: x, y2: 255, stroke: "#333", "stroke-width": 2 }, g);
      h("rect", { x: x - 30, y: 30, width: 60, height: 230, fill: "transparent" }, g);
      g.addEventListener("click", () => { byte ^= 1 << i; draw(); });
      const p = h("path", { d: `M${x} 30V255`, fill: "none" }, s);
      cols.push({ led, bit, swl, x, d: dots(s, p, 6, AMBER, 3.5) });
    }
    const out = h("span", { class: "cpw-out" }, ctrl);
    button(ctrl, t("pcf.all0"), () => { byte = 0; draw(); }, "off");
    button(ctrl, t("pcf.all1"), () => { byte = 0xff; draw(); }, "off");
    button(ctrl, t("pcf.count"), () => { byte = (byte + 1) & 0xff; draw(); });
    function draw() {
      let lit = 0;
      cols.forEach((c, i) => {
        const b = (byte >> i) & 1;
        if (!b) lit++;
        c.bit.textContent = b;
        c.led.setAttribute("fill", b ? "#fff8e1" : "#ffd600");
        c.led.setAttribute("filter", "");
        attr(c.swl, b ? { x2: c.x + 16, y2: 236, stroke: "#333" } : { x2: c.x, y2: 240, stroke: GREEN });
      });
      out.textContent = "0b" + byte.toString(2).padStart(8, "0") + " = 0x" + byte.toString(16).toUpperCase().padStart(2, "0");
      say.innerHTML = t("pcf.say", lit, lit * 6);
    }
    draw();
    animate(root, (dt) => cols.forEach((c, i) => c.d.step(dt, 60, !((byte >> i) & 1))));
  };

  // ============================================================ 10. buzzer
  W.buzzer = (root) => {
    const { stage, ctrl, say } = frame(root, "bz");
    const s = h("svg", { viewBox: "0 0 600 130", width: 600 }, stage);
    h("rect", { x: 10, y: 10, width: 580, height: 110, fill: "#0f1b2a", rx: 10 }, s);
    const wave = h("path", { stroke: "#69f0ae", "stroke-width": 2.5, fill: "none" }, s);
    const keys = h("div", { style: "display:flex;gap:2px;justify-content:center" }, stage);
    const names = ["C5", "D5", "E5", "F5", "G5", "A5", "B5", "C6"];
    const midi = [72, 74, 76, 77, 79, 81, 83, 84];
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    let f = 440, playing = false;
    const noteName = (fr) => {
      const m = Math.round(69 + 12 * Math.log2(fr / 440));
      return ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"][((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
    };
    const sl = slider(ctrl, "🎚 " + t("bz.freq"), 200, 4000, 10, f, (v) => { f = v; if (playing) tone(f); return v + " Hz"; });
    names.forEach((n, i) => {
      const k = h("div", { class: "cpw-key" }, keys, n);
      const down = (e) => { e.preventDefault(); sl.set(Math.round(hz(midi[i]))); tone(f); playing = true; k.classList.add("down"); };
      const up = () => { tone(0); playing = false; k.classList.remove("down"); };
      k.addEventListener("pointerdown", down);
      ["pointerup", "pointerleave"].forEach((ev) => k.addEventListener(ev, up));
    });
    const hold = button(ctrl, "🔊 " + t("bz.hold"), () => {});
    hold.addEventListener("pointerdown", () => { tone(f); playing = true; });
    ["pointerup", "pointerleave"].forEach((ev) => hold.addEventListener(ev, () => { tone(0); playing = false; }));
    button(ctrl, "🎵 " + t("bz.tune"), () => {
      [72, 76, 79, 84, 79, 76, 72].forEach((m, i) => setTimeout(() => { sl.set(Math.round(hz(m))); beep(hz(m), 150); }, i * 170));
    }, "off");
    animate(root, () => {
      const per = Math.max(6, 560 * 200 / f / 4);
      let d = "", y1 = 30, y2 = 100, up = true;
      for (let x = 20; x < 580; x += per / 2) {
        const nx = Math.min(580, x + per / 2);
        d += (x === 20 ? `M${x} ${up ? y1 : y2}` : `L${x} ${up ? y1 : y2}`) + `L${nx} ${up ? y1 : y2}`;
        up = !up;
      }
      wave.setAttribute("d", d);
      say.innerHTML = t("bz.say", f, noteName(f), (1000 / f).toFixed(2));
    });
  };

  // ============================================================ 11. switches on the clock pin
  W.gpio0 = (root) => {
    const { stage, ctrl, say } = frame(root, "g0");
    const s = h("svg", { viewBox: "0 0 640 180", width: 640 }, stage);
    const Y1 = 40, Y0 = 100, X0 = 30, X1 = 610;
    h("text", { x: X0, y: 25, "font-size": 11, fill: "#55636f" }, s, "GPIO0");
    h("text", { x: X1, y: Y1 + 4, "font-size": 10, "text-anchor": "end", fill: RED }, s, "1");
    const tr = h("path", { stroke: GREEN, "stroke-width": 3, fill: "none" }, s);
    const sg = h("g", {}, s);
    const readT = h("text", { x: 320, y: 160, "text-anchor": "middle", "font-weight": 800, "font-size": 15 }, s, "");
    let pressed = false, camOff = false, off = 0, phase = 0, ones = 0, nRead = 0, samples = [];
    const per = 26;
    const val = (x) => pressed ? 0 : camOff ? 1 : (((x + off) % per) < per / 2 ? 1 : 0);
    const holdB = button(ctrl, "👇 " + t("g0.hold"), () => {});
    const setP = (v) => { pressed = v; holdB.classList.toggle("on", v); };
    holdB.addEventListener("pointerdown", (e) => { e.preventDefault(); setP(true); });
    ["pointerup", "pointerleave"].forEach((ev) => holdB.addEventListener(ev, () => setP(false)));
    toggle(ctrl, (on) => "📷 " + (on ? t("g0.camoff") : t("g0.camon")), false, (v) => (camOff = v));
    animate(root, (dt) => {
      off = (off + dt * 30) % per;
      let d = "";
      for (let x = X0; x <= X1; x += 2) d += (x === X0 ? "M" : "L") + x + " " + (val(x) ? Y1 : Y0);
      tr.setAttribute("d", d);
      phase += dt;
      if (phase > 1.3 || !samples.length) {
        phase = 0; nRead++;
        samples = []; ones = 0;
        for (let i = 0; i < 40; i++) { const x = X0 + 8 + i * 14 + (i % 5) * 1.7; const v = val(x); ones += v; samples.push([x, v]); }
        while (sg.firstChild) sg.removeChild(sg.firstChild);
        samples.forEach(([x, v]) => {
          h("line", { x1: x, x2: x, y1: Y1 - 8, y2: Y0 + 8, stroke: "#90a4ae", "stroke-width": 1, "stroke-dasharray": "2 2" }, sg);
          h("circle", { cx: x, cy: v ? Y1 : Y0, r: 4, fill: v ? GREEN : "#e53935" }, sg);
        });
        const pr = ones === 0;
        readT.textContent = pr ? "✅ " + t("g0.pressed") : "❌ " + t("g0.notpressed", ones * 5);
        readT.setAttribute("fill", pr ? GREEN : "#b71c1c");
        say.innerHTML = t(pr ? "g0.sayP" : camOff ? "g0.sayOff" : "g0.sayN");
      }
    });
  };

  // ============================================================ 12. strapping pins at reset
  W.strap = (root) => {
    const { stage, ctrl, say } = frame(root, "sp");
    const tb = h("table", { class: "cpw-tbl" }, stage);
    const hr = h("tr", {}, tb);
    [t("sp.pin"), t("sp.part"), t("sp.level"), t("sp.check")].forEach((x) => h("th", {}, hr, x));
    const rows = [["GPIO0", "SW1 + R4"], ["GPIO2", "L9110 U2"], ["GPIO12", "Buzzer"], ["GPIO15", "L9110 U4"]].map(([p, part]) => {
      const r = h("tr", {}, tb);
      h("td", { class: "cpw-mono" }, r, p);
      h("td", {}, r, part);
      const lv = h("td", { class: "cpw-mono" }, r, "?");
      const ck = h("td", {}, r, "");
      return { r, lv, ck };
    });
    const chip = h("div", { style: "font-size:54px;line-height:1" }, stage, "🤖");
    let sw1 = false, bad12 = false, timer = null;
    toggle(ctrl, (on) => "👇 " + (on ? t("sp.sw1on") : t("sp.sw1off")), false, (v) => (sw1 = v));
    toggle(ctrl, (on) => "🧪 " + (on ? t("sp.bad12on") : t("sp.bad12off")), false, (v) => (bad12 = v));
    const run = () => {
      clearTimeout(timer);
      const lv = [sw1 ? 0 : 1, 0, bad12 ? 1 : 0, 0];
      rows.forEach((r) => { r.lv.textContent = "…"; r.ck.textContent = ""; r.r.style.background = ""; });
      chip.textContent = "🤔";
      say.innerHTML = t("sp.checking");
      let i = 0;
      const next = () => {
        if (i < 4) {
          const r = rows[i];
          r.lv.textContent = lv[i] ? "1 (" + t("sp.high") + ")" : "0 (" + t("sp.low") + ")";
          const ok = !(i === 2 && lv[2]);
          r.ck.textContent = i === 0 && !lv[0] ? "📥" : ok ? "✅" : "❌";
          r.r.style.background = ok ? "#e8f5e9" : "#ffebee";
          beep(ok ? 1200 : 300, 80);
          i++;
          timer = setTimeout(next, 550);
          return;
        }
        if (lv[2]) { chip.textContent = "😵"; say.innerHTML = t("sp.r12"); }
        else if (!lv[0]) { chip.textContent = "📥"; say.innerHTML = t("sp.rdl"); }
        else { chip.textContent = "🚀"; say.innerHTML = t("sp.rok"); }
      };
      timer = setTimeout(next, 400);
    };
    button(ctrl, "🔄 " + t("sp.reset"), run);
    say.innerHTML = t("sp.idle");
  };
})();

// ---------------------------------------------------------------- hardware widgets, part 2
(function () {
  "use strict";
  const { t, h, attr, frame, button, toggle, slider, select, animate, W } = CPW;
  const RED = "#d32f2f", BLUE = "#1565c0", GREEN = "#2e7d32", AMBER = "#ff8f00", PURPLE = "#7e57c2";

  // ============================================================ 1. board explorer (real positions from the KiCad file)
  // part -> [role key, details (pins, nets: language neutral)]
  const YEL = ["D5", "D6", "D7", "D8", "D9", "D10", "D11", "D12"], YR = ["R1", "R2", "R3", "R5", "R6", "R7", "R8", "R9"];
  const GRN = ["D14", "D16", "D17", "D18", "D19", "D20", "D21", "D22"], GR = ["R16", "R19", "R20", "R21", "R22", "R23", "R24", "R25"];
  const CHAIN = { D3: 1, D2: 2, D1: 3, D4: 4 };
  function part(ref) {
    const fixed = {
      U1: ["esp", "GPIO0/1/2/3/4/12/13/14/15 · 3V3"], U2: ["l9110", "IA GPIO13 · IB GPIO2 → J1"], U4: ["l9110", "IA GPIO15 · IB GPIO14 → J2"],
      U3: ["pcf", "I²C 0x38 · D5–D12"], U5: ["pcf", "I²C 0x39 · D14, D16–D22"], U6: ["sw", "VDDA ↔ VCC"],
      U7: ["chg", "+5V → VDDA · PROG = R17"], U8: ["ldo", "VCC → 3V3 · EN = R15"], BB1: ["oled", "I²C 0x3C · GND VCC SCL SDA"],
      bz1: ["bz", "GPIO12"], SW1: ["btn", "GPIO0 (BOOT)"], SW2: ["micro", "GPIO0"], SW3: ["micro", "GPIO0"],
      J1: ["mot", "U2 OA/OB"], J2: ["mot", "U4 OA/OB"], J3: ["usb", "VBUS = +5V · CC = R10/R11"], J4: ["batt", "VDDA (JST PH)"],
      J5: ["batt", "VDDA (screw)"], JP1: ["jp1", "U1 pin 16 ↔ GND"], JP2: ["jp2", "VCC ↔ 3V3"],
      D13: ["chgled", "CHRG · R14"], D15: ["chgled", "STDBY · R18"], D23: ["pwrled", "3V3 · R27"],
      R10: ["cc", "CC2 → GND"], R11: ["cc", "CC1 → GND"], R12: ["pull", "SDA → 3V3"], R13: ["pull", "SCL → 3V3"],
      R4: ["pull0", "GPIO0 → 3V3"], R26: ["ser0", "IO0 ↔ switches"], R14: ["ledr", "+5V → D13"], R18: ["ledr", "+5V → D15"],
      R17: ["prog", "PROG → GND: 500 mA"], R15: ["en", "EN → VCC"], R27: ["ledr", "3V3 → D23"],
      C2: ["bulk", "VCC"], C9: ["bulk", "3V3"], C5: ["ldoc", "VCC (in)"], C7: ["ldoc", "3V3 (out)"], C1: ["dec", "3V3"],
      C3: ["dec", "3V3"], C8: ["dec", "3V3"], C4: ["usbc", "+5V"], C6: ["batc", "VDDA"],
    };
    if (fixed[ref]) return fixed[ref];
    if (CHAIN[ref]) return ["rgb", "GPIO4 · #" + CHAIN[ref] + " / 4"];
    let i = YEL.indexOf(ref); if (i >= 0) return ["ly", "U3 P" + i + " · " + YR[i]];
    i = GRN.indexOf(ref); if (i >= 0) return ["lg", "U5 P" + i + " · " + GR[i]];
    i = YR.indexOf(ref); if (i >= 0) return ["lr", YEL[i] + " → U3 P" + i];
    i = GR.indexOf(ref); if (i >= 0) return ["lr", GRN[i] + " → U5 P" + i];
    return ["other", ""];
  }
  const CAT = {
    power: ["usb", "chg", "batt", "sw", "ldo", "bulk", "ldoc", "usbc", "batc", "cc", "prog", "en", "chgled", "pwrled", "ledr", "jp2"],
    motors: ["l9110", "mot"], lights: ["rgb", "ly", "lg", "lr", "pcf"], brain: ["esp", "oled", "pull", "dec", "jp1", "bz"],
    inputs: ["btn", "micro", "pull0", "ser0"],
  };
  const COL = { power: RED, motors: AMBER, lights: "#f9a825", brain: BLUE, inputs: PURPLE };
  const catOf = (role) => Object.keys(CAT).find((c) => CAT[c].includes(role)) || "brain";

  W.boardmap = (root) => {
    const { stage, ctrl, say } = frame(root, "bm");
    const B = window.CPW_BOARD;
    const [bx, by, bw, bh] = B.bb;
    const s = h("svg", { viewBox: `${bx - 2} ${by - 2} ${bw + 4} ${bh + 4}`, width: 520, style: "background:#123;cursor:pointer" }, stage);
    const flip = h("g", {}, s);
    h("path", { d: B.outline + B.holes.join(""), fill: "#1b5e20", "fill-rule": "evenodd", stroke: "#c8e6c9", "stroke-width": 0.4 }, flip);
    const parts = [];
    // biggest first, so the small parts on top stay visible and tappable
    B.fps.slice().sort((a, b) => b[5] * b[6] - a[5] * a[6]).forEach(([ref, val, side, x, y, w, hh]) => {
      const [role, extra] = part(ref);
      const cat = catOf(role);
      const g = h("g", {}, flip);
      const r = h("rect", { x, y, width: w, height: hh, rx: 0.6, fill: COL[cat], "fill-opacity": 0.55, stroke: "#fff", "stroke-width": 0.25 }, g);
      const fs = Math.max(1.4, Math.min(3.2, Math.min(w, hh) * 0.45));
      const tx = h("text", { x: x + w / 2, y: y + hh / 2 + fs * 0.35, "text-anchor": "middle", "font-size": fs, fill: "#fff", "font-weight": 700, "pointer-events": "none" }, g, ref);
      const p = { ref, val, side, role, extra, cat, g, r, tx };
      g.addEventListener("click", (e) => { e.stopPropagation(); pick(p); });
      parts.push(p);
    });
    const info = h("div", { class: "cpw-code", style: "min-width:240px;max-width:300px;white-space:pre-wrap;font-size:13px" }, stage);
    let side = "F", filter = "all", sel = null;
    const draw = () => {
      // back side: seen from below, so mirror left-right
      flip.setAttribute("transform", side === "B" ? `translate(${2 * bx + bw} 0) scale(-1 1)` : "");
      parts.forEach((p) => {
        const onSide = p.side === side, inCat = filter === "all" || p.cat === filter;
        p.g.style.display = onSide ? "" : "none";
        attr(p.r, { "fill-opacity": p === sel ? 0.95 : inCat ? 0.6 : 0.12, stroke: p === sel ? "#ffeb3b" : "#fff", "stroke-width": p === sel ? 0.8 : 0.25 });
        p.tx.style.opacity = inCat ? 1 : 0.25;
        // keep the text readable on the mirrored side
        p.tx.setAttribute("transform", side === "B" ? `translate(${2 * (+p.tx.getAttribute("x"))} 0) scale(-1 1)` : "");
      });
    };
    function pick(p) {
      sel = p;
      info.textContent = `${p.ref}   ${p.val}\n${t("bm.side")}: ${p.side === "F" ? t("bm.front") : t("bm.back")}\n\n${t("bm.r." + p.role)}\n\n${p.extra}`;
      say.innerHTML = `<b>${p.ref}</b> — ${t("bm.r." + p.role)}`;
      draw();
    }
    toggle(ctrl, (on) => (on ? "🔄 " + t("bm.back") : "🔄 " + t("bm.front")), false, (v) => { side = v ? "B" : "F"; sel = null; info.textContent = t("bm.tap"); say.innerHTML = t("bm.say"); draw(); });
    select(ctrl, "🔎 " + t("bm.show"), [["all", t("bm.c.all")], ["power", "🔴 " + t("bm.c.power")], ["motors", "🟠 " + t("bm.c.motors")],
      ["lights", "🟡 " + t("bm.c.lights")], ["brain", "🔵 " + t("bm.c.brain")], ["inputs", "🟣 " + t("bm.c.inputs")]], "all", (v) => { filter = v; draw(); });
    info.textContent = t("bm.tap");
    say.innerHTML = t("bm.say");
    draw();
  };

  // ============================================================ 2. I2C on an oscilloscope
  W.i2cwave = (root) => {
    const { stage, ctrl, say } = frame(root, "iw");
    const s = h("svg", { viewBox: "0 0 760 230", width: 760 }, stage);
    const bits = h("div", { class: "cpw-code", style: "min-height:0;width:100%" }, stage);
    let addr = 0x38, data = 0xfb, segs = [], U = 0, head = null, pos = 0, run = true;
    const X0 = 50;
    const build = () => {
      while (s.firstChild) s.removeChild(s.firstChild);
      // slots: S, 7 address bits, W, ACK, 8 data bits, ACK, P  (21 slots)
      segs = [["S", null, "start"]];
      for (let i = 6; i >= 0; i--) segs.push(["A" + i, (addr >> i) & 1, "addr"]);
      segs.push(["W", 0, "rw"], ["ACK", 0, "ack"]);
      for (let i = 7; i >= 0; i--) segs.push(["D" + i, (data >> i) & 1, "data"]);
      segs.push(["ACK", 0, "ack"], ["P", null, "stop"]);
      U = (740 - X0) / segs.length;
      const bg = { addr: "#e3f2fd", rw: "#ede7f6", ack: "#e8f5e9", data: "#fff8e1", start: "#fce4ec", stop: "#fce4ec" };
      segs.forEach(([lab, v, kind], i) => {
        const x = X0 + i * U;
        h("rect", { x, y: 20, width: U, height: 170, fill: bg[kind] }, s);
        h("text", { x: x + U / 2, y: 14, "text-anchor": "middle", "font-size": 10, "font-weight": 700 }, s, lab);
        if (v != null) h("text", { x: x + U / 2, y: 206, "text-anchor": "middle", "font-size": 14, "font-weight": 800, class: "cpw-mono", fill: kind === "ack" ? GREEN : "#333" }, s, String(v));
      });
      h("text", { x: 4, y: 64, "font-weight": 800, fill: PURPLE, "font-size": 13 }, s, "SCL");
      h("text", { x: 4, y: 144, "font-weight": 800, fill: BLUE, "font-size": 13 }, s, "SDA");
      // SCL: high at rest; in each bit slot low for the first half, high for the second
      const SH = 45, SL = 85, DH = 125, DL = 165;
      let scl = `M${X0} ${SH}`, sda = `M${X0} ${DH}`;
      segs.forEach(([lab, v, kind], i) => {
        const x = X0 + i * U;
        if (kind === "start") { scl += `L${x + U} ${SH}`; sda += `L${x + U * 0.5} ${DH}L${x + U * 0.5} ${DL}L${x + U} ${DL}`; return; }
        if (kind === "stop") { scl += `L${x + U * 0.3} ${SL}L${x + U * 0.3} ${SH}L${x + U} ${SH}`; sda += `L${x + U * 0.6} ${DL}L${x + U * 0.6} ${DH}L${x + U} ${DH}`; return; }
        scl += `L${x} ${SL}L${x + U / 2} ${SL}L${x + U / 2} ${SH}L${x + U} ${SH}L${x + U} ${SL}`;
        const y = v ? DH : DL;
        sda += `L${x + U * 0.1} ${y}L${x + U} ${y}`;
      });
      h("path", { d: scl, stroke: PURPLE, "stroke-width": 2.5, fill: "none" }, s);
      h("path", { d: sda, stroke: BLUE, "stroke-width": 2.5, fill: "none" }, s);
      // time axis: 100 kHz = 10 µs per bit
      for (let i = 0; i <= segs.length; i += 4) h("text", { x: X0 + i * U, y: 224, "text-anchor": "middle", "font-size": 10, fill: "#55636f" }, s, i * 10 + " µs");
      head = h("line", { y1: 20, y2: 190, stroke: RED, "stroke-width": 2 }, s);
      const leds = addr === 0x3c ? "" : "   → LEDs P7…P0: " + [...data.toString(2).padStart(8, "0")].map((b) => (b === "0" ? "●" : "○")).join("");
      bits.textContent = `address ${"0x" + addr.toString(16).toUpperCase()} = ${addr.toString(2).padStart(7, "0")} + W 0 · data 0x${data.toString(16).toUpperCase().padStart(2, "0")} = ${data.toString(2).padStart(8, "0")}${leds}`;
    };
    select(ctrl, "📮", [[0x38, "0x38 PCF8574A U3"], [0x39, "0x39 PCF8574A U5"], [0x3c, "0x3C OLED"]], 0x38, (v) => { addr = +v; build(); });
    slider(ctrl, "📦 " + t("iw.byte"), 0, 255, 1, data, (v) => { data = v; build(); return "0x" + v.toString(16).toUpperCase().padStart(2, "0"); });
    toggle(ctrl, (on) => (on ? "⏸ " + t("w.pause") : "▶ " + t("w.play")), true, (v) => (run = v));
    build();
    animate(root, (dt) => {
      if (!segs.length) return;
      if (run) pos = (pos + dt / 0.45) % (segs.length + 2);
      const i = Math.min(segs.length - 1, Math.floor(pos));
      attr(head, { x1: X0 + Math.min(pos, segs.length) * U, x2: X0 + Math.min(pos, segs.length) * U });
      say.innerHTML = t("iw." + segs[i][2]);
    });
  };

  // ============================================================ 3. RGB LED bit timing
  W.ws2812 = (root) => {
    const { stage, ctrl, say } = frame(root, "ws");
    const s = h("svg", { viewBox: "0 0 760 260", width: 760 }, stage);
    // the two bit shapes, to scale: 1 µs = 160 px
    const PX = 160, Y1 = 30, Y0 = 80;
    const shape = (x, hi, lo, label) => {
      h("path", { d: `M${x} ${Y0}L${x} ${Y1}L${x + hi * PX} ${Y1}L${x + hi * PX} ${Y0}L${x + (hi + lo) * PX} ${Y0}`, stroke: GREEN, "stroke-width": 3, fill: "none" }, s);
      h("text", { x: x + hi * PX / 2, y: Y1 - 6, "text-anchor": "middle", "font-size": 11, fill: RED }, s, Math.round(hi * 1000) + " ns");
      h("text", { x: x + hi * PX + lo * PX / 2, y: Y0 + 14, "text-anchor": "middle", "font-size": 11, fill: "#55636f" }, s, Math.round(lo * 1000) + " ns");
      h("text", { x: x + (hi + lo) * PX / 2, y: Y0 + 34, "text-anchor": "middle", "font-size": 14, "font-weight": 800 }, s, label);
    };
    shape(40, 0.4, 0.85, t("ws.zero"));
    shape(400, 0.8, 0.45, t("ws.one"));
    // the 24 bits of one LED
    const SY1 = 160, SY0 = 200, X0 = 20, BW = 30;
    const g = h("g", {}, s);
    const led = h("circle", { cx: 745, cy: 180, r: 12, fill: "#222", stroke: "#555" }, s);
    const head = h("line", { y1: 140, y2: 215, stroke: RED, "stroke-width": 2 }, s);
    let hex = "#ff8800", bitsArr = [], pos = 0;
    const build = () => {
      while (g.firstChild) g.removeChild(g.firstChild);
      const r = parseInt(hex.substr(1, 2), 16), gg = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16);
      bitsArr = [];
      [[gg, "G", "#c8e6c9"], [r, "R", "#ffcdd2"], [b, "B", "#bbdefb"]].forEach(([v, n, c], k) => {
        h("rect", { x: X0 + k * 8 * BW, y: 140, width: 8 * BW, height: 75, fill: c }, g);
        h("text", { x: X0 + k * 8 * BW + 4 * BW, y: 136, "text-anchor": "middle", "font-size": 12, "font-weight": 800 }, g, `${n} = ${v}`);
        for (let i = 7; i >= 0; i--) bitsArr.push((v >> i) & 1);
      });
      let d = `M${X0} ${SY0}`;
      bitsArr.forEach((v, i) => {
        const x = X0 + i * BW, hi = (v ? 0.8 : 0.4) / 1.25 * BW;
        d += `L${x} ${SY0}L${x} ${SY1}L${x + hi} ${SY1}L${x + hi} ${SY0}L${x + BW} ${SY0}`;
        h("text", { x: x + BW / 2, y: 228, "text-anchor": "middle", "font-size": 11, class: "cpw-mono" }, g, String(v));
      });
      h("path", { d, stroke: "#1b5e20", "stroke-width": 2, fill: "none" }, g);
      h("text", { x: X0, y: 248, "font-size": 11, fill: "#55636f" }, g, t("ws.axis"));
      led.setAttribute("fill", "#222");
      pos = 0;
    };
    const w = h("label", { class: "cpw-lab" }, ctrl, "🎨 ");
    const cp = h("input", { type: "color", value: hex }, w);
    cp.addEventListener("input", () => { hex = cp.value; build(); });
    build();
    animate(root, (dt) => {
      pos += dt / 0.25;
      if (pos > 30) pos = 0;
      const i = Math.min(24, pos);
      attr(head, { x1: X0 + i * BW, x2: X0 + i * BW });
      led.setAttribute("fill", pos >= 24 ? hex : "#222");
      say.innerHTML = pos < 24 ? t("ws.say", Math.floor(pos) + 1, bitsArr[Math.floor(pos)] ? t("ws.one") : t("ws.zero")) : t("ws.latch");
    });
  };

  // ============================================================ 4. battery life calculator
  W.battlife = (root) => {
    const { stage, ctrl, say } = frame(root, "bl");
    const loads = [["esp", 120, true], ["cam", 100, true], ["oled", 15, true], ["bar", 90, false], ["rgbs", 10, true], ["rgbw", 200, false], ["mot", 400, false]];
    const list = h("div", { style: "display:flex;flex-direction:column;gap:4px;min-width:260px" }, stage);
    const on = loads.map(([k, ma, def]) => {
      const l = h("label", { class: "cpw-lab" }, list);
      const c = h("input", { type: "checkbox" }, l);
      c.checked = def;
      h("span", {}, l, `${t("bl." + k)} — ${ma} mA`);
      c.addEventListener("change", upd);
      return c;
    });
    const s = h("svg", { viewBox: "0 0 300 200", width: 300 }, stage);
    h("rect", { x: 20, y: 40, width: 220, height: 110, rx: 14, fill: "#fff", stroke: "#37474f", "stroke-width": 4 }, s);
    h("rect", { x: 240, y: 75, width: 16, height: 40, rx: 4, fill: "#37474f" }, s);
    const fillR = h("rect", { x: 28, y: 48, height: 94, rx: 8, fill: GREEN }, s);
    const big = h("text", { x: 130, y: 104, "text-anchor": "middle", "font-size": 26, "font-weight": 800 }, s, "");
    const cur = h("text", { x: 130, y: 180, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: "#37474f" }, s, "");
    let mah = 1000, ph = 0;
    slider(ctrl, "🔋 " + t("bl.cap"), 300, 3000, 100, mah, (v) => { mah = v; upd(); return v + " mAh"; });
    function upd() {
      const I = loads.reduce((a, l, i) => a + (on[i].checked ? l[1] : 0), 0);
      const hrs = I ? mah * 0.85 / I : 0;
      big.textContent = I ? `${Math.floor(hrs)} h ${String(Math.round((hrs % 1) * 60)).padStart(2, "0")}` : "∞";
      cur.textContent = `${I} mA`;
      say.innerHTML = t("bl.say", mah, I, I ? hrs.toFixed(1) : "∞");
    }
    upd();
    animate(root, (dt) => {
      const I = loads.reduce((a, l, i) => a + (on[i].checked ? l[1] : 0), 0);
      ph = (ph + dt * I / 400) % 1;
      const f = 1 - ph;
      attr(fillR, { width: 204 * f, fill: f < 0.2 ? RED : f < 0.5 ? AMBER : GREEN });
    });
  };

  // ============================================================ 5. LED + resistor calculator
  W.ledcalc = (root) => {
    const { stage, ctrl, say } = frame(root, "lc");
    const s = h("svg", { viewBox: "0 0 520 210", width: 520 }, stage);
    const path = h("path", { d: "M70 40H300V60M300 120V150M300 170H70V40", stroke: "#37474f", "stroke-width": 3, fill: "none" }, s);
    h("path", { d: "M50 90H90M58 105H82", stroke: "#37474f", "stroke-width": 4 }, s);
    const vT = h("text", { x: 20, y: 102, "font-weight": 800, fill: RED }, s, "");
    h("rect", { x: 286, y: 60, width: 28, height: 60, rx: 4, fill: "#d7ccc8", stroke: "#5d4037", "stroke-width": 2 }, s);
    const rT = h("text", { x: 280, y: 95, "text-anchor": "end", "font-weight": 800 }, s, "");
    const glow = h("circle", { cx: 300, cy: 160, r: 26, opacity: 0 }, s);
    const ledC = h("circle", { cx: 300, cy: 160, r: 12, stroke: "#333", "stroke-width": 2 }, s);
    const iT = h("text", { x: 430, y: 60, "text-anchor": "middle", "font-size": 30, "font-weight": 800 }, s, "");
    const pT = h("text", { x: 430, y: 90, "text-anchor": "middle", "font-size": 12, fill: "#55636f" }, s, "");
    const dg = h("g", {}, s);
    const D = CPW.dots(dg, path, 14, AMBER, 4);
    const LEDS = { red: [1.9, "#ff1744"], yellow: [2.0, "#ffd600"], green: [2.1, "#00e676"], blue: [3.2, "#2979ff"], white: [3.2, "#ffffff"] };
    const E12 = [47, 68, 100, 150, 220, 330, 470, 680, 1000, 1500, 2200, 3300, 4700];
    let color = "yellow", V = 3.3, Ri = 4, I = 0;
    select(ctrl, "💡", Object.keys(LEDS).map((k) => [k, t("lc." + k) + " (" + LEDS[k][0] + " V)"]), color, (v) => { color = v; upd(); });
    select(ctrl, "⚡", [[3.3, "3.3 V (3V3)"], [4.2, "4.2 V (" + t("lc.batt") + ")"], [5, "5 V (USB)"]], V, (v) => { V = +v; upd(); });
    slider(ctrl, "R", 0, E12.length - 1, 1, Ri, (v) => { Ri = v; upd(); return E12[v] + " Ω"; });
    function upd() {
      const [vf, col] = LEDS[color], R = E12[Ri];
      I = Math.max(0, (V - vf) / R * 1000);
      vT.textContent = V + " V";
      rT.textContent = R + " Ω";
      ledC.setAttribute("fill", I > 0 ? col : "#555");
      attr(glow, { fill: col, opacity: Math.min(0.8, I / 20) });
      iT.textContent = I.toFixed(1) + " mA";
      iT.setAttribute("fill", I > 20 ? RED : I < 1 ? "#90a4ae" : GREEN);
      pT.textContent = `${t("lc.heat")}: ${(I * I * R / 1000).toFixed(1)} mW`;
      say.innerHTML = I === 0 ? t("lc.none", vf, V) : I > 20 ? t("lc.much") : I < 1 ? t("lc.dim") : t("lc.ok", (V - vf).toFixed(1), R, I.toFixed(1));
    }
    upd();
    animate(root, (dt) => D.step(dt, I * 9, I > 0));
  };
})();

// ---------------------------------------------------------------- software widgets
(function () {
  "use strict";
  const { t, h, attr, frame, button, toggle, slider, select, animate, beep, tone, W } = CPW;
  const BLUE = "#1565c0", GREEN = "#2e7d32", AMBER = "#ff8f00", RED = "#d32f2f";

  // ============================================================ 1. YAML -> firmware pipeline
  W.pipeline = (root) => {
    const { stage, ctrl, say } = frame(root, "pipe");
    const row = h("div", { style: "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center" }, stage);
    const icons = ["📝", "🧙", "⚙️", "📦", "📡", "🤖"];
    const boxes = icons.map((ic, i) => {
      if (i) h("span", { style: "font-size:20px;color:#90a4ae" }, row, "➜");
      const b = h("div", { style: "width:96px;padding:8px 4px;border-radius:12px;background:#fff;border:2px solid #cfd8dc;text-align:center;font:600 12px system-ui;transition:all .3s" }, row);
      h("div", { style: "font-size:26px" }, b, ic);
      h("div", {}, b, t("pipe.s" + i));
      const bar = h("div", { style: "height:5px;background:#e0e0e0;border-radius:3px;margin-top:5px;overflow:hidden" }, b);
      const fill = h("div", { style: "height:100%;width:0;background:#43a047" }, bar);
      return { b, fill };
    });
    const code = h("div", { class: "cpw-code", style: "width:100%" }, stage);
    const snippets = [
      'button:\n  - platform: template\n    name: "Forward"\n    on_press:\n      - script.execute: { id: drive, x: 0, y: 1 }',
      '// main.cpp, written by ESPHome (simplified)\nauto *forward = new template_::TemplateButton();\nApp.register_button(forward);\nforward->set_name("Forward");\nauto *trig = new button::ButtonPressTrigger(forward);\n// on_press -> drive->execute(0.0f, 1.0f);',
      'Compiling .pioenvs/esp32-cam-plugin/src/main.cpp.o\nCompiling .../esp32_camera.cpp.o\nCompiling .../web_server.cpp.o\nLinking .pioenvs/esp32-cam-plugin/firmware.elf\nRAM:   [====      ]  39.4%\nFlash: [========  ]  79.5%',
      'firmware.bin  1 462 784 bytes\n\ne9 06 02 20 a8 1f 08 40  ee 00 00 00 00 00 00 00\n32 54 cd ab 00 00 00 00  00 00 00 00 00 00 00 00\n...  (machine code for the ESP32: 0 and 1 only!)',
      'Uploading: [=============       ] 64%\n→ 192.168.1.19:3232  (Wi-Fi)\nOLED:  "Updating 64%"  ▮▮▮▮▮▮▮▮▮▮▯▯▯▯▯▯',
      '[I][app] ESPHome version 2026.7.3\n[I][wifi] Connected! IP 192.168.1.19\n[I][web_server] Ready on port 80\n[I][cam] Camera ready: video on :8080\n🤖 Hello!',
    ];
    let i = -1, p = 0, run = false;
    const show = (k) => {
      boxes.forEach((x, j) => { x.b.style.borderColor = j === k ? "#43a047" : "#cfd8dc"; x.b.style.transform = j === k ? "scale(1.08)" : ""; x.b.style.background = j < k ? "#e8f5e9" : "#fff"; });
      code.textContent = snippets[k];
      say.innerHTML = t("pipe.d" + k);
    };
    button(ctrl, "🔨 " + t("pipe.build"), () => { i = 0; p = 0; run = true; boxes.forEach((x) => (x.fill.style.width = "0")); show(0); });
    show(0);
    animate(root, (dt) => {
      if (!run) return;
      p += dt / 1.8;
      boxes[i].fill.style.width = Math.min(100, p * 100) + "%";
      if (p >= 1) {
        p = 0; i++;
        if (i >= boxes.length) { run = false; beep(1400, 120); return; }
        show(i);
      }
    });
  };

  // ============================================================ 2. the main loop, one at a time
  W.mainloop = (root) => {
    const { stage, ctrl, say } = frame(root, "ml");
    const s = h("svg", { viewBox: "0 0 640 270", width: 640 }, stage);
    const names = ["Wi-Fi", "API", "web_server", "interval 20 ms", "interval 40 ms", "interval 100 ms", "display", "sw_any"];
    const cx = 215, cy = 135, R = 95;
    h("circle", { cx, cy, r: R, fill: "none", stroke: "#cfd8dc", "stroke-width": 24 }, s);
    h("text", { x: cx, y: cy - 4, "text-anchor": "middle", "font-weight": 800 }, s, t("ml.core1"));
    const lc = h("text", { x: cx, y: cy + 16, "text-anchor": "middle", "font-size": 12, fill: "#55636f" }, s, "");
    const slots = names.map((n, i) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / names.length;
      const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      const c = h("circle", { cx: x, cy: y, r: 15, fill: "#fff", stroke: "#78909c", "stroke-width": 2 }, s);
      const tx = cx + Math.cos(a) * (R + 26), ty = cy + Math.sin(a) * (R + 26);
      h("text", { x: tx, y: ty + 4, "text-anchor": Math.cos(a) > 0.3 ? "start" : Math.cos(a) < -0.3 ? "end" : "middle", "font-size": 11, class: "cpw-mono" }, s, n);
      return c;
    });
    const hand = h("line", { x1: cx, y1: cy, stroke: "#111", "stroke-width": 3, "stroke-linecap": "round" }, s);
    // core 0 lane
    h("text", { x: 430, y: 40, "font-weight": 800 }, s, t("ml.core0"));
    const lanes = [["📶 Wi-Fi", 1.3], ["📷 " + t("ml.capture"), 0.9], ["🧩 " + t("ml.decoder"), 0.5]].map(([n, sp], i) => {
      h("text", { x: 430, y: 75 + i * 40, "font-size": 12 }, s, n);
      h("rect", { x: 545, y: 62 + i * 40, width: 85, height: 16, rx: 8, fill: "#eceff1" }, s);
      return { f: h("rect", { x: 545, y: 62 + i * 40, height: 16, rx: 8, fill: "#7e57c2" }, s), sp };
    });
    const robot = h("text", { x: 530, y: 220, "text-anchor": "middle", "font-size": 15, "font-weight": 700 }, s, "");
    let slow = false, ang = 0, wait = 0, loops = 0, cur = 0;
    toggle(ctrl, (on) => "🐌 " + (on ? t("ml.slowOn") : t("ml.slowOff")), false, (v) => (slow = v));
    animate(root, (dt, now) => {
      if (wait > 0) wait -= dt;
      else {
        ang += dt * 2.2;
        const k = Math.floor(((ang % (2 * Math.PI)) / (2 * Math.PI)) * names.length);
        if (k !== cur) {
          cur = k;
          if (k === 0) loops++;
          if (slow && k === 6) wait = 2.0;
        }
      }
      const a = -Math.PI / 2 + ang;
      attr(hand, { x2: cx + Math.cos(a) * (R - 22), y2: cy + Math.sin(a) * (R - 22) });
      slots.forEach((c, i) => c.setAttribute("fill", i === cur ? (wait > 0 ? "#ef5350" : "#ffca28") : "#fff"));
      lc.textContent = t("ml.laps", loops);
      lanes.forEach((l, i) => attr(l.f, { width: 85 * (0.5 + 0.5 * Math.sin(now * l.sp * 4 + i)) }));
      robot.textContent = wait > 0 ? "🥶 " + t("ml.frozen") : "🏃 " + t("ml.fine");
      robot.setAttribute("fill", wait > 0 ? RED : GREEN);
      say.innerHTML = wait > 0 ? t("ml.sayFrozen") : t("ml.say");
    });
  };

  // ============================================================ 3. from the click to the wheels, step by step
  W.clickflow = (root) => {
    const { stage, ctrl, say } = frame(root, "cf");
    const s = h("svg", { viewBox: "0 0 700 250", width: 700 }, stage);
    const N = [["🖱️", "Browser"], ["🌐", "web_server"], ["🔘", "on_press"], ["📜", "script drive"],
               ["🧠", "globals"], ["⏱️", "interval 40 ms"], ["〰️", "hbridge + LEDC"], ["🛞", "L9110 → wheels"]];
    const pos = N.map((_, i) => i < 4 ? [90 + i * 170, 60] : [90 + (7 - i) * 170, 180]);
    let d = "";
    pos.forEach((p, i) => (d += (i ? "L" : "M") + p[0] + " " + p[1]));
    h("path", { d, stroke: "#cfd8dc", "stroke-width": 6, fill: "none", "stroke-linejoin": "round" }, s);
    const nodes = N.map(([ic, n], i) => {
      const [x, y] = pos[i];
      const r = h("rect", { x: x - 70, y: y - 34, width: 140, height: 68, rx: 12, fill: "#fff", stroke: "#90a4ae", "stroke-width": 2 }, s);
      h("text", { x, y: y - 6, "text-anchor": "middle", "font-size": 22 }, s, ic);
      h("text", { x, y: y + 20, "text-anchor": "middle", "font-size": 12, "font-weight": 700, class: "cpw-mono" }, s, n);
      h("text", { x: x - 62, y: y - 20, "font-size": 11, "font-weight": 800, fill: "#90a4ae" }, s, String(i + 1));
      return r;
    });
    const ball = h("circle", { r: 9, fill: AMBER, stroke: "#fff", "stroke-width": 2 }, s);
    let k = 0, bx = pos[0][0], by = pos[0][1], auto = false, tm = 0;
    const show = () => {
      nodes.forEach((r, i) => attr(r, { fill: i === k ? "#fff8e1" : i < k ? "#e8f5e9" : "#fff", stroke: i === k ? AMBER : "#90a4ae" }));
      say.innerHTML = `<b>${k + 1}/8</b> ${t("cf." + k)}`;
    };
    button(ctrl, "⬅ " + t("w.back"), () => { k = Math.max(0, k - 1); show(); }, "off");
    button(ctrl, t("w.next") + " ➡", () => { k = Math.min(7, k + 1); show(); });
    const ab = toggle(ctrl, (on) => (on ? "⏸ " : "▶ ") + t("w.auto"), false, (v) => { auto = v; if (v && k === 7) { k = 0; show(); } });
    show();
    animate(root, (dt) => {
      if (auto) { tm += dt; if (tm > 2.6) { tm = 0; if (k < 7) { k++; show(); } else ab.set(false); } }
      bx += (pos[k][0] - bx) * Math.min(1, dt * 6);
      by += (pos[k][1] - by) * Math.min(1, dt * 6);
      attr(ball, { cx: bx, cy: by - 40 });
    });
  };

  // ============================================================ 4. joystick -> wheels -> robot
  const mix = (x, y, k) => { let l = y + x, r = y - x; const m = Math.max(Math.abs(l), Math.abs(r)); if (m > 1) { l /= m; r /= m; } return [l * k, r * k]; };
  const ramp = (cur, tgt, step) => { if (tgt === 0 || cur * tgt < 0) cur = 0; if (Math.abs(tgt) <= Math.abs(cur)) return tgt; return tgt > cur ? Math.min(cur + step, tgt) : Math.max(cur - step, tgt); };

  W.joystick = (root) => {
    const { stage, ctrl, say } = frame(root, "js");
    const js = h("svg", { viewBox: "0 0 200 200", width: 200, style: "touch-action:none;cursor:grab" }, stage);
    h("circle", { cx: 100, cy: 100, r: 90, fill: "#263238" }, js);
    h("path", { d: "M100 15V185M15 100H185", stroke: "#455a64", "stroke-width": 2 }, js);
    const knob = h("circle", { cx: 100, cy: 100, r: 30, fill: "#1e88e5", stroke: "#fff", "stroke-width": 3 }, js);
    const bars = h("svg", { viewBox: "0 0 120 200", width: 120 }, stage);
    const mkBar = (x, n) => {
      h("rect", { x, y: 10, width: 36, height: 170, rx: 6, fill: "#eceff1" }, bars);
      h("line", { x1: x - 4, x2: x + 40, y1: 95, y2: 95, stroke: "#90a4ae" }, bars);
      h("text", { x: x + 18, y: 196, "text-anchor": "middle", "font-weight": 800, "font-size": 13 }, bars, n);
      return h("rect", { x: x + 3, width: 30, rx: 4 }, bars);
    };
    const bl = mkBar(14, "L"), br = mkBar(70, "R");
    const cv = h("canvas", { width: 300, height: 200, style: "background:#f1f8e9;border-radius:12px;border:1px solid #dbe3ec" }, stage);
    const g = cv.getContext("2d");
    const fm = h("div", { class: "cpw-code", style: "width:100%;min-height:0" }, stage);
    let jx = 0, jy = 0, drag = false, k = 0.6, cl = 0, cr = 0, acc = 0;
    const rb = { x: 150, y: 100, a: -Math.PI / 2 }, trail = [];
    slider(ctrl, "🏎 Speed", 20, 100, 5, 60, (v) => { k = v / 100; return v + " %"; });
    const setFrom = (e) => {
      const r = js.getBoundingClientRect();
      let x = ((e.clientX - r.left) / r.width) * 200 - 100, y = ((e.clientY - r.top) / r.height) * 200 - 100;
      const m = Math.hypot(x, y);
      if (m > 70) { x *= 70 / m; y *= 70 / m; }
      jx = Math.round(x / 70 * 20) / 20; jy = Math.round(-y / 70 * 20) / 20;
    };
    js.addEventListener("pointerdown", (e) => { drag = true; js.setPointerCapture(e.pointerId); setFrom(e); });
    js.addEventListener("pointermove", (e) => drag && setFrom(e));
    js.addEventListener("pointerup", () => { drag = false; jx = 0; jy = 0; });
    animate(root, (dt) => {
      attr(knob, { cx: 100 + jx * 70, cy: 100 - jy * 70 });
      const [l, r] = mix(jx, jy, k);
      acc += dt;
      while (acc >= 0.04) { acc -= 0.04; cl = ramp(cl, l, 0.1); cr = ramp(cr, r, 0.1); }
      const setB = (b, v) => { const hh = Math.abs(v) * 82; attr(b, { y: v >= 0 ? 95 - hh : 95, height: hh, fill: v >= 0 ? GREEN : RED }); };
      setB(bl, cl); setB(br, cr);
      // robot: forward speed and turn from the two wheels (right turn when left > right)
      const v = (cl + cr) / 2 * 90, w = (cl - cr) / 2 * 3.2;
      rb.a += w * dt;
      rb.x += Math.cos(rb.a) * v * dt; rb.y += Math.sin(rb.a) * v * dt;
      if (rb.x < 0) rb.x += 300; if (rb.x > 300) rb.x -= 300; if (rb.y < 0) rb.y += 200; if (rb.y > 200) rb.y -= 200;
      if (v || w) { trail.push([rb.x, rb.y]); if (trail.length > 160) trail.shift(); }
      g.clearRect(0, 0, 300, 200);
      g.fillStyle = "#c5e1a5";
      trail.forEach(([x, y]) => g.fillRect(x - 1.5, y - 1.5, 3, 3));
      g.save(); g.translate(rb.x, rb.y); g.rotate(rb.a);
      g.fillStyle = "#1565c0"; g.fillRect(-16, -12, 32, 24);
      g.fillStyle = "#263238"; g.fillRect(-10, -17, 20, 5); g.fillRect(-10, 12, 20, 5);
      g.fillStyle = "#ffca28"; g.beginPath(); g.moveTo(16, 0); g.lineTo(6, -7); g.lineTo(6, 7); g.fill();
      g.restore();
      const f = (n) => (n >= 0 ? "+" : "") + n.toFixed(2);
      fm.textContent = `x = ${f(jx)}   y = ${f(jy)}   speed k = ${k.toFixed(2)}\nL = (y + x) × k = ${f(l)}   →  ramp → ${f(cl)}\nR = (y − x) × k = ${f(r)}   →  ramp → ${f(cr)}`;
      say.innerHTML = !jx && !jy ? t("js.idle") : Math.abs(jx) > 0.3 && Math.abs(jy) < 0.2 ? t("js.spin") : t("js.drive");
    });
  };

  // ============================================================ 5. drive watchdog
  W.watchdog = (root) => {
    const { stage, ctrl, say } = frame(root, "wd");
    const s = h("svg", { viewBox: "0 0 640 190", width: 640 }, stage);
    h("rect", { x: 20, y: 120, width: 600, height: 40, fill: "#78909c" }, s);
    h("path", { d: "M20 140H620", stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "20 14" }, s);
    const car = h("text", { y: 142, "font-size": 34 }, s, "🚙");
    const stop = h("text", { x: 320, y: 105, "text-anchor": "middle", "font-size": 30 }, s, "🛑");
    const X0 = 40, X1 = 600, TMAX = 1.3;
    h("rect", { x: X0, y: 30, width: X1 - X0, height: 26, rx: 13, fill: "#eceff1" }, s);
    const bar = h("rect", { x: X0, y: 30, height: 26, rx: 13 }, s);
    const thx = X0 + (X1 - X0) * (1 / TMAX);
    h("line", { x1: thx, x2: thx, y1: 22, y2: 64, stroke: RED, "stroke-width": 3 }, s);
    h("text", { x: thx, y: 80, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: RED }, s, "Drive timeout = 1 s");
    const tt = h("text", { x: X0 + 8, y: 48, "font-size": 12, "font-weight": 700 }, s, "");
    let since = 5, cx = 20, pad = false, wifi = true, sent = 0;
    button(ctrl, "⬆️ Forward", () => { since = 0; });
    toggle(ctrl, (on) => "📱 Drive pad " + (on ? "ON" : "OFF"), false, (v) => (pad = v));
    toggle(ctrl, (on) => (on ? "📶 " + t("wd.wifiOk") : "📵 " + t("wd.wifiLost")), true, (v) => (wifi = v));
    animate(root, (dt) => {
      since += dt;
      if (pad && wifi) { sent += dt; if (sent >= 0.16) { sent = 0; since = 0; } }
      const driving = since < 1;
      if (driving) { cx += dt * 120; if (cx > 620) cx = -40; }
      attr(car, { x: cx });
      stop.style.display = driving ? "none" : "";
      attr(bar, { width: (X1 - X0) * Math.min(1, since / TMAX), fill: since < 0.7 ? GREEN : since < 1 ? AMBER : RED });
      tt.textContent = t("wd.since", Math.min(since, 9.9).toFixed(2));
      say.innerHTML = driving ? (pad ? t("wd.pad") : t("wd.click")) : (pad && !wifi ? t("wd.lost") : t("wd.stopped"));
    });
  };

  // ============================================================ 6. LED bar animations (same maths as the firmware)
  W.ledbar = (root) => {
    const { stage, ctrl, say } = frame(root, "lb");
    // the two rings at their real places on the board (mm, from the KiCad file, top view):
    // green ring left (U5 P0..P7 = D14, D16..D22), yellow ring right (U3 P0..P7 = D5..D12)
    const POS = [[153.17, 106.36], [159.11, 108.83], [161.58, 114.76], [159.11, 120.71], [153.17, 123.17], [147.24, 120.71], [144.78, 114.76], [147.24, 108.83],
      [81.77, 106.42], [87.72, 108.89], [90.17, 114.82], [87.72, 120.77], [81.77, 123.22], [75.84, 120.77], [73.38, 114.82], [75.84, 108.89]];
    const REF = ["D5", "D6", "D7", "D8", "D9", "D10", "D11", "D12", "D14", "D16", "D17", "D18", "D19", "D20", "D21", "D22"];
    const s = h("svg", { viewBox: "66 99 103 32", width: 640 }, stage);
    [[82, 114.8, "U5 · 0x39", 100.6], [153.2, 114.7, "U3 · 0x38", 134.4]].forEach(([cx, cy, n, ux]) => {
      h("circle", { cx, cy, r: 8.4, fill: "none", stroke: "#cfd8dc", "stroke-width": 0.6 }, s);
      h("circle", { cx, cy, r: 2.6, fill: "#eceff1", stroke: "#90a4ae", "stroke-width": 0.3 }, s);
      h("text", { x: cx, y: cy + 0.9, "text-anchor": "middle", "font-size": 1.9, fill: "#78909c" }, s, "RGB");
      h("rect", { x: ux - 4.3, y: 109.5, width: 8.6, height: 10.6, rx: 0.8, fill: "#37474f" }, s);
      h("text", { x: ux, y: 115.4, "text-anchor": "middle", "font-size": 2, fill: "#fff" }, s, n);
    });
    const leds = POS.map(([x, y], i) => {
      const c = h("circle", { cx: x, cy: y, r: 2.3, stroke: "#555", "stroke-width": 0.3 }, s);
      h("text", { x, y: y + (y < 114 ? -2.8 : 4.2), "text-anchor": "middle", "font-size": 1.7, fill: "#55636f" }, s, REF[i] + " · P" + (i % 8));
      return c;
    });
    const mask = h("div", { class: "cpw-code", style: "min-height:0;width:100%" }, stage);
    const modes = ["Chase", "Scanner", "Comet", "Fill & empty", "Center out", "Alternate", "Ping-pong", "Twinkle", "Binary counter", "Blink all"];
    let mode = 2, period = 0.08, acc = 0, step = 0, m = 0;
    select(ctrl, "💡 LED bar mode", modes.map((n, i) => [i + 2, n]), 2, (v) => { mode = +v; step = 0; });
    slider(ctrl, "⏱ LED bar step", 30, 500, 10, 80, (v) => { period = v / 1000; return v + " ms"; });
    const frameMask = (md, tt) => {
      let r = 0;
      switch (md) {
        case 2: r = 1 << (tt % 16); break;
        case 3: { const p = tt % 30; r = 1 << (p < 16 ? p : 30 - p); break; }
        case 4: { const p = tt % 30, hh = p < 16 ? p : 30 - p, d = p < 16 ? -1 : 1; for (let k = 0; k < 4; k++) { const i = hh + d * k; if (i >= 0 && i < 16) r |= 1 << i; } break; }
        case 5: { const p = tt % 34; r = p <= 16 ? (1 << p) - 1 : (0xffff << (p - 17)) & 0xffff; break; }
        case 6: { const p = tt % 16, w = p < 8 ? p : 15 - p; for (let k = 0; k <= w; k++) r |= (1 << (7 - k)) | (1 << (8 + k)); break; }
        case 7: r = tt & 1 ? 0x5555 : 0xaaaa; break;
        case 8: r = (tt >> 1) & 1 ? 0x00ff : 0xff00; break;
        case 9: r = (Math.random() * 65536) & (Math.random() * 65536) & 0xffff; break;
        case 10: r = tt & 0xffff; break;
        case 11: r = (tt >> 1) & 1 ? 0xffff : 0; break;
      }
      return r;
    };
    animate(root, (dt) => {
      acc += dt;
      if (acc >= period) { acc = 0; m = frameMask(mode, step++); }
      leds.forEach((c, i) => c.setAttribute("fill", (m >> i) & 1 ? (i < 8 ? "#ffd600" : "#00e676") : (i < 8 ? "#5d5530" : "#1f4d33")));
      const b = m.toString(2).padStart(16, "0");
      mask.textContent = `bar_mask = 0b${b.slice(0, 8)} ${b.slice(8)}   (green G8…G1 | yellow Y8…Y1)`;
      say.innerHTML = t("lb.say", mode === 10 ? step - 1 : "…");
    });
  };

  // ============================================================ 7. dithering, like the OLED viewfinder
  W.dither = (root) => {
    const { stage, ctrl, say } = frame(root, "dt");
    const Wd = 128, Hd = 64, S = 2;
    const mk = (label) => {
      const w = h("div", { style: "text-align:center;font:600 12px system-ui" }, stage);
      const c = h("canvas", { width: Wd * S, height: Hd * S, style: "border-radius:8px;border:1px solid #333;image-rendering:pixelated;background:#000;touch-action:none" }, w);
      h("div", {}, w, label);
      return c;
    };
    const cg = mk(t("dt.grey")), ct = mk(t("dt.thr")), cd = mk(t("dt.fs"));
    const base = new Float32Array(Wd * Hd);
    for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) {
      let v = 40 + y * 1.6;                                            // sky
      const d = Math.hypot(x - 36, y - 26);
      if (d < 18) v = 255 - d * 4;                                     // sun
      if (y > 44) v = 70 + ((x * 3 + y * 5) % 23);                     // ground
      const rx = x - 86, ry = y - 30;
      if (rx > 0 && rx < 26 && ry > 0 && ry < 20) v = 20 + rx * 6;     // robot body
      if (Math.hypot(x - 93, y - 36) < 3 || Math.hypot(x - 104, y - 36) < 3) v = 250;  // eyes
      base[y * Wd + x] = v;
    }
    let bright = 0;
    const paint = new Float32Array(Wd * Hd);
    slider(ctrl, "☀️ " + t("dt.bright"), -100, 100, 5, 0, (v) => { bright = v; draw(); return v; });
    button(ctrl, "🧽 " + t("dt.clear"), () => { paint.fill(0); draw(); }, "off");
    function put(c, arr) {
      const g = c.getContext("2d"), img = g.createImageData(Wd, Hd);
      for (let i = 0; i < Wd * Hd; i++) { const v = arr[i]; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
      const tmp = document.createElement("canvas"); tmp.width = Wd; tmp.height = Hd; tmp.getContext("2d").putImageData(img, 0, 0);
      g.imageSmoothingEnabled = false; g.drawImage(tmp, 0, 0, Wd * S, Hd * S);
    }
    function draw() {
      const gr = new Float32Array(Wd * Hd);
      for (let i = 0; i < gr.length; i++) gr[i] = Math.max(0, Math.min(255, base[i] + bright + paint[i]));
      const th = gr.map((v) => (v >= 128 ? 255 : 0));
      const e = Float32Array.from(gr), fs = new Float32Array(Wd * Hd);
      for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) {
        const i = y * Wd + x, old = e[i], on = old >= 128 ? 255 : 0, err = old - on;
        fs[i] = on;
        if (x + 1 < Wd) e[i + 1] += err * 7 / 16;
        if (y + 1 < Hd) { if (x > 0) e[i + Wd - 1] += err * 3 / 16; e[i + Wd] += err * 5 / 16; if (x + 1 < Wd) e[i + Wd + 1] += err / 16; }
      }
      put(cg, gr); put(ct, th); put(cd, fs);
    }
    const brush = (ev) => {
      const r = cg.getBoundingClientRect();
      const px = ((ev.clientX - r.left) / r.width) * Wd, py = ((ev.clientY - r.top) / r.height) * Hd;
      for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) { const d = Math.hypot(x - px, y - py); if (d < 6) paint[y * Wd + x] = Math.min(160, paint[y * Wd + x] + (6 - d) * 12); }
      draw();
    };
    let down = false;
    cg.addEventListener("pointerdown", (e) => { down = true; cg.setPointerCapture(e.pointerId); brush(e); });
    cg.addEventListener("pointermove", (e) => down && brush(e));
    cg.addEventListener("pointerup", () => (down = false));
    draw();
    say.innerHTML = t("dt.say");
  };

  // ============================================================ 8. Turtle (same language as the robot)
  W.turtle = (root) => {
    const { stage, ctrl, say } = frame(root, "tu");
    const left = h("div", { style: "display:flex;flex-direction:column;gap:6px" }, stage);
    const ta = h("textarea", { rows: 5, cols: 26, spellcheck: "false" }, left);
    ta.value = "REPEAT 5 [F40 R144]";
    const ex = { Square: "REPEAT 4 [F30 R90]", Triangle: "REPEAT 3 [F30 R120]", Star: "REPEAT 5 [F40 R144]",
      House: "REPEAT 4 [F30 R90] R30 F30 R120 F30", Spiral: "F5 R90 F10 R90 F15 R90 F20 R90 F25 R90 F30 R90 F35 R90 F40 R90",
      Zigzag: "REPEAT 4 [F20 R60 F20 L60] BEEP", Flower: "REPEAT 12 [REPEAT 4 [F20 R90] R30]" };
    select(left, "", [["", "📚 " + t("tu.examples")]].concat(Object.keys(ex).map((k) => [k, k])), "", (v) => { if (ex[v]) { ta.value = ex[v]; run(); } });
    const cv = h("canvas", { width: 360, height: 260, style: "background:#fffdf5;border-radius:12px;border:1px solid #dbe3ec" }, stage);
    const g = cv.getContext("2d");
    const tok = (src) => {
      const out = []; let cur = "";
      const fl = () => { if (cur) { out.push(cur); cur = ""; } };
      for (const c of src) { if (c === "[" || c === "]") { fl(); out.push(c); } else if (/[\s,;]/.test(c)) fl(); else cur += c.toUpperCase(); }
      fl();
      return out;
    };
    const OPS = ["F", "B", "L", "R", "W", "BEEP", "SPEED"];
    const parse = (tk, st, out, depth) => {
      while (st.i < tk.length) {
        let w = tk[st.i++];
        if (w === "]") { if (depth > 0) return; throw t("tu.e1"); }
        if (w === "[") throw t("tu.e2");
        let num = null;
        const m = /^([A-Z]+)([0-9.]+)$/.exec(w);
        if (m) { w = m[1]; num = +m[2]; }
        if (w === "REPEAT") {
          if (num == null) { num = +tk[st.i++]; if (isNaN(num)) throw t("tu.e3", "REPEAT"); }
          if (tk[st.i++] !== "[") throw t("tu.e4");
          const block = [];
          parse(tk, st, block, depth + 1);
          if (num < 1 || num > 400) throw t("tu.e5");
          for (let r = 0; r < num; r++) { out.push(...block); if (out.length > 400) throw t("tu.e6"); }
          continue;
        }
        if (!OPS.includes(w)) throw t("tu.e7", w);
        if (w !== "BEEP" && num == null) { num = +tk[st.i++]; if (isNaN(num)) throw t("tu.e3", w); }
        out.push([w, num || 0]);
        if (out.length > 400) throw t("tu.e6");
      }
      if (depth > 0) throw t("tu.e8");
    };
    let steps = [], pc = 0, prog = 0, tur = null, lines = [], spd = 1;
    const reset = () => { tur = { x: 180, y: 140, a: -90 }; lines = []; pc = 0; prog = 0; spd = 1; };
    function run() {
      reset();
      try { const out = []; parse(tok(ta.value), { i: 0 }, out, 0); steps = out; say.innerHTML = "🐢 " + t("tu.running", steps.length); }
      catch (e) { steps = []; say.innerHTML = "❌ " + e; beep(200, 250); }
    }
    button(ctrl, "▶ " + t("tu.run"), run);
    button(ctrl, "⏹ " + t("tu.stop"), () => { steps = []; }, "off");
    reset(); run();
    animate(root, (dt) => {
      if (pc < steps.length) {
        const [op, n] = steps[pc];
        const dur = op === "F" || op === "B" ? n / 50 : op === "L" || op === "R" ? n / 240 : op === "W" ? n / 1000 : 0.15;
        const before = prog;
        prog = Math.min(1, prog + dt * spd / Math.max(0.05, dur));
        const d = prog - before;
        if (op === "F" || op === "B") {
          const dist = n * 2.2 * d * (op === "F" ? 1 : -1), r = tur.a * Math.PI / 180;
          const nx = tur.x + Math.cos(r) * dist, ny = tur.y + Math.sin(r) * dist;
          lines.push([tur.x, tur.y, nx, ny]); tur.x = nx; tur.y = ny;
        } else if (op === "L" || op === "R") tur.a += n * d * (op === "R" ? 1 : -1);
        if (before === 0) { if (op === "BEEP") beep(1047, 120); if (op === "SPEED") spd = Math.max(0.2, Math.min(1, n / 100)) * 1.6; }
        if (prog >= 1) { pc++; prog = 0; if (pc === steps.length) { say.innerHTML = "✅ " + t("tu.done", steps.length); beep(1568, 100); } }
      }
      g.clearRect(0, 0, 360, 260);
      g.strokeStyle = "#ffe0b2"; g.lineWidth = 1;
      for (let x = 0; x < 360; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 260); g.stroke(); }
      for (let y = 0; y < 260; y += 20) { g.beginPath(); g.moveTo(0, y); g.lineTo(360, y); g.stroke(); }
      g.strokeStyle = "#1565c0"; g.lineWidth = 3; g.lineCap = "round";
      lines.forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
      g.save(); g.translate(tur.x, tur.y); g.rotate(tur.a * Math.PI / 180);
      g.fillStyle = "#2e7d32"; g.beginPath(); g.moveTo(12, 0); g.lineTo(-8, -8); g.lineTo(-8, 8); g.closePath(); g.fill();
      g.restore();
      if (pc < steps.length) { g.fillStyle = "#333"; g.font = "bold 13px ui-monospace,monospace"; g.fillText(`${pc + 1}/${steps.length}  ${steps[pc][0]}${steps[pc][0] === "BEEP" ? "" : " " + steps[pc][1]}`, 8, 18); }
    });
  };

  // ============================================================ 9. Morse code
  W.morse = (root) => {
    const { stage, ctrl, say } = frame(root, "mo");
    const CODE = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--",
      N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
      0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----." };
    const lamp = h("div", { style: "width:90px;height:90px;border-radius:50%;background:#333;box-shadow:0 0 0 6px #cfd8dc;transition:background .03s" }, stage);
    const codeBox = h("div", { class: "cpw-code", style: "min-width:260px;font-size:15px;white-space:pre-wrap" }, stage);
    const inp = h("input", { type: "text", value: "SOS HELLO", maxlength: 24, size: 16 }, ctrl);
    let beats = [], bi = 0, left = 0, sound = true, chars = [];
    const unit = 0.12;
    const build = () => {
      beats = []; chars = [];
      const txt = inp.value.toUpperCase();
      [...txt].forEach((c, ci) => {
        if (c === " ") { if (beats.length) beats[beats.length - 1][1] = 7; return; }
        const code = CODE[c]; if (!code) return;
        chars.push([c, code]);
        [...code].forEach((s) => { beats.push([true, s === "." ? 1 : 3, ci]); beats.push([false, 1, ci]); });
        beats[beats.length - 1][1] = 3;
      });
      codeBox.textContent = chars.map(([c, k]) => `${c} ${k.replace(/\./g, "•").replace(/-/g, "—")}`).join("\n");
      bi = 0; left = 0;
    };
    button(ctrl, "📡 " + t("mo.send"), build);
    toggle(ctrl, (on) => (on ? "🔊 " : "🔇 ") + t("mo.sound"), true, (v) => { sound = v; if (!v) tone(0); });
    build();
    say.innerHTML = t("mo.say");
    animate(root, (dt) => {
      if (bi >= beats.length) { lamp.style.background = "#333"; tone(0); return; }
      left -= dt;
      if (left <= 0) {
        const [on, n] = beats[bi++];
        left = n * unit;
        lamp.style.background = on ? "#fff59d" : "#333";
        if (sound) tone(on ? 750 : 0);
        if (bi >= beats.length) tone(0);
      }
    });
  };

  // ============================================================ 10. robot eyes (port of demo::eyes::draw)
  W.eyes = (root) => {
    const { stage, ctrl, say } = frame(root, "ey");
    const S = 4, Wd = 128, Hd = 64;
    const cv = h("canvas", { width: Wd * S, height: Hd * S, style: "background:#000;border-radius:10px;border:6px solid #263238;max-width:100%" }, stage);
    const g = cv.getContext("2d");
    const MOODS = ["Normal", "Happy", "Angry", "Tired", "Surprised", "Love", "Sleepy"];
    let mood = 0, steer = false, sx = 0, sy = 0;
    select(ctrl, "😀 " + t("ey.mood"), MOODS.map((m, i) => [i, m]), 0, (v) => (mood = +v));
    cv.addEventListener("pointermove", (e) => {
      const r = cv.getBoundingClientRect();
      sx = ((e.clientX - r.left) / r.width) * 2 - 1; sy = ((e.clientY - r.top) / r.height) * 2 - 1; steer = true;
    });
    cv.addEventListener("pointerleave", () => (steer = false));
    const E = { lx: 0, ly: 0, tx: 0, ty: 0, ng: 0, nb: 0, bs: -9999, wink: false };
    const rnd = (a, b) => a + Math.random() * (b - a), frnd = () => Math.random() * 2 - 1;
    const ON = "#7fdbff", OFF = "#000";
    const rect = (x, y, w, hh, c) => { g.fillStyle = c; g.fillRect(x, y, w, hh); };
    const circ = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x + 0.5, y + 0.5, r + 0.5, 0, 7); g.fill(); };
    const tri = (a, b, c, d, e, f, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.lineTo(e, f); g.fill(); };
    const rrect = (x, y, w, hh, r, c) => {
      if (w <= 0 || hh <= 0) return;
      if (r * 2 > hh) r = hh / 2; if (r * 2 > w) r = w / 2;
      if (r < 1) return rect(x, y, w, hh, c);
      rect(x + r, y, w - 2 * r, hh, c); rect(x, y + r, w, hh - 2 * r, c);
      circ(x + r, y + r, r, c); circ(x + w - r - 1, y + r, r, c); circ(x + r, y + hh - r - 1, r, c); circ(x + w - r - 1, y + hh - r - 1, r, c);
    };
    const heart = (cx, cy, s) => { const r = s / 4; circ(cx - r, cy - r / 2, r, ON); circ(cx + r, cy - r / 2, r, ON); tri(cx - 2 * r - 1, cy - r / 4, cx + 2 * r + 1, cy - r / 4, cx, cy + s / 2, ON); };
    animate(root, (dt, sec) => {
      const now = sec * 1000;
      g.setTransform(S, 0, 0, S, 0, 0);
      rect(0, 0, Wd, Hd, OFF);
      if (steer) { E.tx = sx; E.ty = sy; E.ng = now + 1500; }
      else if (now >= E.ng) { const c = Math.random() < 0.33; E.tx = c ? 0 : frnd(); E.ty = c ? 0 : frnd() * 0.6; E.ng = now + (mood === 6 ? rnd(3000, 6000) : rnd(800, 3500)); }
      E.lx += (E.tx - E.lx) * 0.25; E.ly += (E.ty - E.ly) * 0.25;
      if (now >= E.nb) { E.bs = now; E.wink = mood === 1 && Math.random() < 1 / 6; E.nb = now + (Math.random() < 0.2 ? 300 : rnd(mood === 2 ? 4000 : 1800, 6000)); }
      const bt = now - E.bs, blink = bt >= 220 ? 0 : (bt / 220 < 0.5 ? bt / 110 : (1 - bt / 220) * 2);
      let ew = 30, eh = 36; const gap = 18;
      if (mood === 4) { ew += 6; eh += 6; }
      if (mood === 2) eh -= 4;
      const cx = 64 + Math.round(E.lx * 14), cy = 32 + Math.round(E.ly * 10);
      const r = mood === 4 || mood === 1 ? ew / 2 : ew / 4;
      if (mood === 6) {
        for (const side of [-1, 1]) rect(cx + side * (gap / 2 + ew / 2) - ew / 2, cy + eh / 4, ew, 3, ON);
        const z = Math.floor(now / 600) % 3;
        g.strokeStyle = ON; g.lineWidth = 1; g.beginPath();
        g.moveTo(102 + z * 2, 6 + z); g.lineTo(108 + z * 2, 6 + z); g.lineTo(102 + z * 2, 12 + z); g.lineTo(108 + z * 2, 12 + z); g.stroke();
      } else {
        for (const side of [-1, 1]) {
          const ex = cx + side * (gap / 2 + ew / 2) - ew / 2;
          let hh = eh - Math.floor(Math.abs(E.lx) * 4) * (((E.lx > 0) === (side < 0)) ? 1 : 0);
          let b = blink; if (E.wink && side === 1) b = 0;
          hh = Math.max(2, Math.floor(hh * (1 - 0.9 * b)));
          const ey = cy - hh / 2;
          if (mood === 5) { heart(ex + ew / 2, cy, Math.floor((ew + 8) * (1 - 0.6 * b))); continue; }
          rrect(ex, ey, ew, hh, r, ON);
          if (mood === 1) circ(ex + ew / 2, ey + hh + ew / 4, ew * 3 / 4 + 2, OFF);
          if (mood === 2) { const inner = side < 0 ? ex + ew : ex, outer = side < 0 ? ex - 1 : ex + ew + 1; tri(outer, ey - 1, inner, ey - 1, inner, ey + hh / 2, OFF); }
          if (mood === 3) {
            const outer = side < 0 ? ex - 1 : ex + ew + 1, inner = side < 0 ? ex + ew + 1 : ex - 1;
            rect(ex - 1, ey - 1, ew + 2, hh * 2 / 5 + 1, OFF);
            tri(outer, ey + hh * 2 / 5, inner, ey + hh * 2 / 5, outer, ey + hh * 3 / 5, OFF);
          }
          if (mood === 4) circ(ex + ew / 2 + E.lx * 3, ey + hh / 2 + E.ly * 3, ew / 6, OFF);
        }
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
      say.innerHTML = t("ey.say", MOODS[mood]);
    });
  };
})();

// ---------------------------------------------------------------- software widgets, part 2
(function () {
  "use strict";
  const { t, h, attr, frame, button, toggle, select, animate, W } = CPW;
  const BLUE = "#1565c0", GREEN = "#2e7d32", AMBER = "#ff8f00", RED = "#d32f2f", PURPLE = "#7e57c2";

  // ============================================================ 1. one click, through the real code
  // lanes: 0 browser, 1 Wi-Fi, 2 ESP32 core 1 (ESPHome), 3 PWM hardware, 4 motor
  const V0 = { drive_x: "0", drive_y: "0", last_cmd: "81 234", cur_l: "0.00", cur_r: "0.00", "motor A": "off (brake)", "motor B": "off (brake)", "GPIO13 / GPIO2": "1 / 1", "GPIO15 / GPIO14": "1 / 1" };
  const STEPS = [
    { lane: 0, t: "0 ms", file: "Browser — ESPHome web page (www.js, simplified)", hl: [2, 3, 4], code:
`// the 🚗 Drive card: one <button> per button entity
btn.addEventListener("click", () => {
  fetch("/button/" + encodeURIComponent("Forward") + "/press",
        { method: "POST", body: "" });
});`, cap: "🖱️ click on  [ ⬆️ Forward ]" },
    { lane: 1, t: "≈ 2 ms", file: "Wi-Fi — the HTTP request (capture)", hl: [1], code:
`POST /button/Forward/press HTTP/1.1
Host: esp32-cam-plugin-86384c.local
Origin: http://esp32-cam-plugin-86384c.local
Content-Length: 0
`, cap: "→ 192.168.1.19:80   (one small TCP packet over Wi-Fi)" },
    { lane: 2, t: "≈ 3 ms", file: "esphome/components/web_server/web_server.cpp (ESPHome 2026.7.3)", hl: [7, 8, 9], code:
`void WebServer::handle_button_request(AsyncWebServerRequest *request, const UrlMatch &match) {
  for (button::Button *obj : App.get_buttons()) {
    auto entity_match = match.match_entity(obj);     // is this one "Forward"?
    if (!entity_match.matched)
      continue;
    ...
    } else if (match.method_equals(ESPHOME_F("press"))) {
      DEFER_ACTION(obj, obj->press());   // = this->defer([obj]() { obj->press(); })
      request->send(200);
      return;`, cap: "← HTTP/1.1 200 OK\n← Content-Length: 0\n\n(the page has its answer; the press itself waits for the main loop)" },
    { lane: 2, t: "≈ 4 ms", file: "esphome/components/button/button.cpp", hl: [4], code:
`void Button::press() {
  ESP_LOGV(TAG, "'%s' Pressed.", this->get_name().c_str());
  this->press_action();             // a template button does nothing itself
  this->press_callback_.call();     // → every on_press automation
}`, cap: "main loop, next pass: the deferred press runs" },
    { lane: 2, t: "≈ 4 ms", file: "packages/controls.yaml (what you wrote)", hl: [5, 6], code:
`  - platform: template
    name: "Forward"
    web_server: { sorting_group_id: g_drive, sorting_weight: 1 }
    icon: mdi:arrow-up-bold
    on_press:
      - script.execute: { id: drive, x: 0, y: 1 }`, cap: "" },
    { lane: 2, t: "≈ 4 ms", file: ".esphome/build/…/src/main.cpp (written by ESPHome — real excerpt)", hl: [3, 4, 5, 6, 7, 8, 10], code:
`new(template__templatebutton_id_8) template_::TemplateButton();
new(automation_id_48) Automation<>();
new(script_scriptexecuteaction_id_39) script::ScriptExecuteAction<script::Script<float, float>>(drive);
script_scriptexecuteaction_id_39->set_args([]() -> float {
    return 0;
  }, []() -> float {
    return 1;
});
automation_id_48->add_actions({script_scriptexecuteaction_id_39});
template__templatebutton_id_8->add_on_press_callback(TriggerForwarder<>{automation_id_48});
App.register_button(template__templatebutton_id_8, "Forward", 1164125444, 524288);`, cap: "your 6 lines of YAML = these C++ objects, built once at boot" },
    { lane: 2, t: "≈ 4 ms", file: ".esphome/build/…/src/main.cpp — your drive lambda, as compiled (real)", hl: [4, 5, 6, 7], vars: { drive_y: "1", last_cmd: "81 237" }, code:
`new(lambdaaction_id_18) StatelessLambdaAction<float, float>([](float x, float y) -> void {
    #line 13 "packages/scripts.yaml"
    if (start_pending->value()) start_in_cancel->execute();
    drive_x->value() = std::max(-1.0f, std::min(1.0f, x));
    drive_y->value() = std::max(-1.0f, std::min(1.0f, y));
    last_cmd->value() = millis();
    link_lost->value() = false;
});`, cap: "id(drive_y)  →  drive_y->value()\n#line … : a compile error points back to your YAML line" },
    { lane: 2, t: "≤ 40 ms", file: "packages/loops.yaml — drive loop (every 40 ms)", hl: [5, 6, 7], code:
`- interval: 40ms
  then:
    - lambda: |-
        float x = id(drive_x), y = id(drive_y);
        if ((x != 0 || y != 0) && !self_driven &&
            millis() - id(last_cmd) > (uint32_t) (id(drive_timeout_s).state * 1000)) {
          ... stop_all ...                 // 81 277 - 81 237 = 40 ms < 1000 ms: go on
        }`, cap: "watchdog: last command 40 ms ago, timeout 1000 ms → OK" },
    { lane: 2, t: "≤ 40 ms", file: "demo_logic.h — mix() (tested on a PC)", hl: [2, 3, 6, 7], code:
`inline void mix(float x, float y, float k, float &l, float &r) {
  l = y + x;          // 1 + 0 = 1
  r = y - x;          // 1 - 0 = 1
  const float m = std::max(std::fabs(l), std::fabs(r));
  if (m > 1) { l /= m; r /= m; }
  l *= k;             // × Speed 60 % = 0.6
  r *= k;
}`, cap: "k = Speed / 100 = 0.60   →   l = 0.60, r = 0.60" },
    { lane: 2, t: "40 ms", file: "demo_logic.h — ramp()", hl: [4], vars: { cur_l: "0.10", cur_r: "0.10" }, code:
`inline float ramp(float cur, float tgt, float step) {
  if (tgt == 0 || cur * tgt < 0) cur = 0;          // stop / reverse: at once
  if (std::fabs(tgt) <= std::fabs(cur)) return tgt; // slowing down: at once
  return tgt > cur ? std::min(cur + step, tgt) : std::max(cur - step, tgt);
}`, cap: "tick  1      2      3      4      5      6\ncur   0.10   0.20   0.30   0.40   0.50   0.60\ntime  40 ms  80     120    160    200    240 ms" },
    { lane: 2, t: "40 ms", file: "packages/loops.yaml — apply()", hl: [2, 4, 7, 8, 11, 12], vars: { "motor A": "REVERSE 10 %", "motor B": "FORWARD 10 %" }, code:
`auto apply = [](fan::Fan *mot, float v) {
  int sp = (int) roundf(fabsf(v) * 100);            // 0.10 → 10
  if (sp == 0) { ... turn_off ... }
  auto dir = v > 0 ? fan::FanDirection::FORWARD : fan::FanDirection::REVERSE;
  if (mot->state && mot->speed == sp && mot->direction == dir) return;   // nothing new
  auto c = mot->turn_on();
  c.set_speed(sp);
  c.set_direction(dir);
  c.perform();
};
apply(id(motor_a), true  ? -id(cur_l) : id(cur_l));   // invert_left: wired backwards
apply(id(motor_b), false ? -id(cur_r) : id(cur_r));`, cap: "motor A: -0.10 → REVERSE, speed 10\nmotor B: +0.10 → FORWARD, speed 10" },
    { lane: 2, t: "40 ms", file: "esphome/components/hbridge/fan/hbridge_fan.cpp (real)", hl: [2, 7, 11], vars: { "GPIO13 / GPIO2": "1.00 / 0.90", "GPIO15 / GPIO14": "0.90 / 1.00" }, code:
`void HBridgeFan::write_state_() {
  float speed = this->state ? float(this->speed) / float(this->speed_count_) : 0.0f;   // 10/100
  if (speed == 0.0f) {
    this->set_hbridge_levels_(speed, speed);
  } else if (this->direction == fan::FanDirection::FORWARD) {
    if (this->decay_mode_ == DECAY_MODE_SLOW) {
      this->set_hbridge_levels_(1.0f - speed, 1.0f);    // motor B: 0.90, 1.00
    } ...
  } else {  // REVERSE
    if (this->decay_mode_ == DECAY_MODE_SLOW) {
      this->set_hbridge_levels_(1.0f, 1.0f - speed);    // motor A: 1.00, 0.90
    } ...
  }
}`, cap: "slow decay: one input stays HIGH, the other is HIGH 90 % of the time.\nThe motor gets power only while the two differ: 10 % of the time." },
    { lane: 3, t: "40 ms", file: "esphome/components/ledc/ledc_output.cpp (real)", hl: [3, 4, 8, 9, 13, 14], vars: {}, code:
`void LEDCOutput::write_state(float state) {
  this->duty_ = state;
  const uint32_t max_duty = (uint32_t(1) << this->bit_depth_) - 1;   // 13 bits at 5 kHz: 8191
  const float duty_rounded = roundf(state * max_duty);                // 0.90 × 8191 = 7372
  auto duty = static_cast<uint32_t>(duty_rounded);
  if (duty == this->last_duty_) return;
  ...
  if (duty == max_duty) {
    ledc_stop(speed_mode, chan_num, 1);          // GPIO13: 1.00 → just stay HIGH
  } else if (duty == 0) {
    ledc_stop(speed_mode, chan_num, 0);
  } else {
    ledc_set_duty_with_hpoint(speed_mode, chan_num, duty, hpoint);   // GPIO2: 7372
    ledc_update_duty(speed_mode, chan_num);      // the LEDC hardware takes over
  }
}`, cap: "80 MHz / 2^13 = 9.8 kHz max → 13-bit duty at 5 kHz\nfrom here no CPU is needed: the LEDC timer toggles the pin by itself" },
    { lane: 3, t: "40 → 240 ms", file: "GPIO pins — what a scope would show (5 kHz, 200 µs per period)", hl: [], vars: { cur_l: "0.60", cur_r: "0.60", "motor A": "REVERSE 60 %", "motor B": "FORWARD 60 %", "GPIO13 / GPIO2": "1.00 / 0.40", "GPIO15 / GPIO14": "0.40 / 1.00" }, code:
`at 40 ms (10 %):
GPIO13  ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔   always 1
GPIO2   ▔▔▔▔▔▔▔▔▔▁▔▔▔▔▔▔▔▔▔▁▔▔▔▔▔▔▔▔▔▁▔▔▔▔▔▔▔▔▔▁   low 20 µs of 200

at 240 ms (60 %):
GPIO13  ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔   always 1
GPIO2   ▔▔▔▔▁▁▁▁▁▁▔▔▔▔▁▁▁▁▁▁▔▔▔▔▁▁▁▁▁▁▔▔▔▔▁▁▁▁▁▁   low 120 µs of 200`, cap: "6 ramp ticks later (240 ms) both wheels are at 60 %" },
    { lane: 4, t: "40 ms →", file: "L9110 U2 / U4 → J1 / J2 → motors", hl: [], code:
`IA ≠ IB  →  current flows through the motor  (drive)
IA = IB  →  both motor wires tied together   (brake)

motor A: IA = 1, IB = PWM  →  turns   (backwards, but it is wired backwards: forward!)
motor B: IA = PWM, IB = 1  →  turns forward`, cap: "🛞🛞 the robot moves forward" },
    { lane: 0, t: "≈ 250 ms", file: "/events — what the page receives (Server-Sent Events, trimmed)", hl: [1, 2], code:
`event: state
data: {"id":"light-rgb_leds","name_id":"light/RGB LEDs","state":"ON",
       "color_mode":"rgb","brightness":77,"color":{"r":255,"g":115,"b":0}}
`, cap: "the 250 ms status loop turned the RGB LEDs amber (driving);\nevery open page gets the new state at once" },
    { lane: 2, t: "≈ 1040 ms", file: "packages/loops.yaml — the same drive loop, 1 s later", hl: [3, 4], vars: { drive_x: "0", drive_y: "0", cur_l: "0.00", cur_r: "0.00", "motor A": "off (brake)", "motor B": "off (brake)", "GPIO13 / GPIO2": "1 / 1", "GPIO15 / GPIO14": "1 / 1" }, code:
`if ((x != 0 || y != 0) && !self_driven &&
    millis() - id(last_cmd) > (uint32_t) (id(drive_timeout_s).state * 1000)) {
  ESP_LOGI("drive", "No command for %.1f s: stop", id(drive_timeout_s).state);
  id(stop_all).execute();          // motors off, then brake (both inputs HIGH)
  return;
}`, cap: "[16:42:07][I][drive]: No command for 1.0 s: stop\n\n(click again within the second, or let the Drive pad resend 6×/s, to keep going)" },
  ];

  W.codetrace = (root) => {
    const { stage, ctrl, say } = frame(root, "ct");
    stage.style.flexDirection = "column";
    stage.style.alignItems = "stretch";
    const s = h("svg", { viewBox: "0 0 760 70", width: 760, style: "width:100%" }, stage);
    const LN = ["🖱️ " + t("ct.l0"), "📶 Wi-Fi", "🧠 ESP32 core 1", "⚙️ LEDC PWM", "🛞 " + t("ct.l4")];
    const lx = (i) => 20 + i * 150;
    LN.forEach((n, i) => {
      h("rect", { x: lx(i), y: 10, width: 140, height: 34, rx: 9, fill: "#fff", stroke: "#b0bec5", "stroke-width": 2 }, s);
      h("text", { x: lx(i) + 70, y: 32, "text-anchor": "middle", "font-size": 12.5, "font-weight": 700 }, s, n);
      if (i) h("path", { d: `M${lx(i) - 10} 27h8`, stroke: "#90a4ae", "stroke-width": 2 }, s);
    });
    const ball = h("circle", { cy: 56, r: 7, fill: AMBER }, s);
    const tT = h("text", { y: 64, "font-size": 12, "font-weight": 800, fill: RED }, s, "");
    const row = h("div", { style: "display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start" }, stage);
    const codeBox = h("div", { style: "flex:3 1 420px;min-width:0" }, row);
    const fileT = h("div", { style: "background:#263238;color:#ffcc80;font:600 12px ui-monospace,monospace;padding:6px 10px;border-radius:10px 10px 0 0;direction:ltr;text-align:left" }, codeBox);
    const pre = h("div", { class: "cpw-code", style: "border-radius:0 0 10px 10px;min-height:12em;padding:8px 0" }, codeBox);
    const side = h("div", { style: "flex:1 1 220px" }, row);
    const tbl = h("table", { class: "cpw-tbl", style: "width:100%;font-size:12px" }, side);
    const cap = h("div", { class: "cpw-code", style: "min-height:4em;background:#1b2a1b;color:#b9f6ca;margin-top:8px" }, stage);
    let k = 0, auto = false, tm = 0, bx = lx(0) + 70;
    const stateAt = (n) => { const v = Object.assign({}, V0); for (let i = 0; i <= n; i++) Object.assign(v, STEPS[i].vars || {}); return v; };
    const show = () => {
      const st = STEPS[k];
      s.querySelectorAll("rect").forEach((r, i) => attr(r, { fill: i === st.lane ? "#fff3e0" : "#fff", stroke: i === st.lane ? AMBER : "#b0bec5" }));
      fileT.textContent = `${k + 1}/${STEPS.length}  ·  ${st.file}`;
      while (pre.firstChild) pre.removeChild(pre.firstChild);
      st.code.split("\n").forEach((ln, i) => {
        const hi = st.hl.includes(i + 1);
        const d = h("div", { style: `padding:0 10px;${hi ? "background:#4e3b00;color:#fff3c4;" : ""}` }, pre);
        h("span", { style: "color:#607d8b;display:inline-block;width:2.2em;user-select:none" }, d, String(i + 1));
        d.appendChild(document.createTextNode(ln || " "));
      });
      const now = stateAt(k), before = k ? stateAt(k - 1) : now;
      while (tbl.firstChild) tbl.removeChild(tbl.firstChild);
      h("tr", {}, tbl).appendChild(h("th", { colspan: 2 }, null, "🧠 " + t("ct.mem")));
      for (const name in now) {
        const r = h("tr", {}, tbl);
        h("td", { class: "cpw-mono", style: "text-align:left" }, r, name);
        h("td", { class: "cpw-mono", style: now[name] !== before[name] ? "background:#fff59d;font-weight:800" : "" }, r, now[name]);
      }
      cap.textContent = st.cap || " ";
      tT.textContent = "t = " + st.t;
      say.innerHTML = `<b>${k + 1}.</b> ${t("ct." + k)}`;
    };
    button(ctrl, "⏮", () => { k = 0; show(); }, "off");
    button(ctrl, "◀ " + t("w.back"), () => { k = Math.max(0, k - 1); show(); }, "off");
    button(ctrl, t("w.next") + " ▶", () => { k = Math.min(STEPS.length - 1, k + 1); show(); });
    const ab = toggle(ctrl, (on) => (on ? "⏸ " : "▶ ") + t("w.auto"), false, (v) => { auto = v; tm = 0; if (v && k === STEPS.length - 1) { k = 0; show(); } });
    show();
    animate(root, (dt) => {
      if (auto) { tm += dt; if (tm > 4.5) { tm = 0; if (k < STEPS.length - 1) { k++; show(); } else ab.set(false); } }
      bx += (lx(STEPS[k].lane) + 70 - bx) * Math.min(1, dt * 6);
      attr(ball, { cx: bx });
      attr(tT, { x: Math.min(690, bx + 12) });
    });
  };

  // ============================================================ 2. one second of the main loop
  W.timeline = (root) => {
    const { stage, ctrl, say } = frame(root, "tl");
    const s = h("svg", { viewBox: "0 0 760 250", width: 760 }, stage);
    const ROWS = [[20, "LED rings", "#f9a825"], [20, "Morse", "#8d6e63"], [40, "drive", RED], [100, "demos", AMBER], [160, "OLED", BLUE], [250, "status LEDs", GREEN], [1000, "1 min / 2 s …", "#90a4ae"]];
    const X0 = 190, X1 = 745, ms = (v) => X0 + (X1 - X0) * v / 1000;
    for (let v = 0; v <= 1000; v += 100) {
      h("line", { x1: ms(v), x2: ms(v), y1: 14, y2: 222, stroke: "#eceff1" }, s);
      h("text", { x: ms(v), y: 238, "text-anchor": "middle", "font-size": 10, fill: "#55636f" }, s, v + " ms");
    }
    const ticks = [];
    ROWS.forEach(([p, n, c], i) => {
      const y = 28 + i * 28;
      h("text", { x: X0 - 8, y: y + 4, "text-anchor": "end", "font-size": 11.5, "font-weight": 700 }, s, (p < 1000 ? "every " + p + " ms · " : "") + n);
      for (let v = 0; v < 1000; v += p) ticks.push({ v, y, c, el: h("rect", { x: ms(v) - 2, y: y - 8, width: 4, height: 16, rx: 2, fill: c, opacity: 0.35 }, s) });
    });
    const blk = h("rect", { y: 14, height: 208, fill: "#ef5350", opacity: 0 }, s);
    const head = h("line", { y1: 10, y2: 226, stroke: "#111", "stroke-width": 2 }, s);
    let t0 = 0, oled = false;
    toggle(ctrl, (on) => "🖥️ " + (on ? t("tl.oledOn") : t("tl.oledOff")), false, (v) => (oled = v));
    animate(root, (dt) => {
      t0 = (t0 + dt * 100) % 1000;             // 10× slow motion
      attr(head, { x1: ms(t0), x2: ms(t0) });
      // a full OLED frame (≈100 ms) every 500 ms blocks the loop: ticks wait for it
      const blocked = oled && (t0 % 500) < 100;
      attr(blk, { x: ms(t0 - (t0 % 500)), width: ms(100) - X0, opacity: oled ? 0.15 : 0 });
      ticks.forEach((k) => {
        const late = oled && (k.v % 500) < 100 ? 100 - (k.v % 500) : 0;
        const fire = k.v + late;
        attr(k.el, { x: ms(fire) - 2, opacity: t0 >= fire && t0 - fire < 40 ? 1 : 0.35, fill: late ? RED : k.c });
      });
      say.innerHTML = blocked ? t("tl.sayBlock") : t("tl.say");
    });
  };

  // ============================================================ 3. memory map
  W.memmap = (root) => {
    const { stage, ctrl, say } = frame(root, "mm");
    const s = h("svg", { viewBox: "0 0 760 330", width: 760 }, stage);
    const MB = 1048576;
    // flash: the real partitions.csv of this build (4 MB)
    const FL = [["bootloader", 0x1000, 0x7000, "#90a4ae"], ["partition table", 0x8000, 0x1000, "#b0bec5"], ["otadata", 0x9000, 0x2000, PURPLE],
      ["phy_init", 0xb000, 0x1000, "#b0bec5"], ["(free)", 0xc000, 0x4000, "#eceff1"], ["app0", 0x10000, 0x1c0000, BLUE], ["app1", 0x1d0000, 0x1c0000, "#5c6bc0"],
      ["eeprom", 0x390000, 0x1000, "#b0bec5"], ["spiffs", 0x391000, 0xf000, "#b0bec5"], ["nvs", 0x3a0000, 0x60000, GREEN]];
    const FX = 20, FW = 230, FY = 30, FH = 270, fy = (a) => FY + FH * a / (4 * MB);
    h("text", { x: FX, y: 18, "font-weight": 800 }, s, "Flash 4 MB");
    const blocks = [];
    FL.forEach(([n, off, size, c]) => {
      const r = h("rect", { x: FX, y: fy(off), width: FW, height: Math.max(1.5, fy(off + size) - fy(off)), fill: c, stroke: "#fff", "stroke-width": 0.5, style: "cursor:pointer" }, s);
      if (size >= 0x60000) {
        h("text", { x: FX + 8, y: fy(off) + 16, "font-size": 12, "font-weight": 700, fill: "#fff", "pointer-events": "none" }, s, `${n}  ${(size / MB).toFixed(2)} MB`);
        h("text", { x: FX + FW + 6, y: fy(off) + 10, "font-size": 9, fill: "#55636f", class: "cpw-mono" }, s, "0x" + off.toString(16));
      }
      blocks.push([r, "mm.f." + n.split(" ")[0].replace("(free)", "free")]);
    });
    const fw = 1459552;     // firmware.bin of this build
    h("rect", { x: FX + 4, y: fy(0x10000) + 22, width: (FW - 8) * fw / 0x1c0000, height: 12, rx: 3, fill: "#ffca28", "pointer-events": "none" }, s);
    h("text", { x: FX + 8, y: fy(0x10000) + 48, "font-size": 11, fill: "#fff", "pointer-events": "none" }, s, `firmware.bin 1.46 MB = ${Math.round(fw / 0x1c0000 * 100)} %`);
    const RX = 340;
    h("text", { x: RX, y: 18, "font-weight": 800 }, s, t("mm.ram"));
    let ry = 30;
    [["static", 0.394, BLUE], ["heap", 0.606, "#cfd8dc"]].forEach(([n, f, c]) => {
      const hh = 120 * f;
      const r = h("rect", { x: RX, y: ry, width: 180, height: hh, fill: c, stroke: "#fff", style: "cursor:pointer" }, s);
      h("text", { x: RX + 8, y: ry + 16, "font-size": 12, "font-weight": 700, fill: n === "static" ? "#fff" : "#333", "pointer-events": "none" }, s, t("mm.r." + n));
      blocks.push([r, "mm.r." + n + ".d"]);
      ry += hh;
    });
    h("text", { x: RX, y: 168, "font-size": 10, fill: "#55636f" }, s, t("mm.used"));
    h("text", { x: RX + 230, y: 18, "font-weight": 800 }, s, "PSRAM 4 MB");
    let py = 30;
    [["fb", 0.12, AMBER], ["dec", 0.04, RED], ["job", 0.03, "#8d6e63"], ["free", 0.81, "#eceff1"]].forEach(([n, f, c]) => {
      const hh = 270 * f;
      const r = h("rect", { x: RX + 230, y: py, width: 170, height: hh, fill: c, stroke: "#fff", style: "cursor:pointer" }, s);
      if (hh > 14) h("text", { x: RX + 238, y: py + Math.min(16, hh - 3), "font-size": 11, "font-weight": 700, fill: n === "free" ? "#55636f" : "#fff", "pointer-events": "none" }, s, t("mm.p." + n));
      blocks.push([r, "mm.p." + n + ".d"]);
      py += hh;
    });
    blocks.forEach(([r, key]) => r.addEventListener("click", () => {
      blocks.forEach(([b]) => attr(b, { "stroke-width": b === r ? 3 : 0.5, stroke: b === r ? "#ffeb3b" : "#fff" }));
      say.innerHTML = t(key);
    }));
    say.innerHTML = t("mm.say");
  };

  // ============================================================ 4. a Wi-Fi update, two app slots
  W.ota = (root) => {
    const { stage, ctrl, say } = frame(root, "ot");
    const s = h("svg", { viewBox: "0 0 640 210", width: 640 }, stage);
    const slot = (x, n) => {
      h("rect", { x, y: 60, width: 220, height: 70, rx: 10, fill: "#eceff1", stroke: "#78909c", "stroke-width": 2 }, s);
      const f = h("rect", { x: x + 4, y: 64, height: 62, rx: 7, fill: "#64b5f6" }, s);
      h("text", { x: x + 110, y: 50, "text-anchor": "middle", "font-weight": 800 }, s, n);
      const v = h("text", { x: x + 110, y: 102, "text-anchor": "middle", "font-weight": 800, "font-size": 15 }, s, "");
      return { f, v, x };
    };
    const A = slot(40, "app0"), B = slot(380, "app1");
    const ptr = h("text", { y: 170, "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: PURPLE }, s, "▲ otadata: boot here");
    const pct = h("text", { x: 320, y: 100, "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: AMBER }, s, "");
    const leds = [];
    for (let i = 0; i < 16; i++) leds.push(h("circle", { cx: 200 + i * 16, cy: 196, r: 6, fill: "#5d5530" }, s));
    const st = { run: 0, ver: ["v1", ""], prog: -1, cut: false, phase: "idle" };
    const draw = () => {
      [A, B].forEach((sl, i) => {
        const full = st.ver[i] ? 1 : 0;
        const p = st.prog >= 0 && i !== st.run ? st.prog : full;
        attr(sl.f, { width: 212 * p, fill: i === st.run ? "#64b5f6" : "#ffb74d" });
        sl.v.textContent = st.prog >= 0 && i !== st.run ? (st.cut ? "✖ " + Math.round(st.prog * 100) + " %" : "v" + (parseInt(st.ver[st.run].slice(1), 10) + 1) + " …") : st.ver[i] || t("ot.empty");
      });
      attr(ptr, { x: (st.run ? B.x : A.x) + 110 });
      leds.forEach((l, i) => l.setAttribute("fill", st.prog >= 0 && i < st.prog * 16 ? (i < 8 ? "#ffd600" : "#00e676") : (i < 8 ? "#5d5530" : "#1f4d33")));
    };
    button(ctrl, "📡 " + t("ot.start"), () => { if (st.phase !== "idle") return; st.prog = 0; st.cut = false; st.phase = "up"; });
    button(ctrl, "🔌 " + t("ot.cut"), () => { if (st.phase === "up") { st.cut = true; st.phase = "cut"; tm = 0; } }, "warn");
    draw();
    say.innerHTML = t("ot.idle");
    let tm = 0;
    animate(root, (dt) => {
      if (st.phase === "up") {
        st.prog = Math.min(1, st.prog + dt / 6);
        pct.textContent = Math.round(st.prog * 100) + " %";
        say.innerHTML = t("ot.up", Math.round(st.prog * 100), st.run ? "app0" : "app1");
        if (st.prog >= 1) { st.phase = "swap"; tm = 0; }
      } else if (st.phase === "swap") {
        tm += dt;
        pct.textContent = "✔";
        say.innerHTML = t("ot.swap");
        if (tm > 2) {
          const other = 1 - st.run;
          st.ver[other] = "v" + (parseInt(st.ver[st.run].slice(1), 10) + 1);
          st.run = other; st.prog = -1; st.phase = "idle"; pct.textContent = "";
          say.innerHTML = t("ot.done", st.ver[st.run], st.run ? "app1" : "app0");
        }
      } else if (st.phase === "cut") {
        tm += dt;
        pct.textContent = "💥";
        say.innerHTML = t("ot.cutSay", st.run ? "app1" : "app0");
        if (tm > 3) { st.prog = -1; st.phase = "idle"; pct.textContent = ""; tm = 0; }
      }
      draw();
    });
  };

  // ============================================================ 5. Disco mode: which files change
  W.filemap = (root) => {
    const { stage, ctrl, say } = frame(root, "fm");
    const s = h("svg", { viewBox: "0 0 900 300", width: 900 }, stage);
    const F = [
      ["page", "🌐 web page", 20, 20, "fm.page"], ["controls", "controls.yaml", 20, 120, "fm.controls"], ["help", "drive.js (help)", 20, 220, "fm.help"],
      ["scripts", "scripts.yaml", 270, 70, "fm.scripts"], ["state", "state.yaml", 270, 170, "fm.state"],
      ["loops", "loops.yaml (20 ms)", 520, 20, "fm.loops"], ["logic", "demo_logic.h", 520, 120, "fm.logic"], ["display", "display.yaml", 520, 220, "fm.display"],
    ];
    const pos = {};
    F.forEach(([k, n, x, y]) => (pos[k] = [x + 105, y + 28]));
    [["page", "controls"], ["controls", "scripts"], ["scripts", "state"], ["scripts", "loops"], ["loops", "state"], ["loops", "logic"], ["loops", "display"], ["page", "help"]]
      .forEach(([a, b]) => h("path", { d: `M${pos[a][0]} ${pos[a][1]}L${pos[b][0]} ${pos[b][1]}`, stroke: "#b0bec5", "stroke-width": 3 }, s));
    const nodes = F.map(([k, n, x, y, key]) => {
      const g = h("g", { style: "cursor:pointer" }, s);
      const r = h("rect", { x, y, width: 210, height: 56, rx: 12, fill: "#fff", stroke: "#78909c", "stroke-width": 2 }, g);
      h("text", { x: x + 105, y: y + 33, "text-anchor": "middle", "font-weight": 800, "font-size": 14, class: "cpw-mono" }, g, n);
      g.addEventListener("click", () => { nodes.forEach((o) => attr(o, { fill: o === r ? "#fff3e0" : "#fff", stroke: o === r ? AMBER : "#78909c" })); say.innerHTML = t(key); });
      return r;
    });
    [["🔊 GPIO12", 0], ["🌈 GPIO4", 1], ["💡 I²C 0x38/39", 2], ["🖥️ I²C 0x3C", 3], ["🛞 drive()", 4]].forEach(([n, i]) => {
      const y = 30 + i * 60;
      h("path", { d: `M730 48C760 48 760 ${y - 4} 790 ${y - 4}`, stroke: "#ffcc80", "stroke-width": 2, fill: "none" }, s);
      h("text", { x: 796, y, "font-size": 12, "font-weight": 700, fill: "#455a64" }, s, n);
    });
    say.innerHTML = t("fm.say");
  };

  // ============================================================ 6. the checklist (remembers your ticks)
  W.checklist = (root) => {
    const { stage, ctrl, say } = frame(root, "ck");
    const key = "cpw-disco-checklist";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { saved = {}; }
    const list = h("div", { style: "display:flex;flex-direction:column;gap:6px;width:100%;max-width:640px" }, stage);
    const bar = h("div", { style: "height:12px;background:#e0e0e0;border-radius:6px;overflow:hidden;width:100%;max-width:640px" }, stage);
    const fill = h("div", { style: "height:100%;width:0;background:#43a047;transition:width .3s" }, bar);
    const N = 12, boxes = [];
    for (let i = 0; i < N; i++) {
      const l = h("label", { class: "cpw-lab", style: "align-items:flex-start;background:#fff;border-radius:8px;padding:6px 10px;border:1px solid #dbe3ec" }, list);
      const c = h("input", { type: "checkbox", style: "margin-top:3px" }, l);
      c.checked = !!saved[i];
      h("span", {}, l).innerHTML = t("ck." + i);
      c.addEventListener("change", () => { saved[i] = c.checked; try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) { /* private mode */ } upd(); });
      boxes.push(c);
    }
    button(ctrl, "🧹 " + t("ck.reset"), () => { saved = {}; boxes.forEach((b) => (b.checked = false)); try { localStorage.removeItem(key); } catch (e) { /* */ } upd(); }, "off");
    function upd() {
      const n = boxes.filter((b) => b.checked).length;
      fill.style.width = (n / N) * 100 + "%";
      say.innerHTML = n === N ? t("ck.done", n, N) : t("ck.say", n, N);
    }
    upd();
  };
})();

// ---------------------------------------------------------------- demo-mode widgets (modes page)
(function () {
  "use strict";
  const { t, h, attr, frame, button, toggle, slider, select, animate, beep, W } = CPW;
  const BLUE = "#1565c0", GREEN = "#2e7d32", AMBER = "#ff8f00", RED = "#d32f2f", PURPLE = "#7e57c2";
  const FOV = 66 * Math.PI / 180;          // the OV2640's field of view, about 66°
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const angDiff = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  // same maths as demo_logic.h
  const mix = (x, y, k) => { let l = y + x, r = y - x; const m = Math.max(Math.abs(l), Math.abs(r)); if (m > 1) { l /= m; r /= m; } return [l * k, r * k]; };
  const ramp = (cur, tgt, step) => { if (tgt === 0 || cur * tgt < 0) cur = 0; if (Math.abs(tgt) <= Math.abs(cur)) return tgt; return tgt > cur ? Math.min(cur + step, tgt) : Math.max(cur - step, tgt); };

  // ============================================================ the guard dog's sounds (scripts.yaml: bark, growl, siren)
  // a list of [Hz, ms] steps (0 Hz = silence)
  const SLIDE = [1900, 1650, 1400, 1200, 1020, 880, 760, 660];
  const BARK = (n) => { const s = []; for (let y = 0; y < n; y++) { SLIDE.forEach((f) => s.push([f, 16])); s.push([0, y === 1 ? 420 : 140]); } return s; };
  const SIREN = () => { const s = []; for (let i = 0; i < 8; i++) s.push([i % 2 ? 784 : 1047, 167]); return s; };   // rtttl c6, g5 at 180 bpm
  const GROWL = () => { const s = []; for (let i = 0; i < 14; i++) s.push([i % 2 ? 380 : 470, 35]); return s; };
  const BOTH = () => SIREN().concat([[0, 1400 - 8 * 167]], BARK(3));
  let playing = 0;
  function play(steps) {
    const me = ++playing;
    let i = 0;
    const nxt = () => {
      if (me !== playing) return;
      if (i >= steps.length) { CPW.tone(0); return; }
      const [f, ms] = steps[i++];
      CPW.tone(f);
      setTimeout(nxt, ms);
    };
    nxt();
  }

  // ============================================================ the state-machine drawing (boxes and arrows)
  function fsmView(parent, spec, prefix) {
    const s = h("svg", { viewBox: "0 0 300 240", width: 300 }, parent);
    h("defs", {}, s).innerHTML = '<marker id="fa' + prefix + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#90a4ae"/></marker>';
    const pos = {};
    spec.states.forEach(([id, , x, y]) => (pos[id] = [x, y]));
    const edges = spec.edges.map(([a, b, lab, bend]) => {
      const [x1, y1] = pos[a], [x2, y2] = pos[b];
      const mx = (x1 + x2) / 2 + (bend || 0) * (y2 - y1) / 4, my = (y1 + y2) / 2 - (bend || 0) * (x2 - x1) / 4;
      // stop the arrow at the box edge (boxes are 84 × 34)
      const ang = Math.atan2(y2 - my, x2 - mx), dx = Math.cos(ang), dy = Math.sin(ang);
      const k = Math.min(Math.abs(44 / (dx || 1e-6)), Math.abs(19 / (dy || 1e-6)));
      const p = h("path", { d: `M${x1} ${y1}Q${mx} ${my} ${x2 - dx * k} ${y2 - dy * k}`, stroke: "#90a4ae", "stroke-width": 2, fill: "none", "marker-end": `url(#fa${prefix})` }, s);
      const tx = h("text", { x: mx, y: my - 3, "text-anchor": "middle", "font-size": 9.5, fill: "#55636f" }, s, lab ? t(lab) : "");
      return { a, b, p, tx };
    });
    const boxes = {};
    spec.states.forEach(([id, key, x, y]) => {
      const r = h("rect", { x: x - 42, y: y - 17, width: 84, height: 34, rx: 10, fill: "#fff", stroke: "#78909c", "stroke-width": 2 }, s);
      h("text", { x, y: y + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 800 }, s, t(key));
      boxes[id] = r;
    });
    let last = null, flash = 0, fe = null;
    return {
      set(st) {
        if (st !== last && last !== null) { fe = edges.find((e) => e.a === last && e.b === st); flash = 1; }
        last = st;
        for (const id in boxes) attr(boxes[id], { fill: +id === st ? "#fff3e0" : "#fff", stroke: +id === st ? AMBER : "#78909c", "stroke-width": +id === st ? 3 : 2 });
      },
      step(dt) {
        flash = Math.max(0, flash - dt * 1.5);
        edges.forEach((e) => attr(e.p, { stroke: e === fe && flash > 0 ? AMBER : "#90a4ae", "stroke-width": e === fe && flash > 0 ? 3.5 : 2 }));
      },
    };
  }

  // ============================================================ the arena: a top view and a simulated robot
  // spec: { key, w, h, states, edges, setup(sim), tick(sim), draw(g, sim), pointer(sim, x, y, down), controls(ctrl, sim) }
  function arena(root, spec) {
    const { stage, ctrl, say } = frame(root, spec.key);
    const cv = h("canvas", { width: spec.w || 420, height: spec.h || 300, style: "background:#f5f5f0;border-radius:12px;border:1px solid #dbe3ec;touch-action:none;cursor:crosshair" }, stage);
    const g = cv.getContext("2d");
    const fsm = fsmView(stage, spec, spec.key);
    const R = 14, V = 75, WR = 2.6;     // robot radius (px), full speed (px/s), full spin (rad/s)
    const sim = {
      t: 0, run: true, k: 0.6, robot: { x: 0, y: 0, a: 0, cl: 0, cr: 0 }, cmd: [0, 0], st: 0, t0: 0, span: 0, msg: "", trail: [],
      go(x, y) { this.cmd = [x, y]; },
      next(st, span) { this.st = st; this.t0 = this.t; this.span = span; },
      get dt() { return this.t - this.t0; },
      bearing(px, py) { const r = this.robot; return angDiff(Math.atan2(py - r.y, px - r.x) - r.a); },
      inView(px, py) { return Math.abs(this.bearing(px, py)) < FOV / 2; },
      bumped: false, R,
    };
    let acc40 = 0, acc100 = 0, contact = false;
    const reset = () => {
      Object.assign(sim, { t: 0, st: 0, t0: 0, span: spec.span0 || 0, msg: "", trail: [], cmd: [0, 0], bumped: false });
      Object.assign(sim.robot, { cl: 0, cr: 0 }, spec.start || { x: 210, y: 150, a: -Math.PI / 2 });
      spec.setup && spec.setup(sim);
      fsm.set(sim.st);
    };
    const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * cv.width, (e.clientY - r.top) / r.height * cv.height]; };
    let down = false;
    cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); spec.pointer && spec.pointer(sim, ...pt(e), true); });
    cv.addEventListener("pointermove", (e) => spec.pointer && spec.pointer(sim, ...pt(e), down));
    cv.addEventListener("pointerup", () => (down = false));
    toggle(ctrl, (on) => (on ? "⏸ " + t("w.pause") : "▶ " + t("w.play")), true, (v) => (sim.run = v));
    button(ctrl, "⏮ " + t("w.restart"), reset, "off");
    spec.controls && spec.controls(ctrl, sim);
    reset();
    const blocked = (x, y) => (spec.wall ? spec.wall(sim, x, y) : x < R || y < R || x > cv.width - R || y > cv.height - R);
    animate(root, (dt) => {
      if (sim.run) {
        acc40 += dt; acc100 += dt;
        while (acc40 >= 0.04) {             // the 40 ms drive loop: mix, ramp
          acc40 -= 0.04;
          const [l, r] = mix(sim.cmd[0], sim.cmd[1], sim.k);
          sim.robot.cl = ramp(sim.robot.cl, l, 0.1);
          sim.robot.cr = ramp(sim.robot.cr, r, 0.1);
        }
        // move (left wheel faster = turn right)
        const rb = sim.robot, v = (rb.cl + rb.cr) / 2 * V, w = (rb.cl - rb.cr) / 2 * WR;
        rb.a += w * dt;
        const nx = rb.x + Math.cos(rb.a) * v * dt, ny = rb.y + Math.sin(rb.a) * v * dt;
        // the micro switches are at the front: hitting something ahead = a bump
        const fx = rb.x + Math.cos(rb.a) * (R + 3), fy = rb.y + Math.sin(rb.a) * (R + 3);
        const hit = blocked(fx, fy) || (spec.bumpAt && spec.bumpAt(sim, fx, fy));
        if (hit && !contact) { sim.bumped = true; spec.onBump && spec.onBump(sim); }
        contact = hit;
        if (!(hit && v > 0) && !blocked(nx, ny)) { rb.x = nx; rb.y = ny; }
        if (Math.abs(v) > 1) { sim.trail.push([rb.x, rb.y]); if (sim.trail.length > 400) sim.trail.shift(); }
        sim.t += dt * 1000;
        spec.world && spec.world(sim, dt);
        while (acc100 >= 0.1) { acc100 -= 0.1; spec.tick(sim); }   // the 100 ms demo tick
      }
      fsm.set(sim.st);
      fsm.step(dt);
      // draw
      g.clearRect(0, 0, cv.width, cv.height);
      spec.draw && spec.draw(g, sim);
      g.fillStyle = "#cfd8dc";
      sim.trail.forEach(([x, y]) => g.fillRect(x - 1, y - 1, 2, 2));
      const rb = sim.robot;
      // camera view cone
      g.fillStyle = "rgba(255,213,79,0.18)";
      g.beginPath(); g.moveTo(rb.x, rb.y); g.arc(rb.x, rb.y, 140, rb.a - FOV / 2, rb.a + FOV / 2); g.closePath(); g.fill();
      g.save(); g.translate(rb.x, rb.y); g.rotate(rb.a);
      g.fillStyle = BLUE; g.fillRect(-R, -R + 3, 2 * R, 2 * R - 6);
      g.fillStyle = "#263238"; g.fillRect(-9, -R - 2, 18, 5); g.fillRect(-9, R - 3, 18, 5);
      g.fillStyle = sim.bumped ? RED : "#90a4ae"; g.fillRect(R - 2, -R + 4, 4, 2 * R - 8);
      g.fillStyle = "#ffca28"; g.beginPath(); g.arc(R - 7, 0, 3.5, 0, 7); g.fill();
      g.restore();
      sim.bumped = sim.bumped && contact;
      say.innerHTML = `<b>${t(spec.states.find((s) => s[0] === sim.st)[1])}</b> — ${sim.msg || ""}`;
    });
    return sim;
  }

  // ============================================================ Explorer
  W.m_explorer = (root) => {
    // a room with an L-shaped wall: a corner to get stuck in
    const walls = [[260, 0, 14, 150], [150, 150, 124, 14], [60, 220, 60, 40]];
    let bump1 = 0, bump2 = 0, turnSpan = 600, dir = 1, bumps = 0;
    arena(root, {
      key: "mx", states: [[0, "mx.s0", 70, 50], [2, "mx.s2", 230, 50], [5, "mx.s5", 70, 195], [1, "mx.s1", 230, 195]],
      edges: [[0, 2, "mx.e02", 1], [2, 0, "mx.e20", 1], [0, 5, "mx.e05", 1], [5, 0, "mx.e20", 1], [0, 1, "mx.bump"], [2, 1, "mx.bump"], [1, 2, "mx.e12"]],
      start: { x: 80, y: 80, a: 0.3 }, span0: 4000,
      wall: (sim, x, y) => x < 14 || y < 14 || x > 406 || y > 286 || walls.some(([wx, wy, ww, wh]) => x > wx && x < wx + ww && y > wy && y < wy + wh),
      setup: () => { bump1 = bump2 = 0; bumps = 0; },
      onBump: (sim) => {
        bumps++;
        const now = sim.t, corner = bump2 && now - bump2 < 6000, again = bump1 && now - bump1 < 3000;
        bump2 = bump1; bump1 = now;
        if (corner) { sim.msg = t("mx.corner"); turnSpan = rnd(1000, 1400); bump1 = bump2 = 0; sim.next(1, 1000); }
        else { sim.msg = again ? t("mx.again") : t("mx.bumped"); dir = again ? -dir : (Math.random() < 0.5 ? 1 : -1); turnSpan = rnd(400, 900); sim.next(1, 600); }
        beep(400, 60);
      },
      tick: (sim) => {
        if (sim.st === 0) {
          sim.go(0, 1);
          if (sim.dt > sim.span) {
            if (Math.random() < 0.25) { sim.next(5, 1700); sim.msg = t("mx.look"); }          // curious: look around
            else { dir = Math.random() < 0.5 ? 1 : -1; sim.next(2, rnd(250, 700)); sim.msg = t("mx.bored"); }
          }
        } else if (sim.st === 5) { const d = sim.dt; sim.go(d < 300 ? -0.5 : d < 900 ? 0.5 : d < 1200 ? -0.5 : 0, 0); if (d > sim.span) { sim.next(0, rnd(3000, 8000)); sim.msg = t("mx.go"); } }
        else if (sim.st === 1) { sim.go(0, -1); if (sim.dt > sim.span) sim.next(2, turnSpan); }
        else { sim.go(dir, 0); if (sim.dt > sim.span) { sim.next(0, rnd(3000, 8000)); sim.msg = t("mx.go"); } }
      },
      draw: (g) => {
        g.fillStyle = "#8d6e63";
        walls.forEach(([x, y, w, hh]) => g.fillRect(x, y, w, hh));
        g.strokeStyle = "#8d6e63"; g.lineWidth = 6; g.strokeRect(3, 3, 414, 294);
        g.fillStyle = "#555"; g.font = "bold 12px system-ui"; g.fillText(t("mx.bumps") + ": " + bumps, 290, 284);
      },
    });
  };

  // ============================================================ Moth
  W.m_moth = (root) => {
    let lamp = { x: 330, y: 70, on: true }, lastSeen = 0, light = { ok: false, x: 0, wide: 0 };
    arena(root, {
      key: "mo2", states: [[0, "mo2.s0", 150, 30], [1, "mo2.s1", 50, 120], [2, "mo2.s2", 250, 120], [3, "mo2.s3", 80, 210], [4, "mo2.s4", 220, 210]],
      edges: [[0, 1, "mo2.side"], [1, 0, ""], [0, 2, "mo2.ahead"], [2, 0, ""], [0, 3, "mo2.none"], [3, 0, ""], [0, 4, "mo2.big"], [4, 0, "mo2.e40"]],
      start: { x: 90, y: 230, a: -0.45 },
      pointer: (sim, x, y, down) => { if (down) { lamp.x = x; lamp.y = y; } },
      controls: (ctrl) => toggle(ctrl, (on) => (on ? "💡 " + t("mo2.lampOn") : "🌑 " + t("mo2.lampOff")), true, (v) => (lamp.on = v)),
      // the camera: where is the brightest spot? (demo_logic.h bright_spot)
      sense: null,
      tick: (sim) => {
        const r = sim.robot, d = Math.hypot(lamp.x - r.x, lamp.y - r.y);
        light = lamp.on && sim.inView(lamp.x, lamp.y) ? { ok: true, x: sim.bearing(lamp.x, lamp.y) / (FOV / 2), wide: Math.min(1, 2 * Math.atan(18 / Math.max(1, d)) / FOV) } : { ok: false };
        if (sim.st === 0) {
          sim.go(0, 0);
          if (sim.dt < 300) return;                       // wait for a picture taken after the stop
          if (!light.ok) { sim.msg = t("mo2.where"); sim.next(3, 450); return; }
          if (light.wide > 0.5 && Math.abs(light.x) < 0.35) { sim.msg = t("mo2.found"); beep(1047, 120); sim.next(4, 3000); }
          else if (Math.abs(light.x) > 0.15) { lastSeen = light.x > 0 ? 1 : -1; sim.msg = t("mo2.msgSide", light.x.toFixed(2), Math.round(80 + Math.abs(light.x) * 280)); sim.next(1, 80 + Math.abs(light.x) * 280); }
          else { sim.msg = t("mo2.msgAhead", light.x.toFixed(2)); sim.next(2, 500); }
        } else if (sim.st === 1) { sim.go(0.6 * lastSeen, 0); if (sim.dt > sim.span) sim.next(0, 0); }
        else if (sim.st === 2) { sim.go(0, 0.7); if (sim.dt > sim.span) sim.next(0, 0); }
        else if (sim.st === 3) { sim.go(0.55 * (lastSeen || 1), 0); if (sim.dt > sim.span) sim.next(0, 0); }
        else { sim.go(sim.dt < 1200 ? (Math.floor(sim.dt / 150) % 2 ? 0.6 : -0.6) : 0, 0); if (sim.dt > sim.span) sim.next(0, 0); }   // a happy wiggle
      },
      draw: (g, sim) => {
        if (lamp.on) { const gr = g.createRadialGradient(lamp.x, lamp.y, 2, lamp.x, lamp.y, 90); gr.addColorStop(0, "rgba(255,235,59,0.9)"); gr.addColorStop(1, "rgba(255,235,59,0)"); g.fillStyle = gr; g.beginPath(); g.arc(lamp.x, lamp.y, 90, 0, 7); g.fill(); }
        g.font = "26px system-ui"; g.textAlign = "center"; g.fillText(lamp.on ? "💡" : "🔌", lamp.x, lamp.y + 9); g.textAlign = "left";
        // what the camera "sees": the brightness of each column
        g.fillStyle = "#263238"; g.fillRect(8, 8, 128, 30);
        if (light.ok) {
          const cx = 8 + (light.x + 1) / 2 * 128, w = Math.max(3, light.wide * 128);
          g.fillStyle = "#ffeb3b"; g.fillRect(cx - w / 2, 10, w, 26);
        }
        g.fillStyle = "#fff"; g.font = "9px ui-monospace,monospace"; g.fillText(light.ok ? `x=${light.x.toFixed(2)} wide=${light.wide.toFixed(2)}` : t("mo2.nolight"), 10, 48);
      },
    });
  };

  // ============================================================ Follow
  W.m_follow = (root) => {
    let hand = { x: 300, y: 90, px: 300, py: 90, user: -9999, auto: true, ph: 0 }, side = 0, votes = 0, track = null, lastPic = 0, dir = 1;
    arena(root, {
      key: "fo", states: [[0, "fo.s0", 150, 40], [1, "fo.s1", 60, 190], [2, "fo.s2", 240, 190]],
      edges: [[0, 1, "fo.side"], [1, 0, "fo.reset"], [0, 2, "fo.ahead"], [2, 0, "fo.reset"]],
      start: { x: 210, y: 240, a: -Math.PI / 2 },
      pointer: (sim, x, y) => { hand.x = x; hand.y = y; hand.user = sim.t; },
      controls: (ctrl) => toggle(ctrl, (on) => "👋 " + (on ? t("fo.autoOn") : t("fo.autoOff")), true, (v) => (hand.auto = v)),
      world: (sim, dt) => {
        // the mouse (or a finger) moves the hand; left alone for 2 s, the hand waves by itself
        if (hand.auto && sim.t - hand.user > 2000) { hand.ph += dt; hand.x = 210 + Math.sin(hand.ph * 0.35) * 170; hand.y = 70 + Math.sin(hand.ph * 2.5) * 12; }
      },
      tick: (sim) => {
        // a picture every 300 ms; motion only counts while the robot stands still
        if (sim.t - lastPic >= 300) {
          lastPic = sim.t;
          const moved = Math.hypot(hand.x - hand.px, hand.y - hand.py);
          hand.px = hand.x; hand.py = hand.y;
          const still = Math.abs(sim.robot.cl) + Math.abs(sim.robot.cr) < 0.01;
          track = still && moved > 4 && sim.inView(hand.x, hand.y) ? { x: clamp(sim.bearing(hand.x, hand.y) / (FOV / 2), -1, 1), s: Math.min(1, moved / 40), new: true } : null;
        }
        if (sim.st === 0) {
          sim.go(0, 0);
          if (sim.dt < 700) { votes = 0; return; }
          if (!track || !track.new) return;
          track.new = false;
          const s = track.x > 0.25 ? 1 : track.x < -0.25 ? -1 : 0;
          votes = s === side ? votes + 1 : 1;
          side = s;
          sim.msg = t("fo.vote", votes, s > 0 ? "→" : s < 0 ? "←" : "↑");
          if (votes < 2) return;
          votes = 0;
          if (s !== 0) { dir = s; sim.next(1, 120 + Math.abs(track.x) * 300); }
          else if (track.s > 0.04) sim.next(2, 350);
        } else if (sim.st === 1) { sim.go(0.7 * dir, 0); if (sim.dt > sim.span) { track = null; sim.msg = t("fo.reset"); sim.next(0, 0); } }
        else { sim.go(0, 0.7); if (sim.dt > sim.span) { track = null; sim.msg = t("fo.reset"); sim.next(0, 0); } }
      },
      draw: (g, sim) => {
        g.font = "28px system-ui"; g.textAlign = "center"; g.fillText("✋", hand.x, hand.y + 10); g.textAlign = "left";
        // the motion grid, one row of it: which columns changed in the last picture
        for (let i = 0; i < 32; i++) {
          const on = track && Math.abs((track.x + 1) / 2 * 31 - i) < 2.5;
          g.fillStyle = on ? RED : "#455a64"; g.fillRect(8 + i * 5, 8, 4, 14);
        }
        g.fillStyle = "#555"; g.font = "9px ui-monospace,monospace"; g.fillText(t("fo.grid"), 8, 32);
      },
    });
  };

  // ============================================================ Sumo
  W.m_sumo = (root) => {
    const C = { x: 210, y: 150, r: 135 };
    let opp = { x: 210, y: 70, a: Math.PI / 2, mv: 0, px: 210, py: 70, drag: false, wait: 0 }, track = null, lastPic = 0, dir = 1, wins = 0, pushes = 0, over = false;
    const sim = arena(root, {
      key: "su", states: [[0, "su.s0", 60, 30], [1, "su.s1", 160, 30], [4, "su.s4", 250, 110], [5, "su.s5", 250, 200], [3, "su.s3", 110, 200], [2, "su.s2", 60, 110]],
      edges: [[0, 1, "su.e01"], [1, 4, ""], [4, 5, "su.seen"], [5, 3, ""], [4, 3, "su.nothing"], [3, 1, ""], [1, 2, "su.touch"], [3, 2, "su.touch"], [2, 1, "su.free"]],
      start: { x: 210, y: 230, a: -Math.PI / 2 }, span0: 0,
      wall: (s, x, y) => false,
      bumpAt: (s, fx, fy) => Math.hypot(fx - opp.x, fy - opp.y) < 16,
      pointer: (s, x, y, down) => { if (down) { opp.x = x; opp.y = y; opp.drag = true; } },
      setup: (s) => { opp = { x: 210, y: 70, a: Math.PI / 2, mv: 0, px: 210, py: 70, wait: 0 }; pushes = 0; over = false; },
      world: (s, dt) => {
        // the opponent wanders: drives a bit, stops, turns
        opp.wait -= dt;
        if (!opp.drag && opp.wait <= 0) { opp.mv = Math.random() < 0.5 ? 0 : 30; opp.a += rnd(-1.5, 1.5); opp.wait = rnd(0.8, 2.2); }
        opp.drag = false;
        opp.x += Math.cos(opp.a) * opp.mv * dt; opp.y += Math.sin(opp.a) * opp.mv * dt;
        // pushed while touching
        const r = s.robot, d = Math.hypot(opp.x - r.x, opp.y - r.y);
        if (d < 30) { const k = (30 - d); opp.x += (opp.x - r.x) / d * k; opp.y += (opp.y - r.y) / d * k; }
        if (Math.hypot(opp.x - C.x, opp.y - C.y) > C.r) { wins++; beep(1568, 200); s.msg = t("su.win"); opp.x = C.x + rnd(-40, 40); opp.y = C.y - 60; }
        if (Math.hypot(r.x - C.x, r.y - C.y) > C.r) { s.msg = t("su.out"); r.x = C.x; r.y = C.y + 60; }
      },
      tick: (s) => {
        if (s.t - lastPic >= 300) {
          lastPic = s.t;
          const moved = Math.hypot(opp.x - opp.px, opp.y - opp.py); opp.px = opp.x; opp.py = opp.y;
          track = moved > 3 && s.inView(opp.x, opp.y) ? { x: clamp(s.bearing(opp.x, opp.y) / (FOV / 2), -1, 1), at: s.t } : null;
        }
        if (over) { s.go(Math.floor(s.t / 250) % 2 ? 0.7 : -0.7, 0); return; }                     // the victory dance
        if (s.t > 63000) { over = true; s.msg = t("su.over", pushes); beep(1568, 300); return; }    // 3 s countdown + 60 s round
        const bumped = s.bumped && s.st !== 2;
        if (bumped) pushes++;
        if (s.st === 0) { s.go(0, 0); s.msg = t("su.count", Math.max(0, 3 - Math.floor(s.dt / 1000))); if (s.dt > 3000) s.next(1, rnd(800, 1600)); }
        else if (s.st === 1) { s.go(0.55 * dir, 0); if (bumped) s.next(2, 800); else if (s.dt > s.span) s.next(4, 700); }
        else if (s.st === 4) {
          s.go(0, 0);
          if (bumped) s.next(2, 800);
          else if (track && track.at > s.t0 + 300) { s.msg = t("su.target"); if (Math.abs(track.x) > 0.2) { dir = track.x > 0 ? 1 : -1; s.next(5, 80 + Math.abs(track.x) * 260); } else s.next(3, rnd(800, 1200)); }
          else if (s.dt > s.span) { s.msg = t("su.dash"); s.next(3, rnd(300, 700)); }
        } else if (s.st === 5) { s.go(0.7 * dir, 0); if (bumped) s.next(2, 800); else if (s.dt > s.span) s.next(3, rnd(800, 1200)); }
        else if (s.st === 3) { s.go(0, 0.8); if (bumped) s.next(2, 800); else if (s.dt > s.span) { dir = Math.random() < 0.5 ? 1 : -1; s.next(1, rnd(800, 1800)); } }
        else { s.go(0, 1); s.msg = t("su.push"); if (Math.hypot(opp.x - s.robot.x, opp.y - s.robot.y) < 32) s.t0 = s.t; if (s.dt > s.span) s.next(1, rnd(600, 1200)); }
      },
      draw: (g, s) => {
        g.fillStyle = "#efebe9"; g.beginPath(); g.arc(C.x, C.y, C.r, 0, 7); g.fill();
        g.strokeStyle = "#5d4037"; g.lineWidth = 5; g.stroke();
        g.save(); g.translate(opp.x, opp.y); g.rotate(opp.a);
        g.fillStyle = "#e65100"; g.fillRect(-13, -11, 26, 22); g.fillStyle = "#263238"; g.fillRect(-8, -15, 16, 4); g.fillRect(-8, 11, 16, 4);
        g.restore();
        g.fillStyle = "#263238"; g.fillRect(6, 6, 150, 34); g.fillStyle = "#fff"; g.font = "bold 13px ui-monospace,monospace";
        g.fillText(over ? "SUMO over: " + pushes : s.st === 0 ? "SUMO in " + Math.max(1, 3 - Math.floor(s.dt / 1000)) : `SUMO ${Math.max(0, Math.ceil((63000 - s.t) / 1000))} s  ${pushes}×`, 12, 28);
        g.fillStyle = "#555"; g.font = "bold 12px system-ui"; g.fillText("🏆 " + wins, 380, 290);
      },
    });
  };

  // ============================================================ Line follower
  W.m_line = (root) => {
    // the tape: a bean-shaped loop
    const PATH = [];
    for (let i = 0; i < 240; i++) {
      const a = i / 240 * 2 * Math.PI;
      PATH.push([210 + Math.cos(a) * 160, 150 + Math.sin(a) * 95 - Math.sin(2 * a) * 28 * Math.cos(a)]);
    }
    let pd = true, gap = false, prevX = 0, steer = 0, seen = -9999, lastPic = 0, dir = 1, line = null, hist = [], onStrip = false, lastFinish = -9999, lapStart = 0, laps = 0, bestLap = 0, lapMsg = "", lapMsgT = -9999;
    const FIN = 180;     // the finish strip: across the tape at point 180
    const inGap = (i) => gap && i > 30 && i < 42;
    arena(root, {
      key: "li", h: 345, states: [[0, "li.s0", 150, 40], [1, "li.s1", 60, 180], [2, "li.s2", 240, 180]],
      edges: [[0, 1, "li.e01"], [1, 0, "li.e10"], [1, 2, "li.e12"], [2, 0, "li.e20"]],
      start: { x: 370, y: 150, a: Math.PI / 2 },
      controls: (ctrl) => {
        toggle(ctrl, (on) => (on ? "🧠 PD (0.8·x + 0.5·Δx)" : "😵 P (0.8·x)"), true, (v) => (pd = v));
        toggle(ctrl, (on) => (on ? "✂️ " + t("li.gapOn") : "✂️ " + t("li.gapOff")), false, (v) => (gap = v));
      },
      setup: () => { hist = []; seen = -9999; lapStart = 0; laps = 0; bestLap = 0; lapMsg = ""; },
      tick: (s) => {
        // a picture every 120 ms: is there tape in the floor just ahead? (lab::line_find)
        if (s.t - lastPic >= 120) {
          lastPic = s.t;
          const r = s.robot, ca = Math.cos(r.a), sa = Math.sin(r.a);
          let best = null;
          PATH.forEach(([px, py], i) => {
            if (inGap(i)) return;
            const fx = (px - r.x) * ca + (py - r.y) * sa, lx = -(px - r.x) * sa + (py - r.y) * ca;
            if (fx > 25 && fx < 55 && Math.abs(lx) < 45 && (!best || Math.abs(fx - 40) < Math.abs(best.f - 40))) best = { f: fx, x: lx / 45 };
          });
          line = best ? { x: clamp(best.x, -1, 1), t: s.t } : null;
          // the finish strip: a wide band of tape across the bottom of the picture (lab::finish_line)
          const [sx, sy] = PATH[FIN], ff = (sx - r.x) * ca + (sy - r.y) * sa, fl = -(sx - r.x) * sa + (sy - r.y) * ca;
          onStrip = ff > 20 && ff < 50 && Math.abs(fl) < 40;
          if (onStrip) {
            if (s.t - lastFinish > 2500) {
              if (!lapStart) { lapMsg = "GO!"; }
              else { const lap = (s.t - lapStart) / 1000; laps++; bestLap = bestLap ? Math.min(bestLap, lap) : lap; lapMsg = `Lap ${laps}: ${lap.toFixed(1)} s (best ${bestLap.toFixed(1)})`; }
              lapStart = s.t; lapMsgT = s.t; beep(1319, 120);
            }
            lastFinish = s.t;
          }
          if (line) {
            const d = s.t - seen < 500 ? line.x - prevX : 0;
            steer = clamp(0.8 * line.x + (pd ? 0.5 * d : 0), -1, 1);
            prevX = line.x; seen = s.t; dir = line.x > 0 ? 1 : -1;
          }
          hist.push(line ? line.x : null); if (hist.length > 100) hist.shift();
        }
        if (onStrip) { s.st = 0; s.go(0, 0.4); s.msg = t("li.strip"); }
        else if (line && s.t - line.t < 500) { s.st = 0; s.go(steer, 0.45 * (1 - 0.5 * Math.abs(line.x))); s.msg = t("li.msg", line.x.toFixed(2), steer.toFixed(2)); }
        else if (s.t - seen < 350) { s.st = 1; s.go(0, 0.3); s.msg = t("li.gapMsg"); }
        else { s.st = 2; s.go(0.4 * dir, 0); s.msg = t("li.lost"); }
      },
      draw: (g, s) => {
        g.strokeStyle = "#212121"; g.lineWidth = 9; g.lineCap = "round";
        g.beginPath();
        PATH.forEach(([x, y], i) => { if (inGap(i)) { g.stroke(); g.beginPath(); return; } if (i === 0 || inGap(i - 1)) g.moveTo(x, y); else g.lineTo(x, y); });
        g.lineTo(PATH[0][0], PATH[0][1]); g.stroke();
        // the finish strip
        { const [x, y] = PATH[FIN], [x2, y2] = PATH[FIN + 1], a = Math.atan2(y2 - y, x2 - x); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = "#fff"; g.strokeStyle = "#212121"; g.lineWidth = 2; for (let i = -3; i < 3; i++) { g.fillStyle = i % 2 ? "#212121" : "#fafafa"; g.fillRect(-6, i * 6, 12, 6); } g.restore(); }
        if (lapMsg && s.t - lapMsgT < 3000) { g.fillStyle = "#263238"; g.fillRect(6, 6, 200, 26); g.fillStyle = "#fff"; g.font = "bold 13px ui-monospace,monospace"; g.fillText(lapMsg, 12, 24); }
        // the camera's floor window
        const r = s.robot;
        g.save(); g.translate(r.x, r.y); g.rotate(r.a);
        g.strokeStyle = "rgba(21,101,192,0.7)"; g.lineWidth = 1.5; g.strokeRect(25, -45, 30, 90);
        g.restore();
        // x over time: the zig-zag
        g.fillStyle = "#fff"; g.fillRect(0, 300, 420, 45);
        g.strokeStyle = "#cfd8dc"; g.lineWidth = 1; g.beginPath(); g.moveTo(80, 322); g.lineTo(415, 322); g.stroke();
        g.strokeStyle = RED; g.lineWidth = 1.5; g.beginPath();
        hist.forEach((v, i) => { if (v === null) return; const x = 80 + i * 3.35, y = 322 - v * 19; if (i && hist[i - 1] !== null) g.lineTo(x, y); else g.moveTo(x, y); });
        g.stroke();
        g.fillStyle = "#555"; g.font = "10px system-ui"; g.fillText(t("li.graph"), 6, 326);
      },
    });
  };

  // ============================================================ the camera as a sensor (shared idea)
  W.m_camera = (root) => {
    const { stage, ctrl, say } = frame(root, "cs");
    const Wd = 64, Hd = 32, S = 4;
    const mk = (lab) => { const d = h("div", { style: "text-align:center;font:600 12px system-ui" }, stage); const c = h("canvas", { width: Wd * S, height: Hd * S, style: "border-radius:8px;border:1px solid #333;background:#000;touch-action:none;image-rendering:pixelated" }, d); h("div", {}, d, lab); return c; };
    const cPic = mk(t("cs.pic")), cCol = mk(t("cs.col")), cGrid = mk(t("cs.grid"));
    let lampX = 0.7, hand = null, prev = null, light = 0;
    const scene = (lx, hd) => {
      const p = new Float32Array(Wd * Hd);
      for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) {
        let v = 70 + y * 1.5;
        if (y > 22) v = 60;
        const d = Math.hypot(x - lx * Wd, (y - 9) * 1.3); v += Math.max(0, 180 - d * 14);
        if (hd && Math.hypot(x - hd[0], y - hd[1]) < 5) v = 35;
        p[y * Wd + x] = Math.min(255, v);
      }
      return p;
    };
    const put = (c, f) => { const g = c.getContext("2d"); for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) { g.fillStyle = f(x, y); g.fillRect(x * S, y * S, S, S); } };
    cPic.addEventListener("pointermove", (e) => { const r = cPic.getBoundingClientRect(); hand = [(e.clientX - r.left) / r.width * Wd, (e.clientY - r.top) / r.height * Hd]; });
    cPic.addEventListener("pointerleave", () => (hand = null));
    slider(ctrl, "💡 " + t("cs.lamp"), 0, 100, 1, 70, (v) => { lampX = v / 100; return v + " %"; });
    let acc = 0;
    animate(root, (dt) => {
      acc += dt;
      if (acc < 0.15) return;
      acc = 0;
      const p = scene(lampX, hand);
      put(cPic, (x, y) => { const v = p[y * Wd + x] | 0; return `rgb(${v},${v},${v})`; });
      // bright spot: each column's brightest pixel, as in demo.h
      const col = [], mean = p.reduce((a, b) => a + b, 0) / p.length;
      for (let x = 0; x < Wd; x++) { let m = 0; for (let y = 0; y < Hd; y++) m = Math.max(m, p[y * Wd + x]); col.push(m); }
      const mx = Math.max(...col), ok = mx - mean >= 40, thr = mx - 25;
      let sum = 0, ws = 0, n = 0;
      col.forEach((v, i) => { if (v >= thr) { const w = v - thr + 1; sum += w * i; ws += w; n++; } });
      const bx = ok ? (sum / ws) / (Wd - 1) * 2 - 1 : 0;
      put(cCol, (x, y) => { const hgt = (col[x] / 255) * Hd; return Hd - y <= hgt ? (ok && col[x] >= thr ? "#ffeb3b" : "#607d8b") : "#111"; });
      // motion grid: blocks of 2 × 2 here (4 × 4 on the robot), changed by more than 18
      let changed = 0;
      put(cGrid, (x, y) => {
        const gx = x >> 1, gy = y >> 1;
        let a = 0, b = 0;
        for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { a += p[(gy * 2 + j) * Wd + gx * 2 + i]; if (prev) b += prev[(gy * 2 + j) * Wd + gx * 2 + i]; }
        const ch = prev && Math.abs(a - b) / 4 > 18;
        if (ch && !(x & 1) && !(y & 1)) changed++;
        const v = a / 4 | 0;
        return ch ? "#e53935" : `rgb(${v >> 1},${v >> 1},${v >> 1})`;
      });
      prev = p;
      light = 100 - mean / 2.55;
      say.innerHTML = t("cs.say", ok ? bx.toFixed(2) : "—", ok ? (n / Wd).toFixed(2) : "—", Math.round(changed / 512 * 100));
    });
  };

  // ============================================================ Guard dog: the motion grid and the two-pictures rule
  W.m_guard = (root) => {
    const { stage, ctrl, say } = frame(root, "gd");
    const GW = 32, GH = 16, S = 11;
    const cv = h("canvas", { width: GW * S, height: GH * S, style: "border-radius:8px;border:1px solid #333;background:#000;touch-action:none;cursor:crosshair" }, stage);
    const g = cv.getContext("2d");
    const side = h("div", { style: "min-width:200px;font:600 14px system-ui;display:flex;flex-direction:column;gap:6px" }, stage);
    const pctT = h("div", { style: "font-size:30px;font-weight:800" }, side, "0 %");
    const bar = h("div", { style: "height:14px;background:#eceff1;border-radius:7px;overflow:hidden;width:200px;position:relative" }, side);
    const fill = h("div", { style: "height:100%;width:0;background:#43a047" }, bar);
    const thrL = h("div", { style: "position:absolute;top:0;bottom:0;width:3px;background:#c62828" }, bar);
    const hitsT = h("div", {}, side, "");
    const alarmT = h("div", { style: "font-size:34px;min-height:40px" }, side, "");
    const photo = h("canvas", { width: GW * 3, height: GH * 3, style: "border:1px solid #333;border-radius:4px;display:none;image-rendering:pixelated" }, side);
    let sound = "bark", lastGrowl = -9999, growlT = -9999, tnow = 0;
    let thr = 15, need2 = true, flick = false, hand = null, autoWalk = true, walkX = -4, prev = null, hits = 0, armed = 5, rest = 0, alarms = 0, falseAl = 0, lastFlick = false, acc = 0;
    slider(ctrl, "🎚 Guard threshold", 3, 60, 1, thr, (v) => { thr = v; thrL.style.left = (v / 100 * 200) + "px"; return v + " %"; });
    toggle(ctrl, (on) => (on ? "✌️ " + t("gd.two") : "☝️ " + t("gd.one")), true, (v) => (need2 = v));
    toggle(ctrl, (on) => "🚶 " + (on ? t("gd.walkOn") : t("gd.walkOff")), true, (v) => (autoWalk = v));
    select(ctrl, "🔊 Guard sound", [["bark", "Bark 🐶"], ["siren", "Siren 🚨"], ["both", "Both"]], "bark", (v) => (sound = v));
    button(ctrl, "💡⚡ " + t("gd.flicker"), () => (flick = true), "warn");
    button(ctrl, "🔄 " + t("gd.arm"), () => { armed = 5; rest = 0; hits = 0; alarms = 0; falseAl = 0; }, "off");
    cv.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); hand = [(e.clientX - r.left) / r.width * GW, (e.clientY - r.top) / r.height * GH]; });
    cv.addEventListener("pointerleave", () => (hand = null));
    const scene = (who, bright) => {
      const p = new Float32Array(GW * GH);
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
        let v = 90 + y * 4;
        if (x > 20 && x < 27 && y > 6) v = 50;                      // a cupboard
        if (y > 12) v = 70;                                          // the floor
        if (who && Math.abs(x - who[0]) < 3 && y > who[1] - 7 && y < who[1] + 7) v = 30;     // somebody
        p[y * GW + x] = v + bright + (Math.random() - 0.5) * 12;     // camera noise
      }
      return p;
    };
    animate(root, (dt) => {
      tnow += dt * 1000;
      if (autoWalk) { walkX += dt * 12; if (walkX > GW + 30) walkX = -8; }   // walks by, then a quiet moment
      acc += dt;
      if (armed > 0) armed -= dt;
      if (rest > 0) rest -= dt;
      if (acc < 0.3) return;                                         // a picture every 300 ms
      acc = 0;
      const who = hand || (autoWalk ? [walkX, 9] : null);
      const p = scene(who, flick ? 45 : 0);
      lastFlick = flick; flick = false;
      let changed = 0;
      const ch = new Uint8Array(GW * GH);
      if (prev) for (let i = 0; i < p.length; i++) if (Math.abs(p[i] - prev[i]) > 18) { ch[i] = 1; changed++; }
      prev = p;
      const pct = changed / (GW * GH) * 100;
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
        const v = clamp(p[y * GW + x], 0, 255) | 0;
        g.fillStyle = ch[y * GW + x] ? "#e53935" : `rgb(${v},${v},${v})`;
        g.fillRect(x * S, y * S, S - 1, S - 1);
      }
      if (armed <= 0 && rest <= 0) {
        hits = pct > thr ? hits + 1 : 0;
        if (hits >= (need2 ? 2 : 1)) {
          hits = 0; rest = 8; alarms++;
          if (lastFlick && !who) falseAl++;
          play(sound === "bark" ? BARK(5) : sound === "siren" ? SIREN() : BOTH());
          // the intruder's photo: the next picture, black and white like the photo booth
          const pg = photo.getContext("2d");
          pg.imageSmoothingEnabled = false;
          pg.drawImage(cv, 0, 0, photo.width, photo.height);
          const im = pg.getImageData(0, 0, photo.width, photo.height);
          for (let i = 0; i < im.data.length; i += 4) { const v = im.data[i] > 80 ? 255 : 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; }
          pg.putImageData(im, 0, 0);
          photo.style.display = "";
        } else if (hits === 1 && pct > thr * 0.5 && tnow - lastGrowl > 4000) {
          lastGrowl = growlT = tnow; play(GROWL());      // something small moved: a warning growl
        } else if (hits === 0 && pct > thr * 0.5 && tnow - lastGrowl > 4000) {
          lastGrowl = growlT = tnow; play(GROWL());
        }
      }
      pctT.textContent = pct.toFixed(0) + " %";
      fill.style.width = Math.min(100, pct) + "%";
      fill.style.background = pct > thr ? "#e53935" : "#43a047";
      thrL.style.left = (thr / 100 * 200) + "px";
      hitsT.textContent = t("gd.hits", hits, need2 ? 2 : 1) + " · 🚨 " + alarms + (falseAl ? " (" + t("gd.false", falseAl) + ")" : "");
      if (rest <= 3) photo.style.display = "none";
      alarmT.textContent = armed > 0 ? "⏳ " + Math.ceil(armed) + " s" : rest > 3 ? "📸 CAUGHT YOU!" : rest > 0 ? (Math.floor(rest * 3) % 2 ? "🚨" : "🔵") : tnow - growlT < 800 ? "😠 grrr" : "🐕";
      say.innerHTML = armed > 0 ? t("gd.arming") : rest > 0 ? t("gd.alarm") : tnow - growlT < 1500 ? t("gd.growl") : pct > thr ? t("gd.over", hits) : t("gd.calm");
    });
  };

  // ============================================================ bark, siren, growl: frequency over time
  W.m_sound = (root) => {
    const { stage, ctrl, say } = frame(root, "sd");
    const s = h("svg", { viewBox: "0 0 700 260", width: 700 }, stage);
    const X0 = 50, X1 = 690, TMAX = 2600, fy = (f) => 230 - (f - 300) / 1700 * 200, tx = (ms) => X0 + (X1 - X0) * ms / TMAX;
    [400, 800, 1200, 1600, 2000].forEach((f) => { h("line", { x1: X0, x2: X1, y1: fy(f), y2: fy(f), stroke: "#eceff1" }, s); h("text", { x: X0 - 6, y: fy(f) + 4, "text-anchor": "end", "font-size": 10, fill: "#55636f" }, s, f + " Hz"); });
    for (let ms = 0; ms <= TMAX; ms += 500) h("text", { x: tx(ms), y: 252, "text-anchor": "middle", "font-size": 10, fill: "#55636f" }, s, ms + " ms");
    const path = h("path", { stroke: "#e65100", "stroke-width": 3, fill: "none" }, s);
    const head = h("line", { y1: 20, y2: 235, stroke: RED, "stroke-width": 2 }, s);
    const SETS = { bark: [BARK(5), "#e65100"], siren: [SIREN(), BLUE], both: [BOTH(), PURPLE], growl: [GROWL(), "#6d4c41"] };
    let cur = "bark", t0 = -1;
    const draw = () => {
      let d = "", ms = 0;
      let on = false;
      SETS[cur][0].forEach(([f, len]) => { if (f) d += `${on ? "L" : "M"}${tx(ms)} ${fy(f)}L${tx(ms + len)} ${fy(f)}`; on = !!f; ms += len; });
      attr(path, { d, stroke: SETS[cur][1] });
      say.innerHTML = t("sd." + cur);
    };
    [["bark", "🐶 Bark"], ["siren", "🚨 Siren"], ["both", "🐶🚨 Both"], ["growl", "😠 Growl"]].forEach(([k, n]) =>
      button(ctrl, n, () => { cur = k; draw(); play(SETS[k][0]); t0 = performance.now(); }, k === "growl" ? "off" : ""));
    draw();
    animate(root, () => {
      const ms = t0 < 0 ? -1 : performance.now() - t0;
      attr(head, { x1: tx(Math.max(0, ms)), x2: tx(Math.max(0, ms)), opacity: ms >= 0 && ms < TMAX ? 1 : 0 });
    });
  };

  // ============================================================ Turtle: how long does a step last?
  W.m_turtle = (root) => {
    const { stage, ctrl, say } = frame(root, "tt");
    const out = h("div", { class: "cpw-code", style: "min-width:300px;font-size:14px" }, stage);
    const s = h("svg", { viewBox: "0 0 360 90", width: 360 }, stage);
    const bars = [["#1565c0", "move"], ["#ff8f00", "ramp"], ["#90a4ae", "settle"]].map(([c]) => h("rect", { y: 30, height: 26, fill: c }, s));
    const lab = h("text", { x: 4, y: 80, "font-size": 11, fill: "#55636f" }, s, "");
    let op = "F", val = 30, cms = 20, degs = 180, slider_ = 60, sp = 0;
    select(ctrl, "🐢", [["F", "F (cm)"], ["R", "R (°)"], ["W", "W (ms)"]], op, (v) => { op = v; upd(); });
    const sv = slider(ctrl, "n", 5, 360, 5, val, (v) => { val = v; upd(); return v; });
    slider(ctrl, "cm/s", 5, 60, 1, cms, (v) => { cms = v; upd(); return v; });
    slider(ctrl, "°/s", 30, 600, 10, degs, (v) => { degs = v; upd(); return v; });
    slider(ctrl, "Speed", 20, 100, 5, slider_, (v) => { slider_ = v; upd(); return v + " %"; });
    select(ctrl, "SPEED", [[0, "—"], [30, "SPEED 30"], [100, "SPEED 100"]], 0, (v) => { sp = +v; upd(); });
    function upd() {
      const run = sp || slider_, stretch = Math.max(1, slider_) / Math.max(1, run), rampMs = 400 * run / 100 / 2;
      let move = 0, r = 0;
      if (op === "W") move = val;
      else { move = val / (op === "F" ? cms : degs) * 1000 * stretch; r = rampMs; }
      const total = move + r, sc = 330 / Math.max(total + 250, 1500);
      let x = 10;
      [move, r, 250].forEach((w, i) => { attr(bars[i], { x, width: w * sc }); x += w * sc; });
      lab.textContent = `0 ms … ${Math.round(total + 250)} ms`;
      out.textContent = op === "W" ? `W ${val}  →  ${val} ms  (+ 250 ms stop)`
        : `${op} ${val}  →  ${val} ÷ ${op === "F" ? cms + " cm/s" : degs + " °/s"} × 1000\n` +
          `× stretch ${stretch.toFixed(2)}  (Speed ${slider_} % ÷ run ${run} %)\n` +
          `+ ramp  400 ms × ${run} % ÷ 2 = ${Math.round(r)} ms\n` +
          `= ${Math.round(total)} ms driving, then 250 ms stop`;
      say.innerHTML = t("tt.say");
    }
    upd();
  };

  // ============================================================ Max power: the battery test
  W.m_maxpower = (root) => {
    const { stage, ctrl, say } = frame(root, "mp");
    const s = h("svg", { viewBox: "0 0 560 200", width: 560 }, stage);
    const arrows = ["⬆️", "⬅️", "➡️", "⬇️"];
    const robot = h("text", { x: 90, y: 110, "text-anchor": "middle", "font-size": 60 }, s, "🤖");
    const arr = h("text", { x: 90, y: 170, "text-anchor": "middle", "font-size": 30 }, s, "");
    h("rect", { x: 200, y: 40, width: 200, height: 80, rx: 12, fill: "#fff", stroke: "#37474f", "stroke-width": 4 }, s);
    h("rect", { x: 400, y: 65, width: 12, height: 30, rx: 3, fill: "#37474f" }, s);
    const bf = h("rect", { x: 206, y: 46, height: 68, rx: 8, fill: GREEN }, s);
    const mins = h("text", { x: 300, y: 90, "text-anchor": "middle", "font-size": 22, "font-weight": 800 }, s, "");
    const save = h("text", { x: 450, y: 90, "font-size": 26 }, s, "");
    const note = h("text", { x: 300, y: 160, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#455a64" }, s, "");
    let tmin = 0, run = false, dead = false, flash = 0, boot = 0, anim = 0;
    button(ctrl, "⚡ " + t("mp.start"), () => { tmin = 0; run = true; dead = false; boot = 0; });
    animate(root, (dt) => {
      if (run) {
        const before = Math.floor(tmin);
        tmin += dt * 20;                       // 1 s here = 20 minutes
        if (Math.floor(tmin) > before) flash = 0.3;
        if (tmin >= 170) { run = false; dead = true; boot = 2.5; }
      }
      flash = Math.max(0, flash - dt);
      anim += dt;
      if (boot > 0) boot -= dt;
      const lvl = Math.max(0, 1 - tmin / 170);
      attr(bf, { width: 188 * lvl, fill: lvl < 0.2 ? RED : lvl < 0.5 ? AMBER : GREEN });
      mins.textContent = `${Math.floor(tmin / 60)} h ${String(Math.floor(tmin % 60)).padStart(2, "0")}`;
      save.textContent = flash > 0 ? "💾" : "";
      arr.textContent = run ? arrows[Math.floor(anim * 1.5) % 4] : "";   // forward, left, right, back: 5 s each on the robot
      robot.textContent = dead ? "💤" : "🤖";
      note.textContent = dead && boot <= 0 ? t("mp.result", Math.floor(tmin / 60), String(Math.floor(tmin % 60)).padStart(2, "0")) : run ? t("mp.running") : "";
      say.innerHTML = dead ? t("mp.sayDead") : run ? t("mp.say") : t("mp.idle");
    });
  };
})();

// ---------------------------------------------------------------- start every widget on the page
(function () {
  const go = () => document.querySelectorAll(".cpw[data-w]").forEach((r) => {
    const f = CPW.W[r.dataset.w];
    if (!f) return;
    try { f(r); } catch (e) { console.error("widget " + r.dataset.w, e); }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
