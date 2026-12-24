/* Lesson 3 · History, medicines and allergies / Historia, medicinas y alergias.
   Hospital: a nurse takes a history from a man with heart problems and his wife. Clinic: a vet asks about a dog that was given ibuprofen.
   Team: two nurses double-check a dose of morphine. All sentences were written for this course; doses are examples for language practice only.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, write, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 3, track: "core",
    titleEn: "History, medicines and allergies", titleEs: "Historia, medicinas y alergias",
    subtitle: { both: "Preguntar por enfermedades, operaciones, medicinas y alergias. Entender dosis y números sin equivocarse.",
      human: "Preguntar por enfermedades, operaciones, medicinas y alergias. Entender dosis y números sin equivocarse.",
      vet: "Preguntar qué medicinas y vacunas ha recibido el animal, y qué le dieron en casa. Entender dosis y números sin equivocarse." },
    goal: { both: "Al terminar podrá tomar una historia clínica sencilla, entender qué medicinas toma alguien y cada cuánto, preguntar por alergias, y verificar una dosis con un compañero.",
      human: "Al terminar podrá tomar una historia clínica sencilla, entender qué medicinas toma alguien y cada cuánto, preguntar por alergias, y verificar una dosis con un compañero.",
      vet: "Al terminar podrá preguntar por la historia de un animal, sus medicinas y vacunas, entender dosis y horarios, y verificar una dosis con un compañero." },
    goals: [
      ["Puedo preguntar por enfermedades y operaciones anteriores.", "I can ask about past illnesses and surgery.", "human"],
      ["Puedo preguntar por vacunas, medicinas y lo que le dieron en casa.", "I can ask about shots, medicines and what was given at home.", "vet"],
      ["Puedo preguntar por medicinas y entender cada cuánto se toman.", "I can ask about medicines and how often they are taken."],
      ["Puedo preguntar por alergias y por la reacción.", "I can ask about allergies and reactions."],
      ["Puedo preguntar por el pasado: Did you…? Have you ever…?", "I can ask about the past."],
      ["Distingo fifteen de fifty, y sé confirmar un número.", "I can tell fifteen from fifty and confirm a number."],
      ["Puedo verificar una dosis con otro enfermero en voz alta.", "I can double-check a dose out loud.", "team"]
    ],

    words: [
      { title: "La historia", decks: [
        { title: "Enfermedades", words: [
          w("medical history", "la historia clínica, los antecedentes", "n", "MÉ-di-kal JÍS-to-ri"),
          w("high blood pressure", "la presión alta", "n", "jái blad PRÉ-sher"),
          w("diabetes", "la diabetes", "n", "dai-a-BÍ-tis", { note: "Muchos pacientes dicen {sugar}: {I have sugar} o {a little sugar}." }),
          w("heart attack", "el infarto, el ataque al corazón", "n", "JART a-tak"),
          w("stroke", "el derrame cerebral", "n", "stróuk"),
          w("asthma", "el asma", "n", "ÁS-ma"),
          w("seizure", "la convulsión", "n", "SÍ-sher"),
          w("kidney", "el riñón", "n", "KÍD-ni"),
          w("liver", "el hígado", "n", "LÍ-ver"),
          w("cancer", "el cáncer", "n", "KÁN-ser"),
          w("surgery", "la operación, la cirugía", "n", "SÉR-dye-ri", { example: ["Have you ever had surgery?", "¿Lo han operado alguna vez?"], note: "Se dice {to have surgery}. Una {surgeon} opera; {surgery} es la operación." })
        ] },
        { title: "Así lo cuentan", words: [
          w("I had my gallbladder out.", "Me quitaron la vesícula.", "p", "", { note: "{I had my … out}: me quitaron…: {my appendix, my tonsils}." }),
          w("I ran out of my pills.", "Se me acabaron las pastillas.", "p", "ái ran ÁUT of mái pils"),
          w("I skipped a dose.", "Me salté una dosis.", "p", "ái skipt a DÓUS"),
          w("I quit smoking.", "Dejé de fumar.", "p", "ái kuít SMÓU-king"),
          w("It runs in my family.", "Es de familia.", "p", "it rans in mái FÁ-mi-li"),
          w("I broke out in hives.", "Me salieron ronchas.", "p", "ái bróuk áut in JÁIVS"),
          w("once in a while", "de vez en cuando", "r", "uáns in a UÁIL"),
          w("off and on", "a ratos, unas veces sí y otras no", "r", "of and ON"),
          w("I'm not on anything.", "No tomo ninguna medicina.", "p", "", { note: "{to be on} + medicina: estar tomándola. {What medicines are you on?}" })
        ] }
      ] },
      { title: "Las medicinas", decks: [
        { title: "Formas y tipos", words: [
          w("medicine / medication", "la medicina, el medicamento", "n", "MÉ-di-sin / me-di-KÉI-shen", { note: "Cuidado con {drugs}: con un paciente puede sonar a drogas ilegales. Diga {medicines}." }),
          w("pill / tablet", "la pastilla", "n", "pil / TÁ-blet"),
          w("painkiller", "el analgésico", "n", "PÉIN-ki-ler"),
          w("blood thinner", "el anticoagulante", "n", "blad THÍ-ner", { note: "Nadie dice {anticoagulant} al hablar con pacientes: {blood thinner}." }),
          w("water pill", "el diurético", "n", "UÓ-ter pil"),
          w("antibiotic", "el antibiótico", "n", "an-ti-bai-Ó-tik"),
          w("shot", "la inyección; la vacuna", "n", "shot"),
          w("ointment", "la pomada", "n", "ÓINT-ment"),
          w("drops", "las gotas", "n", "drops"),
          w("prescription", "la receta médica", "n", "pres-KRÍP-shen", { note: "¡Falso amigo! {Recipe} es una receta de cocina." }),
          w("over-the-counter", "sin receta, de venta libre", "a", "óu-ver de CÁUN-ter"),
          w("side effect", "el efecto secundario", "n", "SÁID i-fekt"),
          w("bottle", "el frasco", "n", "BÓ-tel")
        ] },
        { title: "Dosis y horarios", words: [
          w("dose", "la dosis", "n", "dóus"),
          w("once a day", "una vez al día", "r", "uáns a DÉI", { note: "¡Peligro! {once} se escribe igual que el número 11 en español. En una receta en inglés, {once} es **una vez**." }),
          w("twice a day", "dos veces al día", "r", "tuáis a DÉI"),
          w("three times a day", "tres veces al día", "r", "thri táims a DÉI"),
          w("every six hours", "cada seis horas", "r", "É-vri siks ÁU-ers"),
          w("every other day", "un día sí y otro no", "r", "É-vri Á-der déi"),
          w("as needed", "solo si hace falta", "r", "as NÍ-ded", { note: "En las órdenes verá {PRN}." }),
          w("at bedtime", "al acostarse", "r", "at BÉD-taim"),
          w("with food", "con comida", "r", "uíth FUD"),
          w("on an empty stomach", "en ayunas", "r", "on an ÉMP-ti STÓ-mak"),
          w("half a pill", "media pastilla", "n", "jaf a PIL", { note: "La {l} de {half} no se pronuncia." }),
          w("milligram (mg)", "el miligramo", "n", "MÍ-li-gram", { accept: ["milligram"] }),
          w("How strong is it?", "¿De cuántos miligramos es?", "p", "jáu STRONG is it")
        ] }
      ] },
      { title: "Alergias y preguntas", decks: [
        { title: "Alergias", words: [
          w("Are you allergic to any medicines?", "¿Es alérgico a alguna medicina?", "p", ""),
          w("What happened when you took it?", "¿Qué le pasó cuando la tomó?", "p", ""),
          w("allergy", "la alergia", "n", "Á-ler-dyi", { note: "El acento va al principio: **Á**-ler-dyi. {Allergic}: a-**LÉR**-dyik." }),
          w("hives", "las ronchas, la urticaria", "n", "jáivs"),
          w("itching", "la picazón", "n", "Í-ching"),
          w("swelling", "la hinchazón", "n", "SUÉ-ling"),
          w("trouble breathing", "la dificultad para respirar", "n", "TRÁ-bel BRÍ-ding"),
          w("peanuts", "los cacahuates, el maní", "n", "PÍ-nats"),
          w("shellfish", "los mariscos", "n", "SHÉL-fish"),
          w("bee sting", "la picadura de abeja", "n", "bi sting")
        ] },
        { title: "Preguntas de la historia", words: [
          w("Do you have any medical problems?", "¿Tiene alguna enfermedad?", "p", ""),
          w("What medicines do you take?", "¿Qué medicinas toma?", "p", ""),
          w("When did you last take it?", "¿Cuándo la tomó por última vez?", "p", ""),
          w("Do you take any vitamins or herbs?", "¿Toma vitaminas o hierbas?", "p", ""),
          w("Do you smoke?", "¿Fuma?", "p", "du iu SMÓUK"),
          w("How much alcohol do you drink?", "¿Cuánto alcohol toma?", "p", ""),
          w("I ask everyone these questions.", "Estas preguntas se las hago a todos.", "p", "", { note: "Dígalo antes de preguntar por alcohol, drogas o relaciones sexuales. La persona se relaja." })
        ] },
        vet({ title: "La historia del animal", words: [
          w("Are his shots up to date?", "¿Tiene sus vacunas al día?", "p", ""),
          w("rabies", "la rabia", "n", "RÉI-bis"),
          w("spayed / neutered", "esterilizada / castrado", "a", "spéid / NÚ-terd", { note: "{spayed} para las hembras, {neutered} para los machos. {Fixed} sirve para los dos, en la conversación." }),
          w("fleas and ticks", "las pulgas y las garrapatas", "n", "flis and tiks"),
          w("heartworm pill", "la pastilla contra el gusano del corazón", "n", "JART-uerm pil"),
          w("Did you give him anything at home?", "¿Le dio algo en casa?", "p", "", { note: "La pregunta más importante. Pregúntela sin tono de regaño." }),
          w("Do you have the bottle?", "¿Tiene el frasco?", "p", ""),
          w("toxic", "tóxico, venenoso", "a", "TÓK-sik"),
          w("Call us before you give him anything.", "Llámenos antes de darle cualquier cosa.", "p", "")
        ] })
      ] },
      team({ title: "Verificar una dosis", decks: [
        { title: "Doble verificación", words: [
          w("Can you double-check this with me?", "¿Lo verificas conmigo?", "p", ""),
          w("order", "la orden (del médico)", "n", "ÓR-der"),
          w("vial", "el frasquito, la ampolla", "n", "VÁI-al"),
          w("label", "la etiqueta", "n", "LÉI-bel"),
          w("to draw up", "cargar (en la jeringa)", "v", "tu dro ÁP", { example: ["I drew up half a milliliter.", "Cargué medio mililitro."] }),
          w("milligrams per milliliter", "miligramos por mililitro", "p", ""),
          w("zero point five", "cero punto cinco (0.5)", "p", "SÍ-ro póint FÁIV", { accept: ["zero point five", "0.5"], note: "Diga siempre el cero. «.5» sin el cero se lee fácilmente como 5: diez veces más." }),
          w("out loud", "en voz alta", "r", "áut LÁUD"),
          w("to waste", "desechar (lo que sobra, con testigo)", "v", "tu uéist", { note: "Con las medicinas controladas, un segundo enfermero ve cómo se desecha y firma." }),
          w("expiration date", "la fecha de caducidad", "n", "ek-spi-RÉI-shen déit"),
          w("Are you sure?", "¿Estás seguro?", "p", "ar iu SHUR"),
          w("Read it back to me, please.", "Repítemelo, por favor.", "p", "")
        ] }
      ] })
    ],

    vocabulary: {
      what: "Enfermedades, medicinas, dosis y alergias. Y las palabras informales con que la gente cuenta su historia.",
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        match("¿Cada cuánto?", "Toque una frase y luego su significado.", [["once a day", "una vez al día"], ["twice a day", "dos veces al día"], ["every six hours", "cada seis horas"], ["every other day", "un día sí y otro no"], ["as needed", "solo si hace falta"], ["at bedtime", "al acostarse"]]),
        match("Así lo cuentan", "Toque lo que oye y luego lo que quiere decir.", [["I ran out of my pills.", "Se me acabaron las pastillas."], ["I skipped a dose.", "Me salté una dosis."], ["I quit smoking.", "Dejé de fumar."], ["It runs in my family.", "Es de familia."], ["I broke out in hives.", "Me salieron ronchas."]]),
        items("¡Ojo con la etiqueta!", "Lea la etiqueta y diga qué significa.", [
          mc("{Take 1 tablet once a day.}", ["Tomar 1 pastilla 11 veces al día", "Tomar 1 pastilla una vez al día", "Tomar 11 pastillas al día"], 1, "{once} = una vez. Una confusión que ya ha enviado gente al hospital."),
          mc("{Take 2 tablets twice a day.} ¿Cuántas pastillas en total al día?", ["2", "4", "6"], 1, "Dos pastillas, dos veces: cuatro."),
          mc("{Take every other day.} Si toma una el lunes, ¿cuándo toca la próxima?", ["El martes", "El miércoles", "El otro lunes"], 1, "{every other day}: un día sí y otro no."),
          mc("{Take on an empty stomach.}", ["Con comida", "Sin haber comido", "Si le duele el estómago"], 1, "{empty stomach}: estómago vacío."),
          mc("{Take as needed for pain.}", ["Todos los días", "Solo si tiene dolor", "Hasta terminar el frasco"], 1, "{as needed}: si hace falta.")
        ]),
        items("Escuche", "Escuche y elija lo que oyó.", [
          ml("I had my appendix out.", "¿Qué dice?", ["Le duele el apéndice.", "Le quitaron el apéndice.", "Necesita una operación."], 1, "{I had my … out}: me quitaron…"),
          ml("I'm on a blood thinner.", "¿Qué dice?", ["Toma un anticoagulante.", "Tiene la presión baja.", "Le sacaron sangre."], 0, "{to be on}: estar tomando. {blood thinner}: anticoagulante."),
          ml("I ran out last week.", "¿Qué pasó?", ["Salió a correr la semana pasada.", "Se le acabó la semana pasada.", "Salió del hospital la semana pasada."], 1, "{to run out}: acabarse."),
          vet(ml("She's been spayed.", "¿Qué dice la dueña?", ["Está esterilizada.", "Está vacunada.", "Está embarazada."], 0, "{spayed}: esterilizada.")),
          vet(ml("Are his shots up to date?", "¿Qué preguntan?", ["Si le dieron pastillas", "Si tiene sus vacunas al día", "Si ya tiene cita"], 1, "{up to date}: al día.")),
          team(ml("It's four milligrams per milliliter.", "¿Qué dice la etiqueta?", ["4 mg en cada mililitro", "4 ml en cada miligramo", "40 mg en cada mililitro"], 0, "{per}: por, en cada."))
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-drops", mc("¿Qué es esto?", ["{ointment}", "{drops}", "{bottle}"], 1, "{drops}: las gotas.")),
          withPic("w-asthma", mc("¿Qué es esto?", ["{asthma}", "{stroke}", "{diabetes}"], 0, "{asthma}: el asma.")),
          withPic("w-withfood", mc("¿Qué es esto?", ["{with food}", "{at bedtime}", "{on an empty stomach}"], 0, "{with food}: con comida.")),
          withPic("w-hivesface", mc("¿Qué es esto?", ["{kidney}", "{liver}", "{hives}"], 2, "{hives}: las ronchas.")),
          withPic("w-half", mc("¿Qué es esto?", ["{every six hours}", "{half a pill}", "{twice a day}"], 1, "{half a pill}: media pastilla.")),
          withPic("w-peanuts", mc("¿Qué es esto?", ["{peanuts}", "{shellfish}", "{bee sting}"], 0, "{peanuts}: los cacahuates.")),
          withPic("w-bee", mc("¿Qué es esto?", ["{peanuts}", "{itching}", "{bee sting}"], 2, "{bee sting}: la picadura de abeja.")),
          vet(withPic("w-fleas", mc("¿Qué es esto?", ["{rabies}", "{fleas and ticks}", "{toxic}"], 1, "{fleas and ticks}: las pulgas y las garrapatas."))),
          team(withPic("w-vial", mc("¿Qué es esto?", ["{order}", "{to waste}", "{vial}"], 2, "{vial}: el frasquito del que se carga la medicina.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted. Primero hable, luego compare.", steps: [
        aloud("Dígalo en inglés", "Dígalo en voz alta y luego toque el botón para ver y oír una buena manera de decirlo.", [
          human(ask("Pregunte si tiene alguna enfermedad.", "Do you have any medical problems?", "¿Tiene alguna enfermedad?")),
          human(ask("Pregunte si lo han operado alguna vez.", "Have you ever had surgery?", "¿Lo han operado alguna vez?")),
          vet(ask("Pregunte si tiene sus vacunas al día.", "Are his shots up to date?", "¿Tiene sus vacunas al día?")),
          vet(ask("Pregunte si le dio algo en casa.", "Did you give him anything at home?", "¿Le dio algo en casa?")),
          ask("Pregunte qué medicinas toma.", "What medicines do you take?", "¿Qué medicinas toma?"),
          ask("Pregunte si es alérgico a alguna medicina.", "Are you allergic to any medicines?", "¿Es alérgico a alguna medicina?"),
          ask("Pregunte qué le pasó cuando la tomó.", "What happened when you took it?", "¿Qué le pasó cuando la tomó?"),
          ask("Diga que se toma dos veces al día con comida.", "Take it twice a day with food.", "Tómela dos veces al día con comida."),
          team(ask("Pida a un compañero que verifique la dosis con usted.", "Can you double-check this dose with me?", "¿Verificas esta dosis conmigo?")),
          team(ask("Pida que le repitan el número.", "Can you read it back to me, please?", "¿Me lo repites, por favor?"))
        ])
      ] }
    },

    encounter: {
      what: { both: "Un hombre con problemas del corazón, y su esposa, que se sabe la lista de memoria; un perro al que su dueño le dio ibuprofeno; y dos enfermeros que verifican una dosis.",
        human: "Un hombre con problemas del corazón, y su esposa, que se sabe la lista de memoria. Y dos enfermeros que verifican una dosis.",
        vet: "Un perro al que su dueño le dio ibuprofeno sin saber que era peligroso. Y dos enfermeros que verifican una dosis." },
      left: ["Grace", "Dr. Reed", "Denise"],
      lines: [
        // 0–25: the hospital
        ["Grace", "Mr. Johnson, I need to ask you some questions about your health. Is that okay?", "Señor Johnson, necesito hacerle unas preguntas sobre su salud. ¿Le parece bien?"],
        ["Mr. Johnson", "Sure. But my wife knows it better than I do.", "Claro. Pero mi esposa lo sabe mejor que yo."],
        ["Grace", "That's fine. Do you have any medical problems?", "No hay problema. ¿Tiene alguna enfermedad?"],
        ["Mr. Johnson", "High blood pressure, and a little sugar.", "Presión alta y un poco de azúcar."],
        ["Grace", "By sugar, do you mean diabetes?", "Cuando dice azúcar, ¿quiere decir diabetes?"],
        ["Mrs. Johnson", "Yes. He's had diabetes for twelve years.", "Sí. Tiene diabetes desde hace doce años."],
        ["Grace", "Have you ever had a heart attack or a stroke?", "¿Ha tenido alguna vez un infarto o un derrame?"],
        ["Mr. Johnson", "I had a heart attack in twenty nineteen. They put in a stent.", "Tuve un infarto en 2019. Me pusieron un stent."],
        ["Grace", "Have you had any other surgeries?", "¿Le han hecho otras operaciones?"],
        ["Mr. Johnson", "I had my gallbladder out, a long time ago.", "Me quitaron la vesícula, hace mucho tiempo."],
        ["Grace", "What medicines do you take every day?", "¿Qué medicinas toma todos los días?"],
        ["Mrs. Johnson", "He takes a water pill in the morning and metformin twice a day.", "Toma un diurético en la mañana y metformina dos veces al día."],
        ["Grace", "Do you take any blood thinners?", "¿Toma algún anticoagulante?"],
        ["Mr. Johnson", "Just a baby aspirin. Does that count?", "Solo una aspirina infantil. ¿Eso cuenta?"],
        ["Grace", "It does. Thank you. Did you take your medicines this morning?", "Sí, cuenta. Gracias. ¿Tomó sus medicinas esta mañana?"],
        ["Mr. Johnson", "No, I forgot. And I ran out of the metformin last week.", "No, se me olvidó. Y la metformina se me acabó la semana pasada."],
        ["Grace", "Okay, that's good to know. Are you allergic to any medicines?", "Bien, es bueno saberlo. ¿Es alérgico a alguna medicina?"],
        ["Mrs. Johnson", "Penicillin. He broke out in hives, and his face swelled up.", "A la penicilina. Le salieron ronchas y se le hinchó la cara."],
        ["Grace", "When did that happen?", "¿Cuándo pasó eso?"],
        ["Mrs. Johnson", "About ten years ago. He couldn't breathe. I was so scared.", "Hace como diez años. No podía respirar. Me asusté muchísimo."],
        ["Grace", "I can imagine. That's very important. I'm going to put this red allergy band on his wrist.", "Me imagino. Eso es muy importante. Le voy a poner esta pulsera roja de alergia en la muñeca."],
        ["Mr. Johnson", "Do you need to know about my herbal tea?", "¿Tiene que saber de mi té de hierbas?"],
        ["Grace", "Yes, please. Teas, vitamins, anything you take without a prescription.", "Sí, por favor. Tés, vitaminas, todo lo que tome sin receta."],
        ["Mrs. Johnson", "I'll bring you the box this afternoon.", "Le traigo la caja esta tarde."],
        ["Grace", "Perfect. I ask everyone this: do you smoke or drink alcohol?", "Perfecto. Esto se lo pregunto a todos: ¿fuma o toma alcohol?"],
        ["Mr. Johnson", "I quit smoking years ago. I have a beer once in a while.", "Dejé de fumar hace años. Me tomo una cerveza de vez en cuando."],
        // 26–45: the vet clinic
        ["Dr. Reed", "Hello, Mr. Hayes. I'm Dr. Reed. I heard that Max took some ibuprofen.", "Hola, señor Hayes. Soy la doctora Reed. Me dijeron que Max tomó ibuprofeno."],
        ["Mr. Hayes", "Yes. His leg was hurting, so I gave him one of mine. I didn't know it was bad for dogs.", "Sí. Le dolía la pata y le di uno de los míos. No sabía que era malo para los perros."],
        ["Dr. Reed", "Thank you for telling us. A lot of people don't know. When did you give it to him?", "Gracias por decírnoslo. Mucha gente no lo sabe. ¿Cuándo se lo dio?"],
        ["Mr. Hayes", "Last night, around nine. And another one this morning.", "Anoche, como a las nueve. Y otro esta mañana."],
        ["Dr. Reed", "So, two pills. Do you have the bottle with you?", "Entonces, dos pastillas. ¿Trae el frasco?"],
        ["Mr. Hayes", "Yes, here it is. It says two hundred milligrams.", "Sí, aquí está. Dice doscientos miligramos."],
        ["Dr. Reed", "Two hundred each. Good. Did you give him anything else?", "Doscientos cada una. Bien. ¿Le dio algo más?"],
        ["Mr. Hayes", "No, just his heartworm pill, on the first of the month.", "No, solo su pastilla contra el gusano del corazón, el día primero."],
        ["Dr. Reed", "Has he thrown up? Have you seen any blood?", "¿Ha vomitado? ¿Ha visto sangre?"],
        ["Mr. Hayes", "He threw up this morning. And his poop was really dark.", "Vomitó esta mañana. Y su excremento estaba muy oscuro."],
        ["Dr. Reed", "Okay. Has he ever had a bad reaction to a medicine or a vaccine?", "Bien. ¿Alguna vez ha reaccionado mal a una medicina o una vacuna?"],
        ["Mr. Hayes", "No, never. And he did fine when he was neutered.", "No, nunca. Y le fue bien cuando lo castraron."],
        ["Dr. Reed", "Are his shots up to date?", "¿Tiene sus vacunas al día?"],
        ["Mr. Hayes", "I think so. He got his rabies shot last year.", "Creo que sí. Le pusieron la de la rabia el año pasado."],
        ["Dr. Reed", "Good. Ibuprofen can hurt a dog's stomach and kidneys. I'd like to do some blood tests and keep him here today.", "Bien. El ibuprofeno puede dañar el estómago y los riñones de un perro. Me gustaría hacerle análisis de sangre y dejarlo aquí hoy."],
        ["Mr. Hayes", "Is he going to die?", "¿Se va a morir?"],
        ["Dr. Reed", "You brought him in early, and that helps a lot. I'll call you as soon as I have the results.", "Lo trajo pronto, y eso ayuda mucho. Lo llamo en cuanto tenga los resultados."],
        ["Mr. Hayes", "I should have called you first.", "Debí llamarlos primero."],
        ["Dr. Reed", "You were trying to help him. From now on, call us before you give him anything.", "Usted quería ayudarlo. De ahora en adelante, llámenos antes de darle cualquier cosa."],
        ["Mr. Hayes", "I will. Thank you, doctor.", "Así lo haré. Gracias, doctora."],
        // 46–63: the team
        ["Denise", "Luis, are you busy? I need a second nurse to double-check some morphine.", "Luis, ¿estás ocupado? Necesito un segundo enfermero para verificar una morfina."],
        ["Luis", "I'm free. What's the order?", "Estoy libre. ¿Cuál es la orden?"],
        ["Denise", "Two milligrams, IV, now. It's for Mr. Johnson in room six.", "Dos miligramos, intravenosa, ahora. Es para el señor Johnson, del cuarto seis."],
        ["Luis", "Okay. Can I see the vial?", "Bien. ¿Puedo ver el frasquito?"],
        ["Denise", "Here. It's four milligrams per milliliter.", "Aquí está. Tiene cuatro miligramos por mililitro."],
        ["Luis", "Four milligrams per milliliter. And how much did you draw up?", "Cuatro miligramos por mililitro. ¿Y cuánto cargaste?"],
        ["Denise", "Zero point five milliliters.", "Cero punto cinco mililitros."],
        ["Luis", "Let me check. Two divided by four is zero point five. Yes, that's right.", "Déjame revisar. Dos entre cuatro es cero punto cinco. Sí, está bien."],
        ["Denise", "Great. There are two milligrams left. Can you watch me waste it?", "Muy bien. Sobran dos miligramos. ¿Ves cómo los desecho?"],
        ["Luis", "Sure. Where do I sign?", "Claro. ¿Dónde firmo?"],
        ["Denise", "Right here. I like that you read everything out loud.", "Aquí mismo. Me gusta que lo leas todo en voz alta."],
        ["Luis", "At my last job, someone heard fifteen, and it was fifty.", "En mi otro trabajo, alguien oyó quince, y eran cincuenta."],
        ["Denise", "That happens to everybody. That's why we say one, five or five, zero.", "Le pasa a todo el mundo. Por eso decimos uno, cinco o cinco, cero."],
        ["Luis", "Does he have any allergies?", "¿Tiene alergias?"],
        ["Denise", "Good question. Penicillin. It's on his red band.", "Buena pregunta. A la penicilina. Está en su pulsera roja."],
        ["Luis", "Okay. Let's check his name and date of birth, too.", "Bien. Vamos a revisar también su nombre y su fecha de nacimiento."],
        ["Denise", "Absolutely. After you.", "Por supuesto. Tú primero."]
      ],
      expressions: [
        ["Tomar la historia", "Do you have any medical problems?", "¿Tiene alguna enfermedad?", "human"],
        ["Tomar la historia", "Have you ever had a heart attack or a stroke?", "¿Ha tenido alguna vez un infarto o un derrame?", "human"],
        ["Tomar la historia", "Did you take your medicines this morning?", "¿Tomó sus medicinas esta mañana?", "human"],
        ["Tomar la historia", "Did you give him anything else?", "¿Le dio algo más?", "vet"],
        ["Tomar la historia", "Do you have the bottle with you?", "¿Trae el frasco?"],
        ["Aclarar", "By sugar, do you mean diabetes?", "Cuando dice azúcar, ¿quiere decir diabetes?"],
        ["Alergias", "Are you allergic to any medicines?", "¿Es alérgico a alguna medicina?"],
        ["Preguntar con tacto", "I ask everyone this: do you smoke or drink alcohol?", "Esto se lo pregunto a todos: ¿fuma o toma alcohol?"],
        ["Preguntar con tacto", "Thank you for telling us. A lot of people don't know.", "Gracias por decírnoslo. Mucha gente no lo sabe."],
        ["Preguntar con tacto", "You were trying to help him.", "Usted quería ayudarlo.", "vet"],
        ["Verificar", "Let me check.", "Déjame revisar."],
        ["Verificar", "Yes, that's right.", "Sí, está bien."],
        ["Verificar", "Does he have any allergies?", "¿Tiene alergias?"]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "La historia de un hombre con problemas del corazón. Su esposa lo ayuda a recordar.", steps: [
          K.intro("Un cuarto del hospital, por la noche.", "Grace toma la historia clínica del señor Johnson, que llegó con el pecho apretado.",
            [["Grace", "su enfermera"], ["Mr. Johnson", "el paciente"], ["Mrs. Johnson", "su esposa"]], "Fíjese en cómo Grace aclara una palabra informal, y en cómo pregunta por el alcohol."),
          scene("Enfermedades y medicinas", 0, 15, "Grace pregunta por la historia y las medicinas.", "¿Qué medicina no ha tomado esta semana?", mc("¿Qué medicina se le acabó al señor Johnson?", ["La metformina", "La aspirina", "El diurético"], 0, "{I ran out of the metformin last week.} Un dato importante para su diabetes.")),
          scene("Alergias y costumbres", 16, 25, "Una alergia grave, un té y una cerveza de vez en cuando.", "¿Qué le pasó con la penicilina?", mc("¿Qué le pasó con la penicilina?", ["Ronchas, la cara hinchada y no podía respirar", "Vómito y diarrea", "Nada; solo tiene miedo"], 0, "{He broke out in hives, and his face swelled up… He couldn't breathe.} Eso es una alergia grave.")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tf("Mr. Johnson took his medicines this morning.", "El señor Johnson tomó sus medicinas esta mañana.", false, "{No, I forgot.}"),
            tfl("He takes metformin once a day.", "Toma metformina una vez al día.", false, "{twice a day}: dos veces."),
            tf("He takes aspirin.", "Toma aspirina.", true, "{Just a baby aspirin.} «Solo» una aspirina también cuenta."),
            tfl("He still smokes.", "Todavía fuma.", false, "{I quit smoking years ago.}")
          ]),
          items("Llene la ficha", "Escuche y anote.", [
            ml("He's had diabetes for twelve years.", "Diabetes desde hace…", ["2 años", "12 años", "20 años"], 1, "{twelve}: 12. {twenty}: 20."),
            ml("I had a heart attack in twenty nineteen.", "Infarto en…", ["2009", "2019", "2090"], 1, "Los años se dicen de dos en dos: {twenty nineteen}, 20-19."),
            mc("El señor Johnson dice {a little sugar}. En la ficha usted escribe:", ["Le gusta el azúcar", "Diabetes"], 1, "Grace lo confirmó: {By sugar, do you mean diabetes?}")
          ])
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "Max tomó ibuprofeno. La doctora pregunta cuánto, cuándo y qué más.", steps: [
          K.intro("Consultorio de la veterinaria.", "El señor Hayes le dio a su perro una medicina para personas. No sabía que era peligrosa.",
            [["Dr. Reed", "la veterinaria"], ["Mr. Hayes", "el dueño de Max"], ["Max", "un perro que cojea"]], "Fíjese en cómo la doctora consigue los datos sin regañar."),
          scene("Qué, cuánto y cuándo", 26, 35, "La doctora averigua la dosis y la hora.", "¿Cuánto ibuprofeno tomó Max en total?", mc("¿Cuánto ibuprofeno tomó Max en total?", ["200 mg", "400 mg", "900 mg"], 1, "Dos pastillas de 200: una anoche a las nueve y otra esta mañana.")),
          scene("La historia y el plan", 36, 45, "Vacunas, reacciones y qué va a pasar hoy.", "¿Qué va a hacer la doctora?", mc("¿Qué va a hacer la doctora?", ["Análisis de sangre y dejarlo en la clínica", "Operarlo esta tarde", "Mandarlo a casa con otra pastilla"], 0, "{I'd like to do some blood tests and keep him here today.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("Max threw up this morning.", "Max vomitó esta mañana.", true, "{He threw up this morning.} Y el excremento oscuro puede ser sangre."),
            tf("Max has had bad reactions to vaccines.", "Max ha reaccionado mal a las vacunas.", false, "{No, never.}"),
            tfl("Mr. Hayes knew ibuprofen was dangerous.", "El señor Hayes sabía que el ibuprofeno era peligroso.", false, "{I didn't know it was bad for dogs.}")
          ]),
          items("Con tacto", "Si el dueño se siente juzgado, deja de contar.", [
            mc("Un dueño confiesa que le dio su propia medicina al gato. Usted dice primero:", ["{Why did you do that?}", "{Thank you for telling me.}", "{That's very bad.}"], 1, "Así seguirá contestando con la verdad."),
            mc("{Is he going to die?} La doctora:", ["Promete que no.", "Dice lo que ayuda y cuándo llamará.", "Cambia de tema."], 1, "{You brought him in early, and that helps a lot. I'll call you…}")
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "Dos enfermeros verifican una dosis de morfina, en voz alta.", steps: [
          K.intro("El cuarto de medicinas.", "Hay medicinas que en muchos hospitales no se dan sin una segunda persona que las verifique. Los números de esta escena son un ejemplo para practicar el idioma.",
            [["Denise", "enfermera con experiencia"], ["Luis", "enfermero, nuevo en el equipo"]], "Fíjese en que Luis repite cada número y no solo dice que sí."),
          scene("La verificación", 46, 53, "La orden, la etiqueta y la jeringa.", "¿Cuánto hay en la jeringa?", mc("¿Cuánto hay en la jeringa?", ["0.5 ml", "2 ml", "4 ml"], 0, "La orden es de 2 mg; hay 4 mg en cada mililitro; medio mililitro.")),
          scene("El resto y las alergias", 54, 62, "Desechar lo que sobra, firmar y revisar las alergias.", "¿Por qué dicen los números cifra por cifra?", mc("¿Por qué dicen los números cifra por cifra?", ["Porque quince y cincuenta suenan casi igual en inglés", "Porque la doctora lo pidió", "Porque la etiqueta está borrosa"], 0, "{fifteen} y {fifty}. En este equipo se dice {one, five} o {five, zero}.")),
          order("Los pasos de la verificación", "Ponga en orden lo que hacen.", ["What's the order?", "Can I see the vial?", "How much did you draw up?", "Where do I sign?", "Let's check his name and date of birth, too."], "Orden, etiqueta, jeringa, firma y, junto a la cama, la identidad del paciente."),
          items("¿Qué dice Luis?", "", [
            mc("Su compañera dice un número y usted no está seguro. Lo correcto:", ["Firmar; ella tiene más experiencia", "Pedir que lo repita, cifra por cifra"], 1, "Una firma sin entender no protege a nadie. {Did you say one, five or five, zero?}"),
            mc("Las cuentas no le salen igual.", ["{I got a different number. Can we do it again?}", "{Okay, fine.}"], 0, "{I got a different number}: a mí me dio otro número.")
          ])
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y cómo preguntar por lo que da pena.", steps: [
          K.expr(),
          note("Medicinas de aquí y de allá", [
            "Las marcas cambian de un país a otro. El **paracetamol** aquí se llama {acetaminophen} (a-si-ta-MÍ-no-fen), y casi todos dicen la marca, {Tylenol}. Muchos productos para la gripe ya lo llevan: tomar dos es tomar doble dosis.",
            "Algunas personas toman medicinas compradas en otro país, o de un familiar. Pregunte sin juzgar: {Do you take any medicines from another country?}",
            "Para alcohol, drogas o relaciones sexuales, avise antes: {I ask everyone these questions. Your answers are private.}"
          ], [
            mc("Un paciente dice {I take Tylenol.} ¿Qué toma?", ["Paracetamol", "Ibuprofeno", "Aspirina"], 0, "{Tylenol} es la marca más conocida de {acetaminophen}, el paracetamol."),
            mc("¿Cuál pregunta suena mejor?", ["{Do you take drugs?}", "{What medicines do you take?}"], 1, "{drugs} suena a drogas ilegales."),
            mc("Su paciente le pregunta por una {recipe}. ¿De qué habla?", ["De una receta de cocina", "De una receta médica"], 0, "La médica es {prescription}.")
          ])
        ] }
      ]
    },

    grammar: [
      { title: "¿Tomó…? ¿Cuándo…?", en: "Did you take…? · I took…", what: "Para preguntar por el pasado, una sola palabra hace todo el trabajo: did.",
        explain: { what: "Preguntas, respuestas y negación en pasado.", steps: [
          still("Did hace el trabajo", "En la pregunta y con **didn't**, el verbo queda en su forma simple. El pasado ya está en did.",
            [["¿Tomó su medicina?", "**Did you take** your medicine?"], ["Sí, la tomé a las ocho.", "Yes, I **took** it at eight."], ["No, no la tomé.", "No, I **didn't take** it."], ["¿Cuándo empezó?", "When **did it start**?"], ["¿Quién llamó?", "**Who called**?"]],
            { warn: "No se dice {Did you took…?}. Con {did}, el verbo vuelve a ser {take}." }),
          table("Pasados que oirá a diario", "Estos no terminan en -ed. Apréndalos con su frase.", ["hoy", "ayer", "en una frase"], [
            ["{take}", "{took}", "{I took two pills.}"], ["{give}", "{gave}", "{I gave him one of mine.}"], ["{have}", "{had}", "{I had surgery.}"], ["{eat}", "{ate}", "{She ate at noon.}"], ["{feel}", "{felt}", "{I felt dizzy.}"], ["{fall}", "{fell}", "{He fell yesterday.}"], ["{forget}", "{forgot}", "{I forgot my pills.}"], ["{get}", "{got}", "{He got his shot.}"]
          ])
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Cuál está bien?", "", [
            mc("¿Tomó la pastilla?", ["{Did you took the pill?}", "{Did you take the pill?}", "{You took the pill?}"], 1, "{Did you} + {take}."),
            mc("No comí hoy.", ["{I didn't eat today.}", "{I didn't ate today.}", "{I no ate today.}"], 0, "{didn't} + {eat}."),
            mc("¿Cuándo se cayó?", ["{When did you fall?}", "{When you fell?}"], 0, "{When did you…?}"),
            vet(mc("Le di una pastilla.", ["{I gave him a pill.}", "{I did give him a pill.}", "{I gived him a pill.}"], 0, "{give} → {gave}.")),
            mc("¿Qué pasó?", ["{What did happen?}", "{What happened?}"], 1, "Cuando se pregunta por quién o qué hizo la acción, no hay {did}: {What happened? Who called?}")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("¿Tomó su medicina hoy?", null, "Did you take your medicine today?", ["Did you take your medication today?"], ["{Did you…?}", "Con {did}: {take}, no {took}"], "{Did you take your medicine today?}"),
            ty("Me caí ayer.", null, "I fell yesterday.", [], ["{fall} cambia: {fell}"], "{I fell yesterday.}"),
            ty("No la tomé.", null, "I didn't take it.", ["I did not take it."], ["{I didn't…}", "{…take it}"], "{I didn't take it.}"),
            ty("¿Cuándo empezó el dolor?", null, "When did the pain start?", ["When did your pain start?"], ["{When did…?}", "empezar = {start}"], "{When did the pain start?}")
          ])
        ] },
        use: { what: "Pregunte por ayer.", steps: [
          aloud("¿Qué pasó?", "Dígalo en voz alta y compare.", [
            ask("Pregunte a qué hora comió.", "What time did you eat?", "¿A qué hora comió?"),
            ask("Pregunte cuántas pastillas tomó.", "How many pills did you take?", "¿Cuántas pastillas tomó?"),
            vet(ask("Pregunte cuándo le dio la medicina.", "When did you give him the medicine?", "¿Cuándo le dio la medicina?")),
            human(ask("Pregunte dónde lo operaron.", "Where did you have the surgery?", "¿Dónde lo operaron?")),
            ask("Diga que ella olvidó sus pastillas ayer.", "She forgot her pills yesterday.", "Ayer olvidó sus pastillas.")
          ])
        ] }
      },
      { title: "¿Alguna vez…?", en: "Have you ever had…?", what: "La pregunta de la historia clínica. No importa cuándo, sino si pasó.",
        explain: { what: "Have you ever, y cuándo cambiar a did.", steps: [
          still("Si pasó, y luego cuándo", "Empiece con **Have you ever…?** (¿alguna vez ha…?). Si dicen que sí, pregunte los detalles con **did** o **was**.",
            [["¿Alguna vez ha tenido convulsiones?", "**Have you ever had** a seizure?"], ["Sí, una vez.", "Yes, **once**."], ["¿Cuándo fue?", "When **was** that?"], ["Nunca me han operado.", "I**'ve never had** surgery."], ["¿Alguna vez ha mordido a alguien?", "**Has he ever bitten** anyone?"]],
            { warn: "Con una fecha o «ayer», no use have: {I had surgery in 2019}, nunca {I have had surgery in 2019}." }),
          table("La forma después de have", "", ["hoy", "después de have", "pregunta"], [
            ["{have}", "{had}", "{Have you ever had surgery?}"], ["{be}", "{been}", "{Have you ever been in the hospital?}"], ["{take}", "{taken}", "{Have you ever taken this medicine?}"], ["{eat}", "{eaten}", "{Have you eaten today?}"], ["{see}", "{seen}", "{Have you seen any blood?}"]
          ])
        ] },
        practice: { what: "Elegir, completar y escribir.", steps: [
          items("¿Have o did?", "", [
            mc("¿Lo han operado alguna vez?", ["{Have you ever had surgery?}", "{Did you ever have had surgery?}"], 0, "{Have you ever had…?}"),
            mc("¿Lo operaron el año pasado?", ["{Have you had surgery last year?}", "{Did you have surgery last year?}"], 1, "{last year} es una fecha: {did}."),
            mc("Nunca he fumado.", ["{I've never smoked.}", "{I never have smoke.}"], 0, "{I've never smoked.}"),
            mc("Tuvo un derrame en 2015.", ["{She has had a stroke in 2015.}", "{She had a stroke in 2015.}"], 1, "Con el año: {had}."),
            vet(mc("¿Ha tenido alguna vez una reacción a una vacuna?", ["{Has he ever had a reaction to a vaccine?}", "{Has he ever have a reaction to a vaccine?}"], 0, "Después de {has}: {had}."))
          ]),
          gap("Una historia corta", "Toque la palabra que va en cada hueco.", "Have you ___ had surgery? Yes, I ___ surgery in 2012. Have you ever ___ this medicine? No, I've ___ taken it. When ___ the pain start?",
            [["ever", "alguna vez", "{Have you ever…?}"], ["had", "tuve", "Con la fecha: {I had}."], ["taken", "tomado", "{Have you taken…?}"], ["never", "nunca", "{I've never…}"], ["did", "(pregunta en pasado)", "{When did… start?}"]],
            ["took", "have"], "Esa palabra no va aquí.", "¿Lo han operado alguna vez? Sí, me operaron en 2012. ¿Ha tomado alguna vez esta medicina? No, nunca la he tomado. ¿Cuándo empezó el dolor?"),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("¿Ha tenido alguna vez un infarto?", null, "Have you ever had a heart attack?", [], ["{Have you ever had…?}", "infarto = {a heart attack}"], "{Have you ever had a heart attack?}"),
            ty("Nunca he tomado esta medicina.", null, "I've never taken this medicine.", ["I've never taken this medication.", "I have never taken this medicine."], ["{I've never…}", "{take} → {taken}"], "{I've never taken this medicine.}")
          ])
        ] },
        use: { what: "Si dicen que sí, siga preguntando.", steps: [
          aloud("Dos preguntas", "Haga la primera pregunta y luego la segunda.", [
            ask("Pregunte si ha tenido alguna vez una convulsión y, si dice que sí, cuándo fue.", "Have you ever had a seizure? When was that?", "¿Ha tenido alguna vez una convulsión? ¿Cuándo fue?"),
            ask("Pregunte si ha tomado alguna vez penicilina y qué pasó.", "Have you ever taken penicillin? What happened?", "¿Ha tomado alguna vez penicilina? ¿Qué pasó?"),
            vet(ask("Pregunte si ella ha estado enferma antes.", "Has she ever been sick before?", "¿Ha estado enferma antes?"))
          ])
        ] }
      },
      { title: "Dosis: cada cuánto", en: "one pill twice a day", what: "Un orden fijo: cuánto, cada cuánto y cómo.",
        explain: { what: "Armar una indicación clara.", steps: [
          table("El orden", "", ["cuánto", "cada cuánto", "cómo", "por cuánto tiempo"], [
            ["{Take one pill}", "{twice a day}", "{with food}", "{for seven days}"], ["{Take two tablets}", "{every eight hours}", "{as needed for pain}", ""], ["{Put two drops in each eye}", "{at bedtime}", "", "{for a week}"], ["{Give him half a pill}", "{once a day}", "{in the morning}", "{until they're gone}"]
          ], { warn: "{twice a day} no es lo mismo que {every two days}. Y «cada tercer día» es {every other day}." }),
          still("Una vez, dos veces, tres veces", "Solo las dos primeras tienen palabra propia.",
            [["una vez", "**once** a day"], ["dos veces", "**twice** a day"], ["tres veces", "**three times** a day"], ["cada 6 horas", "**every six** hours"], ["un día sí y otro no", "**every other** day"]])
        ] },
        practice: { what: "Entender y escribir dosis.", steps: [
          items("Escuche la dosis", "Escuche y elija lo que anotaría.", [
            ml("Take one tablet every eight hours.", "¿Cuántas veces en un día completo?", ["2", "3", "8"], 1, "Cada ocho horas: tres en 24 horas."),
            ml("Take two pills once a day.", "¿Qué dice?", ["2 pastillas, 1 vez al día", "1 pastilla, 2 veces al día", "2 pastillas, 11 veces al día"], 0, "{two pills}, {once a day}."),
            ml("Put three drops in his left ear twice a day.", "¿Qué dice?", ["3 gotas, oído izquierdo, 2 veces al día", "2 gotas, oído izquierdo, 3 veces al día", "3 gotas, ojo izquierdo, 2 veces al día"], 0, "{ear}: oído. {eye}: ojo. Suenan distinto: íer, ái."),
            ml("Give her half a pill every other day.", "¿Qué dice?", ["Media pastilla, un día sí y otro no", "Una pastilla y media cada día", "Media pastilla dos veces al día"], 0, "{half a pill}: media pastilla.")
          ]),
          items("Escriba la indicación", "Escríbala en inglés.", [
            ty("Tome una pastilla dos veces al día.", null, "Take one pill twice a day.", ["Take one tablet twice a day.", "Take one pill two times a day.", "Take a pill twice a day."], ["{Take one pill…}", "dos veces = {twice}"], "{Take one pill twice a day.}"),
            ty("Tómela con comida.", null, "Take it with food.", ["Take it with a meal."], ["{Take it…}"], "{Take it with food.}"),
            ty("Tome dos pastillas cada seis horas.", null, "Take two pills every six hours.", ["Take two tablets every six hours."], ["cada = {every}"], "{Take two pills every six hours.}")
          ])
        ] },
        use: { what: "Explique una dosis.", steps: [
          build("Arme la indicación", "Una pieza de cada columna. En español está lo que quiere decir.", ["cuánto", "cada cuánto", "cómo"],
            [["Take one pill", "Take two pills", "Give him half a pill"], ["twice a day", "every six hours", "at bedtime"], ["with food.", "as needed for pain.", "for ten days."]],
            [["Una pastilla dos veces al día, con comida.", [0, 0, 0]], ["Dos pastillas cada seis horas, si hay dolor.", [1, 1, 1]], ["Media pastilla (a él) al acostarse, por diez días.", [2, 2, 2]]], "Léala en voz alta antes de seguir.", ""),
          aloud("Explíquelo", "Dígalo en voz alta y compare.", [
            ask("Una pastilla en la mañana, en ayunas.", "Take one pill in the morning on an empty stomach.", "Tome una pastilla en la mañana, en ayunas."),
            ask("Pregunte cada cuánto la toma.", "How often do you take it?", "¿Cada cuánto la toma?"),
            vet(ask("Dos gotas en cada ojo, tres veces al día.", "Put two drops in each eye three times a day.", "Póngale dos gotas en cada ojo tres veces al día.")),
            ask("Diga que no tome más de cuatro al día.", "Don't take more than four a day.", "No tome más de cuatro al día.")
          ])
        ] }
      },
      team({ title: "Repetir para confirmar", en: "So that's…, right? · Did you say…?", what: "Cuando hay números de por medio, no basta con un okay.",
        explain: { what: "Tres frases que evitan errores.", steps: [
          still("Repetir, preguntar, corregir", "En inglés se llama **read-back**. Nadie lo toma como falta de idioma: es la regla de seguridad para todos.",
            [["repita lo que oyó", "**So that's** two milligrams, IV, now."], ["confirme", "Room six, **right?**"], ["pregunte entre dos", "**Did you say** fifteen or fifty?"], ["cifra por cifra", "Fifty. **Five, zero.**"], ["si no coincide", "**I got a different number.** Can we check it again?"]],
            { warn: "Un {yes} o un {okay} no demuestra que entendió. Repita el número." })
        ] },
        practice: { what: "Confirmar y corregir.", steps: [
          items("¿Qué responde?", "", [
            mc("{Give her thirteen units.} Usted no está seguro si oyó 13 o 30.", ["{Okay.}", "{Did you say one, three or three, zero?}"], 1, "Pregunte entre las dos posibilidades."),
            mc("Su compañera dijo cuarto seis; la orden dice cuarto dieciséis.", ["{The order says room sixteen. One, six. Can we check?}", "{You're wrong.}"], 0, "Diga lo que ve y proponga revisar. Sin culpar."),
            mc("Le dictan una orden por teléfono. Al terminar, usted:", ["Cuelga", "La lee completa en voz alta"], 1, "{Let me read that back to you.}")
          ]),
          items("Escriba para confirmar", "Escríbalo en inglés.", [
            ty("¿Dijiste quince o cincuenta?", null, "Did you say fifteen or fifty?", ["Did you say 15 or 50?"], ["{Did you say…}", "15 = {fifteen}, 50 = {fifty}"], "{Did you say fifteen or fifty?}"),
            ty("Déjame leértelo.", null, "Let me read that back to you.", ["Let me read it back to you.", "Let me read it back."], ["{Let me read…}", "{…back to you}"], "{Let me read that back to you.}")
          ])
        ] },
        use: { what: "Practique la verificación.", steps: [
          aloud("En el cuarto de medicinas", "Escuche a su compañera y responda en voz alta.", [
            sp("Denise", "It's five milligrams for room twelve.", "Son cinco miligramos para el cuarto doce.", "Five milligrams, room twelve. Got it.", "Cinco miligramos, cuarto doce. Entendido."),
            sp("Denise", "The order says fourteen units.", "La orden dice catorce unidades.", "Did you say one, four or four, zero?", "¿Dijiste uno, cuatro o cuatro, cero?"),
            sp("Dr. Patel", "Start her on one gram, IV, every eight hours.", "Empiece con un gramo, intravenoso, cada ocho horas.", "One gram, IV, every eight hours. Is that right?", "Un gramo, intravenoso, cada ocho horas. ¿Correcto?")
          ])
        ] }
      }),
      { title: "Pronunciación: fifteen y fifty", en: "-teen / -ty", what: "El error de números más peligroso. La diferencia está en la fuerza de la voz.",
        explain: { what: "Dónde va el golpe.", steps: [
          still("Escuche el golpe", "En los números del 13 al 19 el golpe va **al final** y la vocal es larga: fif-**TÍIN**. En 30, 40, 50… el golpe va **al principio** y el final es corto: **FÍF**-ti.",
            [["13 / 30", "thir**teen** / **thir**ty"], ["14 / 40", "four**teen** / **for**ty"], ["15 / 50", "fif**teen** / **fif**ty"], ["16 / 60", "six**teen** / **six**ty"], ["18 / 80", "eigh**teen** / **eigh**ty"]],
            { warn: "Aun los que hablan inglés se confunden. Por eso existe {one, five} y {five, zero}. Úselo siempre con una dosis." })
        ] },
        practice: { what: "Oír la diferencia.", steps: [
          pairs("¿Qué número oyó?", "Escuche y toque el número. Cada vez suena uno de los dos.", [["thirteen", "thirty", "13", "30"], ["fourteen", "forty", "14", "40"], ["fifteen", "fifty", "15", "50"], ["sixteen", "sixty", "16", "60"], ["seventeen", "seventy", "17", "70"], ["eighteen", "eighty", "18", "80"], ["nineteen", "ninety", "19", "90"]]),
          items("En una frase", "Escuche y anote el número.", [
            ml("Give him fifty milligrams.", "¿Cuánto?", ["15 mg", "50 mg"], 1, "**FÍF**-ti: 50."),
            ml("She's in room fourteen.", "¿Qué cuarto?", ["14", "40"], 0, "four-**TÍIN**: 14."),
            ml("His blood pressure is one eighty over ninety.", "¿Cuál es la presión?", ["118/90", "180/90", "180/19"], 1, "{one eighty over ninety}: 180/90. {over}: sobre."),
            ml("He weighs sixteen pounds.", "¿Cuánto pesa?", ["16 libras", "60 libras"], 0, "six-**TÍIN**: 16. Con un animal, la dosis depende del peso.")
          ])
        ] },
        use: { what: "Repita y grabe.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare su voz con el modelo.", [
            ["Fif**teen** milligrams. **One, five.**", "Quince miligramos. Uno, cinco.", "El golpe al final, y luego las cifras."],
            ["**Fif**ty milligrams. **Five, zero.**", "Cincuenta miligramos. Cinco, cero.", "El golpe al principio."],
            ["Did you say thir**teen** or **thir**ty?", "¿Dijo trece o treinta?", "Exagere la diferencia. Aquí conviene."]
          ])
        ] }
      }
    ],

    talk: {
      what: "Conversaciones en las que manda usted. Tome una historia completa, responda preguntas y verifique una dosis.",
      units: [
        human({ id: "interview-human", title: "La historia de una paciente", what: "Pregunte por enfermedades, operaciones, medicinas y alergias. Las respuestas cambian cada vez.", steps: [
          interview("Historia clínica", { setting: "Cuarto de examen. Una mujer viene por primera vez.", patient: "Susan", chartTitle: "Historia clínica",
            intro: "Haga cada pregunta en inglés, en voz alta. Luego escuche la respuesta y anótela.",
            goals: [
              ["si tiene alguna enfermedad.", ["Do you have any medical problems?"], "Enfermedades", ["Asma", "Presión alta", "Diabetes", "Ninguna"],
                [["I've had asthma since I was a kid.", "Tengo asma desde niña.", 0], ["My blood pressure runs high.", "Tengo la presión alta.", 1], ["I'm diabetic.", "Soy diabética.", 2], ["No, I'm pretty healthy.", "No, soy bastante sana.", 3]]],
              ["si la han operado alguna vez.", ["Have you ever had surgery?"], "Operaciones", ["Apéndice", "Cesárea", "Rodilla", "Ninguna"],
                [["I had my appendix out in college.", "Me quitaron el apéndice en la universidad.", 0], ["Just a C-section.", "Solo una cesárea.", 1], ["I had knee surgery two years ago.", "Me operaron de la rodilla hace dos años.", 2], ["Nope, never.", "No, nunca.", 3]], "{C-section} (SÍ-sec-shen): cesárea."],
              ["qué medicinas toma.", ["What medicines do you take?", "Do you take any medicines?"], "Medicinas", ["Un inhalador", "Un anticoagulante", "Pastillas para dormir", "Solo vitaminas"],
                [["Just an inhaler.", "Solo un inhalador.", 0], ["I'm on a blood thinner.", "Tomo un anticoagulante.", 1], ["Something to help me sleep.", "Algo para dormir.", 2], ["Only vitamins.", "Solo vitaminas.", 3]]],
              ["cada cuánto la toma.", ["How often do you take it?"], "Frecuencia", ["Una vez al día", "Dos veces al día", "Un día sí y otro no", "Solo si hace falta"],
                [["Once a day.", "Una vez al día.", 0], ["Twice a day.", "Dos veces al día.", 1], ["Every other day.", "Un día sí y otro no.", 2], ["Only when I need it.", "Solo cuando la necesito.", 3]]],
              ["si es alérgica a algo.", ["Are you allergic to anything?", "Do you have any allergies?"], "Alergias", ["Penicilina", "Mariscos", "Picadura de abeja", "Ninguna conocida"],
                [["Penicillin.", "A la penicilina.", 0], ["Shellfish. No shrimp for me.", "A los mariscos. Nada de camarones.", 1], ["Bee stings.", "A las picaduras de abeja.", 2], ["Not that I know of.", "Que yo sepa, no.", 3]]],
              ["qué reacción ha tenido.", ["What happens when you take it?", "What kind of reaction did you have?"], "Reacción", ["Ronchas", "No podía respirar", "Vómito", "No aplica"],
                [["I break out in hives.", "Me salen ronchas.", 0], ["My throat closed up, and I couldn't breathe.", "Se me cerró la garganta y no podía respirar.", 1], ["It just makes me throw up.", "Solo me hace vomitar.", 2]], "{My throat closed up} es una reacción grave. El vómito suele ser un efecto secundario, pero anótelo tal como lo dijo."]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "La historia de un cachorro", what: "Pregunte al dueño por vacunas, medicinas y lo que le dio en casa.", steps: [
          interview("Primera consulta", { setting: "Consultorio de la veterinaria. Un joven trae a su perra Coco.", patient: "Tyler", chartTitle: "Historia del animal",
            intro: "Haga cada pregunta en voz alta. Escuche al dueño y llene la ficha.",
            goals: [
              ["si tiene sus vacunas al día.", ["Are her shots up to date?"], "Vacunas", ["Al día", "Le falta la de la rabia", "Ninguna", "No sabe"],
                [["Yep, all of them.", "Sí, todas.", 0], ["She still needs her rabies shot.", "Le falta la de la rabia.", 1], ["She's never had any.", "Nunca le han puesto ninguna.", 2], ["No idea. I just got her.", "Ni idea. Me la acaban de dar.", 3]]],
              ["si está esterilizada.", ["Has she been spayed?", "Is she spayed?"], "Esterilizada", ["Sí", "No", "Tiene cita"],
                [["Yeah, the shelter did it.", "Sí, se lo hicieron en el refugio.", 0], ["Not yet.", "Todavía no.", 1], ["She's scheduled for next month.", "Tiene cita el mes que entra.", 2]]],
              ["si le dio algo en casa.", ["Did you give her anything at home?"], "En casa", ["Nada", "Un ibuprofeno", "Un antiácido", "Media aspirina"],
                [["No, nothing.", "No, nada.", 0], ["Half an aspirin. Was that wrong?", "Media aspirina. ¿Estuvo mal?", 3], ["I gave her some of my antacid.", "Le di un poco de mi antiácido.", 2], ["One ibuprofen, last night.", "Un ibuprofeno, anoche.", 1]], "Si le dieron medicina para personas, avise enseguida a la veterinaria."],
              ["qué le da de comer.", ["What do you feed her?"], "Comida", ["Croquetas", "Sobras de la mesa", "Las dos cosas"],
                [["Dry food, twice a day.", "Croquetas, dos veces al día.", 0], ["Whatever we're having.", "Lo que comamos nosotros.", 1], ["Dry food, and she steals from the table.", "Croquetas, y roba de la mesa.", 2]], "{dry food}: croquetas. {Whatever we're having}: lo que estemos comiendo."],
              ["si ha estado enferma antes.", ["Has she ever been sick before?"], "Antes", ["Nunca", "Una convulsión", "Problemas de la piel"],
                [["Never.", "Nunca.", 0], ["She had a seizure in March.", "Tuvo una convulsión en marzo.", 1], ["She gets these itchy spots.", "Le salen unas manchas que le pican.", 2]]],
              ["si usa algo contra pulgas y garrapatas.", ["Is she on anything for fleas and ticks?", "Do you use anything for fleas and ticks?"], "Pulgas", ["Pastilla mensual", "Un collar", "Nada"],
                [["She gets a pill once a month.", "Le doy una pastilla una vez al mes.", 0], ["She wears a collar.", "Usa un collar.", 1], ["No. Should she be?", "No. ¿Debería?", 2]]]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "Preguntas sobre medicinas. Escuche, responda en voz alta y compare. Si no le toca a usted, diga que va a averiguar.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta. Luego vea y oiga una buena respuesta.", [
            human(sp("Mr. Johnson", "Why do you keep asking me my name?", "¿Por qué me pregunta mi nombre a cada rato?", "It's for your safety. We check every time we give you medicine.", "Es por su seguridad. Lo revisamos cada vez que le damos una medicina.")),
            human(sp("Mrs. Johnson", "Can I give him his pills from home?", "¿Le puedo dar sus pastillas de la casa?", "Please don't give him anything yet. Let me ask the doctor.", "Por favor, no le dé nada todavía. Déjeme preguntarle al doctor.")),
            human(sp("Susan", "Is this medicine going to make me sleepy?", "¿Esta medicina me va a dar sueño?", "It might. Please call us before you get up.", "Puede ser. Llámenos antes de levantarse, por favor.")),
            vet(sp("Mr. Hayes", "Can I give him Tylenol instead?", "¿Le puedo dar Tylenol en su lugar?", "No, please don't. Don't give him any medicine for people.", "No, por favor. No le dé ninguna medicina para personas.")),
            vet(sp("Tyler", "How do I get her to swallow a pill?", "¿Cómo hago que se trague una pastilla?", "Hide it in a little piece of cheese or meat.", "Escóndala en un pedacito de queso o de carne.")),
            sp("Ms. Adams", "Do I take this once or twice a day?", "¿Esto lo tomo una o dos veces al día?", "Twice a day, in the morning and at night.", "Dos veces al día, en la mañana y en la noche."),
            sp("Mr. Brooks", "I forgot my pill this morning. Should I take two now?", "Se me olvidó la pastilla esta mañana. ¿Me tomo dos ahora?", "Don't take two. Let me check with the nurse or the pharmacist.", "No tome dos. Déjeme preguntar a la enfermera o al farmacéutico."),
            sp("Denise", "Can you double-check this for me?", "¿Me verificas esto?", "Sure. What's the order?", "Claro. ¿Cuál es la orden?")
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Usted pasa cada línea al otro idioma.", steps: [
          human(interpret("Las medicinas de Rosa", "Hable en primera persona. Esto es para practicar; en la consulta real, llame a un intérprete calificado.", [
            ["Dr. Patel", "What medicines do you take?", "¿Qué medicinas toma?", "es"],
            ["Rosa", "I take a blood pressure pill once a day.", "Tomo una pastilla para la presión una vez al día.", "en"],
            ["Dr. Patel", "Did you take it this morning?", "¿La tomó esta mañana?", "es"],
            ["Rosa", "No, I ran out on Sunday.", "No, se me acabó el domingo.", "en"],
            ["Dr. Patel", "Are you allergic to any medicines?", "¿Es alérgica a alguna medicina?", "es"],
            ["Rosa", "Yes, aspirin. My face swells up.", "Sí, a la aspirina. Se me hincha la cara.", "en"],
            ["Dr. Patel", "Have you ever had surgery?", "¿La han operado alguna vez?", "es"],
            ["Rosa", "Yes, I had a C-section eight years ago.", "Sí, me hicieron una cesárea hace ocho años.", "en"]
          ])),
          vet(interpret("El gato de Rosa y la planta", "Hable en primera persona, como si usted fuera quien habla.", [
            ["Dr. Reed", "What did he eat?", "¿Qué comió?", "es"],
            ["Rosa", "He ate part of a plant this morning.", "Se comió parte de una planta esta mañana.", "en"],
            ["Dr. Reed", "Do you have a photo of the plant?", "¿Tiene una foto de la planta?", "es"],
            ["Rosa", "Yes, on my phone.", "Sí, en mi teléfono.", "en"],
            ["Dr. Reed", "Did you give him anything?", "¿Le dio algo?", "es"],
            ["Rosa", "Just a little milk.", "Solo un poco de leche.", "en"],
            ["Dr. Reed", "Thank you for bringing him in so fast.", "Gracias por traerlo tan rápido.", "es"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted lleva la conversación. Elija qué decir, dígalo en inglés y luego oiga un modelo.", steps: [
          human(role("La bolsa de medicinas", "Un hombre trae sus medicinas en una bolsa. Averigüe qué toma, cómo, y si tiene alergias.", "Mr. Brooks", {
            start: ["They told me to bring all my pills. Here.", "Me dijeron que trajera todas mis pastillas. Tenga.", ["Dé las gracias y pregunte para qué es la blanca.", "Thank you, that's very helpful. What's the white one for?", "white"]],
            white: ["That's for my blood pressure. I think.", "Es para la presión. Creo.", ["Pregunte cada cuánto la toma.", "How often do you take it?", "often"]],
            often: ["Every other day. They're expensive, so I make them last.", "Un día sí y otro no. Son caras, así que las hago durar.", ["Agradezca que se lo diga y pregunte si la tomó hoy.", "Thank you for telling me. Did you take one today?", "today"], ["Diga que hay ayuda para pagar las medicinas.", "I understand. We may be able to help with the cost.", "help"]],
            help: ["Really? Nobody ever told me that.", "¿De veras? Nadie me lo había dicho.", ["Diga que va a llamar a la trabajadora social, y pregunte si la tomó hoy.", "I'll call the social worker. Did you take one today?", "today"]],
            today: ["No, yesterday.", "No, ayer.", ["Pregunte si es alérgico a alguna medicina.", "Are you allergic to any medicines?", "allergy"]],
            allergy: ["Codeine. I got really sick.", "A la codeína. Me puse muy mal.", ["Pregunte qué pasó exactamente.", "What happened when you took it?", "reaction"]],
            reaction: ["I couldn't stop throwing up.", "No podía dejar de vomitar.", ["Diga que lo va a anotar y que se lo dirá a la doctora.", "Okay. I'll write that down and tell the doctor.", "end"]],
            end: ["Thanks for not making me feel bad about it.", "Gracias por no hacerme sentir mal."]
          })),
          vet(role("Un gatito y una medicina", "Una mujer llama preocupada: su gatito se comió una pastilla. Averigüe qué, cuánto y cuándo.", "Emily", {
            start: ["Hi, my kitten just ate one of my pills!", "Hola, ¡mi gatito se acaba de comer una de mis pastillas!", ["Pregunte qué medicina es.", "Okay, I'm going to help you. What medicine was it?", "what"]],
            what: ["Tylenol. It fell on the floor.", "Tylenol. Se cayó al piso.", ["Pregunte de cuántos miligramos es.", "How strong is it? Can you read me the bottle?", "strong"], ["Pregunte cuándo pasó.", "When did it happen?", "when"]],
            when: ["Five minutes ago, maybe ten.", "Hace cinco minutos, quizás diez.", ["Pregunte de cuántos miligramos es.", "How strong is it? Can you read me the bottle?", "strong"]],
            strong: ["It says five hundred milligrams.", "Dice quinientos miligramos.", ["Repita el número y dígale que lo traiga ahora mismo.", "Five hundred. Please bring him in right now, and bring the bottle.", "now"]],
            now: ["Is it that bad? He looks fine.", "¿Es tan grave? Se ve bien.", ["Diga que es muy peligroso para los gatos, aunque se vea bien.", "It's very dangerous for cats, even if he looks fine.", "home"]],
            home: ["Oh my gosh. Should I make him throw up?", "Ay, Dios. ¿Lo hago vomitar?", ["Diga que no, que solo lo traiga ya. La doctora los espera.", "No, don't do that. Just come in now. The vet is ready for you.", "end"]],
            end: ["Okay, I'm on my way. Thank you!", "Está bien, voy para allá. ¡Gracias!"]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: verifique una dosis", what: "Pida a una compañera que verifique una dosis con usted. Diga cada número en voz alta.", steps: [
          role("Insulina para el cuarto ocho", "Usted preparó diez unidades de insulina para el cuarto ocho. Pida una doble verificación. Los números son solo para practicar.", "Denise", {
            start: ["Hey, what do you need?", "Hola, ¿qué necesitas?", ["Pida que verifique una insulina con usted.", "Can you double-check some insulin with me?", "order"]],
            order: ["Sure. What's the order?", "Claro. ¿Cuál es la orden?", ["Diez unidades, para el cuarto ocho.", "Ten units, for room eight.", "syringe"]],
            syringe: ["Let me see. I see ten units in the syringe. What's the patient's blood sugar?", "A ver. Veo diez unidades en la jeringa. ¿Cómo está su azúcar?", ["Diga que doscientos cuarenta: dos, cuatro, cero.", "Two forty. Two, four, zero.", "fourteen"], ["Diga que no está seguro y que va a revisar.", "I'm not sure. Let me check.", "check"]],
            check: ["Good. Always better to look.", "Bien. Siempre es mejor mirar.", ["Diga que es doscientos cuarenta: dos, cuatro, cero.", "It's two forty. Two, four, zero.", "fourteen"]],
            fourteen: ["Did you say two forty or two fourteen?", "¿Dijiste doscientos cuarenta o doscientos catorce?", ["Repítalo cifra por cifra.", "Two forty. Two, four, zero.", "ok"]],
            ok: ["Thanks. That matches the order. When did he last eat?", "Gracias. Coincide con la orden. ¿Cuándo comió?", ["Diga que la bandeja acaba de llegar.", "His tray just got here. He's going to eat now.", "end"]],
            end: ["Perfect. I'll sign. Let's go check his band.", "Perfecto. Firmo. Vamos a revisar su pulsera."]
          })
        ] })
      ]
    }
  });
})(window.Kit);
