/* Lesson 4 · The exam and procedures / El examen y los procedimientos.
   Hospital: a doctor examines a man with belly pain and a nurse starts an IV. Clinic: a vet examines a dog's leg.
   Team: Denise teaches Luis the infusion pump, and they turn a patient together. All sentences were written for this course.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 4, track: "core",
    titleEn: "The exam and procedures", titleEs: "El examen y los procedimientos",
    subtitle: { both: "Dar indicaciones durante un examen, explicar qué va a pasar y calmar a la gente. Y aprender a usar un equipo nuevo.",
      human: "Dar indicaciones durante un examen, explicar qué va a pasar y calmar al paciente. Y aprender a usar un equipo nuevo.",
      vet: "Explicar al dueño qué va a pasar, decirle cómo ayudar y calmarlo. Y aprender a usar un equipo nuevo." },
    goal: { both: "Al terminar podrá guiar un examen paso a paso, avisar qué se va a sentir, calmar a una persona nerviosa, y seguir y dar instrucciones sobre un equipo.",
      human: "Al terminar podrá guiar a un paciente durante un examen, avisar qué va a sentir, calmarlo, y seguir y dar instrucciones sobre un equipo.",
      vet: "Al terminar podrá explicar un examen al dueño, decirle cómo ayudar sin peligro, calmarlo, y seguir y dar instrucciones sobre un equipo." },
    goals: [
      ["Puedo dar indicaciones claras y amables: acuéstese, respire hondo.", "I can give clear, kind instructions."],
      ["Puedo avisar lo que voy a hacer y lo que se va a sentir.", "I can say what I'm going to do and what it will feel like."],
      ["Puedo guiar a un paciente durante un examen y una vía intravenosa.", "I can guide a patient through an exam and an IV.", "human"],
      ["Puedo decirle al dueño cómo ayudar sin peligro.", "I can tell an owner how to help safely.", "vet"],
      ["Puedo usar verbos como sit up, take off y turn over.", "I can use verbs like sit up, take off and turn over."],
      ["Puedo calmar a alguien que tiene miedo.", "I can calm someone who is scared."],
      ["Puedo pedir y seguir instrucciones sobre un equipo.", "I can ask for and follow instructions about equipment.", "team"]
    ],

    words: [
      { title: "Durante el examen", decks: [
        { title: "Indicaciones de posición", words: [
          w("to lie down", "acostarse", "v", "tu lái DÁUN", { example: ["Please lie down on your back.", "Acuéstese boca arriba, por favor."] }),
          w("to sit up", "sentarse (desde acostado), incorporarse", "v", "tu sit ÁP", { note: "{sit down}: sentarse desde de pie. {sit up}: incorporarse en la cama." }),
          w("to stand up", "ponerse de pie", "v", "tu stand ÁP"),
          w("to turn over / to roll over", "darse la vuelta", "v", "tu tern ÓU-ver / tu róul ÓU-ver"),
          w("on your back / on your stomach", "boca arriba / boca abajo", "p", "on iur BAK / on iur STÓ-mak"),
          w("on your side", "de lado", "p", "on iur SÁID"),
          w("to bend your knees", "doblar las rodillas", "v", "tu bend iur NIS"),
          w("to lift your arm", "levantar el brazo", "v", "tu lift iur ARM"),
          w("to hold still", "quedarse quieto", "v", "tu jóuld STIL", { example: ["Hold still, please.", "Quédese quieto, por favor."] }),
          w("to lean forward", "inclinarse hacia adelante", "v", "tu lin FÓR-uerd")
        ] },
        { title: "Otras indicaciones", words: [
          w("Take a deep breath.", "Respire hondo.", "p", "téik a dip BRETH"),
          w("Breathe in. Breathe out.", "Inhale. Exhale.", "p", "brid ÍN. brid ÁUT.", { note: "{breath} (breth) es la respiración; {breathe} (brid) es respirar." }),
          w("Hold your breath.", "Aguante la respiración.", "p", "jóuld iur BRETH"),
          w("Open your mouth.", "Abra la boca.", "p", "óu-pen iur MÁUTH"),
          w("Make a fist.", "Cierre el puño.", "p", "méik a FIST"),
          w("Relax your arm.", "Relaje el brazo.", "p", "ri-LAKS iur arm"),
          w("Look straight ahead.", "Mire al frente.", "p", "luk stréit a-JÉD"),
          w("Squeeze my fingers.", "Apriete mis dedos.", "p", "skuís mái FÍN-guers"),
          w("Tell me if it hurts.", "Dígame si le duele.", "p", ""),
          w("Tell me when to stop.", "Dígame cuándo parar.", "p", "")
        ] },
        { title: "La ropa y el cuarto", words: [
          w("gown", "la bata", "n", "gáun", { example: ["Please put this gown on, open in the back.", "Póngase esta bata, abierta por atrás."] }),
          w("to take off", "quitarse (la ropa)", "v", "tu téik OF"),
          w("to put on", "ponerse", "v", "tu put ON"),
          w("to get dressed", "vestirse", "v", "tu guet DREST"),
          w("sheet", "la sábana", "n", "shíit", { note: "Alargue bien la i: shíiiit. Con la i corta es una grosería. Lo verá en la pronunciación de esta lección." }),
          w("blanket", "la cobija", "n", "BLÁN-ket"),
          w("pillow", "la almohada", "n", "PÍ-lou"),
          w("curtain", "la cortina", "n", "KÉR-ten", { example: ["I'll close the curtain.", "Voy a cerrar la cortina."] })
        ] }
      ] },
      { title: "Los procedimientos", decks: [
        { title: "Pruebas y agujas", words: [
          w("IV", "la vía intravenosa, el suero", "n", "ái-VÍ", { example: ["I'm going to start an IV.", "Le voy a poner una vía."] }),
          w("needle", "la aguja", "n", "NÍ-del"),
          w("vein", "la vena", "n", "véin"),
          w("tourniquet / tight band", "el torniquete / la liga", "n", "TÉR-ni-ket / táit band"),
          w("to draw blood", "sacar sangre", "v", "tu dro BLAD"),
          w("sample", "la muestra", "n", "SÁM-pel"),
          w("X-ray", "la radiografía", "n", "ÉKS-rei"),
          w("CT scan", "la tomografía", "n", "si-TÍ skan"),
          w("ultrasound", "el ultrasonido", "n", "ÁL-tra-saund"),
          w("stitches", "los puntos", "n", "STÍ-ches"),
          w("bandage", "la venda", "n", "BÁN-dich"),
          w("sedative", "el sedante", "n", "SÉ-da-tiv")
        ] },
        { title: "Avisar y calmar", words: [
          w("Is it okay if I examine you?", "¿Me permite examinarlo?", "p", ""),
          w("You're going to feel a little pinch.", "Va a sentir un piquetito.", "p", "", { note: "Diga {a little pinch}, no {This is going to hurt}." }),
          w("This might feel cold.", "Puede que lo sienta frío.", "p", "dis máit fil CÓULD"),
          w("It'll only take a minute.", "Solo tarda un minuto.", "p", ""),
          w("Almost done.", "Ya casi.", "p", "ÓL-moust dan"),
          w("You're doing great.", "Lo está haciendo muy bien.", "p", "iur DÚING gréit"),
          w("Try to relax.", "Trate de relajarse.", "p", "trái tu ri-LAKS"),
          w("All done!", "¡Ya está!", "p", "ol DAN"),
          w("I'll check on you in a few minutes.", "Vengo a verlo en unos minutos.", "p", ""),
          w("Press this button if you need me.", "Apriete este botón si me necesita.", "p", ""),
          w("just in case", "por si acaso", "r", "dyast in KÉIS")
        ] }
      ] },
      vet({ title: "Con el animal y su dueño", decks: [
        { title: "Sujetar y proteger", words: [
          w("Good boy! / Good girl!", "¡Muy bien! (a un animal)", "p", "gud BÓI / gud GUERL"),
          w("Easy…", "Tranquilo… Despacio…", "p", "Í-si"),
          w("I've got him.", "Lo tengo sujeto.", "p", "áiv GÓT jim"),
          w("Keep your hands away from his mouth.", "No acerque las manos a su boca.", "p", ""),
          w("Any dog can bite when it hurts.", "Cualquier perro puede morder cuando algo le duele.", "p", ""),
          w("Talk to him softly.", "Háblele suave.", "p", "tok tu jim SÓFT-li"),
          w("to pet", "acariciar (a un animal)", "v", "tu pet"),
          w("cone", "el collar isabelino, el cono", "n", "cóun"),
          w("ligament", "el ligamento", "n", "LÍ-ga-ment"),
          w("He won't feel a thing.", "No va a sentir nada.", "p", ""),
          w("You can wait outside if you'd like.", "Puede esperar afuera si prefiere.", "p", "")
        ] }
      ] }),
      team({ title: "Equipos y ayuda", decks: [
        { title: "El equipo y los aparatos", words: [
          w("infusion pump", "la bomba de infusión", "n", "in-FIÚ-shen pamp"),
          w("to plug in / to unplug", "enchufar / desenchufar", "v", "tu plag ÍN / tu an-PLÁG"),
          w("tube / line", "el tubo / la línea", "n", "tub / láin"),
          w("to hang the bag", "colgar la bolsa", "v", "tu jang de BAG"),
          w("rate", "la velocidad (de infusión)", "n", "réit"),
          w("screen", "la pantalla", "n", "skrin"),
          w("The alarm is going off.", "Está sonando la alarma.", "p", "", { note: "¡Cuidado! {to go off} es **sonar**, no apagarse. {The alarm went off}: sonó la alarma." }),
          w("kinked", "doblado (un tubo)", "a", "kinkt"),
          w("It's out of order.", "No funciona.", "p", "its áut of ÓR-der"),
          w("battery", "la batería, la pila", "n", "BÁ-te-ri")
        ] },
        { title: "Trabajar juntos", words: [
          w("Can you walk me through it?", "¿Me lo explicas paso a paso?", "p", ""),
          w("Like this?", "¿Así?", "p", "láik DIS"),
          w("What do I do next?", "¿Qué hago después?", "p", ""),
          w("What if the alarm goes off?", "¿Y si suena la alarma?", "p", ""),
          w("Which side do you want me on?", "¿De qué lado me pongo?", "p", ""),
          w("On three: one, two, three!", "A las tres: ¡uno, dos, tres!", "p", ""),
          w("Watch your back.", "Cuidado con la espalda.", "p", "uách iur BAK"),
          w("Hand me the tape, please.", "Pásame la cinta, por favor.", "p", ""),
          w("Hold this for a second.", "Detén esto un segundo.", "p", ""),
          w("Let go.", "Suelta.", "p", "let GÓU"),
          w("Can you watch me do it?", "¿Me ves mientras lo hago?", "p", "")
        ] }
      ] })
    ],

    vocabulary: {
      what: "Indicaciones para un examen, procedimientos y frases para calmar. Casi todas llevan verbos de dos partes, como sit up o take off.",
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        match("Indicaciones", "Toque una indicación y luego su significado.", [["Take a deep breath.", "Respire hondo."], ["Hold still.", "Quédese quieto."], ["Make a fist.", "Cierre el puño."], ["Roll over.", "Dese la vuelta."], ["Lift your arm.", "Levante el brazo."], ["Look straight ahead.", "Mire al frente."]]),
        items("La frase para cada momento", "¿Qué dice usted?", [
          mc("Va a poner una aguja.", ["{You're going to feel a little pinch.}", "{This is going to hurt a lot.}", "{Don't cry.}"], 0, "Avise siempre, sin asustar."),
          mc("Faltan unos segundos para terminar.", ["{Almost done.}", "{Get out.}", "{Stand up.}"], 0, "{Almost done}: ya casi."),
          mc("El gel del ultrasonido está frío.", ["{This might feel cold.}", "{I have a cold.}"], 0, "{might}: puede que."),
          mc("Terminó.", ["{All done! You did great.}", "{Finish you.}"], 0, "{All done!}: ¡ya está!"),
          vet(mc("El dueño acerca la cara a su perro, que tiene dolor.", ["{Kiss him.}", "{Please keep your hands and face away from his mouth.}"], 1, "Con dolor, muerde cualquier perro.")),
          team(mc("Suena la alarma de la bomba. Su compañera grita {The alarm is going off!} ¿Qué pasa?", ["La alarma se apagó.", "La alarma está sonando."], 1, "{to go off}: sonar. Parece al revés, y por eso conviene aprenderla."))
        ]),
        items("Escuche", "Escuche la indicación y elija lo que haría el paciente.", [
          ml("Lie down on your left side, please.", "¿Qué hace el paciente?", ["Se acuesta boca arriba.", "Se acuesta de lado, el izquierdo.", "Se sienta a la izquierda."], 1, "{on your left side}: del lado izquierdo."),
          ml("Bend your knees.", "¿Qué hace?", ["Dobla las rodillas.", "Estira las piernas.", "Levanta los brazos."], 0, "{bend}: doblar."),
          ml("Breathe in and hold it.", "¿Qué hace?", ["Inhala y aguanta.", "Exhala despacio.", "Respira normal."], 0, "{hold it}: aguante."),
          ml("Put this gown on, open in the back.", "¿Cómo se pone la bata?", ["Con la abertura adelante", "Con la abertura atrás"], 1, "{open in the back}: abierta por atrás.")
        ]),
        items("La que sobra", "", [
          odd(["needle", "vein", "tourniquet", "pillow"], 3, "Tres tienen que ver con poner una vía; {pillow} es la almohada."),
          odd(["lie down", "sit up", "roll over", "take off"], 3, "Tres son posiciones; {take off} es quitarse la ropa."),
          team(odd(["screen", "battery", "tube", "blanket"], 3, "Tres son partes de un aparato; {blanket} es la cobija."))
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-situp", mc("¿Qué es esto?", ["{to sit up}", "{to lie down}", "{to stand up}"], 0, "{to sit up}: sentarse, si estaba acostado.")),
          withPic("w-blanket", mc("¿Qué es esto?", ["{sheet}", "{blanket}", "{curtain}"], 1, "{blanket}: la cobija.")),
          withPic("w-fist", mc("¿Qué es esto?", ["{Open your mouth.}", "{Make a fist.}", "{Hold your breath.}"], 1, "{Make a fist.}: cierre el puño.")),
          withPic("w-stitches", mc("¿Qué es esto?", ["{stitches}", "{vein}", "{needle}"], 0, "{stitches}: los puntos.")),
          withPic("w-xray", mc("¿Qué es esto?", ["{bandage}", "{X-ray}", "{ultrasound}"], 1, "{X-ray}: la radiografía.")),
          withPic("w-pillow", mc("¿Qué es esto?", ["{sheet}", "{gown}", "{pillow}"], 2, "{pillow}: la almohada.")),
          vet(withPic("w-cone", mc("¿Qué es esto?", ["{muzzle}", "{leash}", "{cone}"], 2, "{cone}: el cono. {muzzle} es el bozal."))),
          vet(withPic("w-pet2", mc("¿Qué es esto?", ["{to pet}", "{to bend your knees}", "{sedative}"], 0, "{to pet}: acariciar."))),
          team(withPic("w-kinked", mc("¿Qué es esto?", ["{battery}", "{screen}", "{kinked}"], 2, "{kinked}: doblado, y por eso no pasa el líquido."))),
          team(withPic("w-battery", mc("¿Qué es esto?", ["{battery}", "{rate}", "{infusion pump}"], 0, "{battery}: la pila.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted. Primero hable, luego compare.", steps: [
        aloud("Dígalo en inglés", "Dígalo en voz alta y luego toque el botón para ver y oír una buena manera de decirlo.", [
          human(ask("Pida al paciente que se acueste boca arriba.", "Please lie down on your back.", "Acuéstese boca arriba, por favor.")),
          human(ask("Pida que respire hondo y luego exhale.", "Take a deep breath. Now breathe out.", "Respire hondo. Ahora exhale.")),
          human(ask("Avise que va a sentir un piquetito.", "You're going to feel a little pinch.", "Va a sentir un piquetito.")),
          vet(ask("Diga al dueño que no acerque las manos a la boca del perro.", "Please keep your hands away from his mouth.", "Por favor, no acerque las manos a su boca.")),
          vet(ask("Dígale que le hable suave.", "Talk to him softly.", "Háblele suave.")),
          ask("Pida que le diga si le duele.", "Tell me if it hurts.", "Dígame si le duele."),
          ask("Diga que ya casi, que lo está haciendo muy bien.", "Almost done. You're doing great.", "Ya casi. Lo está haciendo muy bien."),
          team(ask("Pida a una compañera que se lo explique paso a paso.", "Can you walk me through it?", "¿Me lo explicas paso a paso?")),
          team(ask("Pregunte de qué lado se pone.", "Which side do you want me on?", "¿De qué lado me pongo?"))
        ])
      ] }
    },

    encounter: {
      what: { both: "Un hombre con dolor en el vientre que les tiene miedo a las agujas; Max, al que le revisan la pata; y Luis, que aprende a usar una bomba de infusión.",
        human: "Un hombre con dolor en el vientre que les tiene miedo a las agujas, y Luis, que aprende a usar una bomba de infusión.",
        vet: "Max, al que por fin le revisan la pata, con su dueño muy nervioso, y Luis, que aprende a usar una bomba de infusión." },
      left: ["Dr. Patel", "Grace", "Dr. Reed", "Megan", "Denise"],
      lines: [
        // 0–23: the hospital
        ["Dr. Patel", "Good morning, Mr. Baker. I'd like to examine your belly. Is that okay?", "Buenos días, señor Baker. Me gustaría examinarle el vientre. ¿Le parece bien?"],
        ["Mr. Baker", "Go ahead. Just be careful on the right side.", "Adelante. Solo tenga cuidado del lado derecho."],
        ["Dr. Patel", "I will. Please lie down on your back and bend your knees.", "Lo tendré. Acuéstese boca arriba y doble las rodillas, por favor."],
        ["Dr. Patel", "I'm going to press gently. Tell me if it hurts.", "Voy a presionar suavemente. Dígame si le duele."],
        ["Mr. Baker", "Ow! Right there.", "¡Ay! Ahí mismo."],
        ["Dr. Patel", "I'm sorry. Does it hurt more when I press or when I let go?", "Lo siento. ¿Le duele más cuando presiono o cuando suelto?"],
        ["Mr. Baker", "When you let go.", "Cuando suelta."],
        ["Dr. Patel", "Okay. You can sit up now. I'd like to do some blood tests and a CT scan.", "Bien. Ya se puede sentar. Me gustaría hacerle unos análisis de sangre y una tomografía."],
        ["Dr. Patel", "Grace is going to start an IV.", "Grace le va a poner una vía."],
        ["Mr. Baker", "I hate needles. Last time, I passed out.", "Odio las agujas. La última vez me desmayé."],
        ["Grace", "Thanks for telling me. Let's keep you lying down. Which arm do you prefer?", "Gracias por decírmelo. Mejor quédese acostado. ¿Qué brazo prefiere?"],
        ["Mr. Baker", "The left one.", "El izquierdo."],
        ["Grace", "Okay. I'm going to put this band around your arm. It'll feel tight. Make a fist, please.", "Bien. Le voy a poner esta liga en el brazo. La va a sentir apretada. Cierre el puño, por favor."],
        ["Mrs. Baker", "Look at me, honey. Don't look at the needle.", "Mírame a mí, amor. No mires la aguja."],
        ["Grace", "Good idea. Now, a little pinch. Try to hold still.", "Buena idea. Ahora, un piquetito. Trate de quedarse quieto."],
        ["Mr. Baker", "Is it in?", "¿Ya entró?"],
        ["Grace", "It's in. You can open your hand and relax. You did great.", "Ya está. Puede abrir la mano y relajarse. Lo hizo muy bien."],
        ["Mr. Baker", "That wasn't so bad.", "No fue para tanto."],
        ["Grace", "If your arm burns or swells up, press this button.", "Si le arde el brazo o se le hincha, apriete este botón."],
        ["Mrs. Baker", "Can he eat something? He skipped breakfast.", "¿Puede comer algo? No desayunó."],
        ["Grace", "Not yet, just in case he needs surgery. I know it's hard to wait.", "Todavía no, por si acaso lo tienen que operar. Sé que es difícil esperar."],
        ["Mr. Baker", "How long until the scan?", "¿Cuánto falta para la tomografía?"],
        ["Grace", "About half an hour. I'll come back and check on you. Would you like another blanket?", "Como media hora. Vuelvo a ver cómo está. ¿Quiere otra cobija?"],
        ["Mr. Baker", "Yes, please. It's freezing in here.", "Sí, por favor. Aquí hace un frío tremendo."],
        // 24–41: the vet clinic
        ["Dr. Reed", "Max is doing much better, Mr. Hayes. His blood tests look good. Now, let's look at that leg.", "Max está mucho mejor, señor Hayes. Sus análisis salieron bien. Ahora vamos a ver esa pata."],
        ["Mr. Hayes", "That's a relief. What do you want me to do?", "Qué alivio. ¿Qué quiere que haga?"],
        ["Megan", "You can stand here and talk to him. Please keep your hands away from his mouth.", "Puede quedarse aquí y hablarle. Por favor, no acerque las manos a su boca."],
        ["Mr. Hayes", "He would never bite me.", "A mí nunca me mordería."],
        ["Megan", "I know, but any dog can bite when it hurts. I'm going to put a muzzle on him, just in case.", "Lo sé, pero cualquier perro puede morder cuando algo le duele. Le voy a poner un bozal, por si acaso."],
        ["Dr. Reed", "Megan, can you hold him still, please?", "Megan, ¿puedes sujetarlo, por favor?"],
        ["Megan", "I've got him. Easy, Max. Good boy.", "Lo tengo. Tranquilo, Max. Muy bien."],
        ["Dr. Reed", "I'm going to bend his knee very slowly. There. Did you see that? The knee is loose.", "Le voy a doblar la rodilla muy despacio. Ahí. ¿Lo vio? La rodilla está floja."],
        ["Mr. Hayes", "What does that mean?", "¿Qué significa eso?"],
        ["Dr. Reed", "I think he tore a ligament. We need to take an X-ray to be sure.", "Creo que se rompió un ligamento. Hay que tomarle una radiografía para estar seguros."],
        ["Mr. Hayes", "Is it going to hurt him?", "¿Le va a doler?"],
        ["Dr. Reed", "No. We'll give him a sedative first. He'll fall asleep, and he won't feel a thing.", "No. Primero le daremos un sedante. Se va a dormir y no va a sentir nada."],
        ["Mr. Hayes", "Can I stay with him?", "¿Me puedo quedar con él?"],
        ["Megan", "You can stay until he falls asleep. Then I'll take you back to the waiting room.", "Se puede quedar hasta que se duerma. Luego lo acompaño a la sala de espera."],
        ["Mr. Hayes", "Okay. Look at me, my hands are shaking.", "Está bien. Míreme, me tiemblan las manos."],
        ["Megan", "That's normal. Sit down for a minute. Put your hand here and pet him slowly.", "Es normal. Siéntese un momento. Ponga la mano aquí y acarícielo despacio."],
        ["Mr. Hayes", "I'm right here, Max. I'm right here.", "Aquí estoy, Max. Aquí estoy."],
        ["Megan", "See? He's calming down. We'll come and get you as soon as he wakes up.", "¿Ve? Se está calmando. Vamos por usted en cuanto despierte."],
        // 42–60: the team
        ["Denise", "Have you ever used this pump?", "¿Has usado alguna vez esta bomba?"],
        ["Luis", "Not this one. Can you walk me through it?", "Esta no. ¿Me lo explicas paso a paso?"],
        ["Denise", "Sure. First, plug it in and turn it on. Then hang the bag and put the line in here.", "Claro. Primero la enchufas y la enciendes. Luego cuelgas la bolsa y pones la línea aquí."],
        ["Luis", "Like this?", "¿Así?"],
        ["Denise", "Almost. Turn it around. The arrow has to point down.", "Casi. Dale la vuelta. La flecha tiene que apuntar hacia abajo."],
        ["Luis", "Got it. What do I do next?", "Entendido. ¿Qué hago después?"],
        ["Denise", "Close the door and type in the rate. Check it against the order, and then press start.", "Cierra la puerta y escribe la velocidad. Compárala con la orden y luego presiona «start»."],
        ["Luis", "And what if the alarm goes off?", "¿Y si suena la alarma?"],
        ["Denise", "Don't just turn it off. Read the screen first. It's usually air in the line or a kinked tube.", "No la apagues sin más. Primero lee la pantalla. Casi siempre es aire en la línea o un tubo «kinked»."],
        ["Luis", "Sorry, what does kinked mean?", "Perdón, ¿qué significa «kinked»?"],
        ["Denise", "Bent, like this. Straighten it out and press start again.", "Doblado, así. Lo enderezas y presionas «start» otra vez."],
        ["Luis", "Okay. Can you watch me do the next one?", "Bien. ¿Me ves mientras hago la próxima?"],
        ["Denise", "Of course. Now, can you give me a hand? We need to turn Mrs. Carter on her side.", "Por supuesto. Ahora, ¿me echas una mano? Hay que poner a la señora Carter de lado."],
        ["Luis", "Sure. Which side do you want me on?", "Claro. ¿De qué lado me pongo?"],
        ["Denise", "Over there. Bend your knees, and don't lift with your back. Hold the sheet here.", "Allá. Dobla las rodillas y no levantes con la espalda. Agarra la sábana aquí."],
        ["Luis", "Ready. On three?", "Listo. ¿A las tres?"],
        ["Denise", "On three. One, two, three. Perfect. Mrs. Carter, are you comfortable?", "A las tres. Uno, dos, tres. Perfecto. Señora Carter, ¿está cómoda?"],
        ["Mrs. Carter", "Much better. Thank you both.", "Mucho mejor. Gracias a los dos."]
      ],
      expressions: [
        ["Pedir permiso", "I'd like to examine your belly. Is that okay?", "Me gustaría examinarle el vientre. ¿Le parece bien?", "human"],
        ["Dar indicaciones", "Please lie down on your back and bend your knees.", "Acuéstese boca arriba y doble las rodillas, por favor.", "human"],
        ["Dar indicaciones", "Try to hold still.", "Trate de quedarse quieto."],
        ["Dar indicaciones", "Please keep your hands away from his mouth.", "Por favor, no acerque las manos a su boca.", "vet"],
        ["Avisar", "Now, a little pinch.", "Ahora, un piquetito.", "human"],
        ["Avisar", "He'll fall asleep, and he won't feel a thing.", "Se va a dormir y no va a sentir nada.", "vet"],
        ["Calmar", "You did great.", "Lo hizo muy bien."],
        ["Calmar", "I know it's hard to wait.", "Sé que es difícil esperar."],
        ["Calmar", "That's normal. Sit down for a minute.", "Es normal. Siéntese un momento."],
        ["Aprender un equipo", "Can you walk me through it?", "¿Me lo explicas paso a paso?"],
        ["Aprender un equipo", "Like this?", "¿Así?"],
        ["Aprender un equipo", "And what if the alarm goes off?", "¿Y si suena la alarma?"],
        ["Trabajar juntos", "Which side do you want me on?", "¿De qué lado me pongo?"]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "Un examen del vientre y una vía intravenosa a un hombre que odia las agujas.", steps: [
          K.intro("Un cuarto de emergencias, por la mañana.", "El doctor examina al señor Baker. Luego Grace le pone una vía.",
            [["Dr. Patel", "el médico"], ["Grace", "la enfermera"], ["Mr. Baker", "el paciente"], ["Mrs. Baker", "su esposa"]], "Fíjese en que cada paso se avisa antes de hacerlo."),
          scene("El examen", 0, 8, "El doctor examina el vientre.", "¿Cuándo le duele más?", mc("¿Cuándo le duele más al señor Baker?", ["Cuando el doctor presiona", "Cuando el doctor suelta", "Cuando respira hondo"], 1, "{When you let go.} {to let go}: soltar.")),
          scene("La vía", 9, 23, "Grace pone la vía y contesta preguntas.", "¿Por qué no puede comer?", mc("¿Por qué no puede comer todavía?", ["Porque quizás lo operen", "Porque es muy tarde", "Porque tiene náuseas"], 0, "{Not yet, just in case he needs surgery.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tf("Mr. Baker passed out from a needle before.", "El señor Baker ya se había desmayado con una aguja.", true, "{Last time, I passed out.} Por eso Grace lo deja acostado."),
            tfl("Grace puts the IV in his right arm.", "Grace le pone la vía en el brazo derecho.", false, "{The left one.}"),
            tf("The scan is in about thirty minutes.", "La tomografía es en unos treinta minutos.", true, "{About half an hour.}")
          ]),
          order("La vía, paso a paso", "Ponga en orden lo que dice Grace.", ["Which arm do you prefer?", "I'm going to put this band around your arm.", "Make a fist, please.", "Now, a little pinch.", "You can open your hand and relax."], "Cada paso se avisa antes de hacerlo.")
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "La doctora revisa la pata de Max. Su dueño quiere ayudar, y tiembla.", steps: [
          K.intro("Consultorio de la veterinaria, al día siguiente.", "Max está mejor del estómago. Ahora hay que saber por qué cojea.",
            [["Dr. Reed", "la veterinaria"], ["Megan", "técnica veterinaria"], ["Mr. Hayes", "el dueño de Max"]], "Fíjese en cómo Megan le da al dueño algo que hacer."),
          scene("La rodilla de Max", 24, 33, "Megan sujeta a Max y la doctora le dobla la rodilla.", "¿Qué cree la doctora que tiene?", mc("¿Qué cree la doctora que tiene Max?", ["Un ligamento roto", "Una pata rota", "Una espina"], 0, "{I think he tore a ligament.} {to tear, tore}: romper, desgarrar.")),
          scene("El sedante", 34, 41, "Qué va a pasar, y un dueño que tiembla.", "¿Hasta cuándo se puede quedar el señor Hayes?", mc("¿Hasta cuándo se puede quedar?", ["Hasta que Max se duerma", "Hasta que terminen la radiografía", "No se puede quedar"], 0, "{You can stay until he falls asleep.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("Max has bitten Mr. Hayes before.", "Max ya ha mordido al señor Hayes.", false, "{He would never bite me.} El bozal es por si acaso."),
            tf("Max will be asleep for the X-ray.", "Max estará dormido durante la radiografía.", true, "{He'll fall asleep, and he won't feel a thing.}")
          ]),
          items("El dueño también", "", [
            mc("Al señor Hayes le tiemblan las manos. ¿Qué hace Megan?", ["Lo sienta y le da algo que hacer.", "Le pide que salga.", "Le dice que no pasa nada."], 0, "{Sit down for a minute. Put your hand here and pet him slowly.} Una tarea pequeña calma."),
            mc("Un dueño insiste: {He'd never bite.} Usted responde:", ["{You're wrong.}", "{I know, but any dog can bite when it hurts.}"], 1, "Primero le da la razón, luego explica.")
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "Denise le enseña a Luis la bomba de infusión, y juntos cambian de posición a una paciente.", steps: [
          K.intro("Un cuarto del hospital.", "Luis no conoce esta bomba. Pregunta, prueba y pide que lo vean hacerlo.",
            [["Denise", "enfermera con experiencia"], ["Luis", "nuevo en el equipo"], ["Mrs. Carter", "la paciente del cuarto cuatro"]], "Escuche las tres preguntas de Luis: ¿así?, ¿qué sigue?, ¿y si…?"),
          scene("La bomba", 42, 53, "Los pasos, y qué hacer si suena la alarma.", "Si suena la alarma, ¿qué se hace primero?", mc("Si suena la alarma, ¿qué se hace primero?", ["Apagarla", "Leer la pantalla", "Llamar al doctor"], 1, "{Don't just turn it off. Read the screen first.}")),
          scene("Cambiar de posición a la paciente", 54, 59, "Dos personas, una sábana y a las tres.", "¿Cómo cuida Luis su espalda?", mc("¿Cómo se levanta sin lastimarse?", ["Doblando las rodillas", "Con la espalda recta y las piernas rectas", "Rápido"], 0, "{Bend your knees, and don't lift with your back.}")),
          order("Cómo usar la bomba", "Ponga en orden los pasos.", ["Plug it in and turn it on.", "Hang the bag and put the line in.", "Close the door and type in the rate.", "Check it against the order.", "Press start."], "Antes de {start}, siempre se compara con la orden."),
          items("¿Qué dice Luis?", "", [
            mc("No sabe si lo está haciendo bien.", ["{Like this?}", "{I like this.}"], 0, "{Like this?}: ¿así?"),
            mc("Quiere hacerlo él, pero con alguien al lado.", ["{Can you watch me do the next one?}", "{Can you do the next one?}"], 0, "{watch me do it}: mírame hacerlo.")
          ])
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y el respeto durante un examen.", steps: [
          K.expr(),
          note("Durante un examen", [
            "Pida permiso cada vez que vaya a tocar, y diga dónde: {I'm going to touch your lower back. Is that okay?} En Estados Unidos se espera, aun para cosas pequeñas.",
            "Ofrezca privacidad: {I'll step out while you get dressed.} Muchos hospitales ofrecen un acompañante durante un examen íntimo: {Would you like someone else in the room?}",
            "Evite llamar a los pacientes {honey}, {sweetie} o {dear}. A algunos les gusta, pero a muchos adultos les suena a que los tratan como niños. Una esposa sí le dice {honey} a su esposo."
          ], [
            mc("Va a revisar la espalda de una paciente. Primero dice:", ["{I'm going to touch your back. Is that okay?}", "{Take off your gown.}"], 0, "Avise y pida permiso."),
            mc("La paciente se va a cambiar.", ["{I'll step out while you get dressed.}", "{Hurry up.}"], 0, "{to step out}: salir un momento.")
          ])
        ] }
      ]
    },

    grammar: [
      { title: "Verbos de dos partes", en: "sit up · take it off · turn over", what: "En inglés hablado, casi todas las indicaciones usan un verbo corto y una palabrita. La palabrita cambia todo.",
        explain: { what: "La parte más difícil de esta lección, y la más útil.", steps: [
          table("La palabrita manda", "Compare el mismo verbo con distintas palabritas.", ["verbo", "significado", "ejemplo"], [
            ["{sit down}", "sentarse", "{Please sit down.}"], ["{sit up}", "incorporarse", "{Can you sit up?}"], ["{lie down}", "acostarse", "{Lie down on your side.}"], ["{get up}", "levantarse", "{Don't get up alone.}"],
            ["{put on}", "ponerse", "{Put on the gown.}"], ["{take off}", "quitarse", "{Take off your shoes.}"], ["{turn on}", "encender", "{Turn on the light.}"], ["{turn off}", "apagar", "{Turn off the pump.}"], ["{turn over}", "darse vuelta", "{Turn over, please.}"], ["{throw up}", "vomitar", "{I need to throw up.}"], ["{pass out}", "desmayarse", "{I might pass out.}"]
          ], { warn: "Con {up} no siempre hay algo «arriba»: {throw up, wake up, hurry up}. Apréndalos enteros, como una sola palabra." }),
          still("¿Dónde va «lo»?", "Si dice la cosa, puede ir en medio o al final. Pero **it, him, her, them** van siempre **en medio**.",
            [["Quítese la camisa.", "Take off **your shirt**. / Take **your shirt** off."], ["Quítesela.", "Take **it** off."], ["Apágalo.", "Turn **it** off."], ["Levántela (de la cama).", "Pick **her** up."]],
            { warn: "Nunca {Take off it}. Siempre {Take it off}." })
        ] },
        practice: { what: "Un punto difícil: tres ejercicios.", steps: [
          items("¿Qué palabrita falta?", "", [
            mc("El paciente está acostado y usted quiere que se incorpore: {Can you sit ___?}", ["{down}", "{up}", "{off}"], 1, "{sit up}: incorporarse."),
            mc("Va a tomar la presión y el suéter estorba: {Please take ___ your sweater.}", ["{off}", "{on}", "{up}"], 0, "{take off}: quitarse."),
            mc("El monitor está apagado: {Turn it ___, please.}", ["{off}", "{on}", "{over}"], 1, "{turn on}: encender."),
            mc("El paciente está boca arriba y usted quiere verle la espalda: {Can you turn ___?}", ["{off}", "{over}", "{on}"], 1, "{turn over}: darse la vuelta."),
            mc("La paciente se siente mareada: {I think I'm going to pass ___.}", ["{away}", "{out}", "{up}"], 1, "{pass out}: desmayarse. {pass away} es fallecer.")
          ]),
          items("¿Cuál está bien?", "", [
            mc("Quítesela (la bata).", ["{Take off it.}", "{Take it off.}"], 1, "{it} va en medio."),
            mc("Apágala (la alarma).", ["{Turn it off.}", "{Turn off it.}"], 0, "{it} en medio."),
            vet(mc("Póngale el bozal.", ["{Put the muzzle on him.}", "{Put him on the muzzle.}"], 0, "Una cosa {on} alguien: {Put the muzzle on him}.")),
            mc("Póngase los calcetines.", ["{Put your socks on.}", "{Put yourself the socks.}"], 0, "No hay «se»: {Put your socks on}."),
            mc("Despiértelo.", ["{Wake him up.}", "{Wake up him.}"], 0, "{him} en medio.")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Incorpórese, por favor.", null, "Please sit up.", ["Sit up, please.", "Sit up."], ["{sit} + la palabrita de «arriba»"], "{Please sit up.}"),
            ty("Quítese los zapatos.", null, "Take off your shoes.", ["Take your shoes off.", "Please take off your shoes.", "Please take your shoes off."], ["quitarse = {take off}", "sus zapatos = {your shoes}"], "{Take off your shoes} o {Take your shoes off}."),
            ty("Enciéndelo.", null, "Turn it on.", [], ["encender = {turn on}", "{it} va en medio"], "{Turn it on.}"),
            ty("No se levante.", null, "Don't get up.", ["Please don't get up."], ["{Don't…}", "levantarse = {get up}"], "{Don't get up.}")
          ])
        ] },
        use: { what: "Guíe a alguien con su voz.", steps: [
          aloud("Guíe al paciente", "Dé cada indicación en voz alta. Si puede, hágala usted mismo mientras la dice.", [
            ask("Que se siente al borde de la cama.", "Sit up on the edge of the bed.", "Siéntese al borde de la cama."),
            ask("Que se quite la camisa.", "Please take off your shirt.", "Quítese la camisa, por favor."),
            ask("Que se dé la vuelta, boca abajo.", "Please turn over onto your stomach.", "Dese la vuelta, boca abajo, por favor."),
            ask("Que se ponga la bata.", "Please put this gown on.", "Póngase esta bata, por favor."),
            ask("Que se levante despacio.", "Get up slowly, please.", "Levántese despacio, por favor.")
          ])
        ] }
      },
      { title: "Indicaciones amables", en: "Can you… for me? · I need you to…", what: "Una orden sola suena seca. Estas palabras la suavizan.",
        explain: { what: "Del más suave al más urgente.", steps: [
          table("De suave a urgente", "", ["cuándo", "inglés", "español"], [
            ["lo normal", "{Can you lift your arm for me?}", "¿Me levanta el brazo?"], ["dar la señal", "{Go ahead and lie down.}", "Ya se puede acostar."], ["invitar", "{Let's get you into bed.}", "Vamos a la cama."], ["explicar algo importante", "{I need you to hold still.}", "Necesito que se quede quieto."], ["urgente", "{Don't move!}", "¡No se mueva!"]
          ], { warn: "Para no hacer algo: {Don't} + verbo. {Don't move.} No se dice {No move}." }),
          still("I need you to…", "Después de need y want va la persona y luego **to** + verbo. No se traduce «que».",
            [["Necesito que respire hondo.", "I need **you to take** a deep breath."], ["Necesito que él se quede quieto.", "I need **him to hold** still."], ["Quiero que me diga si le duele.", "I want **you to tell** me if it hurts."]],
            { warn: "Nunca {I need that you…}. Volverá a esto en la Lección 6." })
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Necesito que se quede quieto.", ["{I need that you hold still.}", "{I need you to hold still.}"], 1, "{I need you to…}"),
            mc("No se mueva.", ["{No move.}", "{Don't move.}"], 1, "{Don't} + verbo."),
            mc("El paciente espera su señal para sentarse.", ["{Go ahead and sit up.}", "{You must sit up.}"], 0, "{Go ahead and…}: ya puede. {You must} suena a policía."),
            vet(mc("Necesito que me ayude a sujetarlo.", ["{I need you to help me hold him.}", "{I need you help me to hold him.}"], 0, "{I need you to help me…}"))
          ]),
          items("Hágalo más amable", "Escriba la indicación con las palabras indicadas.", [
            ty("Empiece con {Can you} y termine con {for me}.", "Lift your arm.", "Can you lift your arm for me?", ["Can you lift your arm for me, please?"], ["{Can you lift…}", "{…for me?}"], "{Can you lift your arm for me?}"),
            ty("Empiece con {I need you to}.", "Hold still.", "I need you to hold still.", ["I need you to hold still, please."], ["{I need you to} + verbo"], "{I need you to hold still.}"),
            ty("Empiece con {Go ahead and}.", "Lie down.", "Go ahead and lie down.", [], ["{Go ahead and} + verbo"], "{Go ahead and lie down.}")
          ])
        ] },
        use: { what: "Dígalo con calma.", steps: [
          aloud("Con amabilidad", "Dígalo en voz alta y compare.", [
            ask("Pida que levante la pierna.", "Can you lift your leg for me?", "¿Me levanta la pierna?"),
            ask("Diga que ya se puede vestir.", "Go ahead and get dressed.", "Ya se puede vestir."),
            ask("Diga que necesita que apriete sus dedos.", "I need you to squeeze my fingers.", "Necesito que apriete mis dedos."),
            vet(ask("Diga al dueño que necesita que lo detenga aquí.", "I need you to hold him right here.", "Necesito que lo sujete aquí mismo."))
          ])
        ] }
      },
      { title: "Lo que va a pasar", en: "I'm going to… · You'll feel… · might", what: "Avisar antes de tocar es la mitad del trabajo.",
        explain: { what: "Tres maneras de hablar del siguiente momento.", steps: [
          table("Usted, el paciente y lo posible", "", ["para", "inglés", "español"], [
            ["lo que usted va a hacer", "{I'm going to clean your arm.}", "Le voy a limpiar el brazo."], ["lo que va a sentir", "{You'll feel a little pinch.}", "Va a sentir un piquetito."], ["lo que quizás pase", "{This might sting.}", "Puede que le arda."], ["lo que no va a pasar", "{It won't take long.}", "No va a tardar."]
          ], { warn: "{going to} se oye muchas veces como «gonna»: {I'm gonna clean your arm}. Entiéndalo; usted puede decir {going to}." }),
          still("La forma", "",
            [["voy a…", "**I'm going to** start an IV."], ["vamos a…", "**We're going to** take an X-ray."], ["va a… (sentir)", "**You'll** feel cold."], ["no va a…", "He **won't** feel anything."], ["puede que…", "It **might** burn a little."]])
        ] },
        practice: { what: "Elegir y completar.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Le voy a tomar la presión.", ["{I'm going to take your blood pressure.}", "{I go to take your blood pressure.}"], 0, "{I'm going to} + verbo."),
            mc("No le va a doler.", ["{It won't hurt.}", "{It don't will hurt.}"], 0, "{won't} = {will not}. Úselo solo si es verdad."),
            mc("Puede que se sienta mareado.", ["{You might feel dizzy.}", "{You might to feel dizzy.}"], 0, "{might} + verbo, sin {to}."),
            vet(mc("Le vamos a dar un sedante.", ["{We're going to give him a sedative.}", "{We going give him a sedative.}"], 0, "{We're going to give him…}"))
          ]),
          gap("Antes de sacar sangre", "Toque la palabra que va en cada hueco.", "I'm ___ to take some blood. First, I'll ___ your arm. You'll ___ a little pinch. You ___ feel dizzy, so please ___ down. It ___ take long.",
            [["going", "voy a", "{I'm going to}"], ["clean", "limpiar", "{I'll clean}"], ["feel", "sentir", "{You'll feel}"], ["might", "puede que", "{You might feel dizzy}"], ["lie", "acostarse", "{lie down}"], ["won't", "no va a", "{It won't take long}"]],
            ["go", "don't"], "Esa palabra no va aquí.", "Le voy a sacar un poco de sangre. Primero le voy a limpiar el brazo. Va a sentir un piquetito. Puede que se maree, así que acuéstese, por favor. No va a tardar.")
        ] },
        use: { what: "Explique un procedimiento.", steps: [
          frame("Explíquelo antes de hacerlo", "Elija un procedimiento y complete las líneas. Luego léalo en voz alta y grábelo.", "I'm going to start an IV. You'll feel a little pinch. It won't take long. Tell me if it hurts.", "Le voy a poner una vía. Va a sentir un piquetito. No va a tardar. Dígame si le duele.", [
            ["I'm going to {1}.", "Le voy a …", ["qué va a hacer", ["start an IV", "poner una vía"], ["take your blood pressure", "tomar la presión"], ["change your bandage", "cambiar la venda"], ["listen to your heart", "escuchar el corazón"]]],
            ["You'll feel {1}.", "Va a sentir …", ["qué va a sentir", ["a little pinch", "un piquetito"], ["the band get tight", "que se aprieta la banda"], ["something cold", "algo frío"], ["some pressure", "un poco de presión"]]],
            ["It {1}.", "", ["cuánto o cómo", ["won't take long", "no va a tardar"], ["might sting a little", "puede arder un poco"], ["only takes a minute", "solo tarda un minuto"]]],
            ["Tell me {1}.", "Dígame …", ["qué debe avisar", ["if it hurts", "si le duele"], ["if you feel dizzy", "si se marea"], ["when you're ready", "cuando esté listo"]]]
          ])
        ] }
      },
      team({ title: "Aprender y enseñar un equipo", en: "First… · Then… · What if…?", what: "Pedir los pasos, comprobar que lo hace bien, y saber qué hacer si algo falla.",
        explain: { what: "Las preguntas de quien aprende.", steps: [
          table("Cuatro preguntas que siempre sirven", "", ["para", "inglés"], [
            ["pedir los pasos", "{Can you walk me through it?}"], ["comprobar", "{Like this? Is this right?}"], ["seguir", "{What do I do next?}"], ["si algo falla", "{What if it doesn't work? What if the alarm goes off?}"]
          ]),
          still("Contar los pasos", "Cuando le toque enseñar a otro, use las mismas palabras.",
            [["primero", "**First,** plug it in."], ["luego", "**Then** turn it on."], ["después de eso", "**After that,** hang the bag."], ["asegúrate", "**Make sure** the door is closed."], ["al final", "**Finally,** press start."]])
        ] },
        practice: { what: "Ordenar y escribir.", steps: [
          items("¿Qué dice?", "", [
            mc("Quiere saber qué hacer si sale aire en la línea.", ["{What if there's air in the line?}", "{What there's air in the line?}"], 0, "{What if…?}: ¿y si…?"),
            mc("Le explicaron demasiado rápido.", ["{Can we go through it again, step by step?}", "{Yes, yes.}"], 0, "{step by step}: paso a paso."),
            mc("La pantalla dice {LOW BATTERY}. Usted:", ["La enchufa", "La apaga"], 0, "{low battery}: batería baja. {Plug it in.}")
          ]),
          items("Escríbalo", "Para una compañera.", [
            ty("¿Qué hago después?", null, "What do I do next?", ["What do I do now?", "What should I do next?"], ["{What do I…?}", "después = {next}"], "{What do I do next?}"),
            ty("¿Y si suena la alarma?", null, "What if the alarm goes off?", ["And what if the alarm goes off?"], ["{What if…?}", "sonar = {go off}; con {the alarm}, {goes off}"], "{What if the alarm goes off?}")
          ])
        ] },
        use: { what: "Enseñe usted.", steps: [
          aloud("Explique a un compañero nuevo", "Elija un aparato que conozca bien y explíquelo en cinco pasos: First, Then, After that, Make sure, Finally. Aquí hay un ejemplo, frase por frase.", [
            ask("Primero, lávate las manos.", "First, wash your hands.", "Primero, lávate las manos."),
            ask("Luego pon el manguito en el brazo.", "Then put the cuff on the arm.", "Luego pon el manguito en el brazo."),
            ask("Asegúrate de que no esté muy flojo.", "Make sure it's not too loose.", "Asegúrate de que no esté muy flojo."),
            ask("Al final, presiona «start» y lee la pantalla.", "Finally, press start and read the screen.", "Al final, presiona «start» y lee la pantalla.")
          ])
        ] }
      }),
      { title: "Pronunciación: sit y seat", en: "short i / long e", what: "El español tiene una sola i. El inglés tiene dos, y confundirlas cambia la palabra.",
        explain: { what: "Una i corta y relajada, y otra larga con sonrisa.", steps: [
          table("Dos íes", "Para la larga, estire los labios como en una sonrisa y alárguela. Para la corta, relaje la boca: suena entre i y e.", ["corta", "", "larga", ""], [
            ["{sit}", "sentarse", "{seat}", "asiento"], ["{hip}", "cadera", "{heap}", "montón"], ["{fill}", "llenar", "{feel}", "sentir"], ["{live}", "vivir", "{leave}", "irse, dejar"], ["{slip}", "resbalarse", "{sleep}", "dormir"], ["{pill}", "pastilla", "{peel}", "pelar"]
          ], { warn: "{sheet} (sábana) lleva la larga. Con la corta es una grosería. Si le da pena, diga {bed linens} o alargue mucho la i." })
        ] },
        practice: { what: "Oír la diferencia.", steps: [
          pairs("¿Cuál oyó?", "Escuche y toque la palabra. Cada vez suena una de las dos.", [["sit", "seat", "sentarse", "asiento"], ["fill", "feel", "llenar", "sentir"], ["live", "leave", "vivir", "irse"], ["slip", "sleep", "resbalarse", "dormir"], ["hip", "heap", "cadera", "montón"], ["it", "eat", "(cosa, eso)", "comer"], ["pill", "peel", "pastilla", "pelar"]]),
          items("En una frase", "", [
            ml("He slipped in the bathroom.", "¿Qué hizo?", ["Durmió en el baño.", "Se resbaló en el baño."], 1, "{slipped}, i corta: se resbaló."),
            ml("When did you leave?", "¿Qué le preguntan?", ["Cuándo se fue", "Cuándo vivió"], 0, "{leave}, i larga: irse.")
          ])
        ] },
        use: { what: "Repita y grabe.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare su voz con el modelo.", [
            ["Please have a **seat**.", "Tome asiento, por favor.", "i larga, con sonrisa."],
            ["Can you **sit** up and take this **pill**?", "¿Puede incorporarse y tomar esta pastilla?", "Dos íes cortas y relajadas."],
            ["I'm going to change your **sheets**.", "Voy a cambiarle las sábanas.", "Alárguela sin miedo: shíiits."],
            ["How do you **feel**? Did you **sleep**?", "¿Cómo se siente? ¿Durmió?", "Dos íes largas."]
          ])
        ] }
      }
    ],

    talk: {
      what: "Conversaciones en las que manda usted. Prepare a alguien para un procedimiento, guíe un examen con su voz y aprenda a usar un equipo.",
      units: [
        human({ id: "interview-human", title: "Antes del procedimiento", what: "Compruebe que la paciente está lista para su tomografía. Las respuestas cambian cada vez.", steps: [
          interview("Lista antes de la tomografía", { setting: "Radiología. Una mujer espera en una silla de ruedas.", patient: "Ms. Adams", chartTitle: "Lista antes de la prueba",
            intro: "Haga cada pregunta en inglés, en voz alta. Luego escuche la respuesta y anótela.",
            goals: [
              ["cuándo comió por última vez.", ["When did you last eat?", "When was the last time you ate?"], "Última comida", ["Anoche a las 8", "Esta mañana a las 7", "Hace una hora"],
                [["Last night, around eight.", "Anoche, como a las ocho.", 0], ["I had some toast at seven this morning.", "Me comí un pan tostado a las siete de la mañana.", 1], ["I just had a sandwich, like an hour ago.", "Me acabo de comer un sándwich, hace como una hora.", 2]]],
              ["si puede estar embarazada.", ["Is there any chance you're pregnant?", "Could you be pregnant?"], "Embarazo", ["No", "No está segura", "Sí"],
                [["No, no chance.", "No, imposible.", 0], ["I'm not sure. I'm late.", "No estoy segura. Tengo un retraso.", 1], ["Yes, ten weeks.", "Sí, de diez semanas.", 2]], "{I'm late} puede ser «llego tarde» o, hablando de esto, «tengo un retraso». Avise antes de la prueba."],
              ["si tiene metal en el cuerpo.", ["Do you have any metal in your body?"], "Metal", ["Ninguno", "Un marcapasos", "Una placa en la pierna"],
                [["No, nothing.", "No, nada.", 0], ["I have a pacemaker.", "Tengo un marcapasos.", 1], ["There's a plate in my leg.", "Tengo una placa en la pierna.", 2]], "{pacemaker}: marcapasos."],
              ["si es alérgica al contraste.", ["Are you allergic to contrast dye?", "Have you ever had a reaction to contrast?"], "Contraste", ["No", "Ronchas una vez", "Nunca se lo han puesto"],
                [["No, I've had it before.", "No, ya me lo han puesto.", 0], ["I got hives last time.", "La última vez me salieron ronchas.", 1], ["I've never had it.", "Nunca me lo han puesto.", 2]], "{contrast dye}: el contraste."],
              ["si se siente nerviosa en espacios cerrados.", ["Do you get nervous in small spaces?", "Are you claustrophobic?"], "Espacios cerrados", ["Bien", "Un poco nerviosa", "Mucho miedo"],
                [["I'm okay with it.", "No me molesta.", 0], ["A little, but I'll be fine.", "Un poco, pero voy a estar bien.", 1], ["I totally panic.", "Me entra pánico.", 2]]]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "Antes de sedar a un animal", what: "Compruebe con el dueño que el animal está listo para el sedante.", steps: [
          interview("Lista antes del sedante", { setting: "Recepción de la veterinaria, a las ocho de la mañana. Un hombre deja a su perra.", patient: "Mr. Brooks", chartTitle: "Lista antes del sedante",
            intro: "Haga cada pregunta en voz alta. Escuche al dueño y llene la ficha.",
            goals: [
              ["cuándo comió por última vez.", ["When did she last eat?", "When was her last meal?"], "Última comida", ["Anoche", "Esta mañana", "Le dio un premio hace rato"],
                [["Last night, before ten.", "Anoche, antes de las diez.", 0], ["She had breakfast at six.", "Desayunó a las seis.", 1], ["I gave her a treat in the car.", "Le di un premio en el carro.", 2]], "{treat}: premio, golosina. También cuenta como comida."],
              ["si ha estado bajo anestesia antes.", ["Has she ever been under anesthesia?"], "Anestesia", ["Nunca", "Sí, sin problemas", "Sí, tardó en despertar"],
                [["No, never.", "No, nunca.", 0], ["Yes, and she did fine.", "Sí, y le fue bien.", 1], ["Yes, but it took her forever to wake up.", "Sí, pero tardó muchísimo en despertar.", 2]], "{it took her forever}: tardó una eternidad."],
              ["si toma alguna medicina.", ["Is she on any medicines?"], "Medicinas", ["Ninguna", "Para la tiroides", "Para el corazón"],
                [["No, nothing.", "No, nada.", 0], ["A thyroid pill, twice a day.", "Una pastilla para la tiroides, dos veces al día.", 1], ["Something for her heart.", "Algo para el corazón.", 2]]],
              ["cómo se porta con la gente.", ["Is she okay with strangers?", "Does she bite?"], "Carácter", ["Muy tranquila", "Nerviosa", "Usar bozal"],
                [["She loves everybody.", "Quiere a todo el mundo.", 0], ["She gets really nervous.", "Se pone muy nerviosa.", 1], ["She'll snap if you touch her ears.", "Muerde si le toca las orejas.", 2]], "{to snap}: tirar una mordida."],
              ["a qué número lo pueden llamar hoy.", ["What's a good number to reach you today?"], "Teléfono", ["555-0117", "555-0170", "555-0171"],
                [["Five five five, oh one one seven.", "555-0117.", 0], ["Five five five, oh one seventy.", "555-0170.", 1], ["Five five five, oh one seven one.", "555-0171.", 2]], "{to reach}: localizar."]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "La gente nerviosa pregunta mucho. Escuche, responda en voz alta y compare.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta. Luego vea y oiga una buena respuesta.", [
            human(sp("Mr. Baker", "Is it going to hurt?", "¿Me va a doler?", "You'll feel a little pinch, but it's very quick.", "Va a sentir un piquetito, pero es muy rápido.")),
            human(sp("Ms. Adams", "Do I have to take everything off?", "¿Me tengo que quitar todo?", "You can keep your underwear on. Please put the gown on, open in the back.", "Puede dejarse la ropa interior. Póngase la bata, abierta por atrás, por favor.")),
            human(sp("Mrs. Baker", "Can I stay with him?", "¿Me puedo quedar con él?", "Yes, of course. You can sit right here and hold his hand.", "Sí, claro. Puede sentarse aquí y tomarle la mano.")),
            vet(sp("Mr. Hayes", "Is he scared?", "¿Tiene miedo?", "A little. Talk to him softly. He knows your voice.", "Un poco. Háblele suave. Él conoce su voz.")),
            vet(sp("Mr. Brooks", "When can I pick her up?", "¿Cuándo la puedo recoger?", "We'll call you when she wakes up, probably this afternoon.", "Lo llamamos cuando despierte, probablemente esta tarde.")),
            vet(sp("Ms. Green", "Why does she need a cone?", "¿Por qué necesita un cono?", "It keeps her from licking the stitches.", "Es para que no se lama los puntos.")),
            sp("Susan", "I feel dizzy.", "Me siento mareada.", "Lie back down. I'm right here. Take a deep breath.", "Vuelva a acostarse. Aquí estoy. Respire hondo."),
            sp("Denise", "Can you grab the other end?", "¿Agarras el otro lado?", "Sure. On three?", "Claro. ¿A las tres?"),
            sp("Denise", "Do you know why the alarm is going off?", "¿Sabes por qué está sonando la alarma?", "The screen says there's air in the line.", "La pantalla dice que hay aire en la línea.")
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Usted pasa cada línea al otro idioma.", steps: [
          human(interpret("Una radiografía para Rosa", "Hable en primera persona. Esto es para practicar; en la consulta real, llame a un intérprete calificado.", [
            ["Grace", "I'm going to help you onto the table.", "La voy a ayudar a subir a la mesa.", "es"],
            ["Rosa", "Slowly, please. My arm really hurts.", "Despacio, por favor. Me duele mucho el brazo.", "en"],
            ["Grace", "Lie down on your back and hold still.", "Acuéstese boca arriba y quédese quieta.", "es"],
            ["Rosa", "Do I have to take off my ring?", "¿Me tengo que quitar el anillo?", "en"],
            ["Grace", "Yes, please. We'll keep it safe for you.", "Sí, por favor. Se lo guardamos.", "es"],
            ["Rosa", "Is it going to take long?", "¿Va a tardar mucho?", "en"],
            ["Grace", "No, just a few minutes. You're doing great.", "No, solo unos minutos. Lo está haciendo muy bien.", "es"]
          ])),
          vet(interpret("El gato de Rosa y los puntos", "Hable en primera persona, como si usted fuera quien habla.", [
            ["Dr. Reed", "He needs three stitches in his ear.", "Necesita tres puntos en la oreja.", "es"],
            ["Rosa", "Is it going to hurt him?", "¿Le va a doler?", "en"],
            ["Dr. Reed", "No. We'll give him something so he doesn't feel it.", "No. Le daremos algo para que no lo sienta.", "es"],
            ["Rosa", "Can I hold him?", "¿Lo puedo cargar?", "en"],
            ["Dr. Reed", "It's safer if Megan holds him. You can talk to him.", "Es más seguro si Megan lo sujeta. Usted le puede hablar.", "es"],
            ["Rosa", "He's very scared of strangers.", "Les tiene mucho miedo a los extraños.", "en"],
            ["Dr. Reed", "Then we'll go slowly.", "Entonces iremos despacio.", "es"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted guía todo el procedimiento. Elija qué decir, dígalo en inglés y luego oiga un modelo.", steps: [
          human(role("Sacar sangre a una paciente nerviosa", "Una mujer necesita un análisis de sangre y tiene miedo. Avise cada paso.", "Susan", {
            start: ["They said I need a blood test. I'm not good with blood.", "Me dijeron que necesito un análisis de sangre. No llevo bien lo de la sangre.", ["Agradezca que se lo diga y pídale que se acueste.", "Thanks for telling me. Go ahead and lie down.", "lie"], ["Pregunte si se ha desmayado alguna vez.", "Have you ever passed out from a needle?", "passed"]],
            passed: ["Twice. It's so embarrassing.", "Dos veces. Qué pena.", ["Diga que pasa mucho y pídale que se acueste.", "It happens a lot. Go ahead and lie down.", "lie"]],
            lie: ["Okay. Which arm?", "Está bien. ¿Qué brazo?", ["Pregunte cuál prefiere.", "Which arm do you prefer?", "arm"]],
            arm: ["The right one. They can never find the left one.", "El derecho. En el izquierdo nunca me la encuentran.", ["Avise de la liga y pida que cierre el puño.", "This band will feel tight. Make a fist, please.", "fist"]],
            fist: ["Like this?", "¿Así?", ["Diga que perfecto, que mire hacia otro lado y que viene un piquetito.", "Perfect. Look over there. Now, a little pinch.", "pinch"]],
            pinch: ["Ow. Is it over?", "Ay. ¿Ya terminó?", ["Diga que ya casi y que lo está haciendo muy bien.", "Almost done. You're doing great.", "done"]],
            done: ["Can I get up now?", "¿Ya me puedo levantar?", ["Diga que espere unos minutos y se incorpore despacio.", "Wait a few minutes. Then sit up slowly.", "end"]],
            end: ["That's the best one I've ever had. Thank you.", "Es la mejor que me han hecho. Gracias."]
          })),
          vet(role("Cortarle las uñas a un gato bravo", "Una mujer trae a su gato para que le corten las uñas. El gato tiene miedo, y ella también.", "Ms. Green", {
            start: ["He hates this. He scratched me last time.", "Odia esto. La última vez me arañó.", ["Diga que gracias por avisar y que lo va a envolver en una toalla.", "Thanks for telling me. I'm going to wrap him in a towel.", "towel"]],
            towel: ["Does that hurt him?", "¿Eso le duele?", ["Diga que no, que ayuda a los gatos a sentirse seguros.", "No. It helps cats feel safe.", "job"]],
            job: ["What can I do?", "¿Qué puedo hacer yo?", ["Que le hable suave y no acerque las manos a la boca.", "Talk to him softly, and keep your hands away from his mouth.", "going"], ["Diga que puede esperar afuera si prefiere.", "You can wait outside if you'd like.", "stay"]],
            stay: ["No, I want to stay with him.", "No, me quiero quedar con él.", ["Diga que claro, y que le hable suave.", "Of course. Talk to him softly.", "going"]],
            going: ["It's okay, Oliver. It's okay… He's shaking.", "Tranquilo, Oliver. Tranquilo… Está temblando.", ["Diga que es normal y que ya casi terminan.", "That's normal. We're almost done.", "last"]],
            last: ["Already? That was fast!", "¿Tan pronto? ¡Qué rápido!", ["Diga que ya está y felicite a los dos.", "All done! You both did great.", "end"]],
            end: ["You're a miracle worker. Thank you!", "Usted hace milagros. ¡Gracias!"]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: un aparato nuevo", what: "Aprenda a usar un aparato, pregunte qué hacer si falla y ayude a mover a un paciente.", steps: [
          role("La grúa para pacientes", "Hay una grúa nueva para levantar pacientes (en inglés, «patient lift»). Pida que le enseñen.", "Denise", {
            start: ["Have you used this lift before?", "¿Has usado antes esta grúa?", ["Diga que no y pida que se lo explique paso a paso.", "No, I haven't. Can you walk me through it?", "one"]],
            one: ["Sure. First, lock the wheels. Then put the sling under the patient.", "Claro. Primero, bloquea las ruedas. Luego pon el arnés debajo del paciente.", ["Pregunte qué es «sling».", "Sorry, what's the sling?", "sling"], ["Pregunte si es así.", "Like this?", "two"]],
            sling: ["This big cloth. It holds the patient.", "Esta tela grande. Sostiene al paciente.", ["Repita la palabra y pregunte si es así.", "Oh, the sling. Like this?", "two"]],
            two: ["Almost. Turn it around. There you go!", "Casi. Dale la vuelta. ¡Eso es!", ["Pregunte qué hace después.", "Great. What do I do next?", "three"]],
            three: ["Hook the straps on and press up. Slowly.", "Engancha las correas y presiona «up». Despacio.", ["Pregunte qué pasa si se detiene.", "What if it stops working?", "stop"], ["Pregunte si puede ver cómo lo hace usted.", "Can you watch me do it?", "watch"]],
            stop: ["Press the red button and call me. Never leave the patient in the air.", "Aprieta el botón rojo y llámame. Nunca dejes al paciente en el aire.", ["Repita: botón rojo, y nunca dejarlo solo. Pida que lo vea hacerlo.", "Red button, and never leave the patient. Can you watch me do it?", "watch"]],
            watch: ["Go ahead. I'm right here.", "Adelante. Aquí estoy.", ["Diga en voz alta lo que va a hacer primero.", "Okay. First, I lock the wheels.", "end"]],
            end: ["Perfect. You're a fast learner.", "Perfecto. Aprendes rápido."]
          })
        ] })
      ]
    }
  });
})(window.Kit);
