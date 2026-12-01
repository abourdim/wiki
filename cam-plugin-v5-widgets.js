// cam-plugin-v5-widgets.js - interactive diagrams for the v5 hardware / software pages (generated)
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

    "lb.title": "💡 The LED bar: 16 bits, 16 LEDs", "lb.hint": "Try it: change the mode and the step time. Watch the 16-bit number.",
    "lb.say": "Each frame, the firmware computes a <b>16-bit number</b>: bit = 1 → LED on. Same maths as on the board (loops.yaml). Binary counter step: {0}",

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

    "lb.title": "💡 La barre de LED : 16 bits, 16 LED", "lb.hint": "Essaie : change le mode et le pas. Regarde le nombre de 16 bits.",
    "lb.say": "À chaque image, le firmware calcule un <b>nombre de 16 bits</b> : bit = 1 → LED allumée. Mêmes calculs que sur la carte (loops.yaml). Compteur binaire : {0}",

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

    "lb.title": "💡 شريط المصابيح: 16 بتًّا، 16 مصباحًا", "lb.hint": "جرّب: غيّر الوضع وزمن الخطوة. وراقب العدد ذا الـ16 بتًّا.",
    "lb.say": "في كل إطار يحسب البرنامج <b>عددًا من 16 بتًّا</b>: البتّ = 1 ← المصباح مضاء. الحساب نفسه الذي على اللوحة (loops.yaml). العدّاد الثنائي: {0}",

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
    const inputs = { fwd: "IA=PWM IB=0", back: "IA=0 IB=PWM", off: "IA=0 IB=0", brake: "IA=1 IB=1", short: "—" };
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
    const s = h("svg", { viewBox: "0 0 640 110", width: 640 }, stage);
    const leds = [];
    for (let i = 0; i < 16; i++) {
      const x = 30 + i * 37 + (i >= 8 ? 12 : 0);
      leds.push(h("circle", { cx: x, cy: 45, r: 14, stroke: "#555", "stroke-width": 1.5 }, s));
      h("text", { x, y: 82, "text-anchor": "middle", "font-size": 9, fill: "#55636f" }, s, i < 8 ? "Y" + (i + 1) : "G" + (i - 7));
    }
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
