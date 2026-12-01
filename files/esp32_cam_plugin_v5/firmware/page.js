// page.js - languages (English, Français, العربية) and tabs for the board's web page.
// make_web_js.py puts it before drive.js in web_page.js.
//
// Languages: the firmware keeps English names (the REST URLs use them). This file
// swaps the text on the screen only: every text that is a key of T below is shown
// in the chosen language, on the page (its shadow DOM too), in the Help, the hints,
// the Drive pad and the Camera studio. A new or renamed control: add a line to T.
// window.cpwL("text") translates in code; window.cpwL.en("texte") gives the English back
// (a long name: web_page.js also holds ESPHome's minified script).
//
// Tabs: one group of controls at a time (or All), the log folded behind a button.
// The choice of language and tab is kept in the browser (localStorage).
(function () {
  "use strict";
  // English key: [French, Arabic]
  const T = {
    // ---- groups
    "🚗 Drive": ["🚗 Conduite", "🚗 القيادة"], "🎮 Demos": ["🎮 Démos", "🎮 العروض"], "👀 Eyes": ["👀 Yeux", "👀 العيون"],
    "🐢 Turtle": ["🐢 Tortue", "🐢 السلحفاة"], "📡 Morse": ["📡 Morse", "📡 مورس"], "🕐 Clock": ["🕐 Horloge", "🕐 الساعة"],
    "🧪 Lab": ["🧪 Labo", "🧪 المختبر"], "🌈 Lights": ["🌈 Lumières", "🌈 الأضواء"], "💡 LED bar": ["💡 Anneaux de LED", "💡 حلقات المصابيح"],
    "🧰 Test": ["🧰 Test", "🧰 الاختبار"], "📷 Camera": ["📷 Caméra", "📷 الكاميرا"], "⚙️ Settings": ["⚙️ Réglages", "⚙️ الإعدادات"],
    "❤️ Health": ["❤️ Santé", "❤️ الصحة"], "🔦 Single LEDs (bar mode Manual)": ["🔦 LED une par une (mode Manuel)", "🔦 المصابيح واحدًا واحدًا (الوضع اليدوي)"],
    // ---- controls
    "Forward": ["Avancer", "إلى الأمام"], "Back": ["Reculer", "إلى الخلف"], "Left": ["Gauche", "يسار"], "Right": ["Droite", "يمين"],
    "Stop": ["Stop", "توقف"], "Dance": ["Danse", "رقصة"], "Speed": ["Vitesse", "السرعة"], "Speed preset": ["Vitesse rapide", "اختيار السرعة"],
    "Switch = bumper stop": ["Bouton = pare-chocs", "الزر = مصد توقف"], "Drive X": ["Conduite X", "القيادة X"], "Drive Y": ["Conduite Y", "القيادة Y"],
    "Drive timeout": ["Délai de sécurité", "مهلة الأمان"],
    "Demo mode": ["Mode démo", "وضع العرض"], "Start in": ["Démarrer en", "البدء في"], "Line follower: white line": ["Suiveur : ligne blanche", "متتبع الخط: خط أبيض"],
    "Guard threshold": ["Seuil du chien de garde", "حساسية كلب الحراسة"], "Guard sound": ["Son du chien de garde", "صوت كلب الحراسة"],
    "Guard alarms": ["Alarmes du chien", "إنذارات الكلب"], "Photo booth": ["Photomaton", "كشك الصور"], "Photos taken": ["Photos prises", "الصور الملتقطة"],
    "OLED eyes": ["Yeux OLED", "عيون الشاشة"], "Eyes mood": ["Humeur des yeux", "مزاج العيون"], "Eyes follow motion": ["Les yeux suivent", "العيون تتبع الحركة"],
    "Eyes mirror": ["Yeux en miroir", "عيون معكوسة"], "Peekaboo": ["Coucou-caché", "الغميضة"],
    "Turtle program": ["Programme Tortue", "برنامج السلحفاة"], "Turtle example": ["Exemple Tortue", "مثال للسلحفاة"],
    "Turtle: run": ["Tortue : lancer", "السلحفاة: تشغيل"], "Turtle: stop": ["Tortue : arrêter", "السلحفاة: إيقاف"],
    "Turtle cm per second": ["Tortue cm par seconde", "السلحفاة سم في الثانية"], "Turtle degrees per second": ["Tortue degrés par seconde", "السلحفاة درجة في الثانية"],
    "Turtle status": ["État de la Tortue", "حالة السلحفاة"],
    "Morse key (switch)": ["Manipulateur Morse (bouton)", "مفتاح مورس (الزر)"], "Morse text to send": ["Texte Morse à envoyer", "نص مورس للإرسال"],
    "Morse: send": ["Morse : envoyer", "مورس: إرسال"], "Morse: clear": ["Morse : effacer", "مورس: مسح"], "Morse speed": ["Vitesse Morse", "سرعة مورس"],
    "Morse received": ["Morse reçu", "مورس المستلم"],
    "Clock face": ["Cadran", "وجه الساعة"], "Night light": ["Veilleuse", "ضوء الليل"], "Night light below": ["Veilleuse sous", "ضوء الليل تحت"],
    "Lab mode": ["Mode labo", "وضع المختبر"],
    "Status LEDs auto": ["LED d'état auto", "مصابيح الحالة تلقائيًا"], "LED colour": ["Couleur des LED", "لون المصابيح"], "RGB LEDs": ["LED RVB", "مصابيح RGB"],
    "Headlight": ["Phare", "المصباح الأمامي"],
    "LED bar mode": ["Mode des anneaux", "وضع الحلقات"], "LED bar step": ["Pas des anneaux", "خطوة الحلقات"],
    "LED bar all on": ["Anneaux : tout allumer", "الحلقات: تشغيل الكل"], "LED bar all off": ["Anneaux : tout éteindre", "الحلقات: إطفاء الكل"],
    "Test: all LEDs chase": ["Test : chenillard", "اختبار: مطاردة المصابيح"], "Test: RGB colours": ["Test : couleurs RVB", "اختبار: ألوان RGB"],
    "Test: buzzer beep": ["Test : bip", "اختبار: صفارة"], "Test: buzzer melody": ["Test : mélodie", "اختبار: لحن"],
    "Test: motors sequence": ["Test : moteurs", "اختبار: المحركات"], "Test: full self-test": ["Test : auto-test complet", "اختبار: فحص ذاتي كامل"],
    "Production test": ["Test de production", "اختبار الإنتاج"], "Production test result": ["Résultat du test de production", "نتيجة اختبار الإنتاج"],
    "Switches SW1-SW3": ["Boutons SW1-SW3", "الأزرار SW1-SW3"], "Switch clicks": ["Clics des boutons", "نقرات الأزرار"],
    "Video size": ["Taille vidéo", "حجم الفيديو"], "Camera brightness": ["Luminosité caméra", "سطوع الكاميرا"], "Camera contrast": ["Contraste caméra", "تباين الكاميرا"],
    "Camera saturation": ["Saturation caméra", "تشبع الكاميرا"], "Camera exposure": ["Exposition caméra", "تعريض الكاميرا"], "Camera effect": ["Effet caméra", "تأثير الكاميرا"],
    "Camera white balance": ["Balance des blancs", "توازن الأبيض"], "Camera JPEG quality": ["Qualité JPEG caméra", "جودة JPEG للكاميرا"],
    "Wi-Fi saver": ["Économie Wi-Fi", "موفر الواي فاي"], "Camera night boost": ["Boost nuit caméra", "تعزيز الليل للكاميرا"],
    "Camera test pattern": ["Mire de test caméra", "نمط اختبار الكاميرا"], "Cam vertical flip": ["Caméra retournée", "قلب الكاميرا عموديًا"],
    "Cam horizontal mirror": ["Caméra en miroir", "مرآة الكاميرا أفقيًا"], "OLED viewfinder": ["Viseur OLED", "عدسة الشاشة"],
    "Light level": ["Niveau de lumière", "مستوى الضوء"], "Motion": ["Mouvement", "الحركة"], "Camera: retry init": ["Caméra : réessayer", "الكاميرا: إعادة المحاولة"],
    "Restart": ["Redémarrer", "إعادة التشغيل"],
    "Wi-Fi weak": ["Wi-Fi faible", "واي فاي ضعيف"], "Wi-Fi RSSI": ["Signal Wi-Fi", "إشارة الواي فاي"], "Uptime": ["Allumé depuis", "مدة التشغيل"],
    "ESP32 temperature": ["Température ESP32", "حرارة ESP32"], "IP": ["IP", "IP"], "ESPHome version": ["Version ESPHome", "إصدار ESPHome"],
    "Max power test: start": ["Test pleine puissance : départ", "اختبار القدرة القصوى: بدء"], "Max power: buzzer": ["Pleine puissance : buzzer", "القدرة القصوى: الصفارة"],
    "Last max-power run": ["Dernier test pleine puissance", "آخر اختبار للقدرة القصوى"], "Max power test minutes": ["Minutes du test pleine puissance", "دقائق اختبار القدرة القصوى"],
    // ---- options
    "Pick one...": ["Choisis...", "اختر..."], "Square": ["Carré", "مربع"], "Triangle": ["Triangle", "مثلث"], "Star": ["Étoile", "نجمة"],
    "House": ["Maison", "بيت"], "Spiral": ["Spirale", "حلزون"], "Zigzag": ["Zigzag", "متعرج"], "Auto": ["Auto", "تلقائي"], "Normal": ["Normal", "عادي"],
    "Happy": ["Content", "سعيد"], "Angry": ["Fâché", "غاضب"], "Tired": ["Fatigué", "متعب"], "Surprised": ["Surpris", "متفاجئ"], "Love": ["Amoureux", "محب"],
    "Sleepy": ["Endormi", "نعسان"], "Off": ["Arrêt", "إيقاف"], "Explorer 🤖": ["Explorateur 🤖", "المستكشف 🤖"], "Moth 🦋": ["Papillon 🦋", "الفراشة 🦋"],
    "Guard dog 🚨": ["Chien de garde 🚨", "كلب الحراسة 🚨"], "Follow 👋": ["Suivre 👋", "التتبع 👋"], "Turtle 🐢": ["Tortue 🐢", "السلحفاة 🐢"],
    "Sumo 🥊": ["Sumo 🥊", "سومو 🥊"], "Max power ⚡": ["Pleine puissance ⚡", "القدرة القصوى ⚡"], "Line follower 🛣️": ["Suiveur de ligne 🛣️", "متتبع الخط 🛣️"],
    "Bark 🐶": ["Aboiement 🐶", "نباح 🐶"], "Siren 🚨": ["Sirène 🚨", "صفارة إنذار 🚨"], "Both": ["Les deux", "كلاهما"],
    "Slow 🐢": ["Lent 🐢", "بطيء 🐢"], "Turbo 🚀": ["Turbo 🚀", "توربو 🚀"],
    "Red": ["Rouge", "أحمر"], "Orange": ["Orange", "برتقالي"], "Yellow": ["Jaune", "أصفر"], "Green": ["Vert", "أخضر"], "Cyan": ["Cyan", "سماوي"],
    "Blue": ["Bleu", "أزرق"], "Purple": ["Violet", "بنفسجي"], "Pink": ["Rose", "وردي"], "White": ["Blanc", "أبيض"],
    "160x120 (fast)": ["160x120 (rapide)", "160x120 (سريع)"], "320x240 (normal)": ["320x240 (normal)", "320x240 (عادي)"],
    "800x600 (sharp, slow)": ["800x600 (net, lent)", "800x600 (واضح، بطيء)"],
    "None": ["Aucun", "بلا"], "Negative": ["Négatif", "سلبي"], "Black & white": ["Noir et blanc", "أبيض وأسود"], "Sepia": ["Sépia", "بني قديم"],
    "Sunny": ["Soleil", "مشمس"], "Cloudy": ["Nuageux", "غائم"], "Office": ["Bureau", "مكتب"], "Home": ["Maison", "منزل"],
    "Manual": ["Manuel", "يدوي"], "Speed meter": ["Compteur de vitesse", "عداد السرعة"], "Chase": ["Chenillard", "مطاردة"], "Scanner": ["Scanner", "ماسح"],
    "Comet": ["Comète", "مذنب"], "Fill & empty": ["Remplir et vider", "ملء وتفريغ"], "Center out": ["Du centre", "من المركز"], "Alternate": ["Alterné", "متناوب"],
    "Ping-pong": ["Ping-pong", "بينغ بونغ"], "Twinkle": ["Scintillement", "وميض"], "Binary counter": ["Compteur binaire", "عداد ثنائي"],
    "Blink all": ["Tout clignote", "وميض الكل"], "Theremin 🎵": ["Thérémine 🎵", "الثيرمين 🎵"], "Chameleon 🦎": ["Caméléon 🦎", "الحرباء 🦎"],
    "Light logger 📈": ["Enregistreur de lumière 📈", "مسجل الضوء 📈"], "Wi-Fi hunt 📡": ["Chasse au Wi-Fi 📡", "صيد الواي فاي 📡"],
    "Binary clock ⏰": ["Horloge binaire ⏰", "ساعة ثنائية ⏰"], "Binary quiz 🔢": ["Quiz binaire 🔢", "مسابقة ثنائية 🔢"],
    "Game of Life 🧬": ["Jeu de la vie 🧬", "لعبة الحياة 🧬"], "QR code 🔳": ["QR code 🔳", "رمز QR 🔳"],
    // ---- the page itself
    "PRESS": ["APPUYER", "اضغط"], "OTA Update": ["Mise à jour (fichier)", "تحديث (ملف)"], "Update": ["Mettre à jour", "تحديث"],
    "Debug Log": ["Journal", "السجل"], "Time": ["Heure", "الوقت"], "Level": ["Niveau", "المستوى"], "Tag": ["Source", "المصدر"], "Message": ["Message", "الرسالة"],
    "All": ["Tout", "الكل"], "📜 Log": ["📜 Journal", "📜 السجل"], "Language": ["Langue", "اللغة"],
    // ---- Help and hints (drive.js)
    "❓ Help": ["❓ Aide", "❓ مساعدة"], "❓ What does it do?": ["❓ Ça sert à quoi ?", "❓ ماذا يفعل؟"], "What does it do?": ["Ça sert à quoi ?", "ماذا يفعل؟"],
    "Search: eyes, turtle, wheels...": ["Chercher : yeux, tortue, roues...", "ابحث: عيون، سلحفاة، عجلات..."], "Nothing found.": ["Rien trouvé.", "لم يُعثر على شيء."],
    "Pick one to read what it does.": ["Choisis-en un pour lire ce qu'il fait.", "اختر واحدًا لتقرأ ما يفعله."], "Now:": ["Maintenant :", "الآن:"],
    "Forward / Back / Left / Right": ["Avancer / Reculer / Gauche / Droite", "إلى الأمام / إلى الخلف / يسار / يمين"],
    "Drive X / Drive Y": ["Conduite X / Conduite Y", "القيادة X / القيادة Y"], "Turtle: run / stop": ["Tortue : lancer / arrêter", "السلحفاة: تشغيل / إيقاف"],
    "Morse: send / clear": ["Morse : envoyer / effacer", "مورس: إرسال / مسح"], "LED bar all on / off": ["Anneaux : tout allumer / éteindre", "الحلقات: تشغيل / إطفاء الكل"],
    "🟡 Y1..Y8 / 🟢 G1..G8": ["🟡 Y1..Y8 / 🟢 G1..G8", "🟡 Y1..Y8 / 🟢 G1..G8"], "Test: ...": ["Test : ...", "اختبار: ..."],
    "📷 Studio (button)": ["📷 Studio (bouton)", "📷 الاستوديو (زر)"],
    "Camera brightness / contrast / saturation": ["Luminosité / contraste / saturation caméra", "سطوع / تباين / تشبع الكاميرا"],
    "Cam vertical flip / horizontal mirror": ["Caméra retournée / en miroir", "قلب الكاميرا / مرآة"],
    "Wi-Fi RSSI / Uptime / ESP32 temperature / IP / ESPHome version": ["Signal Wi-Fi / Allumé depuis / Température / IP / Version", "إشارة الواي فاي / مدة التشغيل / الحرارة / IP / الإصدار"],
    "Last max-power run / Max power test minutes": ["Dernier test / minutes du test pleine puissance", "آخر اختبار / دقائق اختبار القدرة القصوى"],
    "Science and maths on the board. Pick one; Off = the normal pages. Each mode:": ["Sciences et maths sur la carte. Choisis-en un ; Arrêt = les pages normales. Chaque mode :", "علوم ورياضيات على اللوحة. اختر واحدًا؛ إيقاف = الصفحات العادية. كل وضع:"],
    "Light on the camera plays notes: wave your hand over it. Click = sound on/off.": ["La lumière sur la caméra joue des notes : passe ta main devant. Clic = son oui/non.", "الضوء على الكاميرا يعزف نغمات: لوّح بيدك أمامها. نقرة = تشغيل/إيقاف الصوت."],
    "The RGB LEDs copy the colour you hold in front of the camera; the OLED names it.": ["Les LED RVB copient la couleur que tu montres à la caméra ; l'OLED dit son nom.", "مصابيح RGB تنسخ اللون الذي تضعه أمام الكاميرا؛ والشاشة تكتب اسمه."],
    "A graph of the light level, like a lab instrument. Try a torch or your hand.": ["Un graphique du niveau de lumière, comme un instrument de labo. Essaie une lampe ou ta main.", "رسم بياني لمستوى الضوء مثل جهاز مختبر. جرّب مصباحًا أو يدك."],
    "LEDs, colour and beeps show the Wi-Fi signal: drive around to find the router. Click = beeps on/off.": ["LED, couleur et bips montrent le signal Wi-Fi : roule pour trouver la box. Clic = bips oui/non.", "المصابيح واللون والصفير تُظهر إشارة الواي فاي: تجوّل لتجد الراوتر. نقرة = تشغيل/إيقاف الصفير."],
    "Hours on the yellow LEDs, minutes on the green ones, in binary.": ["Les heures sur les LED jaunes, les minutes sur les vertes, en binaire.", "الساعات على المصابيح الصفراء والدقائق على الخضراء، بالنظام الثنائي."],
    "The yellow LEDs show a number in binary: click that many times. 3 right = harder.": ["Les LED jaunes montrent un nombre en binaire : clique autant de fois. 3 justes = plus dur.", "المصابيح الصفراء تُظهر عددًا ثنائيًا: انقر بعدده. 3 إجابات صحيحة = أصعب."],
    "Cells live and die on the OLED, starting from the camera picture. Click = new picture.": ["Des cellules vivent et meurent sur l'OLED, à partir de l'image de la caméra. Clic = nouvelle image.", "خلايا تعيش وتموت على الشاشة انطلاقًا من صورة الكاميرا. نقرة = صورة جديدة."],
    "Scan it with a phone to open this page (or join the hotspot when there is no Wi-Fi).": ["Scanne-le avec un téléphone pour ouvrir cette page (ou rejoindre le point d'accès sans Wi-Fi).", "امسحه بالهاتف لفتح هذه الصفحة (أو للانضمام إلى نقطة الاتصال عند غياب الواي فاي)."],
    "Drive for a moment (the Drive timeout). Press again to keep going.": ["Roule un moment (le délai de sécurité). Appuie encore pour continuer.", "يتحرك لحظة (مهلة الأمان). اضغط مجددًا للاستمرار."],
    "Stops the wheels at once, and ends any demo.": ["Arrête les roues tout de suite et termine toute démo.", "يوقف العجلات فورًا وينهي أي عرض."],
    "A 3 s wiggle with rainbow lights. ⚠️ The wheels turn.": ["Un trémoussement de 3 s avec des lumières arc-en-ciel. ⚠️ Les roues tournent.", "اهتزاز لمدة 3 ثوانٍ مع أضواء قوس قزح. ⚠️ العجلات تدور."],
    "How fast the wheels turn, 20 to 100 %. Everything uses it.": ["La vitesse des roues, de 20 à 100 %. Tout l'utilise.", "سرعة دوران العجلات من 20 إلى 100 %. كل شيء يستخدمها."],
    "Quick choice: Slow, Normal or Turbo.": ["Choix rapide : Lent, Normal ou Turbo.", "اختيار سريع: بطيء أو عادي أو توربو."],
    "On: pressing a switch while driving stops the wheels (a bumper).": ["Oui : appuyer sur un bouton en roulant arrête les roues (un pare-chocs).", "مفعّل: الضغط على زر أثناء القيادة يوقف العجلات (مصد)."],
    "Joystick numbers for your own page or Home Assistant: X turns, Y goes forward/back. The 🎮 Drive pad uses them.": ["Les nombres du joystick pour ta propre page ou Home Assistant : X tourne, Y avance/recule. La 🎮 manette les utilise.", "أرقام عصا التحكم لصفحتك الخاصة أو Home Assistant: X للدوران و Y للأمام/الخلف. 🎮 لوحة القيادة تستخدمها."],
    "The robot plays by itself. ⚠️ Most demos move: put it on the floor. Stop ends any demo. Each demo:": ["Le robot joue tout seul. ⚠️ La plupart des démos bougent : pose-le par terre. Stop termine toute démo. Chaque démo :", "الروبوت يلعب وحده. ⚠️ معظم العروض تتحرك: ضعه على الأرض. توقف ينهي أي عرض. كل عرض:"],
    "Drives around and sometimes stops to look left and right. A bump = back off and turn; bumped again soon = the other way; stuck in a corner = it backs off further and turns round.": ["Roule partout et s'arrête parfois pour regarder à gauche et à droite. Un choc = recule et tourne ; un autre choc vite = de l'autre côté ; coincé dans un coin = recule plus et fait demi-tour.", "يتجول ويتوقف أحيانًا لينظر يمينًا ويسارًا. اصطدام = يرجع ويدور؛ اصطدام آخر قريب = الاتجاه الآخر؛ عالق في زاوية = يرجع أكثر ويستدير."],
    "Finds the brightest light in the camera picture, turns to it and drives to it. A tune and a happy wiggle when it gets there.": ["Trouve la lumière la plus forte dans l'image, se tourne vers elle et y va. Une mélodie et une danse de joie à l'arrivée.", "يجد أقوى ضوء في صورة الكاميرا، يستدير نحوه ويذهب إليه. لحن ورقصة فرح عند الوصول."],
    "Watches the camera. A little movement = a warning growl; a real one = it barks (see Guard sound), barks on the OLED as a cartoon dog, takes the intruder's photo (\"CAUGHT YOU!\" on the OLED), police lights and a lunge.": ["Surveille la caméra. Un petit mouvement = un grognement ; un vrai = il aboie (voir Son du chien de garde), aboie sur l'OLED en chien de dessin animé, photographie l'intrus (« CAUGHT YOU! » sur l'OLED), gyrophare et un bond.", "يراقب الكاميرا. حركة صغيرة = زمجرة تحذير؛ حركة حقيقية = ينبح (انظر صوت كلب الحراسة)، ينبح على الشاشة ككلب كرتوني، يصوّر الدخيل (\"CAUGHT YOU!\" على الشاشة)، أضواء شرطة وقفزة."],
    "Turns towards what moves in front of the camera (your hand), once two pictures in a row agree where it is.": ["Se tourne vers ce qui bouge devant la caméra (ta main), quand deux images de suite sont d'accord sur l'endroit.", "يستدير نحو ما يتحرك أمام الكاميرا (يدك) عندما تتفق صورتان متتاليتان على مكانه."],
    "Runs the Turtle program (see 🐢 Turtle).": ["Lance le programme Tortue (voir 🐢 Tortue).", "يشغّل برنامج السلحفاة (انظر 🐢 السلحفاة)."],
    "A 60 s round: spins, stops to look for the other robot moving, aims and charges; pushes while a switch touches it. Time and pushes on the OLED, a victory dance at the end.": ["Un combat de 60 s : tourne, s'arrête pour repérer l'autre robot qui bouge, vise et charge ; pousse tant qu'un bouton le touche. Temps et poussées sur l'OLED, danse de victoire à la fin.", "جولة 60 ثانية: يدور، يتوقف ليبحث عن الروبوت الآخر المتحرك، يصوّب ويهجم؛ يدفع ما دام زر يلمسه. الوقت والدفعات على الشاشة، ورقصة نصر في النهاية."],
    "Battery test: everything on until the battery dies. Lift the robot.": ["Test de batterie : tout allumé jusqu'à ce que la batterie soit vide. Soulève le robot.", "اختبار البطارية: كل شيء يعمل حتى تفرغ البطارية. ارفع الروبوت."],
    "Follows a tape line on the floor with the camera, steering smoothly; lost = it turns back to where the line was. A tape strip across the track = finish line: lap times on the OLED.": ["Suit une ligne de scotch au sol avec la caméra, en douceur ; perdue = il revient vers la ligne. Une bande en travers = ligne d'arrivée : temps des tours sur l'OLED.", "يتبع خطًا من الشريط اللاصق على الأرض بالكاميرا بسلاسة؛ إذا فقده = يعود إلى مكانه. شريط عرضي = خط النهاية: أزمنة اللفات على الشاشة."],
    "A demo that starts by itself after you switch the board on, after a 5 s countdown. A click stops the countdown. Off = start still.": ["Une démo qui démarre toute seule à l'allumage, après un compte à rebours de 5 s. Un clic l'annule. Arrêt = démarrer immobile.", "عرض يبدأ وحده بعد تشغيل اللوحة، بعد عدّ تنازلي 5 ثوانٍ. نقرة توقف العدّ. إيقاف = البدء دون حركة."],
    "On: follow a white line on a dark floor. Off: a dark line on a light floor.": ["Oui : suivre une ligne blanche sur un sol sombre. Non : une ligne sombre sur un sol clair.", "مفعّل: تتبع خطًا أبيض على أرضية داكنة. غير مفعّل: خطًا داكنًا على أرضية فاتحة."],
    "Guard dog: how much of the picture (%) must change, two pictures in a row, to set off the alarm. Lower = more sensitive.": ["Chien de garde : quelle part de l'image (%) doit changer, deux images de suite, pour l'alarme. Plus bas = plus sensible.", "كلب الحراسة: كم من الصورة (%) يجب أن يتغير في صورتين متتاليتين لإطلاق الإنذار. أقل = أكثر حساسية."],
    "What the guard dog does when it sees someone: barks like a small dog 🐶 (yap-yap, yap-yap-yap), a police siren 🚨, or both.": ["Ce que fait le chien de garde quand il voit quelqu'un : il aboie comme un petit chien 🐶 (wouaf-wouaf), une sirène de police 🚨, ou les deux.", "ما يفعله كلب الحراسة عندما يرى أحدًا: ينبح ككلب صغير 🐶 (هو-هو)، صفارة شرطة 🚨، أو كلاهما."],
    "How many times the guard dog barked.": ["Combien de fois le chien a aboyé.", "كم مرة نبح كلب الحراسة."],
    "3-2-1 countdown, flash, and the photo stays on the OLED.": ["Compte à rebours 3-2-1, flash, et la photo reste sur l'OLED.", "عدّ تنازلي 3-2-1، فلاش، وتبقى الصورة على الشاشة."],
    "How many photos the booth took.": ["Combien de photos le photomaton a prises.", "كم صورة التقط الكشك."],
    "Robot eyes on the OLED: they blink, look around and show a mood.": ["Des yeux de robot sur l'OLED : ils clignent, regardent autour et montrent une humeur.", "عيون روبوت على الشاشة: ترمش وتنظر حولها وتُظهر مزاجًا."],
    "Auto picks the mood from what happens; or choose one.": ["Auto choisit l'humeur selon ce qui se passe ; ou choisis-en une.", "تلقائي يختار المزاج حسب ما يحدث؛ أو اختر واحدًا."],
    "The eyes look at what moves in front of the camera.": ["Les yeux regardent ce qui bouge devant la caméra.", "العيون تنظر إلى ما يتحرك أمام الكاميرا."],
    "Turn on if the eyes look away from your hand instead of at it.": ["Active-le si les yeux regardent à l'opposé de ta main.", "فعّله إذا كانت العيون تنظر بعيدًا عن يدك بدل النظر إليها."],
    "Cover the camera with your hand: the eyes sleep. Take it away: surprise!": ["Cache la caméra avec ta main : les yeux dorment. Enlève-la : surprise !", "غطِّ الكاميرا بيدك: تنام العيون. أبعدها: مفاجأة!"],
    "Commands: F30 (forward 30 cm), B10 (back), R90 / L90 (turn, degrees), W500 (wait, ms), BEEP, SPEED 50, REPEAT 4 [ ... ].": ["Commandes : F30 (avance 30 cm), B10 (recule), R90 / L90 (tourne, degrés), W500 (attend, ms), BEEP, SPEED 50, REPEAT 4 [ ... ].", "الأوامر: F30 (تقدم 30 سم)، B10 (رجوع)، R90 / L90 (دوران بالدرجات)، W500 (انتظار بالميلي ثانية)، BEEP، SPEED 50، REPEAT 4 [ ... ]."],
    "Puts a ready program in the box: square, star, house...": ["Met un programme tout prêt dans la case : carré, étoile, maison...", "يضع برنامجًا جاهزًا في الخانة: مربع، نجمة، بيت..."],
    "Runs the program, or stops it. ⚠️ The wheels turn.": ["Lance le programme ou l'arrête. ⚠️ Les roues tournent.", "يشغّل البرنامج أو يوقفه. ⚠️ العجلات تدور."],
    "Calibration: time F100 at your Speed and set it so 100 cm is 100 cm.": ["Étalonnage : chronomètre F100 à ta Vitesse et règle pour que 100 cm fassent 100 cm.", "معايرة: قِس زمن F100 بسرعتك واضبطه حتى تصبح 100 سم فعلًا 100 سم."],
    "Calibration: change it until R360 makes exactly one turn.": ["Étalonnage : change-le jusqu'à ce que R360 fasse exactement un tour.", "معايرة: غيّره حتى يدور R360 دورة واحدة بالضبط."],
    "Running, done, or the mistake in the program.": ["En cours, fini, ou l'erreur dans le programme.", "يعمل، انتهى، أو الخطأ في البرنامج."],
    "On: the switch is a Morse key. Short press = dot, long = dash. Letters appear on the OLED.": ["Oui : le bouton devient un manipulateur Morse. Appui court = point, long = trait. Les lettres s'affichent sur l'OLED.", "مفعّل: الزر يصبح مفتاح مورس. ضغطة قصيرة = نقطة، طويلة = شَرطة. تظهر الحروف على الشاشة."],
    "The text the board sends with beeps and white flashes.": ["Le texte que la carte envoie en bips et en éclairs blancs.", "النص الذي ترسله اللوحة بالصفير وومضات بيضاء."],
    "Send the text, or clear what the key received.": ["Envoie le texte, ou efface ce que le manipulateur a reçu.", "أرسل النص أو امسح ما استقبله المفتاح."],
    "Words per minute, for sending and for reading the key.": ["Mots par minute, pour envoyer et pour lire le manipulateur.", "كلمات في الدقيقة للإرسال ولقراءة المفتاح."],
    "What you keyed with the switch.": ["Ce que tu as tapé avec le bouton.", "ما كتبته بالزر."],
    "With the eyes on, the time shows every 20 s (internet time).": ["Avec les yeux allumés, l'heure s'affiche toutes les 20 s (heure d'internet).", "عند تشغيل العيون يظهر الوقت كل 20 ثانية (وقت الإنترنت)."],
    "A warm glow on the RGB LEDs when the room is dark.": ["Une lueur chaude sur les LED RVB quand la pièce est sombre.", "توهج دافئ على مصابيح RGB عندما تكون الغرفة مظلمة."],
    "How dark it must be (light level) for the night light.": ["À quel point il doit faire sombre (niveau de lumière) pour la veilleuse.", "مدى الظلام اللازم (مستوى الضوء) لتشغيل ضوء الليل."],
    "The RGB LEDs show the state: blue = no Wi-Fi, red = link lost, amber = driving, green = ready.": ["Les LED RVB montrent l'état : bleu = pas de Wi-Fi, rouge = liaison perdue, orange = en route, vert = prêt.", "مصابيح RGB تُظهر الحالة: أزرق = لا واي فاي، أحمر = انقطع الاتصال، كهرماني = يسير، أخضر = جاهز."],
    "One-click colours for the RGB LEDs (turns the status colours off).": ["Des couleurs en un clic pour les LED RVB (coupe les couleurs d'état).", "ألوان بنقرة واحدة لمصابيح RGB (تُوقف ألوان الحالة)."],
    "Any colour and effect (rainbow, police...) for the 4 RGB LEDs.": ["N'importe quelle couleur et effet (arc-en-ciel, police...) pour les 4 LED RVB.", "أي لون وتأثير (قوس قزح، شرطة...) لمصابيح RGB الأربعة."],
    "All 4 RGB LEDs white.": ["Les 4 LED RVB en blanc.", "مصابيح RGB الأربعة باللون الأبيض."],
    "Animation of the 16 LEDs: speed meter, chase, scanner... Manual = use the single LED switches.": ["Animation des 16 LED : compteur de vitesse, chenillard, scanner... Manuel = utilise les interrupteurs de chaque LED.", "حركة المصابيح الستة عشر: عداد السرعة، مطاردة، ماسح... يدوي = استعمل مفاتيح كل مصباح."],
    "Animation speed: smaller = faster.": ["Vitesse de l'animation : plus petit = plus rapide.", "سرعة الحركة: أصغر = أسرع."],
    "All 16 LEDs on or off (switches to Manual).": ["Les 16 LED allumées ou éteintes (passe en Manuel).", "تشغيل أو إطفاء المصابيح الستة عشر (ينتقل إلى اليدوي)."],
    "Each LED alone, in LED bar mode Manual.": ["Chaque LED toute seule, en mode Manuel.", "كل مصباح وحده في الوضع اليدوي."],
    "One test per part: LEDs, RGB colours, buzzer, motors (⚠️ the wheels turn), or all.": ["Un test par pièce : LED, couleurs RVB, buzzer, moteurs (⚠️ les roues tournent), ou tout.", "اختبار لكل قطعة: المصابيح، ألوان RGB، الصفارة، المحركات (⚠️ العجلات تدور)، أو الكل."],
    "Checks every chip, the camera, PSRAM, Wi-Fi and temperature, then shows each part. PASS / FAIL on the OLED. ⚠️ The wheels turn.": ["Vérifie chaque puce, la caméra, la PSRAM, le Wi-Fi et la température, puis montre chaque pièce. PASS / FAIL sur l'OLED. ⚠️ Les roues tournent.", "يفحص كل شريحة والكاميرا وذاكرة PSRAM والواي فاي والحرارة ثم يُظهر كل قطعة. PASS / FAIL على الشاشة. ⚠️ العجلات تدور."],
    "The last result, and what failed.": ["Le dernier résultat, et ce qui a échoué.", "آخر نتيجة وما الذي فشل."],
    "On while a switch is pressed. Click = beep + the address on the OLED; double click = the end of the address in Morse beeps and in binary on the LED rings; hold 1-2.5 s = self-test; hold 3-10 s = production test.": ["Oui tant qu'un bouton est appuyé. Clic = bip + l'adresse sur l'OLED ; double clic = la fin de l'adresse en bips Morse et en binaire sur les anneaux ; maintenir 1-2,5 s = auto-test ; maintenir 3-10 s = test de production.", "مفعّل ما دام زر مضغوطًا. نقرة = صفير + العنوان على الشاشة؛ نقرتان = آخر العنوان بصفير مورس وبالنظام الثنائي على الحلقات؛ ضغط 1-2.5 ث = فحص ذاتي؛ ضغط 3-10 ث = اختبار الإنتاج."],
    "Clicks counted since the board started.": ["Les clics comptés depuis l'allumage.", "النقرات المحسوبة منذ تشغيل اللوحة."],
    "The camera playground: live video, photos, videos, stop-motion, time-lapse, fun filters, colour picker. Bottom right of the page.": ["Le terrain de jeu de la caméra : vidéo en direct, photos, vidéos, stop-motion, time-lapse, filtres rigolos, pipette de couleur. En bas à droite de la page.", "ملعب الكاميرا: فيديو مباشر، صور، فيديوهات، تحريك إطار بإطار، تصوير بفاصل زمني، فلاتر مضحكة، منتقي الألوان. أسفل يمين الصفحة."],
    "How many pixels the camera sends. Small = fast and smooth; big = sharp but slower (fewer pictures per second).": ["Combien de pixels la caméra envoie. Petit = rapide et fluide ; grand = net mais plus lent (moins d'images par seconde).", "كم بكسلًا ترسل الكاميرا. صغير = سريع وسلس؛ كبير = واضح لكن أبطأ (صور أقل في الثانية)."],
    "From -2 to +2: lighter or darker, more or less contrast, more or less colour. Done by the camera chip itself.": ["De -2 à +2 : plus clair ou plus sombre, plus ou moins de contraste, plus ou moins de couleur. Fait par la puce de la caméra.", "من -2 إلى +2: أفتح أو أغمق، تباين أكثر أو أقل، ألوان أكثر أو أقل. تقوم به شريحة الكاميرا نفسها."],
    "From -2 to +2: lets more or less light in. Try -2 in front of a window.": ["De -2 à +2 : laisse entrer plus ou moins de lumière. Essaie -2 devant une fenêtre.", "من -2 إلى +2: يُدخل ضوءًا أكثر أو أقل. جرّب -2 أمام نافذة."],
    "The camera chip changes the colours: negative, black & white, red, green, blue, sepia. Every demo sees it too!": ["La puce de la caméra change les couleurs : négatif, noir et blanc, rouge, vert, bleu, sépia. Toutes les démos le voient aussi !", "شريحة الكاميرا تغيّر الألوان: سلبي، أبيض وأسود، أحمر، أخضر، أزرق، بني قديم. كل العروض تراها أيضًا!"],
    "Makes white look white: Auto, or tell it the light (sunny, cloudy, office, home).": ["Rend le blanc bien blanc : Auto, ou dis-lui la lumière (soleil, nuageux, bureau, maison).", "يجعل الأبيض يبدو أبيض: تلقائي، أو أخبره بنوع الضوء (مشمس، غائم، مكتب، منزل)."],
    "10 = best picture but big frames; 40 = small blocky frames that travel faster. Watch the 📷 Studio's fps change.": ["10 = la plus belle image mais lourde ; 40 = petites images en blocs qui voyagent plus vite. Regarde changer les ips du 📷 Studio.", "10 = أفضل صورة لكنها ثقيلة؛ 40 = صور صغيرة مربعة تنتقل أسرع. راقب تغيّر عدد الصور في الثانية في 📷 الاستوديو."],
    "When the Wi-Fi is weak (Wi-Fi weak on), the video gets lighter (quality 25+, 400x296 at most) so driving stays smooth. Your settings come back with a good signal.": ["Quand le Wi-Fi est faible (Wi-Fi faible allumé), la vidéo s'allège (qualité 25+, 400x296 au plus) pour que la conduite reste fluide. Tes réglages reviennent avec un bon signal.", "عندما يكون الواي فاي ضعيفًا (واي فاي ضعيف مفعّل) يخف الفيديو (جودة 25+، و400x296 كحد أقصى) لتبقى القيادة سلسة. تعود إعداداتك مع إشارة جيدة."],
    "More gain in the dark: brighter but grainy (like a phone at night).": ["Plus de gain dans le noir : plus clair mais granuleux (comme un téléphone la nuit).", "تضخيم أكبر في الظلام: أكثر إضاءة لكن محبّبة (مثل الهاتف ليلًا)."],
    "The camera draws colour bars instead of the picture: handy to check the video works.": ["La caméra dessine des barres de couleur au lieu de l'image : pratique pour vérifier la vidéo.", "الكاميرا ترسم أشرطة ألوان بدل الصورة: مفيد للتأكد من عمل الفيديو."],
    "Turn the picture if the camera is mounted upside down.": ["Retourne l'image si la caméra est montée à l'envers.", "اقلب الصورة إذا رُكّبت الكاميرا مقلوبة."],
    "The camera picture on the OLED, in black and white.": ["L'image de la caméra sur l'OLED, en noir et blanc.", "صورة الكاميرا على الشاشة بالأبيض والأسود."],
    "How bright it is, from the camera: 0 dark .. 100 bright.": ["La luminosité vue par la caméra : 0 sombre .. 100 clair.", "مدى السطوع كما تراه الكاميرا: 0 مظلم .. 100 ساطع."],
    "How much the picture changes, in %.": ["Combien l'image change, en %.", "مقدار تغيّر الصورة بالنسبة المئوية."],
    
    "The wheels stop if no command comes for this long (safety).": ["Les roues s'arrêtent si aucune commande n'arrive pendant ce temps (sécurité).", "تتوقف العجلات إذا لم يصل أمر خلال هذه المدة (أمان)."],
    "Restarts the board (the OLED says Restarting...).": ["Redémarre la carte (l'OLED affiche Restarting...).", "يعيد تشغيل اللوحة (تكتب الشاشة Restarting...)."],
    "On below -70 dBm, off again above -65 dBm. Move the robot nearer the router, or away from metal.": ["Allumé sous -70 dBm, éteint au-dessus de -65 dBm. Rapproche le robot de la box, ou éloigne-le du métal.", "يُفعَّل تحت -70 dBm ويتوقف فوق -65 dBm. قرّب الروبوت من الراوتر أو أبعده عن المعادن."],
    "How the board is doing, and its address.": ["Comment va la carte, et son adresse.", "حال اللوحة وعنوانها."],
    "Battery test: every load on until the battery dies. Lift the robot. ⚠️ The wheels turn the whole time.": ["Test de batterie : toutes les charges allumées jusqu'à la fin de la batterie. Soulève le robot. ⚠️ Les roues tournent tout le temps.", "اختبار البطارية: كل الأحمال تعمل حتى تفرغ البطارية. ارفع الروبوت. ⚠️ العجلات تدور طوال الوقت."],
    "Adds a 2 kHz tone to the battery test (more load).": ["Ajoute un son à 2 kHz au test de batterie (plus de charge).", "يضيف نغمة 2 كيلوهرتز إلى اختبار البطارية (حمل أكبر)."],
    "The result of the last test, and the minutes of the one running.": ["Le résultat du dernier test, et les minutes de celui en cours.", "نتيجة آخر اختبار، ودقائق الاختبار الجاري."],
    // ---- Drive pad, board view, Camera studio (drive.js)
    "🎮 Drive pad": ["🎮 Manette", "🎮 لوحة القيادة"], "📷 Studio": ["📷 Studio", "📷 الاستوديو"], "KiCad 3D view": ["vue 3D KiCad", "عرض KiCad ثلاثي الأبعاد"],
    "show": ["voir", "عرض"], "hide": ["cacher", "إخفاء"], "Top": ["Dessus", "الأعلى"], "Bottom": ["Dessous", "الأسفل"],
    "🖼️ ESP32-CAM plugin v5": ["🖼️ Carte ESP32-CAM v5", "🖼️ لوحة ESP32-CAM v5"], "ESP32-CAM plugin v5 board, large": ["Carte ESP32-CAM v5, en grand", "لوحة ESP32-CAM v5 مكبّرة"],
    "Drag the blue knob. X = turn, Y = forward/back. Speed slider applies.": ["Fais glisser le bouton bleu. X = tourner, Y = avancer/reculer. Le curseur Vitesse s'applique.", "اسحب المقبض الأزرق. X = دوران، Y = أمام/خلف. شريط السرعة يُطبَّق."],
    "📱 Tilt": ["📱 Inclinaison", "📱 الإمالة"], "✕ Close": ["✕ Fermer", "✕ إغلاق"], "⏹ Stop": ["⏹ Stop", "⏹ توقف"], "⏸ Stop": ["⏸ Stop", "⏸ توقف"],
    "Tilt on: hold the phone flat-ish, tilt forward to go, sideways to turn.": ["Inclinaison : tiens le téléphone presque à plat, penche-le en avant pour avancer, sur le côté pour tourner.", "الإمالة مفعّلة: أمسك الهاتف شبه مسطح، أمِله للأمام للتقدم وللجانب للدوران."],
    "Motion sensor permission refused.": ["Capteur de mouvement refusé.", "رُفض إذن مستشعر الحركة."],
    "Tilt needs a secure page. Android Chrome: chrome://flags →": ["L'inclinaison demande une page sécurisée. Android Chrome : chrome://flags →", "الإمالة تحتاج صفحة آمنة. أندرويد كروم: chrome://flags ←"],
    "→ Relaunch.": ["→ Relancer.", "← إعادة التشغيل."], "iPhone: use the joystick.": ["iPhone : utilise le joystick.", "آيفون: استعمل عصا التحكم."],
    "📷 Camera": ["📷 Caméra", "📷 الكاميرا"], "📸 Photo": ["📸 Photo", "📸 صورة"], "⏺ Video": ["⏺ Vidéo", "⏺ فيديو"], "📸 Capture": ["📸 Capturer", "📸 التقاط"],
    "🎞 Stop-motion & time-lapse": ["🎞 Stop-motion et time-lapse", "🎞 تحريك إطار بإطار وفاصل زمني"], "➕ Frame": ["➕ Image", "➕ إطار"], "▶ Play": ["▶ Lire", "▶ تشغيل"],
    "⏱ Time-lapse": ["⏱ Time-lapse", "⏱ فاصل زمني"], "⏹ Stop lapse": ["⏹ Arrêter le time-lapse", "⏹ إيقاف الفاصل الزمني"], "💾 Save video": ["💾 Enregistrer la vidéo", "💾 حفظ الفيديو"],
    "🧅 Onion skin": ["🧅 Pelure d'oignon", "🧅 قشرة البصل"], "🙂 Normal": ["🙂 Normal", "🙂 عادي"], "🎲 Surprise me": ["🎲 Surprends-moi", "🎲 فاجئني"],
    "🌡️ Thermal": ["🌡️ Thermique", "🌡️ حراري"], "🌙 Night vision": ["🌙 Vision de nuit", "🌙 رؤية ليلية"], "✏️ Edges": ["✏️ Contours", "✏️ الحواف"],
    "🎨 Pop art": ["🎨 Pop art", "🎨 فن البوب"], "👾 Pixel": ["👾 Pixel", "👾 بكسل"], "💥 Comic": ["💥 BD", "💥 قصص مصورة"], "👻 Ghost": ["👻 Fantôme", "👻 شبح"],
    "🔮 Kaleido": ["🔮 Kaléido", "🔮 مشكال"], "🪞 Mirror": ["🪞 Miroir", "🪞 مرآة"], "🏃 Motion": ["🏃 Mouvement", "🏃 الحركة"], "📊 Histogram": ["📊 Histogramme", "📊 المدرج التكراري"],
    "🎯 Colour picker": ["🎯 Pipette", "🎯 منتقي الألوان"], "🔍 Zoom 1×": ["🔍 Zoom 1×", "🔍 تكبير 1×"], "↔ Mirror": ["↔ Miroir", "↔ مرآة"], "↕ Flip": ["↕ Retourner", "↕ قلب"],
    "↺ Reset all": ["↺ Tout remettre", "↺ إعادة الكل"], "💡 Flash": ["💡 Flash", "💡 فلاش"], "💡 Robot LEDs": ["💡 LED du robot", "💡 مصابيح الروبوت"],
    "📐 Video size": ["📐 Taille vidéo", "📐 حجم الفيديو"], "☀️ Brightness": ["☀️ Luminosité", "☀️ السطوع"], "◐ Contrast": ["◐ Contraste", "◐ التباين"],
    "🎨 Saturation": ["🎨 Saturation", "🎨 التشبع"], "📷 Exposure": ["📷 Exposition", "📷 التعريض"], "🪄 Effect": ["🪄 Effet", "🪄 التأثير"],
    "🌤 White bal.": ["🌤 Bal. blancs", "🌤 توازن الأبيض"], "🌙 Night boost": ["🌙 Boost nuit", "🌙 تعزيز ليلي"], "📺 Test bars": ["📺 Mire", "📺 أشرطة اختبار"],
    "These change the robot's camera itself: the demos, the eyes and the Drive pad see it too. JPEG quality: watch the fps!": ["Ceci change la caméra du robot elle-même : les démos, les yeux et la manette le voient aussi. Qualité JPEG : regarde les ips !", "هذه تغيّر كاميرا الروبوت نفسها: العروض والعيون ولوحة القيادة تراها أيضًا. جودة JPEG: راقب عدد الصور في الثانية!"],
    "Tap the picture to pick a colour 🎯": ["Touche l'image pour choisir une couleur 🎯", "المس الصورة لتختار لونًا 🎯"], "Tap the picture first.": ["Touche d'abord l'image.", "المس الصورة أولًا."],
    "tap the picture": ["touche l'image", "المس الصورة"], "Back to normal.": ["Retour à la normale.", "عودة إلى الوضع العادي."],
    "📷 Click! Saved in the gallery: tap it to download.": ["📷 Clic ! Enregistrée dans la galerie : touche-la pour la télécharger.", "📷 تك! حُفظت في المعرض: المسها لتنزيلها."],
    "Recording… everything on the picture, filters too. Max 60 s.": ["Enregistrement… tout ce qui est sur l'image, filtres compris. 60 s max.", "تسجيل… كل ما في الصورة مع الفلاتر. 60 ثانية كحد أقصى."],
    "Making the video…": ["Fabrication de la vidéo…", "صنع الفيديو…"], "💾 Your film is in the gallery!": ["💾 Ton film est dans la galerie !", "💾 فيلمك في المعرض!"],
    "No frames to save yet.": ["Pas encore d'images à enregistrer.", "لا توجد إطارات للحفظ بعد."], "This browser can't make videos.": ["Ce navigateur ne sait pas faire de vidéos.", "هذا المتصفح لا يستطيع صنع الفيديو."],
    "Move a toy a little, ➕ Frame, again and again, then ▶ Play: it's alive!": ["Bouge un jouet un peu, ➕ Image, encore et encore, puis ▶ Lire : il est vivant !", "حرّك لعبة قليلًا، ➕ إطار، مرة بعد مرة، ثم ▶ تشغيل: إنها حية!"],
    "No video: the camera allows one viewer at a time. Close the Drive pad or other tabs, then reopen the studio.": ["Pas de vidéo : la caméra n'accepte qu'un spectateur à la fois. Ferme la manette ou les autres onglets, puis rouvre le studio.", "لا فيديو: الكاميرا تسمح بمشاهد واحد في كل مرة. أغلق لوحة القيادة أو التبويبات الأخرى ثم أعد فتح الاستوديو."],
  };
  const LANGS = { en: "English", fr: "Français", ar: "العربية" };
  let lang = "en";
  try { lang = localStorage.getItem("pg-lang") || ""; } catch (e) {}
  if (!LANGS[lang]) lang = /^fr/i.test(navigator.language) ? "fr" : /^ar/i.test(navigator.language) ? "ar" : "en";
  const col = lang === "fr" ? 0 : lang === "ar" ? 1 : -1;

  const BACK = new Map();                                  // shown text -> English
  if (col >= 0) for (const k in T) BACK.set(T[k][col], k);
  function L(s) {
    if (col < 0 || s == null) return s;
    const t = String(s), k = t.trim();
    if (k.startsWith("· ")) return "· " + L(k.slice(2));
    const v = T[k];
    return v ? t.replace(k, v[col]) : t;
  }
  L.en = (s) => { const k = String(s).trim(); return BACK.get(k) || k; };
  L.lang = lang;
  window.cpwL = L;


  // ---- more words: the panels below, and short tab names
  const EXTRA = {
    "Examples": ["Exemples", "أمثلة"], "▶ Run": ["▶ Lancer", "▶ تشغيل"], "⏹ Stop": ["⏹ Stop", "⏹ توقف"],
    "The wheels turn: robot on the floor!": ["Les roues tournent : robot par terre !", "العجلات تدور: الروبوت على الأرض!"],
    "Preview of the path (1 square = 10 cm)": ["Aperçu du trajet (1 carreau = 10 cm)", "معاينة المسار (مربع واحد = 10 سم)"],
    "Hold an arrow to drive; let go and it stops. Keyboard: arrows, space = stop.": ["Garde une flèche appuyée pour rouler ; lâche et il s'arrête. Clavier : flèches, espace = stop.", "اضغط على سهم مطولًا للقيادة؛ اتركه فيتوقف. لوحة المفاتيح: الأسهم، المسافة = توقف."],
    "🎮 Drive pad with the camera": ["🎮 Manette avec la caméra", "🎮 لوحة القيادة مع الكاميرا"],
    "▶ Start": ["▶ Démarrer", "▶ ابدأ"], "⏹ Stop all": ["⏹ Tout arrêter", "⏹ أوقف الكل"], "Running": ["En marche", "يعمل"],
    "No demo running.": ["Aucune démo en marche.", "لا يوجد عرض يعمل."],
    "📂 Open": ["📂 Ouvrir", "📂 فتح"], "💾 Save": ["💾 Enregistrer", "💾 حفظ"],
    "✏️ Draw a path": ["✏️ Dessiner un trajet", "✏️ ارسم مسارًا"],
    "⏺ Record": ["⏺ Enregistrer", "⏺ سجّل"], "⏹ Stop recording": ["⏹ Fin de l'enregistrement", "⏹ أوقف التسجيل"],
    "▶ Replay": ["▶ Rejouer", "▶ أعد التشغيل"], "Recording: drive with the arrows...": ["Enregistrement : conduis avec les flèches...", "تسجيل: قُد بالأسهم..."],
    "Nothing recorded yet.": ["Rien d'enregistré pour l'instant.", "لم يُسجَّل شيء بعد."],
    "Recorded (also in 🐢 Turtle, to save or change):": ["Enregistré (aussi dans 🐢 Tortue, pour l'enregistrer ou le changer) :", "سُجّل (وهو أيضًا في 🐢 السلحفاة لحفظه أو تغييره):"],
    "🌈 Light painting": ["🌈 Peinture de lumière", "🌈 الرسم بالضوء"],
    "Dark room, phone on a stand in long-exposure (night / light trail) mode: open the shutter at 1, the robot draws the path in light.": ["Pièce sombre, téléphone posé en mode pose longue (nuit / traînées de lumière) : déclenche à 1, le robot dessine le trajet en lumière.", "غرفة مظلمة، والهاتف مثبّت في وضع التعريض الطويل (ليلي / مسارات الضوء): اضغط عند 1 فيرسم الروبوت المسار بالضوء."],
    "Colour cards 🎨": ["Cartes de couleur 🎨", "بطاقات الألوان 🎨"], "Maze 🧩": ["Labyrinthe 🧩", "المتاهة 🧩"], "Colour hunt 🎯": ["Chasse à la couleur 🎯", "صيد اللون 🎯"],
    "Card coder 🃏": ["Codeur à cartes 🃏", "المبرمج بالبطاقات 🃏"],
    "Jedi 🖐️": ["Jedi 🖐️", "جيداي 🖐️"],
    "Colour Simon 🎵": ["Simon des couleurs 🎵", "سايمون الألوان 🎵"],
    "Wi-Fi treasure 💎": ["Trésor Wi-Fi 💎", "كنز الواي فاي 💎"],
    
    "Live map": ["Carte en direct", "الخريطة الحية"],
    "Live map: reset": ["Carte en direct : effacer", "الخريطة الحية: إعادة"],
    "Programming with cards: hold colour cards up to the camera one by one (green = forward 20 cm, blue = left, yellow = right, red = beep). Each card beeps. Click a switch: the robot runs your cards!": ["Programmer avec des cartes : montre des cartes de couleur à la caméra une par une (vert = avancer 20 cm, bleu = gauche, jaune = droite, rouge = bip). Chaque carte fait bip. Clique un bouton : le robot joue tes cartes !", "البرمجة بالبطاقات: اعرض بطاقات ملونة أمام الكاميرا واحدة تلو الأخرى (أخضر = تقدّم 20 سم، أزرق = يسار، أصفر = يمين، أحمر = صفارة). كل بطاقة تصدر صوتًا. اضغط زرًا: ينفّذ الروبوت بطاقاتك!"],
    "Use the Force: wave a hand on the left of the camera and it turns left, on the right it turns right, a hand right in front pushes it back.": ["Utilise la Force : agite la main à gauche de la caméra et il tourne à gauche, à droite il tourne à droite, une main juste devant le repousse.", "استخدم القوة: لوّح بيدك يسار الكاميرا فيستدير يسارًا، ويمينها فيستدير يمينًا، ويد أمامه مباشرة تدفعه إلى الخلف."],
    "A memory game: the robot shows colours (lights + notes); repeat them by holding colour cards up to the camera, one by one. One more colour each round. Click a switch = new game.": ["Un jeu de mémoire : le robot montre des couleurs (lumières + notes) ; répète-les en montrant des cartes de couleur à la caméra, une par une. Une couleur de plus à chaque tour. Clic sur un bouton = nouvelle partie.", "لعبة ذاكرة: يعرض الروبوت ألوانًا (أضواء + نغمات)؛ كرّرها بعرض بطاقات ملونة أمام الكاميرا واحدة تلو الأخرى. لون إضافي في كل جولة. ضغطة زر = لعبة جديدة."],
    "Hide-and-seek with radio waves. One robot is the treasure: leave \"Treasure to find\" empty, its OLED says \"Find me: 86384c\". Hide it. On the other robots type those 6 letters: lights, LED bar and beeps get hotter as they get closer. A phone or laptop on the same Wi-Fi can be the treasure too (the last 6 characters of its Wi-Fi MAC). Click = beeps on / off.": ["Cache-cache avec les ondes radio. Un robot est le trésor : laisse « Trésor à trouver » vide, son OLED dit « Find me: 86384c ». Cache-le. Sur les autres robots, tape ces 6 lettres : lumières, barre de LED et bips chauffent quand ils s'approchent. Un téléphone ou un portable sur le même Wi-Fi peut aussi être le trésor (les 6 derniers caractères de son adresse MAC Wi-Fi). Clic = bips oui / non.", "لعبة الغميضة بموجات الراديو. روبوت واحد هو الكنز: اترك \"الكنز المطلوب\" فارغًا، فتقول شاشته \"Find me: 86384c\". خبّئه. على الروبوتات الأخرى اكتب هذه الأحرف الستة: تسخن الأضواء وشريط المصابيح والصفارات كلما اقتربت. يمكن لهاتف أو حاسوب على نفس الواي فاي أن يكون الكنز أيضًا (آخر 6 رموز من عنوان MAC للواي فاي). ضغطة = الصفارات تشغيل / إيقاف."],
    
    "Where the robot thinks it is (x, y in cm, heading, bumps), from what its wheels were told. The 🚗 Drive tab draws it.": ["Où le robot pense être (x, y en cm, cap, chocs), d'après ce qu'on a dit à ses roues. L'onglet 🚗 Conduite la dessine.", "أين يظن الروبوت أنه موجود (x، y بالسم، الاتجاه، الاصطدامات)، مما طُلب من عجلاته. تبويب 🚗 القيادة يرسمها."],
    "Start a new map from here.": ["Commencer une nouvelle carte d'ici.", "ابدأ خريطة جديدة من هنا."],
    "🧩 Blocks": ["🧩 Blocs", "🧩 الكتل"],
    "Your name": ["Ton prénom", "اسمك"],
    "✍️ Write it": ["✍️ L'écrire", "✍️ اكتبه"],
    "🎬 Film each step": ["🎬 Filmer chaque étape", "🎬 صوّر كل خطوة"],
    "Wait": ["Attendre", "انتظر"],
    "Beep": ["Bip", "صفارة"],
    "Repeat": ["Répéter", "كرّر"],
    "End repeat": ["Fin répéter", "نهاية التكرار"],
    "Tap the blocks above: they become the program below.": ["Touche les blocs ci-dessus : ils deviennent le programme ci-dessous.", "المس الكتل أعلاه: تصبح البرنامج أدناه."],
    "Type a name first (A-Z, 0-9).": ["Tape d'abord un prénom (A-Z, 0-9).", "اكتب اسمًا أولًا (A-Z، 0-9)."],
    "parts left": ["parties restantes", "الأجزاء المتبقية"],
    "Film ready in the 📷 Studio: ▶ Play or 💾 Save video.": ["Film prêt dans le 📷 Studio : ▶ Lire ou 💾 Enregistrer la vidéo.", "الفيلم جاهز في 📷 الاستوديو: ▶ تشغيل أو 💾 حفظ الفيديو."],
    "🗺️ Live map": ["🗺️ Carte en direct", "🗺️ الخريطة الحية"],
    "↺ New map": ["↺ Nouvelle carte", "↺ خريطة جديدة"],
    "Where the robot thinks it went, from what its wheels were told (Explorer, Maze, Turtle, you...). 💥 = a bump. Real wheels slip: watch the map drift away from the truth!": ["Là où le robot pense être allé, d'après ce qu'on a dit à ses roues (Explorateur, Labyrinthe, Tortue, toi...). 💥 = un choc. Les vraies roues glissent : regarde la carte s'éloigner de la vérité !", "حيث يظن الروبوت أنه ذهب، مما طُلب من عجلاته (المستكشف، المتاهة، السلحفاة، أنت...). 💥 = اصطدام. العجلات الحقيقية تنزلق: شاهد الخريطة تبتعد عن الحقيقة!"],
    "💃 Dance DJ": ["💃 DJ de danse", "💃 دي جي الرقص"],
    "🎵 Song file": ["🎵 Fichier musique", "🎵 ملف أغنية"],
    "🎤 Microphone": ["🎤 Micro", "🎤 الميكروفون"],
    "⏹ Stop DJ": ["⏹ Arrêter le DJ", "⏹ أوقف الدي جي"],
    "The page listens to the music, finds the beat, and the robot dances on it.": ["La page écoute la musique, trouve le rythme, et le robot danse dessus.", "تستمع الصفحة إلى الموسيقى، تجد الإيقاع، ويرقص الروبوت عليه."],
    "from the start": ["du départ", "من البداية"],
    "The browser only allows the microphone on https pages: use a 🎵 Song file instead.": ["Le navigateur n'autorise le micro que sur les pages https : utilise plutôt un 🎵 Fichier musique.", "المتصفح لا يسمح بالميكروفون إلا في صفحات https: استخدم 🎵 ملف أغنية بدلًا منه."],
    "🎤 Listening: play some music near the computer!": ["🎤 J'écoute : mets de la musique près de l'ordinateur !", "🎤 أستمع: شغّل موسيقى قرب الحاسوب!"],
    "No microphone: use a 🎵 Song file instead.": ["Pas de micro : utilise plutôt un 🎵 Fichier musique.", "لا ميكروفون: استخدم 🎵 ملف أغنية بدلًا منه."],
    "The red line = where the next block goes (tap a block to move it).": ["La ligne rouge = où va le prochain bloc (touche un bloc pour la déplacer).", "الخط الأحمر = مكان الكتلة التالية (المس كتلة لتحريكه)."],
    "Page opened": ["Page ouverte", "فُتحت الصفحة"],
    "The web page presses it by itself when it opens: the OLED animations pause 8 s so the page loads faster.": ["La page web l'appuie toute seule en s'ouvrant : les animations de l'OLED font une pause de 8 s pour que la page se charge plus vite.", "تضغطه صفحة الويب بنفسها عند فتحها: تتوقف رسوم الشاشة 8 ثوانٍ لتُحمَّل الصفحة أسرع."],
    "Treasure to find": ["Trésor à trouver", "الكنز المطلوب"],
    "Wi-Fi treasure: empty = this robot is the treasure; the last 6 characters of another robot's name (or of a phone's Wi-Fi MAC) = hunt it.": ["Trésor Wi-Fi : vide = ce robot est le trésor ; les 6 derniers caractères du nom d'un autre robot (ou de la MAC Wi-Fi d'un téléphone) = le chercher.", "كنز الواي فاي: فارغ = هذا الروبوت هو الكنز؛ آخر 6 رموز من اسم روبوت آخر (أو من MAC الواي فاي لهاتف) = ابحث عنه."],
    "No video: waking the camera up... (if it stays black, close the 📷 Studio or other tabs: one viewer at a time)": ["Pas de vidéo : je réveille la caméra... (si ça reste noir, ferme le 📷 Studio ou les autres onglets : un seul spectateur à la fois)", "لا فيديو: أوقظ الكاميرا... (إن بقيت سوداء أغلق 📷 الاستوديو أو التبويبات الأخرى: مشاهد واحد في كل مرة)"],
    "Start the camera again if it failed at power-on. The robot also retries by itself every 30 s for 20 minutes, and the Drive pad and Studio press it when the video won't load.": ["Relance la caméra si elle a échoué à l'allumage. Le robot réessaie aussi tout seul toutes les 30 s pendant 20 minutes, et la manette et le Studio l'appuient quand la vidéo ne vient pas.", "أعد تشغيل الكاميرا إن فشلت عند التشغيل. يعيد الروبوت المحاولة وحده كل 30 ثانية لمدة 20 دقيقة، ولوحة القيادة والاستوديو يضغطانه حين لا يأتي الفيديو."],
    "Hunt colour": ["Couleur à chasser", "اللون المطلوب"], "Last restart": ["Dernier redémarrage", "آخر إعادة تشغيل"],
    "Why the board last started: power on, brown-out (the battery or the motors pulled the voltage down), crash, watchdog, or a restart / update.": ["Pourquoi la carte a démarré la dernière fois : allumage, chute de tension (la batterie ou les moteurs ont fait baisser la tension), plantage, chien de garde, ou un redémarrage / une mise à jour.", "لماذا بدأت اللوحة آخر مرة: تشغيل، هبوط الجهد (البطارية أو المحركات خفضت الجهد)، تعطل، مؤقت المراقبة، أو إعادة تشغيل / تحديث."], "Tune": ["Mélodie", "لحن"], "Pet 🐶": ["Animal 🐶", "الحيوان الأليف 🐶"],
    "Drives slowly over paper cards on the floor: green = a dash, red = stop 3 s, blue = turn left, yellow = turn right. Program it without a screen!": ["Roule doucement sur des cartes en papier posées au sol : vert = un sprint, rouge = stop 3 s, bleu = tourner à gauche, jaune = tourner à droite. Programme-le sans écran !", "يسير ببطء فوق بطاقات ورقية على الأرض: أخضر = انطلاقة، أحمر = توقف 3 ث، أزرق = دوران يسارًا، أصفر = دوران يمينًا. برمجه دون شاشة!"],
    "Right hand on the wall: it curves right to keep touching the wall, a bump = back up and turn left. Solves any maze whose walls are joined.": ["La main droite sur le mur : il tourne doucement à droite pour toucher le mur, un choc = recule et tourne à gauche. Résout tout labyrinthe aux murs reliés.", "اليد اليمنى على الجدار: ينعطف يمينًا ليبقى ملامسًا للجدار، اصطدام = يرجع ويدور يسارًا. يحل أي متاهة جدرانها متصلة."],
    "Finds the colour you chose (Hunt colour) with the camera, turns to it and drives to it. A tune when it gets there.": ["Trouve la couleur choisie (Couleur à chasser) avec la caméra, se tourne vers elle et y va. Une mélodie à l'arrivée.", "يجد اللون الذي اخترته (اللون المطلوب) بالكاميرا، يستدير نحوه ويذهب إليه. لحن عند الوصول."],
    "The colour the Colour hunt demo looks for.": ["La couleur que cherche la démo Chasse à la couleur.", "اللون الذي يبحث عنه عرض صيد اللون."],
    "Type a tune (RTTTL, like old phone ringtones: name:d=4,o=5,b=120:c,e,g) and the buzzer plays it.": ["Tape une mélodie (RTTTL, comme les sonneries des vieux téléphones : nom:d=4,o=5,b=120:c,e,g) et le buzzer la joue.", "اكتب لحنًا (RTTTL مثل نغمات الهواتف القديمة: name:d=4,o=5,b=120:c,e,g) فتعزفه الصفارة."],
    "A robot pet: pat it (click a switch) and it purrs; too many pats = cross; in the dark it sleeps. Its joy is on the yellow ring: if it gets sad, pat it!": ["Un animal robot : caresse-le (clic sur un bouton) et il ronronne ; trop de caresses = fâché ; dans le noir il dort. Sa joie est sur l'anneau jaune : s'il devient triste, caresse-le !", "حيوان روبوت أليف: داعبه (انقر زرًا) فيخرخر؛ مداعبات كثيرة = يغضب؛ في الظلام ينام. فرحه على الحلقة الصفراء: إن حزن، داعبه!"],
    "Draw a line from the green dot (the robot, facing up): it becomes the program. 1 square = 10 cm.": ["Dessine une ligne depuis le point vert (le robot, tourné vers le haut) : elle devient le programme. 1 carreau = 10 cm.", "ارسم خطًا من النقطة الخضراء (الروبوت متجه إلى الأعلى): يصبح هو البرنامج. مربع = 10 سم."],
    "Too long: 255 characters at most (use REPEAT).": ["Trop long : 255 caractères au plus (utilise REPEAT).", "طويل جدًا: 255 حرفًا كحد أقصى (استعمل REPEAT)."],
    "🔦 LEDs": ["🔦 LED", "🔦 المصابيح"], "⚙️ Settings": ["⚙️ Réglages", "⚙️ الإعدادات"],
  };
  for (const k in EXTRA) { T[k] = EXTRA[k]; if (col >= 0) BACK.set(EXTRA[k][col], k); }
  const SHORT = { "🔦 Single LEDs (bar mode Manual)": "🔦 LEDs" };          // tab names
  const tabName = (g) => L(SHORT[g] || g);

  // ---- messages the robot writes itself ("Done: 8 steps"...): patterns
  const ERR = {
    "']' without '['": ["« ] » sans « [ »", "« ] » دون « [ »"], "REPEAT needs a number": ["REPEAT demande un nombre", "REPEAT يحتاج عددًا"],
    "REPEAT n: n must be 1 to 400": ["REPEAT n : n de 1 à 400", "REPEAT n: n من 1 إلى 400"], "REPEAT n needs [ ... ]": ["REPEAT n demande [ ... ]", "REPEAT n يحتاج [ ... ]"],
    "program too long (400 steps max)": ["programme trop long (400 étapes max)", "البرنامج طويل جدًا (400 خطوة كحد أقصى)"],
    "missing ']'": ["« ] » manquant", "« ] » ناقص"], "empty program": ["programme vide", "برنامج فارغ"],
  };
  const DYN = [
    [/^Done: (\d+) steps$/, ["Fini : $1 étapes", "انتهى: $1 خطوة"]],
    [/^Running: (\d+) steps$/, ["En cours : $1 étapes", "يعمل: $1 خطوة"]],
    [/^Running: step (\d+\/\d+)$/, ["En cours : étape $1", "يعمل: الخطوة $1"]],
    [/^Error: (.*)$/, ["Erreur : $1", "خطأ: $1"], (m) => ERR[m] ? ERR[m][col] :
      m.replace(/^unknown command (.*)$/, col ? "أمر غير معروف $1" : "commande inconnue $1")
       .replace(/^(.*) needs a number$/, col ? "$1 يحتاج عددًا" : "$1 demande un nombre")
       .replace(/^bad number in (.*)$/, col ? "عدد خاطئ في $1" : "nombre faux dans $1")],
    [/^Stopped$/, ["Arrêté", "متوقف"]], [/^stopped$/, ["arrêté", "متوقف"]], [/^running$/, ["en cours", "يعمل"]],
    [/^Ready$/, ["Prêt", "جاهز"]], [/^none yet$/, ["pas encore", "لا شيء بعد"]],
    [/^(\d+) h (\d+) min \((.*)\)$/, ["$1 h $2 min ($3)", "$1 س $2 د ($3)"], (m) => ({
      "until power off": ["jusqu'à l'extinction", "حتى الانطفاء"], "stopped by hand": ["arrêté à la main", "أُوقف يدويًا"],
      "brown-out in the first minutes: motor surge, not a battery result": ["chute de tension au début : pic des moteurs, pas un résultat de batterie", "هبوط الجهد في البداية: اندفاع المحركات، ليست نتيجة بطارية"],
      "interrupted by a restart: not a battery result": ["interrompu par un redémarrage : pas un résultat de batterie", "قُطع بإعادة تشغيل: ليست نتيجة بطارية"],
    }[m] || [m, m])[col]],
  ];
  function dyn(s) {
    if (col < 0) return null;
    const k = s.trim();
    for (const [re, out, fix] of DYN) {
      const m = k.match(re);
      if (!m) continue;
      let r = out[col];
      m.slice(1).forEach((g, i) => { r = r.replace("$" + (i + 1), fix && i === m.length - 2 ? fix(g) : g); });
      return s.replace(k, r);
    }
    return null;
  }
  function since(s) {                                    // ESPHome's "started 11 minutes 12 seconds ago"
    if (col < 0) return s;
    const U = col ? { second: "ثانية", seconds: "ثانية", minute: "دقيقة", minutes: "دقيقة", hour: "ساعة", hours: "ساعة", day: "يوم", days: "يوم" }
                  : { second: "seconde", seconds: "secondes", minute: "minute", minutes: "minutes", hour: "heure", hours: "heures", day: "jour", days: "jours" };
    return s.replace(/^started /, col ? "يعمل منذ " : "allumé depuis ").replace(/ ago$/, "")
            .replace(/\b(seconds?|minutes?|hours?|days?)\b/g, (u) => U[u]);
  }

  // ---- swap the text on the screen (light DOM and the page's shadow roots)
  const ATTRS = ["placeholder", "title", "aria-label"];
  function swap(root) {
    if (col < 0 || !root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = w.currentNode; n; n = w.nextNode()) {
      if (n.nodeType === 3) {
        const k = n.data.trim();
        if (!k || !n.parentNode || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) continue;
        if (T[k]) { n.data = n.data.replace(k, T[k][col]); continue; }
        const d = dyn(n.data);
        if (d !== null && d !== n.data) n.data = d;
      } else if (n.nodeType === 1) {
        if (n.id === "col_logs" || n.nodeName === "ESP-LOG") continue;
        for (const a of ATTRS) { const v = n.getAttribute && n.getAttribute(a); if (v && T[v.trim()]) n.setAttribute(a, T[v.trim()][col]); }
        if (n.nodeName === "INPUT" && (n.type === "submit" || n.type === "button") && T[n.value]) n.value = T[n.value][col];
      }
    }
  }
  const watched = new WeakSet();
  function watch(root) {
    if (!root || watched.has(root)) return;
    watched.add(root);
    swap(root);
    let pend = false;
    new MutationObserver(() => {
      if (pend) return;
      pend = true;
      setTimeout(() => { pend = false; swap(root); hook(); }, 60);   // (a timer also runs in a background tab)
    }).observe(root, { childList: true, subtree: true, characterData: true });
  }

  // ---- the bar: name + status on top, then the tabs on one line; the folded log
  const css = `
  #pg-bar{position:sticky;top:0;z-index:9000;padding:6px 12px 0;background:#fff;border-bottom:1px solid #0002;font:14px system-ui}
  #pg-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  #pg-top b{font-size:17px}#pg-top small{color:#666}#pg-top .sp{flex:1}
  #pg-tabs{display:flex;gap:6px;overflow-x:auto;padding:7px 0 8px;scrollbar-width:thin}
  #pg-bar button,#pg-bar select{flex:none;border:1px solid #0003;border-radius:999px;padding:5px 12px;background:#f4f6f8;cursor:pointer;font:inherit;color:#222;white-space:nowrap}
  #pg-bar button.on{background:#1565c0;color:#fff;border-color:#1565c0}
  @media (max-width:640px){#pg-tabs button .tx{display:none}#pg-tabs button{padding:5px 9px;font-size:18px}#pg-top small{display:none}}
  #pg-panel{max-width:1200px;margin:12px auto 0;padding:0 12px;font:15px system-ui}
  #pg-panel[hidden]{display:none}
  .pp{border:1px solid #0002;border-radius:14px;padding:14px;background:#fafbfc}
  .pp h3{margin:0 0 10px;font-size:17px}
  .pp .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
  .pp button{border:1px solid #0003;border-radius:10px;padding:8px 14px;background:#fff;cursor:pointer;font:inherit}
  .pp button.big{font-size:18px;padding:12px 22px;font-weight:600}
  .pp .go{background:#2e7d32;color:#fff;border-color:#2e7d32}.pp .no{background:#c62828;color:#fff;border-color:#c62828}
  .pp .warn{color:#b26a00;font-size:13px}
  .pp textarea{width:100%;box-sizing:border-box;font:16px ui-monospace,monospace;padding:10px;border-radius:10px;border:1px solid #0003;min-height:70px;direction:ltr}
  .pp-tur{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px}
  .pp-tur canvas{width:300px;height:300px;background:#fff;border:1px solid #0002;border-radius:12px}
  .pp .st{font-weight:600}
  .pp button.on{background:#1565c0;color:#fff;border-color:#1565c0}
  .pp-blk{border:1px dashed #0003;border-radius:12px;padding:8px;margin:8px 0;background:#fff}
  .pp .blk{display:flex;align-items:center;gap:6px;padding:5px 8px;margin:4px 0;border-radius:10px;color:#fff;font-weight:600;direction:ltr}
  .pp .blk input{width:4.5em;padding:4px;border-radius:6px;border:0;font:inherit}.pp .blk .sp{flex:1}
  .pp .blk-cur{height:3px;background:#c62828;border-radius:2px;margin:2px 0}.pp .blk span{cursor:pointer}
  .pp .blk button{padding:2px 8px;background:#fff3;color:#fff;border-color:#fff6}
  .pp .b-F,.pp .b-B{background:#1565c0}.pp .b-R,.pp .b-L{background:#6a1b9a}.pp .b-W{background:#546e7a}.pp .b-BEEP{background:#ef6c00}
  .pp .b-REPEAT,.pp .b-END{background:#2e7d32}.pp-blk .row button[data-k]{color:#fff;border:0}
  .pp-map{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start;margin-top:14px}
  .pp-map canvas{width:300px;height:300px;background:#fff;border:1px solid #0002;border-radius:12px}
  .pp-dj{width:60px;height:60px;border-radius:50%;background:#ef6c00;transition:transform .08s}
  .pp-pad{display:grid;grid-template-columns:repeat(3,84px);grid-template-rows:repeat(3,84px);gap:8px;touch-action:none;direction:ltr}
  .pp-pad button{font-size:34px;padding:0;border-radius:16px;user-select:none;-webkit-user-select:none}
  .pp-pad button.hold{background:#1565c0;color:#fff}
  .pp-drive{display:flex;gap:24px;flex-wrap:wrap;align-items:center}
  .pp-demos{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
  .pp-demo{border:2px solid #0001;border-radius:14px;padding:12px;background:#fff;display:flex;flex-direction:column;gap:8px}
  .pp-demo.on{border-color:#2e7d32;box-shadow:0 0 0 3px #2e7d3222}
  .pp-demo .em{font-size:40px;line-height:1}.pp-demo b{font-size:16px}.pp-demo p{margin:0;font-size:13px;color:#444;flex:1}
  @media (max-width:700px){.pp-tur{grid-template-columns:1fr}}
  /* phones: one compact bar, finger-sized controls, nothing wider than the screen */
  @media (max-width:640px){
    body{padding-bottom:72px}
    #pg-bar{padding:4px 8px 0}
    #pg-top{flex-wrap:nowrap;gap:6px}
    #pg-top b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}
    #pg-top .sp{display:none}
    #pg-bar #pg-top button,#pg-bar #pg-top select{min-height:34px;padding:4px 10px}
    #pg-bar #pg-top select{max-width:7.5em}
    #pg-tabs{padding:5px 0 6px}
    #pg-tabs button{min-height:40px;min-width:44px}
    #pg-panel{padding:0 6px;margin-top:8px}
    .pp{padding:10px;border-radius:12px}
    .pp button{min-height:42px}
    .pp button.big{padding:10px 16px;font-size:17px}
    .pp input:not([type=checkbox]):not([type=color]),.pp select{min-height:40px;font-size:16px}
    .pp input[type=checkbox]{width:22px;height:22px;vertical-align:middle}
    .pp input[type=color]{width:46px;height:40px}
    .pp textarea{font-size:16px}
    .pp-tur canvas,.pp-map canvas{width:100%;max-width:340px;height:auto;aspect-ratio:1}
    .pp-map{gap:10px}.pp-map>div{flex:1 1 100%}
    .pp-pad{grid-template-columns:repeat(3,min(84px,27vw));grid-template-rows:repeat(3,min(84px,27vw))}
    .pp-drive{gap:12px;justify-content:center}
    .pp .blk{flex-wrap:wrap;row-gap:4px}
    .pp .blk input{width:4.5em;min-height:34px}
    .pp .blk button{min-height:34px;min-width:38px}
    .pp-blk .row button[data-k]{flex:1 1 calc(50% - 8px)}
    .pp-demos{grid-template-columns:1fr}
  }
  @media (prefers-color-scheme: dark){#pg-bar{background:#1c2128}#pg-top small{color:#aaa}#pg-bar button,#pg-bar select{background:#2d333b;color:#e6e6e6;border-color:#444}
    .pp,.pp-demo{background:#1c2128;color:#e6e6e6}.pp button{background:#2d333b;color:#e6e6e6}.pp textarea,.pp-tur canvas{background:#0d1117;color:#e6e6e6}.pp-demo p{color:#bbb}}`;
  let tab = "";                                   // "" = not chosen yet: 🚗 Drive (or the first group)
  try { tab = localStorage.getItem("pg-tab") || ""; } catch (e) {}
  let picked = !!tab;
  let logOn = false;
  try { logOn = localStorage.getItem("pg-log") === "1"; } catch (e) {}

  function roots() {
    const app = document.querySelector("esp-app");
    const ar = app && app.shadowRoot;
    const table = ar && ar.querySelector("esp-entity-table");
    return { ar, sr: table && table.shadowRoot };
  }

  // our rules ride on a constructable stylesheet: nothing is added inside the page's own DOM
  const sheets = new WeakMap();
  function sheet(root) {
    let sh = sheets.get(root);
    if (!sh) { sh = new CSSStyleSheet(); sheets.set(root, sh); root.adoptedStyleSheets = [...root.adoptedStyleSheets, sh]; }
    return sh;
  }

  // phones: a control row puts its control under the name only when both don't fit;
  // buttons, lists and boxes big enough for a finger (16 px text: no zoom on focus)
  const MOBILE_ROWS = `@media (max-width:640px){
    .entity-row{flex-wrap:wrap;row-gap:6px;padding-top:6px;padding-bottom:6px;min-height:44px}
    .entity-row>div:nth-child(2){flex:1 1 45%;min-width:45%}
    .entity-row>div:nth-child(3){flex:1 1 auto;justify-content:flex-end;margin-left:auto;max-width:100%;flex-wrap:wrap;padding:0 6px;box-sizing:border-box}
    .entity-row button,.entity-row .abutton{min-height:40px;min-width:64px}
    .entity-row select{min-height:40px;font-size:16px;max-width:100%}
    .entity-row input[type=text],.entity-row input[type=number],.entity-row input:not([type]){min-height:38px;font-size:16px;max-width:100%}
    .entity-row input[type=color]{min-height:40px;width:56px}
    esp-range-slider{max-width:100%}
    .tab-container[data-pg]{column-count:1}}`;

  let shownTab = null;
  function apply() {                              // show one group (or all) and the log or not
    const { ar, sr } = roots();
    if (!sr) return;
    let shown;
    const groups = [];
    sr.querySelectorAll(".tab-header").forEach((h) => {
      const name = L.en(h.textContent);
      const box = h.nextElementSibling;
      h.dataset.pg = name;
      if (box && box.classList.contains("tab-container")) box.dataset.pg = name;
      groups.push(name);
    });
    // the page draws its groups a few at a time: until a tab is clicked, keep picking
    // (a saved tab may not be drawn yet: show Drive meanwhile, keep the wish)
    if (!picked || (tab !== "*" && !groups.includes(tab))) shown = groups.includes("🚗 Drive") ? "🚗 Drive" : groups[0] || "*";
    else shown = tab;
    if (!picked) tab = shown;
    const one = shown !== "*";
    sheet(sr).replaceSync((one ? `[data-pg]:not([data-pg="${CSS.escape(shown)}"]){display:none!important}
      .tab-header[data-pg]{display:none!important}
      @media (min-width:1100px){.tab-container[data-pg]{column-count:2;column-gap:28px}.entity-row{break-inside:avoid}}` : "") +
      "input[type=range]{direction:ltr}" + MOBILE_ROWS);
    if (ar) {
      sheet(ar).replaceSync("header>h1,header>div{display:none!important}" +
        (logOn ? "" : "#col_logs{display:none!important}main{grid-template-columns:1fr!important}#col_entities{max-width:none!important;width:100%!important}") +
        (one && shown !== "⚙️ Settings" ? '#col_entities>.tab-header,#col_entities>form[action="/update"]{display:none!important}' : ""));
    }
    bar(groups, shown);
    if (shown !== shownTab) { shownTab = shown; panel(); }
  }

  let barEl = null, lastKey = "";
  function bar(groups, shown) {
    const key = groups.join("|") + shown + logOn;
    if (barEl && key === lastKey) return;
    lastKey = key;
    if (!barEl) {
      barEl = document.createElement("div");
      barEl.id = "pg-bar";
      if (col === 1) barEl.dir = "rtl";
      const app = document.querySelector("esp-app");
      document.body.insertBefore(barEl, app || document.body.firstChild);
      setInterval(top, 1000);
    }
    barEl.textContent = "";
    const topEl = document.createElement("div");
    topEl.id = "pg-top";
    topEl.innerHTML = '<b></b><small></small><span class="sp"></span>';
    barEl.appendChild(topEl);
    const tabs = document.createElement("div");
    tabs.id = "pg-tabs";
    barEl.appendChild(tabs);
    const add = (where, label, on, fn) => {
      const b = document.createElement("button");
      const m = label.match(/^(\S+)\s+(.*)$/);          // "🚗 Conduite": icon, then the words (hidden on a phone)
      if (m) { b.textContent = m[1] + " "; const s = document.createElement("span"); s.className = "tx"; s.textContent = m[2]; b.appendChild(s); b.title = label; }
      else b.textContent = label;
      if (on) b.className = "on";
      b.addEventListener("click", fn);
      where.appendChild(b);
    };
    for (const g of groups) add(tabs, tabName(g), shown === g, () => { tab = g; picked = true; save("pg-tab", g); apply(); scrollTo(0, 0); });
    add(tabs, "☰ " + L("All"), shown === "*", () => { tab = "*"; picked = true; save("pg-tab", "*"); apply(); });
    add(topEl, L("📜 Log"), logOn, () => { logOn = !logOn; save("pg-log", logOn ? "1" : "0"); apply(); });
    const sel = document.createElement("select");
    sel.title = L("Language");
    for (const k in LANGS) {
      const o = document.createElement("option");
      o.value = k; o.textContent = "🌐 " + LANGS[k]; o.selected = k === lang;
      sel.appendChild(o);
    }
    sel.addEventListener("change", () => { save("pg-lang", sel.value); location.reload(); });
    topEl.appendChild(sel);
    top();
    const on = tabs.querySelector("button.on");
    if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function top() {                                // the robot's name and "started ... ago", from ESPHome's header
    const { ar } = roots();
    if (!barEl || !ar) return;
    const h1 = ar.querySelector("header>h1"), d = ar.querySelector("header>div");
    const b = barEl.querySelector("#pg-top b"), s = barEl.querySelector("#pg-top small");
    if (b && h1) b.textContent = h1.textContent.trim();
    if (s && d) s.textContent = since(d.textContent.trim());
  }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // ---- panels: a nicer face for some groups (the plain rows stay below)
  const enc = encodeURIComponent;
  const POST = (p) => fetch(p, { method: "POST", body: "" }).catch(() => null);
  const GET = (p) => fetch(p).then((r) => r.json()).catch(() => null);
  let panelEl = null, panelTimer = 0, panelStop = null;
  function panel() {
    if (!panelEl) {
      panelEl = document.createElement("div");
      panelEl.id = "pg-panel";
      if (col === 1) panelEl.dir = "rtl";
      barEl.after(panelEl);
    }
    clearInterval(panelTimer);
    if (panelStop) { panelStop(); panelStop = null; }
    panelEl.textContent = "";
    const make = { "🐢 Turtle": turtlePanel, "🚗 Drive": drivePanel, "🎮 Demos": demosPanel }[shownTab];
    panelEl.hidden = !make;
    if (make) make(panelEl);
    swap(panelEl);
  }
  // the panels wait 4 s after the page opens: the robot is still sending its controls
  function every(ms, fn) {
    const run = () => { if (!document.hidden && performance.now() > 4000) fn(); };
    if (performance.now() > 4000) fn(); else setTimeout(run, 4100 - performance.now());
    panelTimer = setInterval(run, ms);
  }
  const h = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; };

  // 🐢 Turtle: examples, the program, big Run / Stop, the status and a drawing of the path
  function turtlePanel(root) {
    const ex = ["Square", "Triangle", "Star", "House", "Spiral", "Zigzag", "Dance"];
    const p = h(`<div class="pp"><div class="pp-tur"><div>
      <div class="row"><b>${L("Examples")}:</b> ${ex.map((e) => `<button data-ex="${e}">${L(e)}</button>`).join("")}</div>
      <textarea spellcheck="false"></textarea>
      <div class="row"><button class="big go">${L("▶ Run")}</button><button class="big no">${L("⏹ Stop")}</button>
        <button data-draw>${L("✏️ Draw a path")}</button><button data-open>${L("📂 Open")}</button><button data-save>${L("💾 Save")}</button>
        <input type="file" accept=".txt,text/plain" hidden><span class="st"></span></div>
      <div class="row"><button data-paint>${L("🌈 Light painting")}</button><input type="color" value="#00e5ff" data-col>
        <span class="warn">${L("Dark room, phone on a stand in long-exposure (night / light trail) mode: open the shutter at 1, the robot draws the path in light.")}</span></div>
      <div class="row"><button data-blocks>${L("🧩 Blocks")}</button>
        <input data-name maxlength="12" placeholder="${L("Your name")}" style="width:9em;padding:8px;border-radius:10px;border:1px solid #0003;font:inherit">
        <select data-size>${[10, 20, 30].map((c) => `<option value="${c}"${c === 20 ? " selected" : ""}>${c} cm</option>`).join("")}</select>
        <button data-write>${L("✍️ Write it")}</button>
        <label><input type="checkbox" data-film> ${L("🎬 Film each step")}</label></div>
      <div class="pp-blk" hidden></div>
      <div class="warn">⚠️ ${L("The wheels turn: robot on the floor!")}</div></div>
      <div><canvas width="600" height="600"></canvas><div class="warn">${L("Preview of the path (1 square = 10 cm)")}</div></div></div></div>`);
    root.appendChild(p);
    const ta = p.querySelector("textarea"), cv = p.querySelector("canvas"), st = p.querySelector(".st");
    let typed = 0;
    const load = () => GET("/text/" + enc("Turtle program")).then((j) => { if (j && Date.now() - typed > 3000) { ta.value = j.value || j.state || ""; draw(cv, ta.value); } });
    load();
    ta.addEventListener("input", () => { typed = Date.now(); draw(cv, ta.value); });
    p.querySelectorAll("[data-ex]").forEach((b) => b.addEventListener("click", async () => {
      typed = 0;
      await POST(`/select/${enc("Turtle example")}/set?option=${enc(b.dataset.ex)}`);
      setTimeout(load, 400);
    }));
    // 🎬 film: the 📷 Studio takes one frame at each step (the robot's-eye movie)
    const film = p.querySelector("[data-film]");
    let filming = false, lastStep = "";
    const startFilm = () => {
      if (!film.checked || !window.cpwStudio) return;
      window.cpwStudio.open();
      filming = true; lastStep = "";
    };
    let parts = [];                                   // ✍️ a long name runs in parts
    p.querySelector(".go").addEventListener("click", async () => {
      parts = [];
      startFilm();
      await POST(`/text/${enc("Turtle program")}/set?value=${enc(ta.value.trim())}`);
      await POST("/button/" + enc("Turtle: run") + "/press");
    });
    // 🧩 blocks: tap a block to add it, ▲ ▼ to move, ✕ to remove; they write the program
    const blk = p.querySelector(".pp-blk");
    let blocks = [];
    try { blocks = JSON.parse(localStorage.getItem("pg-blocks") || "[]"); } catch (e) {}
    let cursor = blocks.length;
    const matchEnd = (i) => { let d = 0; for (let j = i; j < blocks.length; j++) { if (blocks[j].k === "REPEAT") d++; else if (blocks[j].k === "END" && !--d) return j; } return -1; };
    const KINDS = { F: ["⬆", "Forward", 20, "cm"], B: ["⬇", "Back", 20, "cm"], R: ["↪", "Right", 90, "°"], L: ["↩", "Left", 90, "°"],
      W: ["⏸", "Wait", 1, "s"], BEEP: ["🔔", "Beep"], REPEAT: ["🔁", "Repeat", 4, "×"], END: ["⏹", "End repeat"] };
    const blocksToText = () => {
      let depth = 0;
      const out = blocks.map((b) => {
        if (b.k === "REPEAT") { depth++; return `REPEAT ${b.n} [`; }
        if (b.k === "END") { if (!depth) return ""; depth--; return "]"; }
        return b.k === "BEEP" ? "BEEP" : b.k + b.n;
      }).filter(Boolean);
      while (depth-- > 0) out.push("]");
      return out.join(" ");
    };
    function renderBlocks() {
      save("pg-blocks", JSON.stringify(blocks));
      blk.textContent = "";
      const pal = h(`<div class="row">${Object.entries(KINDS).map(([k, v]) => `<button data-k="${k}" class="b-${k}">${v[0]} ${L(v[1])}</button>`).join("")}
        <button data-clear class="no">🗑</button></div>`);
      blk.appendChild(pal);
      // new blocks go in at the cursor (inside an open repeat); ⏹ steps out of it
      pal.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.k;
        if (k === "END" && blocks[cursor] && blocks[cursor].k === "END") cursor++;
        else if (k === "REPEAT") { blocks.splice(cursor, 0, { k, n: KINDS[k][2] }, { k: "END" }); cursor++; }
        else blocks.splice(cursor++, 0, { k, n: KINDS[k][2] });
        renderBlocks();
      }));
      pal.querySelector("[data-clear]").addEventListener("click", () => { blocks = []; cursor = 0; renderBlocks(); });
      cursor = Math.max(0, Math.min(cursor, blocks.length));
      const mark = () => blk.appendChild(h(`<div class="blk-cur" style="margin-inline-start:${depth * 28}px"></div>`));
      let depth = 0;
      blocks.forEach((b, i) => {
        if (i === cursor) mark();
        if (b.k === "END" && depth) depth--;
        const v = KINDS[b.k];
        const row = h(`<div class="blk b-${b.k}" style="margin-inline-start:${depth * 28}px"><span>${v[0]} ${L(v[1])}</span>
          ${v[2] != null ? `<input type="number" value="${b.n}" min="1" max="${b.k === "REPEAT" ? 400 : 360}"> ${v[3]}` : ""}
          <span class="sp"></span><button data-up>▲</button><button data-dn>▼</button><button data-x>✕</button></div>`);
        if (b.k === "REPEAT") depth++;
        const inp = row.querySelector("input");
        if (inp) inp.addEventListener("change", () => { b.n = Math.max(1, +inp.value || 1); sync(); });
        row.querySelector("[data-up]").addEventListener("click", () => { if (i) { [blocks[i - 1], blocks[i]] = [blocks[i], blocks[i - 1]]; renderBlocks(); } });
        row.querySelector("[data-dn]").addEventListener("click", () => { if (i < blocks.length - 1) { [blocks[i + 1], blocks[i]] = [blocks[i], blocks[i + 1]]; renderBlocks(); } });
        row.querySelector("[data-x]").addEventListener("click", () => {
          const pair = b.k === "REPEAT" ? matchEnd(i) : -1;   // a repeat goes with its end
          if (pair > 0) blocks.splice(pair, 1);
          blocks.splice(i, 1);
          if (cursor > i) cursor -= pair > 0 && pair < cursor ? 2 : 1;
          renderBlocks();
        });
        row.querySelector("span").addEventListener("click", () => { cursor = i + 1; renderBlocks(); });
        blk.appendChild(row);
      });
      if (cursor >= blocks.length) mark();
      blk.appendChild(h(`<div class="warn">${L("Tap the blocks above: they become the program below.")} ${L("The red line = where the next block goes (tap a block to move it).")}</div>`));
      sync();
    }
    function sync() {
      if (blk.hidden) return;
      save("pg-blocks", JSON.stringify(blocks));
      typed = Date.now();
      ta.value = blocksToText();
      draw(cv, ta.value);
      st.textContent = ta.value.length > 255 ? L("Too long: 255 characters at most (use REPEAT).") : "";
    }
    p.querySelector("[data-blocks]").addEventListener("click", (e) => {
      blk.hidden = !blk.hidden;
      e.currentTarget.classList.toggle("on", !blk.hidden);
      if (!blk.hidden) renderBlocks();
    });
    // ✍️ write a name: block letters, the robot draws them one after the other
    p.querySelector("[data-write]").addEventListener("click", async () => {
      const name = p.querySelector("[data-name]").value;
      const progs = nameToTurtle(name, +p.querySelector("[data-size]").value);
      if (!progs.length) { st.textContent = L("Type a name first (A-Z, 0-9)."); return; }
      typed = Date.now();
      ta.value = progs.join(" ");
      drawSteps(cv, progs.join(" "));
      parts = progs.slice();
      startFilm();
      const runPart = async () => {
        const prog = parts.shift();
        await POST(`/text/${enc("Turtle program")}/set?value=${enc(prog)}`);
        await POST("/button/" + enc("Turtle: run") + "/press");
      };
      await runPart();
      partNext = runPart;
    });
    let partNext = null, partSeen = "";
    p.querySelector(".no").addEventListener("click", () => POST("/button/" + enc("Turtle: stop") + "/press"));
    // ✏️ draw a path: the line becomes F / R / L commands (the robot starts at the
    // green dot, facing up; 1 square = 10 cm, so the canvas is 2 m across)
    const PX = 3;                                    // canvas pixels per cm
    let drawing = false, pts = [];
    function sheetGrid() {
      const g = cv.getContext("2d"), W = cv.width;
      g.clearRect(0, 0, W, W);
      g.strokeStyle = "#0002"; g.lineWidth = 1;
      for (let c = 0; c <= W; c += 10 * PX) { g.beginPath(); g.moveTo(c, 0); g.lineTo(c, W); g.stroke(); g.beginPath(); g.moveTo(0, c); g.lineTo(W, c); g.stroke(); }
      g.fillStyle = "#2e7d32"; g.beginPath(); g.arc(W / 2, W * 0.8, 12, 0, 7); g.fill();
      g.fillStyle = "#555"; g.font = "22px system-ui"; g.fillText("↑", W / 2 - 6, W * 0.8 - 18);
    }
    const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    p.querySelector("[data-draw]").addEventListener("click", () => {
      drawing = true; pts = [[cv.width / 2, cv.width * 0.8]];
      sheetGrid();
      st.textContent = L("Draw a line from the green dot (the robot, facing up): it becomes the program. 1 square = 10 cm.");
      cv.style.cursor = "crosshair"; cv.style.touchAction = "none";
    });
    cv.addEventListener("pointerdown", (e) => { if (!drawing) return; cv.setPointerCapture(e.pointerId); pts.push(at(e)); });
    cv.addEventListener("pointermove", (e) => {
      if (!drawing || !cv.hasPointerCapture(e.pointerId)) return;
      const q = at(e), l = pts[pts.length - 1];
      if (Math.hypot(q[0] - l[0], q[1] - l[1]) < 4) return;
      pts.push(q);
      const g = cv.getContext("2d");
      g.strokeStyle = "#1565c0"; g.lineWidth = 6; g.lineCap = "round";
      g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(q[0], q[1]); g.stroke();
    });
    cv.addEventListener("pointerup", () => {
      if (!drawing || pts.length < 3) return;
      drawing = false; cv.style.cursor = ""; cv.style.touchAction = "";
      let prog = "";
      for (let eps = 8; eps < 200; eps *= 1.5) {     // simpler and simpler until it fits in 255 characters
        prog = pathToTurtle(simplify(pts, eps), PX);
        if (prog.length <= 255) break;
      }
      typed = Date.now();
      ta.value = prog;
      draw(cv, prog);                                // the robot's own path, from the program
      st.textContent = "";
    });
    // 🌈 light painting: LEDs on in a colour, 3-2-1, run the program, LEDs off at the end
    p.querySelector("[data-paint]").addEventListener("click", async () => {
      const hex = p.querySelector("[data-col]").value, r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
      const auto = await GET("/switch/" + enc("Status LEDs auto"));
      await POST("/switch/" + enc("Status LEDs auto") + "/turn_off");          // or it turns amber while driving
      await POST(`/text/${enc("Turtle program")}/set?value=${enc(ta.value.trim())}`);
      for (const n of ["3", "2", "1"]) { st.textContent = n + "…"; await POST(`/text/Tune/set?value=${enc("c:d=8,o=6,b=200:c")}`); await new Promise((z) => setTimeout(z, 1000)); }
      await POST(`/light/${enc("RGB LEDs")}/turn_on?r=${r}&g=${g}&b=${b}&brightness=255`);
      await POST("/button/" + enc("LED bar all on") + "/press");
      await POST("/button/" + enc("Turtle: run") + "/press");
      const t0 = Date.now();
      for (;;) {
        await new Promise((z) => setTimeout(z, 700));
        const j = await GET("/text_sensor/" + enc("Turtle status"));
        if (Date.now() - t0 > 300000 || (j && /^(Done|Error|Stopped)/.test(j.state || "") && Date.now() - t0 > 1500)) break;
      }
      await POST(`/light/${enc("RGB LEDs")}/turn_off`);
      await POST("/button/" + enc("LED bar all off") + "/press");
      if (auto && auto.value) POST("/switch/" + enc("Status LEDs auto") + "/turn_on");
    });
    // files: the same as robot.py turtle FILE (one or more commands per line, # = a comment)
    const file = p.querySelector("input[type=file]");
    p.querySelector("[data-open]").addEventListener("click", () => file.click());
    file.addEventListener("change", async () => {
      const f = file.files[0];
      if (!f) return;
      const prog = (await f.text()).split(/\r?\n/).map((l) => l.split("#")[0].trim()).filter(Boolean).join(" ");
      file.value = "";
      typed = Date.now();
      ta.value = prog;
      draw(cv, prog);
      st.textContent = prog.length > 255 ? L("Too long: 255 characters at most (use REPEAT).") : f.name;
    });
    p.querySelector("[data-save]").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["# Turtle program for the ESP32-CAM robot\n" + ta.value.trim() + "\n"], { type: "text/plain" }));
      a.download = "turtle.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
    every(400, () => GET("/text_sensor/" + enc("Turtle status")).then((j) => {
      if (!j) return;
      const s0 = j.state || "";
      st.textContent = (dyn(s0) || L(s0)) + (parts.length ? " · " + L("parts left") + ": " + parts.length : "");
      if (filming && /^Running: step/.test(s0) && s0 !== lastStep) { lastStep = s0; setTimeout(() => window.cpwStudio.frame(), 150); }
      if (/^(Done|Error|Stopped)/.test(s0) && s0 !== partSeen) {
        partSeen = s0;
        if (parts.length && /^Done/.test(s0) && partNext) setTimeout(partNext, 600);
        else {
          parts = [];
          if (filming) { filming = false; setTimeout(() => window.cpwStudio.frame(), 300);
            st.textContent += " · 🎬 " + L("Film ready in the 📷 Studio: ▶ Play or 💾 Save video."); }
        }
      }
      if (/^Running/.test(s0)) partSeen = "";
    }));
    if (!blk.hidden) renderBlocks();
  }

  // ✍️ block letters drawn in one stroke (some lines twice): x 0..2, y 0..4 (up),
  // each starts at its bottom left and ends at its bottom right; the baseline joins them
  const FONT = {
    A: "0,0 1,4 2,0 1.5,2 .5,2 1.5,2 2,0", B: "0,0 0,4 1.5,4 2,3.5 2,2.5 1.5,2 0,2 1.5,2 2,1.5 2,.5 1.5,0 0,0 2,0",
    C: "0,0 0,4 2,4 0,4 0,0 2,0", D: "0,0 0,4 1,4 2,3 2,1 1,0 0,0 2,0", E: "0,0 0,4 2,4 0,4 0,2 1.5,2 0,2 0,0 2,0",
    F: "0,0 0,4 2,4 0,4 0,2 1.5,2 0,2 0,0 2,0", G: "0,0 0,4 2,4 0,4 0,0 2,0 2,2 1,2 2,2 2,0", H: "0,0 0,4 0,2 2,2 2,4 2,0",
    I: "0,0 1,0 1,4 0,4 2,4 1,4 1,0 2,0", J: "0,0 0,1 0,0 2,0 2,4 1,4 2,4 2,0", K: "0,0 0,4 0,2 2,4 0,2 2,0",
    L: "0,0 0,4 0,0 2,0", M: "0,0 0,4 1,2 2,4 2,0", N: "0,0 0,4 2,0 2,4 2,0", O: "0,0 0,4 2,4 2,0",
    P: "0,0 0,4 2,4 2,2 0,2 0,0 2,0", Q: "0,0 0,4 2,4 2,0 1,1 2,0", R: "0,0 0,4 2,4 2,2 0,2 2,0",
    S: "0,0 2,0 2,2 0,2 0,4 2,4 0,4 0,2 2,2 2,0", T: "0,0 1,0 1,4 0,4 2,4 1,4 1,0 2,0", U: "0,0 0,4 0,0 2,0 2,4 2,0",
    V: "0,0 1,0 0,4 1,0 2,4 1,0 2,0", W: "0,0 0,4 0,0 1,2 2,0 2,4 2,0", X: "0,0 2,4 1,2 0,4 2,0", Y: "0,0 1,0 1,2 0,4 1,2 2,4 1,2 1,0 2,0",
    Z: "0,0 2,4 0,4 2,4 0,0 2,0", 0: "0,0 0,4 2,4 2,0 0,0 2,4 2,0", 1: "0,0 1,0 1,4 0,3 1,4 1,0 2,0",
    2: "0,0 0,2 2,2 2,4 0,4 2,4 2,2 0,2 0,0 2,0", 3: "0,0 2,0 2,2 0,2 2,2 2,4 0,4 2,4 2,0", 4: "0,0 2,0 2,4 2,2 0,2 0,4 0,2 2,2 2,0",
    5: "0,0 2,0 2,2 0,2 0,4 2,4 0,4 0,2 2,2 2,0", 6: "0,0 0,4 2,4 0,4 0,0 2,0 2,2 0,2 2,2 2,0", 7: "0,0 1,0 2,4 0,4 2,4 1,0 2,0",
    8: "0,0 0,4 2,4 2,0 0,0 0,2 2,2 2,0", 9: "0,0 2,0 2,4 0,4 0,2 2,2 2,0", " ": "0,0 2,0",
  };
  function nameToTurtle(name, cm) {
    const u = cm / 4, pts = [];
    let x0 = 0;
    for (const ch of name.toUpperCase()) {
      const f = FONT[ch];
      if (!f) continue;
      for (const xy of f.split(" ")) { const [a, b] = xy.split(",").map(Number); pts.push([(x0 + a) * u, -b * u]); }
      x0 += 3;                                       // 1 unit gap: the baseline joins the letters
    }
    if (pts.length < 2) return [];
    const steps = pathToTurtle(pts, 1).split(" ").filter(Boolean);
    const progs = [];                                // each part fits the 255-character program
    let cur = "";
    for (const s of steps) {
      if (cur && (cur + " " + s).length > 250) { progs.push(cur); cur = ""; }
      cur = cur ? cur + " " + s : s;
    }
    if (cur) progs.push(cur);
    return progs;
  }
  // the preview of a program longer than one run (draw() stops at 400 steps)
  function drawSteps(cv, src) { draw(cv, src.split(" ").slice(0, 400).join(" ")); }
  // Ramer-Douglas-Peucker: keep the corners of a hand-drawn line, drop the wobble
  function simplify(p, eps) {
    if (p.length < 3) return p;
    const [a, b] = [p[0], p[p.length - 1]];
    let far = 0, at = 0;
    for (let i = 1; i < p.length - 1; i++) {
      const d = Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
      if (d > far) { far = d; at = i; }
    }
    if (far <= eps) return [a, b];
    return simplify(p.slice(0, at + 1), eps).slice(0, -1).concat(simplify(p.slice(at), eps));
  }
  // points (canvas pixels, y down) -> "F.. R.. L.." for a robot facing up
  function pathToTurtle(p, pxPerCm) {
    let head = -90, out = [];
    for (let i = 1; i < p.length; i++) {
      const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1];
      const cm = Math.round(Math.hypot(dx, dy) / pxPerCm);
      if (cm < 2) continue;
      let turn = Math.atan2(dy, dx) * 180 / Math.PI - head;
      turn = ((turn + 540) % 360) - 180;              // -180 .. 180, + = right (y points down)
      turn = Math.round(turn / 5) * 5;
      if (turn > 0) out.push("R" + turn); else if (turn < 0) out.push("L" + -turn);
      head += turn;
      out.push("F" + cm);
    }
    return out.join(" ");
  }
  function parseTurtle(src) {                     // the same commands as the firmware (demo_logic.h)
    const tk = src.toUpperCase().replace(/\[/g, " [ ").replace(/\]/g, " ] ").split(/[\s,;]+/).filter(Boolean);
    let i = 0;
    function block(end) {
      const out = [];
      while (i < tk.length) {
        const t = tk[i++];
        if (t === "]") { if (end) return out; throw "']'"; }
        if (t === "REPEAT") {
          const n = +tk[i++];
          if (!(n >= 1 && n <= 400) || tk[i++] !== "[") throw "REPEAT";
          const b = block(true);
          for (let k = 0; k < n && out.length < 400; k++) out.push(...b);
          continue;
        }
        const m = t.match(/^([A-Z]+)(-?[\d.]*)$/);
        if (!m) throw t;
        let num = m[2];
        if (!num && m[1] !== "BEEP" && /^-?[\d.]+$/.test(tk[i] || "")) num = tk[i++];
        const op = { F: "F", FD: "F", FORWARD: "F", B: "B", BK: "B", BACK: "B", R: "R", RT: "R", RIGHT: "R", L: "L", LT: "L", LEFT: "L", W: "W", WAIT: "W", BEEP: "BEEP", SPEED: "S" }[m[1]];
        if (!op) throw t;
        out.push([op, +num || 0]);
        if (out.length > 400) throw "400";
      }
      if (end) throw "[";
      return out;
    }
    return block(false);
  }
  function draw(cv, src) {
    const g = cv.getContext("2d"), W = cv.width;
    g.clearRect(0, 0, W, W);
    let steps;
    try { steps = parseTurtle(src); } catch (e) { g.fillStyle = "#c62828"; g.font = "28px system-ui"; g.fillText("⚠️ " + e, 20, 50); return; }
    let x = 0, y = 0, a = -Math.PI / 2;
    const pts = [[0, 0]], beeps = [];
    for (const [op, n] of steps) {
      if (op === "F" || op === "B") { const d = op === "F" ? n : -n; x += Math.cos(a) * d; y += Math.sin(a) * d; pts.push([x, y]); }
      else if (op === "R") a += n * Math.PI / 180;
      else if (op === "L") a -= n * Math.PI / 180;
      else if (op === "BEEP") beeps.push([x, y]);
    }
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    const span = Math.max(maxx - minx, maxy - miny, 40), k = (W - 80) / span;
    const ox = W / 2 - (minx + maxx) / 2 * k, oy = W / 2 - (miny + maxy) / 2 * k;
    g.strokeStyle = "#0001"; g.lineWidth = 1;
    for (let c = (ox % (10 * k)); c < W; c += 10 * k) { g.beginPath(); g.moveTo(c, 0); g.lineTo(c, W); g.stroke(); }
    for (let c = (oy % (10 * k)); c < W; c += 10 * k) { g.beginPath(); g.moveTo(0, c); g.lineTo(W, c); g.stroke(); }
    g.strokeStyle = "#1565c0"; g.lineWidth = 6; g.lineJoin = g.lineCap = "round";
    g.beginPath(); pts.forEach(([px, py], j) => (j ? g.lineTo : g.moveTo).call(g, ox + px * k, oy + py * k)); g.stroke();
    g.fillStyle = "#ffb300"; beeps.forEach(([px, py]) => { g.beginPath(); g.arc(ox + px * k, oy + py * k, 9, 0, 7); g.fill(); });
    g.fillStyle = "#2e7d32"; g.beginPath(); g.arc(ox, oy, 11, 0, 7); g.fill();
    const ex = ox + x * k, ey = oy + y * k;                     // the robot at the end, pointing its way
    g.fillStyle = "#c62828"; g.beginPath();
    g.moveTo(ex + Math.cos(a) * 22, ey + Math.sin(a) * 22);
    g.lineTo(ex + Math.cos(a + 2.5) * 16, ey + Math.sin(a + 2.5) * 16);
    g.lineTo(ex + Math.cos(a - 2.5) * 16, ey + Math.sin(a - 2.5) * 16); g.fill();
  }

  // 🚗 Drive: hold-to-drive arrows (like the Drive pad: Drive X / Drive Y, 6 times a second)
  function drivePanel(root) {
    const p = h(`<div class="pp"><div class="pp-drive"><div class="pp-pad">
      <button data-v="-60,90">↖</button><button data-v="0,100">⬆</button><button data-v="60,90">↗</button>
      <button data-v="-100,0">⬅</button><button data-stop class="no">⏹</button><button data-v="100,0">➡</button>
      <button data-v="-60,-90">↙</button><button data-v="0,-100">⬇</button><button data-v="60,-90">↘</button></div>
      <div><div class="row">${["Slow 🐢", "Normal", "Turbo 🚀"].map((s) => `<button data-sp="${s}">${L(s)}</button>`).join("")}</div>
      <div class="row"><button class="big" data-pad>${L("🎮 Drive pad with the camera")}</button></div>
      <div class="row"><button data-rec>${L("⏺ Record")}</button><button data-replay class="go">${L("▶ Replay")}</button></div>
      <div class="warn" data-recst></div>
      <p class="warn">${L("Hold an arrow to drive; let go and it stops. Keyboard: arrows, space = stop.")}<br>⚠️ ${L("The wheels turn: robot on the floor!")}</p></div></div>
      <div class="pp-map"><div><b>${L("🗺️ Live map")}</b><br><canvas width="600" height="600"></canvas>
        <div class="row"><button data-mapreset>${L("↺ New map")}</button><span class="warn" data-mapst></span></div></div>
      <div style="flex:1;min-width:240px"><p class="warn">${L("Where the robot thinks it went, from what its wheels were told (Explorer, Maze, Turtle, you...). 💥 = a bump. Real wheels slip: watch the map drift away from the truth!")}</p>
        <b>${L("💃 Dance DJ")}</b>
        <div class="row"><button data-song>${L("🎵 Song file")}</button><input type="file" accept="audio/*" hidden data-songf>
          <button data-mic>${L("🎤 Microphone")}</button><button data-djstop class="no">${L("⏹ Stop DJ")}</button><div class="pp-dj"></div></div>
        <div class="warn" data-djst>${L("The page listens to the music, finds the beat, and the robot dances on it.")}</div></div></div></div>`);
    root.appendChild(p);
    let v = null, timer = 0, held = null;
    const send = () => { if (v) { POST(`/number/Drive%20X/set?value=${v[0]}`); POST(`/number/Drive%20Y/set?value=${v[1]}`); } };
    // ⏺ record: each move held = a Turtle step, from the calibration (cm/s, °/s at full stick)
    let rec = null, moveT0 = 0;
    const recSt = p.querySelector("[data-recst]"), recBtn = p.querySelector("[data-rec]");
    const note = (xy, ms) => {
      if (!rec || !xy || ms < 120) return;
      const s = ms / 1000, [x, y] = xy, turn = Math.abs(x) / (Math.abs(x) + Math.abs(y));
      const deg = Math.round(s * turn * rec.dps / 5) * 5, cm = Math.round(s * (1 - turn) * rec.cms);
      if (deg >= 5) rec.steps.push((x > 0 ? "R" : "L") + deg);
      if (cm >= 2) rec.steps.push((y > 0 ? "F" : "B") + cm);
      recSt.textContent = L("Recording: drive with the arrows...") + " " + rec.steps.join(" ");
    };
    recBtn.addEventListener("click", async () => {
      if (rec) {                                     // stop: the recording becomes the Turtle program
        const prog = rec.steps.join(" ").slice(0, 255);
        rec = null; recBtn.textContent = L("⏺ Record");
        if (!prog) { recSt.textContent = L("Nothing recorded yet."); return; }
        await POST(`/text/${enc("Turtle program")}/set?value=${enc(prog)}`);
        recSt.textContent = L("Recorded (also in 🐢 Turtle, to save or change):") + " " + prog;
        return;
      }
      const [c, d] = await Promise.all([GET("/number/" + enc("Turtle cm per second")), GET("/number/" + enc("Turtle degrees per second"))]);
      rec = { steps: [], cms: c ? +c.value || 20 : 20, dps: d ? +d.value || 180 : 180 };
      recBtn.textContent = L("⏹ Stop recording");
      recSt.textContent = L("Recording: drive with the arrows...");
    });
    p.querySelector("[data-replay]").addEventListener("click", () => POST("/button/" + enc("Turtle: run") + "/press"));
    const go = (xy, b) => { if (v) note(v, Date.now() - moveT0); moveT0 = Date.now(); v = xy; if (held) held.classList.remove("hold"); held = b; if (b) b.classList.add("hold"); send(); clearInterval(timer); timer = setInterval(send, 160); };
    const stop = () => {
      if (!v) return;
      note(v, Date.now() - moveT0);
      v = null; clearInterval(timer); if (held) held.classList.remove("hold"); held = null;
      POST("/number/Drive%20X/set?value=0"); POST("/number/Drive%20Y/set?value=0");
    };
    p.querySelectorAll("[data-v]").forEach((b) => {
      const xy = b.dataset.v.split(",").map(Number);
      b.addEventListener("pointerdown", (e) => { b.setPointerCapture(e.pointerId); go(xy, b); });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => b.addEventListener(ev, stop));
    });
    p.querySelector("[data-stop]").addEventListener("click", () => { stop(); POST("/button/Stop/press"); });
    p.querySelectorAll("[data-sp]").forEach((b) => b.addEventListener("click", () => POST(`/select/${enc("Speed preset")}/set?option=${enc(b.dataset.sp)}`)));
    p.querySelector("[data-pad]").addEventListener("click", () => { const b = document.getElementById("dp-btn"); if (b) b.click(); });
    const KEYS = { ArrowUp: [0, 100], ArrowDown: [0, -100], ArrowLeft: [-100, 0], ArrowRight: [100, 0] };
    const kd = (e) => {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.composedPath()[0] || {}).tagName || "")) return;
      if (KEYS[e.key]) { e.preventDefault(); if (!e.repeat) go(KEYS[e.key], null); }
      else if (e.key === " ") { e.preventDefault(); stop(); POST("/button/Stop/press"); }
    };
    const ku = (e) => { if (KEYS[e.key]) stop(); };
    addEventListener("keydown", kd); addEventListener("keyup", ku); addEventListener("blur", stop);

    // 🗺️ live map: "x,y,heading,bumps" from the robot (cm, its own dead reckoning)
    const mcv = p.querySelector(".pp-map canvas"), mst = p.querySelector("[data-mapst]");
    let trail = [], bumpsAt = [], lastBumps = -1, lastMap = "";
    try { const m = JSON.parse(sessionStorage.getItem("pg-map") || "{}"); trail = m.t || []; bumpsAt = m.b || []; } catch (e) {}
    function drawMap(pose) {
      const g = mcv.getContext("2d"), W = mcv.width;
      g.clearRect(0, 0, W, W);
      const xs = trail.map((q) => q[0]).concat([0]), ys = trail.map((q) => q[1]).concat([0]);
      const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
      const span = Math.max(maxx - minx, maxy - miny, 100), k = (W - 80) / span;
      const cx = W / 2 - (minx + maxx) / 2 * k, cy = W / 2 + (miny + maxy) / 2 * k;
      const P = (q) => [cx + q[0] * k, cy - q[1] * k];
      g.strokeStyle = "#0001"; g.lineWidth = 1;                  // 10 cm squares (50 cm when far)
      const step = (span > 400 ? 50 : 10) * k;
      for (let c = cx % step; c < W; c += step) { g.beginPath(); g.moveTo(c, 0); g.lineTo(c, W); g.stroke(); }
      for (let c = cy % step; c < W; c += step) { g.beginPath(); g.moveTo(0, c); g.lineTo(W, c); g.stroke(); }
      g.strokeStyle = "#1565c0"; g.lineWidth = 5; g.lineJoin = g.lineCap = "round";
      g.beginPath(); trail.forEach((q, i) => { const [a, b] = P(q); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.stroke();
      g.fillStyle = "#2e7d32"; g.beginPath(); g.arc(...P([0, 0]), 9, 0, 7); g.fill();
      g.font = "28px system-ui"; g.textAlign = "center"; g.textBaseline = "middle";
      bumpsAt.forEach((q) => g.fillText("💥", ...P(q)));
      if (pose) {
        const [a, b] = P(pose), r = pose[2] * Math.PI / 180;       // the robot, pointing its way
        g.fillStyle = "#c62828"; g.beginPath();
        g.moveTo(a + Math.sin(r) * 22, b - Math.cos(r) * 22);
        g.lineTo(a + Math.sin(r + 2.5) * 16, b - Math.cos(r + 2.5) * 16);
        g.lineTo(a + Math.sin(r - 2.5) * 16, b - Math.cos(r - 2.5) * 16); g.fill();
      }
    }
    drawMap(null);
    p.querySelector("[data-mapreset]").addEventListener("click", async () => {
      await POST("/button/" + enc("Live map: reset") + "/press");
      trail = []; bumpsAt = []; lastBumps = 0; lastMap = "";
      sessionStorage.removeItem("pg-map");
      drawMap([0, 0, 0]);
    });
    every(400, () => GET("/text_sensor/" + enc("Live map")).then((j) => {
      if (!j || !j.state || j.state === lastMap) return;
      lastMap = j.state;
      const [x, y, hd, bumps] = j.state.split(",").map(Number);
      if ([x, y, hd, bumps].some(isNaN)) return;
      const l = trail[trail.length - 1];
      if (!l || Math.hypot(l[0] - x, l[1] - y) >= 1) trail.push([x, y]);
      if (trail.length > 3000) trail.splice(0, 1000);
      if (lastBumps >= 0 && bumps > lastBumps) bumpsAt.push([x, y]);
      lastBumps = bumps;
      try { sessionStorage.setItem("pg-map", JSON.stringify({ t: trail, b: bumpsAt })); } catch (e) {}
      mst.textContent = `${Math.round(Math.hypot(x, y))} cm ${L("from the start")} · ${bumps} 💥`;
      drawMap([x, y, hd]);
    }));

    // 💃 Dance DJ: the beat = a sudden jump of the bass in the music
    const djSt = p.querySelector("[data-djst]"), djDot = p.querySelector(".pp-dj"), songF = p.querySelector("[data-songf]");
    let ac = null, src = null, audio = null, djTimer = 0, micStream = null;
    const MOVES = [[-100, 0], [100, 0], [100, 0], [-100, 0], [0, 100], [0, -100], [-100, 0], [100, 0]];
    let move = 0, lastBeat = 0;
    const hist = [];
    function djStop() {
      clearInterval(djTimer); djTimer = 0;
      if (audio) { audio.pause(); audio = null; }
      if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
      if (src) { try { src.disconnect(); } catch (e) {} src = null; }
      POST("/number/Drive%20X/set?value=0"); POST("/number/Drive%20Y/set?value=0");
      djDot.style.transform = "";
    }
    function djStart(node, label) {
      const an = ac.createAnalyser();
      an.fftSize = 1024;
      node.connect(an);
      const bins = new Uint8Array(an.frequencyBinCount), bass = Math.max(2, Math.round(150 / (ac.sampleRate / an.fftSize)));
      hist.length = 0;
      djSt.textContent = label;
      djTimer = setInterval(() => {
        an.getByteFrequencyData(bins);
        let e = 0;
        for (let i = 1; i < bass; i++) e += bins[i] * bins[i];
        e /= bass;
        const avg = hist.length ? hist.reduce((a, b) => a + b, 0) / hist.length : e;
        hist.push(e); if (hist.length > 40) hist.shift();
        const now = performance.now();
        djDot.style.transform = `scale(${1 + Math.min(1, e / 40000)})`;
        if (hist.length > 20 && e > avg * 1.35 && e > 3000 && now - lastBeat > 330) {   // a beat!
          lastBeat = now;
          const [x, y] = MOVES[move++ % MOVES.length];
          POST(`/number/Drive%20X/set?value=${x}`); POST(`/number/Drive%20Y/set?value=${y}`);
          setTimeout(() => { POST("/number/Drive%20X/set?value=0"); POST("/number/Drive%20Y/set?value=0"); }, 200);
          djDot.style.background = ["#ef6c00", "#1565c0", "#2e7d32", "#c2185b"][move % 4];
        }
      }, 30);
    }
    p.querySelector("[data-song]").addEventListener("click", () => songF.click());
    songF.addEventListener("change", () => {
      const f = songF.files[0];
      if (!f) return;
      djStop();
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
      audio = new Audio(URL.createObjectURL(f));
      audio.onended = djStop;
      src = ac.createMediaElementSource(audio);
      src.connect(ac.destination);
      audio.play();
      djStart(src, "🎵 " + f.name);
      songF.value = "";
    });
    p.querySelector("[data-mic]").addEventListener("click", async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        djSt.textContent = L("The browser only allows the microphone on https pages: use a 🎵 Song file instead.");
        return;
      }
      djStop();
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        ac.resume();
        src = ac.createMediaStreamSource(micStream);
        djStart(src, L("🎤 Listening: play some music near the computer!"));
      } catch (e) { djSt.textContent = L("No microphone: use a 🎵 Song file instead."); }
    });
    p.querySelector("[data-djstop]").addEventListener("click", () => { djStop(); djSt.textContent = L("The page listens to the music, finds the beat, and the robot dances on it."); });

    panelStop = () => { stop(); djStop(); removeEventListener("keydown", kd); removeEventListener("keyup", ku); removeEventListener("blur", stop); };
  }

  // 🎮 Demos: one card per demo, the one running is green
  function demosPanel(root) {
    const p = h(`<div class="pp"><div class="row"><button class="big no" data-stop>${L("⏹ Stop all")}</button><span class="st"></span>
      <span class="warn">⚠️ ${L("The wheels turn: robot on the floor!")}</span></div><div class="pp-demos"></div></div>`);
    root.appendChild(p);
    const grid = p.querySelector(".pp-demos"), st = p.querySelector(".st");
    const help = new Map();
    for (const [, items] of window.cpwHELP || []) for (const [n, t] of items) if (n.startsWith("· ")) help.set(n.slice(2), t);
    let cards = {};
    p.querySelector("[data-stop]").addEventListener("click", () => POST("/button/Stop/press"));
    let detail = true;                             // the options come only with ?detail=all: once
    every(1500, () => GET("/select/" + enc("Demo mode") + (detail ? "?detail=all" : "")).then((j) => {
      if (j && j.option) detail = false;
      if (!j) return;
      const opts = (j.option || []).filter((o) => o !== "Off");
      if (!Object.keys(cards).length) {
        for (const o of opts) {
          const m = o.match(/^(.*?)\s*(\p{Extended_Pictographic}️?)$/u);
          const c = h(`<div class="pp-demo"><div class="em">${m ? m[2] : "🤖"}</div><b></b><p></p><button class="go"></button></div>`);
          c.querySelector("b").textContent = L(o).replace(/\s*\p{Extended_Pictographic}️?$/u, "");
          c.querySelector("p").textContent = L(help.get(o) || "");
          const b = c.querySelector("button");
          b.addEventListener("click", () => {
            const on = c.classList.contains("on");
            POST(on ? "/button/Stop/press" : `/select/${enc("Demo mode")}/set?option=${enc(o)}`);
            setTimeout(() => panelTimer && GET("/select/" + enc("Demo mode")).then(paint), 500);
          });
          cards[o] = c;
          grid.appendChild(c);
        }
      }
      paint(j);
    }));
    function paint(j) {
      if (!j) return;
      for (const o in cards) {
        const on = j.value === o;
        cards[o].classList.toggle("on", on);
        const b = cards[o].querySelector("button");
        b.className = on ? "no" : "go";
        b.textContent = on ? L("⏹ Stop") : L("▶ Start");
      }
      st.textContent = j.value === "Off" ? L("No demo running.") : L("Running") + ": " + L(j.value);
    }
  }

  function hook() {                               // the page builds itself bit by bit: follow it
    const { ar, sr } = roots();
    if (ar) watch(ar);
    if (sr) { watch(sr); apply(); }
  }

  function start() {
    fetch("/button/" + encodeURIComponent("Page opened") + "/press", { method: "POST", body: "" }).catch(() => null);
    const st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    if (col === 1) {
      document.documentElement.lang = "ar";
      const s = document.createElement("style");      // Arabic: right to left, except sliders and the log
      s.textContent = "#hp,#hp-tip,#dp,#cs,#bd{direction:rtl}";
      document.head.appendChild(s);
    } else if (col === 0) document.documentElement.lang = "fr";
    watch(document.body);
    let tries = 0;
    const t = setInterval(() => { hook(); if (roots().sr && roots().sr.querySelector(".tab-header") || ++tries > 80) { clearInterval(t); hook(); } }, 250);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
