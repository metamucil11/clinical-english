/* Lesson 2 · Symptoms and pain / Síntomas y dolor.
   Hospital: a nurse asks a woman about her belly pain. Clinic: a vet tech asks an owner about a dog that keeps vomiting.
   Team: Luis reports a patient who looks worse. All sentences were written for this course.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, write, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 2, track: "core",
    titleEn: "Symptoms and pain", titleEs: "Síntomas y dolor",
    subtitle: { both: "Preguntar dónde duele, cómo es el dolor y desde cuándo. Y entender las palabras de todos los días con que la gente responde.",
      human: "Preguntar dónde duele, cómo es el dolor y desde cuándo. Y entender las palabras de todos los días con que la gente responde.",
      vet: "Preguntar al dueño qué ha visto, desde cuándo y cuántas veces. Y entender las palabras de todos los días con que la gente responde." },
    goal: { both: "Al terminar podrá preguntar por un dolor o un síntoma de principio a fin, entender respuestas informales, y avisar con claridad que un paciente está peor.",
      human: "Al terminar podrá preguntar por un dolor de principio a fin, entender respuestas informales, y avisar con claridad que un paciente está peor.",
      vet: "Al terminar podrá preguntar al dueño por los síntomas de su animal, entender respuestas informales, y avisar con claridad que un paciente está peor." },
    goals: [
      ["Puedo preguntar dónde duele, cómo es el dolor y del cero al diez.", "I can ask about pain.", "human"],
      ["Puedo preguntar al dueño qué ha visto: vómito, diarrea, apetito.", "I can ask an owner about symptoms.", "vet"],
      ["Entiendo palabras informales como threw up, passed out y the runs.", "I understand everyday words for symptoms."],
      ["Puedo preguntar desde cuándo y entender la respuesta.", "I can ask how long."],
      ["Puedo decir qué pasa ahora y qué pasa siempre.", "I can say what happens now and what happens usually."],
      ["Puedo animar a una persona preocupada.", "I can reassure someone who is worried."],
      ["Puedo avisar a un compañero que un paciente está peor.", "I can report a patient who is getting worse.", "team"]
    ],

    // ================= Words and phrases =================
    words: [
      { title: "El cuerpo", decks: [
        { title: "De la cabeza a la cintura", words: [
          w("head", "la cabeza", "n", "jed"),
          w("throat", "la garganta", "n", "thróut"),
          w("neck", "el cuello", "n", "nek"),
          w("shoulder", "el hombro", "n", "SHÓUL-der"),
          w("chest", "el pecho", "n", "chest"),
          w("ribs", "las costillas", "n", "ribs"),
          w("back", "la espalda", "n", "bak", { example: ["My lower back hurts.", "Me duele la parte baja de la espalda."] }),
          w("belly", "la barriga, el vientre", "n", "BÉ-li", { note: "Con los pacientes se dice {belly} o {stomach}. En el expediente, {abdomen}. {Stomach} es muchas veces todo el vientre, no solo el estómago." }),
          w("side", "el costado, el lado", "n", "sáid", { example: ["It hurts on my right side.", "Me duele del lado derecho."] })
        ] },
        { title: "Brazos, piernas y más", words: [
          w("arm", "el brazo", "n", "arm"),
          w("wrist", "la muñeca", "n", "rist", { note: "La {w} no se pronuncia." }),
          w("finger", "el dedo de la mano", "n", "FÍN-guer"),
          w("hip", "la cadera", "n", "jip"),
          w("leg", "la pierna", "n", "leg"),
          w("knee", "la rodilla", "n", "ni", { note: "La {k} no se pronuncia: ni." }),
          w("ankle", "el tobillo", "n", "ÁN-kel"),
          w("foot / feet", "el pie / los pies", "n", "fut / fit"),
          w("toe", "el dedo del pie", "n", "tóu", { note: "Dos palabras donde el español usa una: {finger} en la mano, {toe} en el pie." }),
          vet(w("paw", "la pata (de perro o gato)", "n", "po")),
          vet(w("tail", "la cola", "n", "téil"))
        ] }
      ] },
      { title: "Los síntomas", decks: [
        { title: "Lo que se siente", words: [
          w("ache", "el dolor (sordo, continuo)", "n", "éik", { example: ["I have a headache and a stomachache.", "Tengo dolor de cabeza y de estómago."] }),
          w("sharp", "agudo, punzante", "a", "sharp"),
          w("dull", "sordo (un dolor)", "a", "dal"),
          w("burning", "que arde, quemante", "a", "BÉR-ning"),
          w("throbbing", "pulsátil, que late", "a", "THRÓ-bing"),
          w("sore", "adolorido", "a", "sor", { example: ["I have a sore throat.", "Tengo dolor de garganta."] }),
          w("dizzy", "mareado (que da vueltas)", "a", "DÍ-si"),
          w("numb", "dormido, sin sensación", "a", "nam", { note: "La {b} no se pronuncia. {My hand is numb}: tengo la mano dormida." }),
          w("weak", "débil", "a", "uík"),
          w("swollen", "hinchado", "a", "SUÓU-len")
        ] },
        { title: "Lo que se ve", words: [
          w("cough", "la tos", "n", "cof", { note: "{gh} suena f." }),
          w("rash", "el sarpullido", "n", "rash", { note: "Suena parecido a la marca de un «rasguño», pero no lo es: rasguño es {scratch}." }),
          w("bruise", "el moretón", "n", "brus"),
          w("bleeding", "el sangrado", "n", "BLÍ-ding"),
          w("chills", "los escalofríos", "n", "chils"),
          w("runny nose", "la nariz que gotea, el escurrimiento", "n", "RÁ-ni nóus"),
          w("to sweat", "sudar", "v", "tu suét"),
          w("to limp", "cojear", "v", "tu limp"),
          w("to faint", "desmayarse", "v", "tu féint"),
          w("short of breath", "con falta de aire", "p", "short of breth", { example: ["I'm short of breath.", "Me falta el aire."] })
        ] },
        { title: "Así lo dice la gente", words: [
          w("I threw up.", "Vomité.", "p", "ái thru ÁP", { note: "Casi nadie dice {I vomited}. {to throw up}: vomitar; en pasado, {threw up}." }),
          w("I feel sick to my stomach.", "Tengo náuseas.", "p", "", { note: "También {I feel nauseous} o {I'm queasy}." }),
          w("I have the runs.", "Tengo diarrea.", "p", "ái jav de RANS", { note: "Es muy informal. En el trabajo usted diga {diarrhea} (dái-a-RÍ-a)." }),
          w("I passed out.", "Me desmayé. Perdí el conocimiento.", "p", "ái past ÁUT", { note: "¡Ojo! No confunda {passed out} (se desmayó) con {passed away} (falleció)." }),
          w("I'm wiped out.", "Estoy agotado.", "p", "áim uáipt ÁUT"),
          w("It comes and goes.", "Va y viene.", "p", "it cams and GÓUS"),
          w("It's killing me.", "Me duele muchísimo.", "p", "its KÍ-ling mi"),
          w("I can't keep anything down.", "Todo lo vomito.", "p", "", { example: ["He can't keep anything down.", "Todo lo vomita."] }),
          w("I'm coming down with something.", "Me estoy enfermando de algo.", "p", ""),
          w("I pulled a muscle.", "Me dio un tirón.", "p", "ái puld a MÁ-sel")
        ] }
      ] },
      { title: "Preguntar bien", decks: [
        { title: "Preguntas sobre el dolor", words: [
          w("Where does it hurt?", "¿Dónde le duele?", "p", "uér das it JERT"),
          w("Can you show me?", "¿Me puede enseñar?", "p", "can iu SHÓU mi"),
          w("What does it feel like?", "¿Cómo es (el dolor)?", "p", "uát das it FIL láik"),
          w("Does the pain go anywhere else?", "¿El dolor se va a otra parte?", "p", ""),
          w("How bad is it, from zero to ten?", "Del cero al diez, ¿qué tan fuerte es?", "p", ""),
          w("How long has it been hurting?", "¿Cuánto tiempo lleva doliéndole?", "p", ""),
          w("Does anything make it better?", "¿Hay algo que lo alivie?", "p", ""),
          w("Does anything make it worse?", "¿Hay algo que lo empeore?", "p", ""),
          w("Is it constant?", "¿Es constante?", "p", "is it CÓNS-tant"),
          w("Anything else?", "¿Algo más?", "p", "É-ni-thing ELS")
        ] },
        vet({ title: "Preguntas al dueño", words: [
          w("Is he eating and drinking?", "¿Está comiendo y tomando agua?", "p", ""),
          w("Is she peeing normally?", "¿Está orinando normal?", "p", "", { note: "Con los dueños se dice {pee} (orinar) y {poop} (hacer popó) sin pena. En el expediente: {urinate}, {defecate}." }),
          w("What does the poop look like?", "¿Cómo es el excremento?", "p", ""),
          w("How many times a day?", "¿Cuántas veces al día?", "p", ""),
          w("Could he have eaten something unusual?", "¿Puede haber comido algo raro?", "p", ""),
          w("Has he been around other dogs?", "¿Ha estado con otros perros?", "p", ""),
          w("Is he acting like himself?", "¿Se porta como siempre?", "p", "", { note: "Una pregunta muy útil. Si el dueño dice {He's not himself}, está raro, algo le pasa." }),
          w("When was his last meal?", "¿Cuándo comió por última vez?", "p", ""),
          w("foam", "la espuma", "n", "fóum"),
          w("trash", "la basura", "n", "trash")
        ] }),
        { title: "Animar y acompañar", words: [
          w("That sounds really painful.", "Eso debe de doler mucho.", "p", ""),
          w("You did the right thing by coming in.", "Hizo bien en venir.", "p", ""),
          w("Take your time.", "Tómese su tiempo.", "p", "téik iur TÁIM"),
          w("We're going to find out what's causing this.", "Vamos a averiguar qué lo causa.", "p", "", { note: "Cuando le pregunten {Am I going to be okay?}, no prometa. Diga lo que sí es seguro." }),
          w("I'm right here.", "Aquí estoy.", "p", "áim ráit JÍER"),
          w("Don't blame yourself.", "No se culpe.", "p", "dóunt BLÉIM iur-self")
        ] }
      ] },
      { title: "¡Ojo con estas palabras!", decks: [
        { title: "Falsos amigos", words: [
          w("constipated", "estreñido", "a", "CÓNS-ti-pei-ted", { note: "¡Falso amigo! No es «constipado». Tener catarro es {to have a cold}." }),
          w("I have a cold.", "Tengo un resfriado.", "p", "ái jav a CÓULD", { note: "Tener frío es {I'm cold}." }),
          w("embarrassed", "avergonzado, con pena", "a", "im-BÁ-rast", { note: "¡Falso amigo! Embarazada es {pregnant}." }),
          w("pregnant", "embarazada", "a", "PRÉG-nant", { example: ["Is there any chance you're pregnant?", "¿Hay posibilidad de que esté embarazada?"] }),
          w("intoxicated", "borracho, ebrio", "a", "in-TÓK-si-kei-ted", { note: "¡Falso amigo peligroso! Una intoxicación por comida es {food poisoning}. Con una sustancia tóxica, {poisoning}." }),
          w("food poisoning", "la intoxicación por alimentos", "n", "fud PÓI-so-ning"),
          w("upset stomach", "el malestar de estómago", "n", "ÁP-set STÓ-mak"),
          w("actually", "en realidad", "r", "ÁK-chua-li", { note: "¡Falso amigo! Actualmente es {right now} o {currently}." })
        ] }
      ] },
      team({ title: "Avisar al equipo", decks: [
        { title: "Reportar a un paciente", words: [
          w("Do you have a minute?", "¿Tienes un minuto?", "p", ""),
          w("I'm worried about the patient in room four.", "Me preocupa el paciente del cuarto cuatro.", "p", ""),
          w("She looks worse than before.", "Se ve peor que antes.", "p", ""),
          w("Something isn't right.", "Algo no está bien.", "p", "", { note: "No hace falta tener el diagnóstico para avisar. {Something isn't right} basta para que alguien venga." }),
          w("vital signs / vitals", "los signos vitales", "n", "VÁI-tal sáins / VÁI-tals"),
          w("heart rate", "la frecuencia cardíaca", "n", "jart réit"),
          w("blood pressure", "la presión arterial", "n", "blad PRÉ-sher"),
          w("temperature", "la temperatura", "n", "TÉM-pra-cher"),
          w("Good catch!", "¡Bien visto!", "p", "gud KACH", { note: "Se lo dirán cuando note algo importante a tiempo." }),
          w("nothing by mouth (NPO)", "nada por la boca, en ayunas", "p", "NÁ-thing bái máuth", { accept: ["nothing by mouth", "NPO"], note: "En los letreros verá {NPO} (en-pi-ÓU). Quiere decir ni comida ni agua." }),
          w("Can you stay with her?", "¿Te puedes quedar con ella?", "p", ""),
          w("I'll call the doctor.", "Yo llamo al doctor.", "p", "")
        ] }
      ] })
    ],

    vocabulary: {
      what: "El cuerpo, los síntomas y las palabras informales que los libros no enseñan y los pacientes usan todos los días.",
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        match("Así lo dice la gente", "Toque lo que oye y luego lo que quiere decir.", [["I threw up.", "Vomité."], ["I passed out.", "Me desmayé."], ["I'm wiped out.", "Estoy agotado."], ["I have the runs.", "Tengo diarrea."], ["It comes and goes.", "Va y viene."], ["I pulled a muscle.", "Me dio un tirón."]]),
        match("¿Cómo es el dolor?", "Toque una palabra y luego su significado.", [["sharp", "agudo, punzante"], ["dull", "sordo"], ["burning", "que arde"], ["throbbing", "que late"], ["sore", "adolorido"]]),
        items("Falsos amigos", "Palabras que parecen españolas y no significan lo que parecen.", [
          mc("Una paciente dice {I'm constipated.} ¿Qué tiene?", ["Está estreñida.", "Está resfriada.", "Está embarazada."], 0, "{constipated}: estreñido. Resfriada sería {I have a cold}."),
          mc("Usted quiere preguntar si está embarazada.", ["{Are you embarrassed?}", "{Are you pregnant?}"], 1, "{embarrassed} es «avergonzada». Embarazada: {pregnant}."),
          mc("Su paciente comió algo en mal estado. Tiene:", ["{He's intoxicated.}", "{He has food poisoning.}"], 1, "¡Importante! {He's intoxicated} dice que está borracho."),
          mc("Alguien le cuenta: {My dad passed out.} ¿Qué pasó?", ["Falleció.", "Se desmayó.", "Se fue."], 1, "{passed out}: se desmayó. {passed away}: falleció."),
          mc("{I'm cold.} ¿Qué necesita esa persona?", ["Una cobija", "Medicina para la tos"], 0, "{I'm cold}: tengo frío. {I have a cold}: tengo un resfriado.")
        ]),
        items("Escuche", "Escuche y elija lo que oyó.", [
          ml("I feel sick to my stomach.", "¿Qué siente?", ["Náuseas", "Dolor de pecho", "Mareo"], 0, "{sick to my stomach}: con náuseas."),
          ml("My foot is numb.", "¿Qué le pasa?", ["Tiene el pie hinchado.", "Tiene el pie dormido.", "Le duele el pie."], 1, "{numb}: dormido, sin sensación."),
          human(ml("How bad is it, from zero to ten?", "¿Qué le preguntan?", ["Desde cuándo le duele", "Qué tan fuerte es el dolor", "Cuántas veces vomitó"], 1, "{How bad…?}: qué tan fuerte.")),
          human(ml("Does the pain go anywhere else?", "¿Qué le preguntan?", ["Si el dolor se va a otra parte", "Si el dolor es constante", "Si algo lo alivia"], 0, "{anywhere else}: a otra parte.")),
          vet(ml("He can't keep anything down.", "¿Qué dice el dueño?", ["Su perro no se está quieto.", "Su perro lo vomita todo.", "Su perro no baja las escaleras."], 1, "{to keep something down}: comer algo sin vomitarlo.")),
          vet(ml("Is he acting like himself?", "¿Qué pregunta la técnica?", ["Si el perro se porta como siempre", "Si el perro está solo", "Si el perro juega con otros"], 0, "Si no: {He's not himself}, está raro.")),
          team(ml("Nothing by mouth until the doctor sees her.", "¿Qué puede tomar la paciente?", ["Solo agua", "Nada", "Lo que quiera"], 1, "{nothing by mouth}: ni comida ni agua."))
        ]),
        items("La que sobra", "", [
          odd(["knee", "ankle", "toe", "throat"], 3, "Tres están en la pierna o el pie; {throat} es la garganta."),
          odd(["sharp", "dull", "burning", "pregnant"], 3, "Tres describen un dolor; {pregnant} es «embarazada»."),
          odd(["cough", "rash", "bruise", "shoulder"], 3, "Tres son síntomas; {shoulder} es el hombro.")
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-chest", mc("¿Qué es esto?", ["{neck}", "{shoulder}", "{chest}"], 2, "{chest}: el pecho.")),
          withPic("w-knee", mc("¿Qué es esto?", ["{knee}", "{wrist}", "{hip}"], 0, "{knee}: la rodilla.")),
          withPic("w-rash", mc("¿Qué es esto?", ["{bruise}", "{rash}", "{chills}"], 1, "{rash}: el sarpullido. {bruise} es el moretón.")),
          withPic("w-dizzy", mc("¿Qué es esto?", ["{dizzy}", "{swollen}", "{numb}"], 0, "{dizzy}: mareado.")),
          withPic("w-runny", mc("¿Qué es esto?", ["{cough}", "{bleeding}", "{runny nose}"], 2, "{runny nose}: la nariz que gotea.")),
          withPic("w-threwup", mc("¿Qué es esto?", ["{I passed out.}", "{I threw up.}", "{I pulled a muscle.}"], 1, "{I threw up.}: vomité.")),
          withPic("w-swollen", mc("¿Qué es esto?", ["{swollen}", "{dizzy}", "{weak}"], 0, "{swollen}: hinchado.")),
          vet(withPic("w-paw", mc("¿Qué es esto?", ["{tail}", "{paw}", "{toe}"], 1, "{paw}: la pata. {tail} es la cola."))),
          withPic("w-pregnant", mc("¿Qué es esto?", ["{embarrassed}", "{intoxicated}", "{pregnant}"], 2, "{pregnant}: embarazada. {embarrassed} es «con pena».")),
          team(withPic("w-heartrate", mc("¿Qué es esto?", ["{heart rate}", "{temperature}", "{blood pressure}"], 0, "{heart rate}: la frecuencia cardíaca.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted. Primero hable, luego compare.", steps: [
        aloud("Dígalo en inglés", "Dígalo en voz alta y luego toque el botón para ver y oír una buena manera de decirlo.", [
          human(ask("Pregunte dónde le duele y pida que se lo enseñe.", "Where does it hurt? Can you show me?", "¿Dónde le duele? ¿Me puede enseñar?")),
          human(ask("Pregunte cómo es el dolor.", "What does it feel like?", "¿Cómo es el dolor?")),
          human(ask("Pregunte qué tan fuerte es, del cero al diez.", "How bad is it, from zero to ten?", "Del cero al diez, ¿qué tan fuerte es?")),
          vet(ask("Pregunte si está comiendo y tomando agua.", "Is he eating and drinking?", "¿Está comiendo y tomando agua?")),
          vet(ask("Pregunte cuántas veces al día vomita.", "How many times a day does he throw up?", "¿Cuántas veces al día vomita?")),
          vet(ask("Dígale a la dueña que no se culpe.", "Don't blame yourself. You did the right thing.", "No se culpe. Hizo lo correcto.")),
          ask("Pregunte si algo lo empeora.", "Does anything make it worse?", "¿Hay algo que lo empeore?"),
          ask("Diga que hizo bien en venir.", "You did the right thing by coming in.", "Hizo bien en venir."),
          ask("Diga que van a averiguar qué lo causa.", "We're going to find out what's causing this.", "Vamos a averiguar qué lo causa."),
          team(ask("Diga a una compañera que le preocupa el paciente del cuarto cuatro.", "I'm worried about the patient in room four.", "Me preocupa el paciente del cuarto cuatro.")),
          team(ask("Diga que se ve peor que antes.", "She looks worse than before.", "Se ve peor que antes."))
        ])
      ] }
    },

    // ================= The encounter =================
    encounter: {
      what: { both: "Una mujer con un dolor fuerte en el vientre; un perro que no deja de vomitar y su dueño, que se siente culpable; y Luis, que avisa a tiempo que una paciente está peor.",
        human: "Una mujer con un dolor fuerte en el vientre, y Luis, que avisa a tiempo que una paciente está peor.",
        vet: "Un perro que no deja de vomitar y su dueño, que se siente culpable, y Luis, que avisa a tiempo que una paciente está peor." },
      left: ["Grace", "Megan", "Denise"],
      lines: [
        // 0–21: the hospital
        ["Grace", "Hi, Mrs. Carter. I'm Grace, your nurse. What's going on today?", "Hola, señora Carter. Soy Grace, su enfermera. ¿Qué le pasa hoy?"],
        ["Mrs. Carter", "My stomach has been hurting since last night.", "Me duele el estómago desde anoche."],
        ["Grace", "I'm sorry. Where does it hurt? Can you show me?", "Cuánto lo siento. ¿Dónde le duele? ¿Me puede enseñar?"],
        ["Mrs. Carter", "Right here, on the right side, under my ribs.", "Aquí mismo, del lado derecho, debajo de las costillas."],
        ["Grace", "Does the pain go anywhere else?", "¿El dolor se va a otra parte?"],
        ["Mrs. Carter", "Yeah, it goes through to my back.", "Sí, me llega hasta la espalda."],
        ["Grace", "What does it feel like? Is it sharp, dull, burning?", "¿Cómo es? ¿Punzante, sordo, le arde?"],
        ["Mrs. Carter", "It's sharp. It comes and goes, and it gets worse after I eat.", "Es punzante. Va y viene, y empeora después de comer."],
        ["Grace", "How bad is it right now, from zero to ten?", "Del cero al diez, ¿qué tan fuerte es ahora?"],
        ["Mrs. Carter", "About a seven. Last night it was a nine.", "Como un siete. Anoche era un nueve."],
        ["Grace", "That sounds really painful. Have you had any nausea or vomiting?", "Eso debe de doler mucho. ¿Ha tenido náuseas o vómito?"],
        ["Mrs. Carter", "I threw up twice, and I still feel sick to my stomach.", "Vomité dos veces y todavía tengo náuseas."],
        ["Grace", "Any fever or chills?", "¿Fiebre o escalofríos?"],
        ["Mrs. Carter", "I don't think so. But I'm totally wiped out.", "Creo que no. Pero estoy totalmente «wiped out»."],
        ["Grace", "What do you mean by wiped out?", "¿Qué quiere decir con «wiped out»?"],
        ["Mrs. Carter", "Oh, just really tired. I didn't sleep at all.", "Ah, muy cansada, nada más. No dormí nada."],
        ["Grace", "Got it. Does anything make it better?", "Entendido. ¿Hay algo que lo alivie?"],
        ["Mrs. Carter", "Not really. I took an antacid, but it didn't help.", "La verdad, no. Tomé un antiácido, pero no me sirvió."],
        ["Grace", "Okay. Here's a bag in case you need to throw up. I'm going to talk to the doctor now.", "Está bien. Aquí tiene una bolsa por si necesita vomitar. Voy a hablar con el doctor ahora."],
        ["Mrs. Carter", "Am I going to be okay?", "¿Me voy a poner bien?"],
        ["Grace", "We're going to find out what's causing this. You did the right thing by coming in.", "Vamos a averiguar qué lo causa. Hizo bien en venir."],
        ["Mrs. Carter", "Thank you, Grace.", "Gracias, Grace."],
        // 22–41: the vet clinic
        ["Megan", "Hi, Mr. Cooper. What's going on with Rocky today?", "Hola, señor Cooper. ¿Qué le pasa hoy a Rocky?"],
        ["Mr. Cooper", "He's been throwing up since Sunday.", "Está vomitando desde el domingo."],
        ["Megan", "Poor guy. How many times a day?", "Pobrecito. ¿Cuántas veces al día?"],
        ["Mr. Cooper", "Three or four. He can't keep anything down.", "Tres o cuatro. Todo lo vomita."],
        ["Megan", "What does it look like? Is there any blood in it?", "¿Cómo es? ¿Tiene sangre?"],
        ["Mr. Cooper", "No blood. It's mostly yellow foam.", "Sangre no. Es casi todo espuma amarilla."],
        ["Megan", "And what does his poop look like?", "¿Y cómo es su excremento?"],
        ["Mr. Cooper", "He has the runs. It's really watery.", "Tiene diarrea. Es muy aguada."],
        ["Megan", "Is he drinking water?", "¿Está tomando agua?"],
        ["Mr. Cooper", "He drinks a little, and then he throws up.", "Toma un poco y luego vomita."],
        ["Megan", "Does he cry when you touch his belly?", "¿Llora cuando le toca la barriga?"],
        ["Mr. Cooper", "He doesn't cry, but he walks away.", "No llora, pero se aparta."],
        ["Megan", "Could he have eaten something unusual? Trash, a toy, a plant?", "¿Puede haber comido algo raro? ¿Basura, un juguete, una planta?"],
        ["Mr. Cooper", "I don't know. I work nights, so he's alone a lot. I feel terrible about it.", "No sé. Trabajo de noche, así que pasa mucho tiempo solo. Me siento muy mal por eso."],
        ["Megan", "Don't blame yourself. You brought him in, and that's what matters.", "No se culpe. Lo trajo, y eso es lo que importa."],
        ["Mr. Cooper", "Thanks. I haven't slept much, either.", "Gracias. Yo tampoco he dormido mucho."],
        ["Megan", "That sounds hard. Can I get you some coffee while you wait?", "Debe de ser duro. ¿Le traigo un café mientras espera?"],
        ["Mr. Cooper", "That'd be great. Thank you.", "Me vendría muy bien. Gracias."],
        ["Megan", "Please don't give him any food or water for now. Dr. Reed will examine him in a minute.", "Por ahora no le dé comida ni agua, por favor. La doctora Reed lo va a examinar en un minuto."],
        ["Mr. Cooper", "Okay. Come here, buddy.", "Está bien. Ven acá, amigo."],
        // 42–59: the team
        ["Luis", "Denise, do you have a minute? I'm worried about the patient in room four.", "Denise, ¿tienes un minuto? Me preocupa la paciente del cuarto cuatro."],
        ["Denise", "Sure. What's going on?", "Claro. ¿Qué pasa?"],
        ["Luis", "It's Mrs. Carter. She's fifty-two, and she's had belly pain since last night.", "Es la señora Carter. Tiene cincuenta y dos años y dolor de vientre desde anoche."],
        ["Denise", "Okay. Where's the pain?", "Bien. ¿Dónde es el dolor?"],
        ["Luis", "On the upper right side. She says it's a seven out of ten.", "Arriba, del lado derecho. Dice que es un siete de diez."],
        ["Denise", "Any vomiting?", "¿Vómito?"],
        ["Luis", "Yes, twice at home. And now she's sweating and shaking. She looks worse than before.", "Sí, dos veces en su casa. Y ahora está sudando y temblando. Se ve peor que antes."],
        ["Denise", "What are her vitals?", "¿Cuáles son sus signos vitales?"],
        ["Luis", "Her temperature is a hundred and one point three, and her heart rate is one ten.", "Su temperatura es de 101.3 y su frecuencia cardíaca, de 110."],
        ["Denise", "Did you say one ten or one hundred?", "¿Dijiste ciento diez o cien?"],
        ["Luis", "One ten. One, one, zero.", "Ciento diez. Uno, uno, cero."],
        ["Denise", "Good catch, Luis. I'll call Dr. Patel. Can you stay with her?", "Bien visto, Luis. Yo llamo al doctor Patel. ¿Te puedes quedar con ella?"],
        ["Luis", "Yes. She's asking for water. Can I give her some?", "Sí. Está pidiendo agua. ¿Le puedo dar?"],
        ["Denise", "No, nothing by mouth until the doctor sees her.", "No, nada por la boca hasta que la vea el doctor."],
        ["Luis", "Nothing by mouth. Got it. What do I tell her?", "Nada por la boca. Entendido. ¿Qué le digo?"],
        ["Denise", "Tell her the doctor needs to see her first, and we'll make her comfortable.", "Dile que primero la tiene que ver el doctor, y que la vamos a poner cómoda."],
        ["Luis", "Okay. I'm going back to room four now.", "Está bien. Ahora regreso al cuarto cuatro."],
        ["Denise", "Thanks. That was a really clear report.", "Gracias. Fue un reporte muy claro."]
      ],
      expressions: [
        ["Preguntar por el dolor", "Where does it hurt? Can you show me?", "¿Dónde le duele? ¿Me puede enseñar?", "human"],
        ["Preguntar por el dolor", "Does the pain go anywhere else?", "¿El dolor se va a otra parte?", "human"],
        ["Preguntar por el dolor", "How bad is it right now, from zero to ten?", "Del cero al diez, ¿qué tan fuerte es ahora?", "human"],
        ["Preguntar al dueño", "What does it look like? Is there any blood in it?", "¿Cómo es? ¿Tiene sangre?", "vet"],
        ["Preguntar al dueño", "Could he have eaten something unusual?", "¿Puede haber comido algo raro?", "vet"],
        ["Preguntar", "Does anything make it better?", "¿Hay algo que lo alivie?"],
        ["Cuando no conoce una palabra", "What do you mean by wiped out?", "¿Qué quiere decir con «wiped out»?"],
        ["Acompañar", "That sounds really painful.", "Eso debe de doler mucho."],
        ["Acompañar", "You did the right thing by coming in.", "Hizo bien en venir."],
        ["Acompañar", "Don't blame yourself.", "No se culpe.", "vet"],
        ["Acompañar", "Can I get you some coffee while you wait?", "¿Le traigo un café mientras espera?"],
        ["Avisar", "I'm worried about the patient in room four.", "Me preocupa la paciente del cuarto cuatro."],
        ["Avisar", "She looks worse than before.", "Se ve peor que antes."],
        ["Avisar", "One ten. One, one, zero.", "Ciento diez. Uno, uno, cero."]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "Una mujer con dolor en el vientre desde anoche.", steps: [
          K.intro("Sala de emergencias, a media mañana.", "Grace le pregunta a la señora Carter por su dolor: dónde, cómo, qué tan fuerte, desde cuándo.",
            [["Grace", "su enfermera"], ["Mrs. Carter", "una paciente con dolor en el vientre"]], "Escuche una vez sin el español. Fíjese en qué hace Grace cuando la paciente usa una expresión rara."),
          scene("El dolor (1)", 0, 9, "Grace pregunta dónde, cómo y qué tan fuerte.", "¿Dónde le duele?", mc("¿Dónde le duele a la señora Carter?", ["Del lado derecho, y le llega a la espalda", "Del lado izquierdo, y le baja a la pierna", "En el pecho, y le llega al brazo"], 0, "{On the right side, under my ribs… it goes through to my back.}")),
          scene("El dolor (2)", 10, 21, "Otros síntomas, y una palabra que hay que aclarar.", "¿Qué más siente?", mc("¿Qué quiere decir la señora Carter con {wiped out}?", ["Que está muy cansada", "Que vomitó", "Que se desmayó"], 0, "{Oh, just really tired.} Grace preguntó {What do you mean by…?} en vez de adivinar.")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tf("The pain gets worse after she eats.", "El dolor empeora después de comer.", true, "{It gets worse after I eat.}"),
            tfl("The antacid helped a lot.", "El antiácido le ayudó mucho.", false, "{It didn't help.}"),
            tf("The pain is worse now than last night.", "El dolor es peor ahora que anoche.", false, "Anoche era un nueve; ahora, un siete."),
            tfl("She threw up twice.", "Vomitó dos veces.", true, "{I threw up twice.} {twice}: dos veces.")
          ]),
          tap("Encuentre la línea", "Toque la línea que responde la pregunta.", [4, 6, 8, 14, 20], [
            ["¿Con qué línea pregunta qué tan fuerte es?", 8, "{How bad is it…, from zero to ten?}"],
            ["¿Con qué línea pregunta si el dolor se mueve?", 4, "{Does the pain go anywhere else?}"],
            ["¿Con qué línea anima a la paciente sin prometer nada?", 20, "{We're going to find out what's causing this.}"]
          ])
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "Un perro que no deja de vomitar, y un dueño cansado que se siente culpable.", steps: [
          K.intro("Una clínica veterinaria, un martes por la mañana.", "Megan pregunta por Rocky, y también se ocupa del señor Cooper.",
            [["Megan", "técnica veterinaria"], ["Mr. Cooper", "el dueño de Rocky; trabaja de noche"], ["Rocky", "su perro (no habla)"]], "Fíjese en las palabras sencillas para vómito y diarrea."),
          scene("Los síntomas de Rocky", 22, 33, "Cuántas veces, cómo es, qué más ha visto.", "¿Qué puede tomar Rocky sin vomitar?", mc("¿Qué puede tomar Rocky sin vomitar?", ["Solo agua", "Nada; todo lo vomita", "Solo pollo"], 1, "{He can't keep anything down.} Toma un poco de agua y vomita.")),
          scene("El señor Cooper", 34, 41, "Megan pregunta qué pudo comer y escucha al dueño.", "¿Por qué se siente mal el señor Cooper?", mc("¿Por qué se siente mal el señor Cooper?", ["Porque Rocky pasa mucho tiempo solo", "Porque le dio basura a Rocky", "Porque llegó tarde a la cita"], 0, "{I work nights, so he's alone a lot. I feel terrible about it.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("There's blood in the vomit.", "Hay sangre en el vómito.", false, "{No blood. It's mostly yellow foam.}"),
            tf("Rocky has diarrhea.", "Rocky tiene diarrea.", true, "{He has the runs. It's really watery.}"),
            tfl("Rocky cries when you touch his belly.", "Rocky llora cuando le tocan la barriga.", false, "{He doesn't cry, but he walks away.} Apartarse también es una señal de dolor."),
            tf("Mr. Cooper should give Rocky some water now.", "El señor Cooper debe darle agua ahora.", false, "{Please don't give him any food or water for now.}")
          ]),
          items("¿Qué haría usted?", "El dueño también necesita atención.", [
            mc("{I feel terrible about it.} ¿Qué responde Megan?", ["{Don't blame yourself.}", "{You should be home more.}", "{Next question.}"], 0, "Primero la persona; luego la siguiente pregunta."),
            mc("{I haven't slept much, either.} ¿Qué hace Megan?", ["Le ofrece un café.", "Le dice que se vaya a dormir.", "No le contesta."], 0, "{That sounds hard. Can I get you some coffee…?}")
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "Luis nota que una paciente está peor y avisa a Denise.", steps: [
          K.intro("El pasillo de emergencias, media hora después.", "Luis acaba de ver a la señora Carter. Algo no está bien, y busca a Denise.",
            [["Luis", "nuevo en el equipo"], ["Denise", "enfermera con experiencia"]], "Fíjese en el orden: quién es, qué tiene, qué cambió, los números."),
          scene("El aviso (1)", 42, 50, "Luis dice quién es, qué tiene y qué cambió.", "¿Qué cambió?", mc("¿Qué ha cambiado en la paciente?", ["Está sudando y temblando.", "Ya no le duele.", "Se desmayó."], 0, "{Now she's sweating and shaking. She looks worse than before.}")),
          scene("El aviso (2)", 51, 59, "Denise confirma un número y dice qué hacer.", "¿Le puede dar agua?", mc("La paciente pide agua. ¿Qué dice Denise?", ["Que le dé un poco", "Que nada por la boca hasta que la vea el doctor", "Que le dé hielo"], 1, "{Nothing by mouth until the doctor sees her.} Y Luis lo repite para confirmar.")),
          items("Los números", "Un número mal oído es un error peligroso. Repítalo cifra por cifra.", [
            ml("Her heart rate is one ten.", "¿Cuál es la frecuencia cardíaca?", ["100", "110", "210"], 1, "{one ten} = 110. Se dice por partes: uno, diez."),
            ml("Her temperature is a hundred and one point three.", "¿Cuál es la temperatura?", ["100.3 °F", "101.3 °F", "103.1 °F"], 1, "{point} es el punto. 101.3 °F son unos 38.5 °C: fiebre."),
            ml("Did you say one ten or one hundred?", "¿Qué hace Denise?", ["Confirma un número que no oyó bien.", "Pide que tome la presión otra vez.", "Pregunta la edad."], 0, "Una pregunta excelente: {Did you say… or…?}")
          ]),
          order("Un buen aviso", "Ponga en orden el reporte de Luis.", ["I'm worried about the patient in room four.", "She's fifty-two, and she's had belly pain since last night.", "Now she's sweating and shaking.", "Her heart rate is one ten."], "Primero, por qué llama; luego quién es y qué tiene; luego qué cambió; al final los números.")
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y cómo oír lo que un paciente no dice.", steps: [
          K.expr(),
          note("Cómo hablan del dolor", [
            "Muchos pacientes en Estados Unidos le quitan importancia: {I'm fine}, {It's not too bad}, {I don't want to bother you}. No siempre quiere decir que están bien. Pregunte otra vez, con un número.",
            "{How are you?} es casi un saludo: contestan {Good, thanks} hasta con un brazo roto. Para saber de verdad, pregunte {How are you feeling right now?}",
            "{Sick} es enfermo en general. Pero {I feel sick} o {I'm going to be sick} muchas veces significa «voy a vomitar». Tenga una bolsa a mano."
          ], [
            mc("Un paciente se pone pálido y dice {I'm going to be sick.} Usted:", ["Le da una bolsa.", "Le dice que se va a mejorar.", "Le trae una cobija."], 0, "Va a vomitar."),
            mc("Quiere saber de verdad cómo se siente.", ["{How are you?}", "{How are you feeling right now?}"], 1, "{How are you?} es un saludo."),
            mc("{It's not too bad.} ¿Qué hace usted?", ["Escribe «sin dolor».", "Pregunta del cero al diez."], 1, "{How bad is it, from zero to ten?}")
          ])
        ] }
      ]
    },

    // ================= How to say it =================
    grammar: [
      { title: "Me duele…", en: "My arm hurts. · I have a headache.", what: "En inglés no «me duele»: duele mi brazo. Y se dice mi cabeza, mi espalda.",
        explain: { what: "Tres maneras de hablar de un dolor.", steps: [
          table("Tres maneras", "", ["para", "inglés", "español"], [
            ["cualquier parte", "{My arm hurts.}", "Me duele el brazo."], ["varias partes", "{My legs hurt.}", "Me duelen las piernas."], ["cabeza, estómago, espalda, muela, oído", "{I have a headache.}", "Tengo dolor de cabeza."], ["algo más técnico", "{I have pain in my chest.}", "Tengo dolor en el pecho."]
          ], { warn: "No se dice {It hurts me the arm}. Empiece con la parte: {My arm hurts}." }),
          still("Mi, su, no «el»", "Con el cuerpo, el inglés usa **my, your, his, her**. El español usa «el» y «la».",
            [["Me duele la espalda.", "**My** back hurts."], ["¿Le duele la rodilla?", "Does **your** knee hurt?"], ["Levante el brazo.", "Lift **your** arm."], ["Le duele la pata (a él).", "**His** paw hurts."], ["Le duele la pata (a ella).", "**Her** paw hurts."]],
            { warn: "«Su» puede ser {your}, {his} o {her}. Si se equivoca, el equipo puede creer que habla de otra persona." })
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Me duele la espalda.", ["{It hurts me the back.}", "{My back hurts.}", "{I hurt the back.}"], 1, "La parte primero: {My back hurts}."),
            mc("Me duelen los pies.", ["{My feet hurts.}", "{My feet hurt.}"], 1, "Dos pies: {hurt}, sin -s."),
            mc("¿Le duele la garganta?", ["{Does your throat hurt?}", "{Do you hurt the throat?}"], 0, "{Does your … hurt?}"),
            mc("Tengo dolor de cabeza.", ["{I have a headache.}", "{I have pain of head.}"], 0, "{a headache}, una sola palabra."),
            mc("La señora Walker: le duele la cadera.", ["{His hip hurts.}", "{Her hip hurts.}"], 1, "De ella: {her}.")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Me duele la rodilla.", null, "My knee hurts.", [], ["Empiece con {My}.", "rodilla = {knee}"], "{My knee hurts.}"),
            ty("Tengo dolor de estómago.", null, "I have a stomachache.", ["My stomach hurts."], ["{I have a…}", "estómago + ache, todo junto"], "{I have a stomachache} o {My stomach hurts}."),
            ty("¿Le duele el pecho?", null, "Does your chest hurt?", ["Do you have chest pain?"], ["{Does your…?}", "pecho = {chest}"], "{Does your chest hurt?} También {Do you have chest pain?}"),
            ty("Le duelen las piernas (a él).", null, "His legs hurt.", [], ["De él: {his}.", "Dos piernas: {hurt} sin -s"], "{His legs hurt.}")
          ])
        ] },
        use: { what: "Pregunte y explique.", steps: [
          aloud("Dígalo", "Dígalo en voz alta y compare.", [
            ask("Pregunte si le duele la cabeza.", "Does your head hurt?", "¿Le duele la cabeza?"),
            ask("Diga que a usted le duele la espalda.", "My back hurts.", "Me duele la espalda."),
            vet(ask("Diga a la doctora que a él le duele la pata.", "I think his paw hurts.", "Creo que le duele la pata.")),
            human(ask("Diga a la doctora que a ella le duele el costado derecho.", "Her right side hurts.", "Le duele el costado derecho.")),
            ask("Pregunte si tiene dolor de pecho.", "Do you have any chest pain?", "¿Tiene dolor de pecho?")
          ])
        ] }
      },
      { title: "¿Siempre o ahora?", en: "She takes · She's taking", what: "Lo de todos los días y lo que está pasando ahora llevan formas distintas.",
        explain: { what: "El presente simple y el presente con -ing.", steps: [
          table("Dos presentes", "El español puede decir «vomita» para las dos cosas. El inglés no.", ["", "todos los días, en general", "ahora, estos días"], [
            ["yo", "{I work nights.}", "{I'm working tonight.}"], ["él, ella", "{She takes insulin.}", "{She's sweating.}"], ["pregunta", "{Does he bite?}", "{Is he bleeding?}"], ["no", "{He doesn't eat meat.}", "{He isn't eating.}"]
          ], { warn: "Con {he, she, it}, el presente simple lleva **-s**: {she takes}, {it hurts}. Es la -s que más se olvida." }),
          still("Cuándo cambia el sentido", "",
            [["No come (nunca) carne.", "He **doesn't eat** meat."], ["No está comiendo: es un síntoma.", "He **isn't eating**."], ["Fuma.", "He **smokes**."], ["Tose mucho estos días.", "He**'s coughing** a lot."]],
            { warn: "Algunos verbos casi nunca llevan -ing: {know, want, need, like, have} (tener). No {I'm needing}, sino {I need}." })
        ] },
        practice: { what: "Elegir y completar.", steps: [
          items("¿Siempre o ahora?", "", [
            mc("La paciente está temblando.", ["{She shakes.}", "{She's shaking.}"], 1, "Pasa ahora: {-ing}."),
            mc("Toma aspirina todos los días.", ["{He takes aspirin every day.}", "{He's taking aspirin every day.}"], 0, "{every day}: presente simple con -s."),
            mc("¿Está sangrando?", ["{Is he bleeding?}", "{Does he bleed?}"], 0, "Ahora mismo: {Is he bleeding?}"),
            mc("Ella necesita ayuda.", ["{She's needing help.}", "{She needs help.}"], 1, "{need} no lleva -ing."),
            vet(mc("Rocky no está comiendo.", ["{Rocky isn't eating.}", "{Rocky no eat.}"], 0, "{isn't eating}: está pasando estos días.")),
            mc("El dolor va y viene.", ["{The pain come and go.}", "{The pain comes and goes.}"], 1, "{it comes, it goes}: dos veces -s.")
          ]),
          gap("Notas del turno", "Toque la palabra que va en cada hueco.", "Mr. Brooks usually ___ well, but tonight he ___ sleeping. He ___ blood pressure pills every day. Right now he's ___ a lot and he ___ some water.",
            [["sleeps", "duerme (en general)", "{usually} + {sleeps}, con -s."], ["isn't", "no está", "{he isn't sleeping}"], ["takes", "toma (cada día)", "{every day}: {takes}"], ["coughing", "tosiendo", "{he's coughing}, ahora"], ["wants", "quiere", "{want} no lleva -ing."]],
            ["doesn't", "take"], "Esa palabra no va aquí.", "El señor Brooks normalmente duerme bien, pero esta noche no está durmiendo. Toma pastillas para la presión todos los días. Ahora está tosiendo mucho y quiere un poco de agua."),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Ella está vomitando.", null, "She's throwing up.", ["She's vomiting."], ["Ahora: {She's …ing}.", "vomitar = {throw up}"], "{She's throwing up.}"),
            ty("Él toma insulina.", null, "He takes insulin.", [], ["En general: -s.", "tomar una medicina = {take}"], "{He takes insulin.}"),
            ty("Él no está respirando bien.", null, "He isn't breathing well.", ["He's not breathing well."], ["{He isn't …ing}", "respirar = {breathe}"], "{He isn't breathing well.}")
          ])
        ] },
        use: { what: "Cuente lo que ve.", steps: [
          aloud("¿Qué está pasando?", "Dígalo en voz alta y compare.", [
            ask("Diga que el paciente está sudando.", "He's sweating.", "Está sudando."),
            ask("Pregunte si toma alguna medicina todos los días.", "Do you take any medicine every day?", "¿Toma alguna medicina todos los días?"),
            vet(ask("Pregunte si la gata está tomando agua.", "Is she drinking water?", "¿Está tomando agua?")),
            human(ask("Pregunte si todavía está sangrando.", "Is it still bleeding?", "¿Todavía está sangrando?")),
            ask("Diga que el dolor empeora de noche.", "The pain gets worse at night.", "El dolor empeora de noche.")
          ])
        ] }
      },
      { title: "¿Desde cuándo?", en: "How long…? · for · since", what: "«Me duele desde ayer» no va en presente. El inglés usa have.",
        explain: { what: "Un dolor que empezó antes y sigue.", steps: [
          still("Empezó antes y sigue ahora", "El español dice «tengo tos desde el lunes». El inglés mira hacia atrás: **have / has + been …ing**, o **have / has had**.",
            [["¿Cuánto tiempo lleva doliéndole?", "How long **has it been** hurting?"], ["Me duele desde ayer.", "It**'s been hurting** since yesterday."], ["Tengo tos desde el lunes.", "I**'ve had** a cough since Monday."], ["Trabajo aquí desde hace cinco años.", "I**'ve worked** here for five years."]],
            { warn: "{I have a cough since Monday} se entiende, pero suena raro. Diga {I've had a cough since Monday}." }),
          table("for y since", "", ["", "va con", "ejemplos"], [
            ["{for}", "cuánto tiempo", "{for two days, for an hour, for a week}"], ["{since}", "cuándo empezó", "{since Monday, since last night, since I ate}"]
          ], { warn: "«Desde hace dos días» es solo {for two days}. No diga {since two days}." })
        ] },
        practice: { what: "Un punto que el español complica: practique un poco más.", steps: [
          items("¿For o since?", "", [
            mc("… three hours", ["{for}", "{since}"], 0, "Cuánto tiempo: {for}."), mc("… last night", ["{for}", "{since}"], 1, "Cuándo empezó: {since}."), mc("… a long time", ["{for}", "{since}"], 0, "Cuánto tiempo: {for}."),
            mc("… this morning", ["{for}", "{since}"], 1, "Cuándo empezó: {since}."), mc("… two weeks", ["{for}", "{since}"], 0, "Cuánto tiempo: {for}. Nunca {since two weeks}."), mc("… the accident", ["{for}", "{since}"], 1, "Cuándo empezó: {since}.")
          ]),
          items("¿Cuál está bien?", "", [
            mc("Tiene fiebre desde el martes.", ["{She has a fever since Tuesday.}", "{She's had a fever since Tuesday.}"], 1, "Empezó el martes y sigue: {She's had}."),
            mc("¿Cuánto tiempo lleva tosiendo?", ["{How long are you coughing?}", "{How long have you been coughing?}"], 1, "{How long have you been …ing?}"),
            mc("Me duele desde hace una semana.", ["{It's been hurting for a week.}", "{It hurts since one week.}"], 0, "{for a week}, y {it's been hurting}."),
            vet(mc("No come desde el domingo.", ["{He doesn't eat since Sunday.}", "{He hasn't eaten since Sunday.}"], 1, "{hasn't eaten}: no ha comido."))
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("¿Cuánto tiempo lleva doliéndole?", null, "How long has it been hurting?", ["How long has it hurt?"], ["{How long has it…?}", "{…been hurting?}"], "{How long has it been hurting?}"),
            ty("Tengo tos desde el lunes.", null, "I've had a cough since Monday.", ["I've been coughing since Monday."], ["{I've had…}", "tos = {a cough}"], "{I've had a cough since Monday.}"),
            ty("Él está vomitando desde hace dos días.", null, "He's been throwing up for two days.", ["He's been vomiting for two days."], ["{He's been …ing}", "Cuánto tiempo: {for}"], "{He's been throwing up for two days.}")
          ])
        ] },
        use: { what: "Pregunte y anote.", steps: [
          aloud("¿Cuánto tiempo?", "Escuche o lea, y responda en voz alta con una frase completa.", [
            ask("Pregunte cuánto tiempo lleva mareado.", "How long have you been dizzy?", "¿Cuánto tiempo lleva mareado?"),
            vet(ask("Pregunte cuánto tiempo lleva cojeando.", "How long has he been limping?", "¿Cuánto tiempo lleva cojeando?")),
            ask("Diga que ella tiene fiebre desde anoche.", "She's had a fever since last night.", "Tiene fiebre desde anoche."),
            ask("Diga cuánto tiempo lleva usted estudiando inglés.", "I've been studying English for six months.", "Llevo seis meses estudiando inglés.")
          ])
        ] }
      },
      team({ title: "Avisar en cuatro pasos", en: "I'm worried about… · She's had… · Now she's… · Can you…?", what: "Un orden fijo le da seguridad cuando está nervioso.",
        explain: { what: "Qué decir primero, segundo, tercero y al final.", steps: [
          still("El orden", "Muchos hospitales enseñan un orden parecido (**SBAR**: situación, antecedentes, evaluación, petición). Si lo aprende de memoria, nunca se queda sin palabras.",
            [["1. qué pasa", "**I'm worried about** Mrs. Carter in room four."], ["2. qué tiene", "**She's had** belly pain since last night."], ["3. qué ve usted", "**Now she's** sweating, and her heart rate is one ten."], ["4. qué necesita", "**Can you** come and see her?"]],
            { warn: "No empiece por la historia completa. La primera frase dice quién es y que le preocupa." })
        ] },
        practice: { what: "Ordenar y escribir un aviso.", steps: [
          items("¿Qué falta?", "", [
            mc("{She's sweating, and her heart rate is one ten.} Su compañera pregunta primero:", ["{Who?}", "{Why?}"], 0, "Faltó decir quién y en qué cuarto."),
            mc("Dio todo el reporte y su compañera sigue esperando. Falta:", ["{Can you come and see her?}", "{Have a nice day.}"], 0, "Termine diciendo qué necesita."),
            mc("No sabe la palabra exacta para lo que ve. Lo mejor:", ["No decir nada", "Decir que algo no está bien y pedir que vengan"], 1, "{Something isn't right. Can you come?} es un reporte válido.")
          ]),
          write("Escriba el aviso", "El señor Brooks, cuarto dos. Tos desde hace tres días. Ahora le falta el aire. Escriba cuatro frases cortas en inglés para la enfermera.",
            "I'm worried about Mr. Brooks in room two. He's had a cough for three days. Now he's short of breath. Can you come and see him?", "Me preocupa el señor Brooks, del cuarto dos. Tiene tos desde hace tres días. Ahora le falta el aire. ¿Puede venir a verlo?",
            ["Dije quién es y en qué cuarto está.", "Usé for con «tres días».", "Dije qué pasa ahora.", "Pedí algo al final."])
        ] },
        use: { what: "Dé el reporte en voz alta.", steps: [
          frame("Su reporte", "Elija una opción en cada línea. Luego léalo de corrido y grábese.", "I'm worried about the patient in room four. She's had belly pain since last night. Now she's sweating. Can you come and see her?", "Me preocupa la paciente del cuarto cuatro. Tiene dolor de vientre desde anoche. Ahora está sudando. ¿Puede venir a verla?", [
            ["I'm worried about the patient in room {1}.", "Me preocupa la paciente del cuarto …", ["número", ["two", "dos"], ["four", "cuatro"], ["seven", "siete"]]],
            ["She's had {1}.", "Tiene … desde …", ["qué tiene", ["belly pain since last night", "dolor de vientre desde anoche"], ["a fever for two days", "fiebre desde hace dos días"], ["a cough since Monday", "tos desde el lunes"]]],
            ["Now she's {1}.", "Ahora …", ["qué ve", ["sweating", "está sudando"], ["very sleepy", "tiene mucho sueño"], ["short of breath", "le falta el aire"]]],
            ["Can you {1}?", "¿Puede …?", ["qué necesita", ["come and see her", "venir a verla"], ["call the doctor", "llamar al doctor"], ["check her vitals again", "tomarle otra vez los signos"]]]
          ])
        ] }
      }),
      { title: "Pronunciación: principio y final", en: "Stomach, not «estomach»", what: "La s del principio va sola, y las consonantes del final sí se dicen.",
        explain: { what: "Dos costumbres del español que cambian las palabras.", steps: [
          still("La s va sola", "El español no empieza palabras con s + consonante, y por eso añade una e. En inglés empiece directo con el sonido de la s, largo: **sss-tomach**.",
            [["estómago", "**st**omach"], ["espalda (columna)", "**sp**ine"], ["escala", "**sc**ale"], ["hinchado", "**sw**ollen"], ["dormir", "**sl**eep"]]),
          still("Diga el final", "En inglés la última consonante cambia la palabra. Si no la dice, el otro no sabe qué oyó.",
            [["espalda / bolsa", "ba**ck** / ba**g**"], ["pie / comida", "foo**t** / foo**d**"], ["tos / cortar", "cou**gh** / cu**t**"], ["duele / la herida", "it hur**ts** / the hur**t**"]],
            { warn: "Que se oiga la -s de {it hurts}: es una -s con significado." })
        ] },
        practice: { what: "Oír la diferencia.", steps: [
          pairs("¿Cuál oyó?", "Escuche y toque la palabra. Cada vez suena una de las dos.", [["back", "bag", "espalda", "bolsa"], ["foot", "food", "pie", "comida"], ["leg", "let", "pierna", "dejar"], ["cough", "cut", "tos", "cortar"], ["chest", "chess", "pecho", "ajedrez"], ["hurt", "hurts", "duelen", "duele"], ["rib", "rip", "costilla", "rasgar"]])
        ] },
        use: { what: "Repita y grabe.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare su voz con el modelo.", [
            ["My **stomach** hurts.", "Me duele el estómago.", "Empiece con sss, sin e. Termine con {ts}."],
            ["On a **scale** of zero to ten.", "En una escala del cero al diez.", "sss-kéil, no «eskéil»."],
            ["Her **back** hurts, and her **foot** is **swollen**.", "Le duele la espalda y tiene el pie hinchado.", "Que se oigan la {k} de {back} y la {t} de {foot}."]
          ])
        ] }
      }
    ],

    // ================= Your turn to talk =================
    talk: {
      what: "Conversaciones en las que manda usted. Pregunte en voz alta, escuche respuestas de la vida real y tome notas. Luego le preguntan a usted.",
      units: [
        human({ id: "interview-human", title: "El dolor de un paciente", what: "Pregunte por el dolor de principio a fin. Las respuestas cambian cada vez.", steps: [
          interview("Preguntar por el dolor", { setting: "Cuarto de emergencias. Un hombre está sentado en la cama con la mano en el cuerpo.", patient: "Mr. Brooks", chartTitle: "Notas del dolor",
            intro: "Haga cada pregunta en inglés, en voz alta. Luego escuche la respuesta y anótela.",
            goals: [
              ["dónde le duele.", ["Where does it hurt?", "Can you show me where it hurts?"], "Lugar", ["Espalda baja", "Pecho", "Lado derecho del vientre", "Rodilla izquierda"],
                [["My lower back. It's killing me.", "La espalda baja. Me está matando.", 0], ["Down here, on the right side of my belly.", "Aquí abajo, del lado derecho de la barriga.", 2], ["It's my left knee.", "Es la rodilla izquierda.", 3]]],
              ["desde cuándo le duele.", ["How long has it been hurting?", "When did it start?"], "Desde cuándo", ["Desde esta mañana", "Dos días", "Una semana", "Desde anoche"],
                [["Since I got up this morning.", "Desde que me levanté esta mañana.", 0], ["For a couple of days now.", "Ya hace un par de días.", 1], ["About a week.", "Como una semana.", 2], ["It started last night.", "Empezó anoche.", 3]], "{a couple of}: un par de, unos dos."],
              ["cómo es el dolor.", ["What does it feel like?", "Is it sharp or dull?"], "Tipo", ["Punzante", "Sordo", "Que arde", "Que late"],
                [["It's like a knife.", "Es como un cuchillo.", 0], ["Kind of a dull ache.", "Como un dolor sordo.", 1], ["It burns.", "Me arde.", 2], ["It's throbbing.", "Me late.", 3]], "La gente compara: {like a knife}, como un cuchillo: punzante."],
              ["qué tan fuerte es, del cero al diez.", ["How bad is it, from zero to ten?"], "Intensidad", ["4", "6", "8", "10"],
                [["Four, maybe.", "Cuatro, quizás.", 0], ["I'd say a six.", "Diría que un seis.", 1], ["Eight. It was a ten before.", "Ocho. Antes era un diez.", 2]], "Anote el de ahora, no el de antes."],
              ["si algo lo alivia.", ["Does anything make it better?"], "Lo alivia", ["Acostarse", "Nada", "El hielo", "El calor"],
                [["Lying down helps a little.", "Acostarme ayuda un poco.", 0], ["Nope, nothing.", "No, nada.", 1], ["Ice, for a while.", "El hielo, un rato.", 2]]],
              ["si tiene otro síntoma.", ["Do you have any other symptoms?", "Anything else?"], "Otros", ["Vómito", "Ninguno", "Fiebre y escalofríos", "Se desmayó"],
                [["I threw up this morning.", "Vomité esta mañana.", 0], ["No, that's about it.", "No, eso es todo.", 1], ["I've got a fever, and I can't stop shaking.", "Tengo fiebre y no puedo dejar de temblar.", 2], ["I passed out for a second at work.", "Me desmayé un segundo en el trabajo.", 3]], "{That's about it}: eso es todo. {passed out}: me desmayé; avise enseguida."]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "Los síntomas de una gata", what: "Pregunte a la dueña qué ha visto. Los animales no hablan: todo depende de sus preguntas.", steps: [
          interview("Preguntar al dueño", { setting: "Consultorio de la veterinaria. Una mujer con una gata en su transportadora.", patient: "Ms. Green", chartTitle: "Historia del animal",
            intro: "Haga cada pregunta en voz alta. Escuche a la dueña y llene la ficha.",
            goals: [
              ["qué le pasa a la gata.", ["What's going on with your cat?", "What's going on with her today?"], "Problema", ["Vómito", "Diarrea", "No come", "Se rasca mucho"],
                [["She keeps throwing up.", "No deja de vomitar.", 0], ["She has the runs.", "Tiene diarrea.", 1], ["She won't touch her food.", "No quiere tocar la comida.", 2], ["She won't stop scratching.", "No deja de rascarse.", 3]], "{She keeps …ing}: no deja de… {She won't…}: no quiere…"],
              ["desde cuándo.", ["How long has this been going on?", "When did it start?"], "Desde cuándo", ["Desde ayer", "Tres días", "Una semana", "Desde el sábado"],
                [["Since yesterday.", "Desde ayer.", 0], ["Three days, I think.", "Tres días, creo.", 1], ["For about a week.", "Como una semana.", 2], ["Since Saturday.", "Desde el sábado.", 3]]],
              ["cuántas veces al día.", ["How many times a day?", "How often?"], "Frecuencia", ["Una vez", "Dos veces", "Cinco o seis", "Todo el día"],
                [["Just once.", "Solo una vez.", 0], ["Twice a day.", "Dos veces al día.", 1], ["Five or six times.", "Cinco o seis veces.", 2], ["All day long.", "Todo el día.", 3]], "¡Ojo! {once} (uáns) es «una vez», no el número once."],
              ["si está tomando agua.", ["Is she drinking water?"], "Agua", ["Normal", "Más que antes", "Casi nada"],
                [["Yeah, same as always.", "Sí, igual que siempre.", 0], ["A lot. I keep filling her bowl.", "Mucha. No paro de llenarle el plato.", 1], ["Hardly any.", "Casi nada.", 2]], "{hardly any}: casi nada. {hard} (duro) y {hardly} (casi no) no tienen que ver."],
              ["si sale a la calle.", ["Does she go outside?", "Is she an indoor cat?"], "¿Sale?", ["Vive dentro", "Sale todos los días", "Se escapó hace unos días"],
                [["No, she's an indoor cat.", "No, vive dentro de la casa.", 0], ["Yeah, every day.", "Sí, todos los días.", 1], ["No, but she got out a few days ago.", "No, pero se salió hace unos días.", 2]], "{indoor cat}: gata que no sale. {got out}: se salió."],
              ["si puede haber comido algo raro.", ["Could she have eaten something unusual?"], "Comió algo", ["No sabe", "Una planta", "Un hilo o un juguete"],
                [["Not that I know of.", "Que yo sepa, no.", 0], ["She was chewing on my lilies.", "Estaba mordiendo mis lirios.", 1], ["I can't find one of her toys.", "No encuentro uno de sus juguetes.", 2]], "Los lirios ({lilies}) son muy tóxicos para los gatos: avise enseguida a la veterinaria."]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "Preguntas difíciles de la vida real. Escuche, responda en voz alta y compare.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta. Luego vea y oiga una buena respuesta.", [
            human(sp("Mrs. Carter", "Can I have some water?", "¿Me da un poco de agua?", "Not yet. The doctor needs to see you first.", "Todavía no. Primero la tiene que ver el doctor.")),
            human(sp("Mrs. Carter", "What do you think it is?", "¿Qué cree que es?", "I'm not sure. The doctor will examine you and explain everything.", "No estoy segura. El doctor la va a examinar y le va a explicar todo.")),
            human(sp("Mr. Brooks", "I think I'm going to be sick.", "Creo que voy a vomitar.", "Here's a bag. Take your time. I'm right here.", "Aquí tiene una bolsa. Tómese su tiempo. Aquí estoy.")),
            vet(sp("Mr. Cooper", "Is it something I did?", "¿Es por algo que hice?", "Don't blame yourself. You did the right thing by bringing him in.", "No se culpe. Hizo bien en traerlo.")),
            vet(sp("Ms. Green", "Can I feed her when we get home?", "¿Le puedo dar de comer cuando lleguemos a casa?", "Let me ask the vet first. I'll be right back.", "Déjeme preguntarle primero a la veterinaria. Ahora vuelvo.")),
            sp("Susan", "I've been waiting for two hours!", "¡Llevo dos horas esperando!", "I'm sorry about the wait. Let me find out what's going on.", "Perdón por la espera. Déjeme averiguar qué pasa."),
            sp("Denise", "How's the patient in room two?", "¿Cómo está el paciente del cuarto dos?", "He's better. He isn't in pain, and he's sleeping.", "Está mejor. No tiene dolor y está durmiendo."),
            sp("Denise", "Did you say fifteen or fifty?", "¿Dijiste quince o cincuenta?", "Fifty. Five, zero.", "Cincuenta. Cinco, cero.")
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Usted pasa cada línea al otro idioma.", steps: [
          human(interpret("El dolor de Rosa", "Hable en primera persona. Esto es para practicar; en la consulta real, llame a un intérprete calificado.", [
            ["Dr. Patel", "Where does it hurt?", "¿Dónde le duele?", "es"],
            ["Rosa", "Here, on my left side.", "Aquí, del lado izquierdo.", "en"],
            ["Dr. Patel", "How long has it been hurting?", "¿Cuánto tiempo lleva doliéndole?", "es"],
            ["Rosa", "For three days. It comes and goes.", "Tres días. Va y viene.", "en"],
            ["Dr. Patel", "Have you thrown up?", "¿Ha vomitado?", "es"],
            ["Rosa", "No, but I feel sick to my stomach.", "No, pero tengo náuseas.", "en"],
            ["Dr. Patel", "Is there any chance you're pregnant?", "¿Hay posibilidad de que esté embarazada?", "es"],
            ["Rosa", "I don't think so, but I'm not sure.", "Creo que no, pero no estoy segura.", "en"]
          ])),
          vet(interpret("La gata de Rosa", "Hable en primera persona, como si usted fuera quien habla.", [
            ["Dr. Reed", "What have you noticed?", "¿Qué ha notado?", "es"],
            ["Rosa", "She isn't eating, and she's hiding under the bed.", "No está comiendo y se esconde debajo de la cama.", "en"],
            ["Dr. Reed", "How long has this been going on?", "¿Desde cuándo está así?", "es"],
            ["Rosa", "Since Friday.", "Desde el viernes.", "en"],
            ["Dr. Reed", "Is she peeing normally?", "¿Está orinando normal?", "es"],
            ["Rosa", "I don't know. I have two cats.", "No sé. Tengo dos gatos.", "en"],
            ["Dr. Reed", "That's okay. We can check that here.", "No importa. Eso lo podemos revisar aquí.", "es"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted lleva la conversación. Elija qué decir, dígalo en inglés y luego oiga un modelo.", steps: [
          human(role("Una paciente mareada", "Una mujer se siente mal en la sala de espera. Acérquese y pregunte.", "Ms. Adams", {
            start: ["Excuse me. I don't feel so good.", "Disculpe. No me siento muy bien.", ["Pregunte qué le pasa.", "I'm sorry. What's going on?", "what"]],
            what: ["I'm really dizzy, and my hands are numb.", "Estoy muy mareada y tengo las manos dormidas.", ["Pregunte desde cuándo está mareada.", "How long have you been dizzy?", "long"], ["Pregunte si le duele el pecho.", "Does your chest hurt?", "chest"]],
            long: ["For about an hour. It started on the bus.", "Como una hora. Empezó en el autobús.", ["Pregunte si le duele el pecho.", "Does your chest hurt?", "chest"]],
            chest: ["No, but my heart's racing.", "No, pero tengo el corazón acelerado.", ["Pregunte si se desmayó.", "Did you pass out?", "faint"], ["Pregunte si comió hoy.", "Have you eaten today?", "eat"]],
            faint: ["No, but I almost did.", "No, pero casi.", ["Pregunte si comió hoy.", "Have you eaten today?", "eat"]],
            eat: ["Not since last night. And I'm diabetic.", "No desde anoche. Y soy diabética.", ["Diga que no se levante, que va por la enfermera ahora mismo.", "Please stay in your chair. I'm going to get the nurse right now.", "stay"]],
            stay: ["Okay. Don't leave me alone, please.", "Está bien. No me deje sola, por favor.", ["Diga que aquí está y que va a llamar a alguien desde aquí.", "I'm right here. I'll call someone from here.", "end"]],
            end: ["Thank you. That makes me feel better.", "Gracias. Eso me tranquiliza."]
          })),
          vet(role("Un perro que cojea", "Un hombre trae a su perro Max, que cojea. Pregunte por Max y atienda a su dueño.", "Mr. Hayes", {
            start: ["Hi. Something's wrong with Max's leg.", "Hola. Algo le pasa a Max en la pata.", ["Pregunte cuál pata es.", "I'm sorry to hear that. Which leg is it?", "which"]],
            which: ["The back left one. He won't put any weight on it.", "La de atrás, la izquierda. No la quiere apoyar.", ["Pregunte desde cuándo cojea.", "How long has he been limping?", "long"], ["Pregunte qué pasó.", "What happened?", "happened"]],
            long: ["Since yesterday afternoon.", "Desde ayer por la tarde.", ["Pregunte qué pasó.", "What happened?", "happened"]],
            happened: ["He was chasing a ball, and he just yelped.", "Estaba persiguiendo una pelota y de pronto chilló.", ["Pregunte si está comiendo normal.", "Is he eating normally?", "eat"], ["Pregunte si le ha dado alguna medicina.", "Have you given him any medicine?", "med"]],
            eat: ["Yeah, he never says no to food.", "Sí, él nunca le dice que no a la comida.", ["Pregunte si le ha dado alguna medicina.", "Have you given him any medicine?", "med"]],
            med: ["I gave him one of my ibuprofen. Is that bad?", "Le di uno de mis ibuprofenos. ¿Está mal?", ["Diga que hizo bien en decírselo y que va a avisar a la doctora ahora.", "Thank you for telling me. I'm going to tell the vet right now.", "worry"]],
            worry: ["Oh no. I didn't know. I feel awful.", "Ay, no. No sabía. Me siento fatal.", ["Diga que no se culpe y que aquí lo van a cuidar.", "Don't blame yourself. We're going to take good care of him.", "end"]],
            end: ["Thank you. Please hurry.", "Gracias. Dense prisa, por favor."]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: avise a tiempo", what: "Un paciente está peor. Avise a su compañera con claridad y confirme lo que le pide.", steps: [
          role("Algo no está bien", "Acaba de ver al señor Brooks, del cuarto dos: tos desde hace tres días, y ahora le falta el aire. Busque a Denise.", "Denise", {
            start: ["Hey, what's up?", "Hola, ¿qué pasa?", ["Diga que le preocupa el señor Brooks, del cuarto dos.", "I'm worried about Mr. Brooks in room two.", "why"]],
            why: ["What's wrong?", "¿Qué tiene?", ["Diga que tiene tos desde hace tres días y ahora le falta el aire.", "He's had a cough for three days, and now he's short of breath.", "vitals"], ["Diga que se ve peor que antes.", "He looks worse than before. He's short of breath.", "vitals"]],
            vitals: ["Okay. What's his oxygen?", "Bien. ¿Cómo está su oxígeno?", ["Diga que es ochenta y nueve.", "It's eighty-nine.", "confirm"], ["Diga que no está seguro y que lo revisa ahora.", "I'm not sure. I'll check it right now.", "check"]],
            check: ["Okay, I'm coming with you. What does it say?", "Bien, voy contigo. ¿Qué dice?", ["Diga que ochenta y nueve.", "Eighty-nine.", "confirm"]],
            confirm: ["Did you say eighty-nine or ninety-nine?", "¿Dijiste ochenta y nueve o noventa y nueve?", ["Repítalo cifra por cifra.", "Eighty-nine. Eight, nine.", "plan"]],
            plan: ["That's low. Sit him up. I'll call the doctor.", "Está bajo. Siéntalo. Yo llamo al doctor.", ["Repita lo que va a hacer.", "I'll sit him up and stay with him.", "end"]],
            end: ["Perfect. Good catch.", "Perfecto. Bien visto."]
          })
        ] })
      ]
    }
  });
})(window.Kit);
