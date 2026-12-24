/* Lesson 5 · Tests, results and treatment / Pruebas, resultados y tratamiento.
   Hospital: a man learns he has appendicitis and needs surgery. Clinic: Max's X-rays, the options and the cost.
   Team: the lab calls with a critical value. All sentences were written for this course; values are examples for language practice only.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, write, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 5, track: "core",
    titleEn: "Tests, results and treatment", titleEs: "Pruebas, resultados y tratamiento",
    subtitle: { both: "Explicar un resultado, un tratamiento y lo que cuesta. Distinguir lo obligatorio de lo opcional. Recibir un resultado crítico por teléfono.",
      human: "Explicar un resultado y un tratamiento. Distinguir lo obligatorio de lo opcional. Recibir un resultado crítico por teléfono.",
      vet: "Explicar un resultado, las opciones y lo que cuestan. Distinguir lo obligatorio de lo opcional. Recibir un resultado crítico por teléfono." },
    goal: { both: "Al terminar podrá explicar un resultado con palabras sencillas, decir qué hay que hacer y qué no hace falta, comparar opciones, hablar de costos, y repetir un resultado crítico sin errores.",
      human: "Al terminar podrá explicar un resultado con palabras sencillas, decir qué hay que hacer y qué no hace falta, contestar preguntas sobre una operación, y repetir un resultado crítico sin errores.",
      vet: "Al terminar podrá explicar un resultado con palabras sencillas, comparar opciones y costos con el dueño, decir qué puede y qué no puede hacer el animal, y repetir un resultado crítico sin errores." },
    goals: [
      ["Puedo explicar un resultado con palabras sencillas.", "I can explain a result in plain words."],
      ["Puedo contestar preguntas sobre una operación.", "I can answer questions about surgery.", "human"],
      ["Puedo explicar opciones y costos a un dueño.", "I can explain options and costs to an owner.", "vet"],
      ["Distingo have to, don't have to, should y must not.", "I can tell what is required and what is optional."],
      ["Puedo comparar: más alto, mejor, demasiado.", "I can compare."],
      ["Puedo recibir un resultado crítico por teléfono y repetirlo.", "I can take a critical result by phone.", "team"],
      ["Puedo explicar por qué se etiqueta junto a la cama.", "I can explain why tubes are labeled at the bedside.", "team"]
    ],

    words: [
      { title: "Pruebas y resultados", decks: [
        { title: "Los resultados", words: [
          w("results", "los resultados", "n", "ri-SÁLTS", { example: ["I have your test results.", "Tengo los resultados de sus análisis."] }),
          w("blood test", "el análisis de sangre", "n", "BLAD test"),
          w("urine sample", "la muestra de orina", "n", "IÚ-rin SÁM-pel"),
          w("normal", "normal", "a", "NÓR-mal"),
          w("high / low", "alto / bajo", "a", "jái / lóu"),
          w("positive / negative", "positivo / negativo", "a", "PÓ-si-tiv / NÉ-ga-tiv", { note: "¡Ojo! Un resultado {negative} casi siempre es una buena noticia. Explíquelo: {The test was negative. That's good news.}" }),
          w("infection", "la infección", "n", "in-FÉK-shen"),
          w("broken bone", "el hueso roto", "n", "BRÓU-ken bóun"),
          w("torn ligament", "el ligamento roto", "n", "torn LÍ-ga-ment"),
          w("blood sugar", "el azúcar en la sangre", "n", "blad SHÚ-guer"),
          w("Everything looks good.", "Todo se ve bien.", "p", "")
        ] },
        { title: "Palabras sencillas", words: [
          w("lump", "el bulto, la bolita", "n", "lamp"),
          w("growth", "la masa, el tumor (sin decir si es bueno o malo)", "n", "gróuth"),
          w("clot", "el coágulo", "n", "clot"),
          w("infected", "infectado", "a", "in-FÉK-ted"),
          w("serious", "grave", "a", "SÍ-ri-es", { note: "Un paciente {serious} está grave. Una persona seria, que no se ríe, también es {serious}: lo aclara el contexto." }),
          w("mild", "leve", "a", "máild"),
          w("What does that mean?", "¿Qué quiere decir eso?", "p", ""),
          w("In plain English, …", "En palabras sencillas, …", "p", "in pléin ÍN-glish")
        ] }
      ] },
      { title: "El tratamiento", decks: [
        { title: "Operaciones y tratamiento", words: [
          w("treatment", "el tratamiento", "n", "TRÍT-ment"),
          w("appendicitis", "la apendicitis", "n", "a-pen-di-SÁI-tis"),
          w("It has to come out.", "Hay que sacarlo.", "p", ""),
          w("cut", "la herida, el corte", "n", "cat", { note: "Con los pacientes, {cut} o {small cut}. {Incision} es el término del expediente." }),
          w("anesthesia", "la anestesia", "n", "a-nes-THÍ-sha", { example: ["You'll be asleep the whole time.", "Va a estar dormido todo el tiempo."] }),
          w("surgeon", "el cirujano / la cirujana", "n", "SÉR-dyen"),
          w("risk", "el riesgo", "n", "risk"),
          w("consent form", "el formulario de consentimiento", "n", "con-SÉNT form"),
          w("recovery", "la recuperación", "n", "ri-KÁ-ve-ri"),
          w("to heal", "sanar, cicatrizar", "v", "tu jíil"),
          w("to get better", "mejorar", "v", "tu guet BÉ-ter"),
          w("The surgery went well.", "La operación salió bien.", "p", "")
        ] },
        { title: "Elegir y pagar", words: [
          w("option", "la opción", "n", "ÓP-shen", { example: ["You have two options.", "Tiene dos opciones."] }),
          w("How much does it cost?", "¿Cuánto cuesta?", "p", "jáu mach das it COST"),
          w("estimate", "el presupuesto", "n", "ÉS-ti-met"),
          w("payment plan", "el plan de pagos", "n", "PÉI-ment plan"),
          w("bill", "la cuenta, la factura", "n", "bil"),
          w("Does insurance cover it?", "¿Lo cubre el seguro?", "p", ""),
          w("You don't have to decide today.", "No tiene que decidir hoy.", "p", ""),
          w("Take some time to think about it.", "Tómese un tiempo para pensarlo.", "p", ""),
          w("financial help", "la ayuda económica", "n", "fai-NÁN-shal jelp", { example: ["You may qualify for financial help.", "Quizás tenga derecho a ayuda económica."] }),
          w("It's up to you.", "Usted decide.", "p", "its ÁP tu iu")
        ] }
      ] },
      vet({ title: "Resultados del animal", decks: [
        { title: "Con el dueño", words: [
          w("The X-ray shows…", "La radiografía muestra…", "p", ""),
          w("He should rest.", "Debe descansar.", "p", "ji shud REST"),
          w("crate", "la jaula (de viaje o de descanso)", "n", "créit"),
          w("arthritis", "la artritis", "n", "ar-THRÁI-tis"),
          w("lymph nodes", "los ganglios linfáticos", "n", "limf nóuds"),
          w("We'd like to run more tests.", "Quisiéramos hacer más pruebas.", "p", ""),
          w("on a leash", "con correa", "p", "on a LISH"),
          w("He'll need surgery.", "Va a necesitar una operación.", "p", ""),
          w("limping less", "cojeando menos", "p", "LÍM-ping les")
        ] }
      ] }),
      team({ title: "El laboratorio y las muestras", decks: [
        { title: "Un resultado crítico", words: [
          w("critical result", "el resultado crítico", "n", "KRÍ-ti-kal ri-SÁLT"),
          w("lab", "el laboratorio", "n", "lab"),
          w("tube", "el tubo", "n", "tub"),
          w("potassium", "el potasio", "n", "po-TÁ-si-em"),
          w("point", "punto (en un número)", "n", "póint", { example: ["Six point eight.", "Seis punto ocho (6.8)."] }),
          w("to label", "etiquetar", "v", "tu LÉI-bel"),
          w("at the bedside", "junto a la cama", "r", "at de BÉD-said"),
          w("Go ahead.", "Adelante. Dígame.", "p", "góu a-JÉD"),
          w("Let me get a pen.", "Déjeme buscar una pluma.", "p", ""),
          w("I'll tell the doctor right now.", "Se lo digo al doctor ahora mismo.", "p", ""),
          w("The sample got mixed up.", "Se confundió la muestra.", "p", "", { note: "{to mix up}: confundir una cosa con otra. {I mixed up the tubes.}" }),
          w("We need a new sample.", "Necesitamos otra muestra.", "p", "")
        ] }
      ] })
    ],

    vocabulary: {
      what: "Resultados, tratamientos y opciones. Practique explicar cosas difíciles con palabras cortas.",
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        match("En palabras sencillas", "Toque el término del expediente y luego lo que se le dice al paciente.", [["incision", "a cut"], ["thrombus", "a clot"], ["cardiac", "heart"], ["mass", "a lump"], ["fracture", "a broken bone"]]),
        match("El tratamiento", "Toque una palabra y luego su significado.", [["surgeon", "el cirujano"], ["risk", "el riesgo"], ["recovery", "la recuperación"], ["estimate", "el presupuesto"], ["bill", "la cuenta"], ["serious", "grave"]]),
        items("¿Buena o mala noticia?", "Lea el resultado.", [
          mc("{Your test was negative for COVID.}", ["Buena noticia: no tiene COVID", "Mala noticia: tiene COVID"], 0, "{negative}: no se encontró. En los resultados, negativo suele ser bueno."),
          mc("{The culture came back positive.}", ["Hay una infección", "Todo salió bien"], 0, "{positive}: se encontró algo."),
          mc("{Everything looks good.}", ["Todo se ve bien", "Hay algo sospechoso"], 0, "{to look good}: verse bien."),
          mc("{Your blood sugar is low.}", ["El azúcar está bajo", "El azúcar está alto"], 0, "{low}: bajo."),
          mc("{It's serious, but it's treatable.}", ["Es grave, pero se puede tratar", "Es leve y no necesita nada"], 0, "{treatable}: que se puede tratar.")
        ]),
        items("Escuche", "Escuche y elija lo que oyó.", [
          ml("It has to come out.", "¿Qué dice el médico?", ["Hay que sacarlo.", "Ya salió.", "No hay que hacer nada."], 0, "Un órgano o un diente que {has to come out}: hay que sacarlo."),
          ml("You don't have to decide today.", "¿Qué dice?", ["Tiene que decidir hoy.", "No tiene que decidir hoy.", "No debe decidir hoy."], 1, "{don't have to}: no hace falta."),
          human(ml("The surgery went well.", "¿Cómo salió la operación?", ["Bien", "Mal", "Todavía no empieza"], 0, "{to go well}: salir bien.")),
          vet(ml("The ligament is torn.", "¿Qué pasó con el ligamento?", ["Está roto.", "Está hinchado.", "Está bien."], 0, "{torn}: roto, desgarrado (telas, músculos, ligamentos). Un hueso roto es {broken}.")),
          team(ml("The potassium is six point eight.", "¿Qué número es?", ["6.8", "6.08", "68"], 0, "{point}: el punto."))
        ]),
        items("La que sobra", "", [
          odd(["cut", "surgeon", "anesthesia", "bill"], 3, "Tres son de la operación; {bill} es la cuenta."),
          odd(["estimate", "payment plan", "insurance", "clot"], 3, "Tres tienen que ver con el dinero; {clot} es un coágulo.")
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-broken", mc("¿Qué es esto?", ["{broken bone}", "{torn ligament}", "{lump}"], 0, "{broken bone}: el hueso roto.")),
          withPic("w-urine", mc("¿Qué es esto?", ["{blood test}", "{urine sample}", "{consent form}"], 1, "{urine sample}: la muestra de orina.")),
          withPic("w-lump", mc("¿Qué es esto?", ["{clot}", "{cut}", "{lump}"], 2, "{lump}: el bulto.")),
          withPic("w-clot", mc("¿Qué es esto?", ["{clot}", "{infection}", "{cut}"], 0, "{clot}: el coágulo.")),
          withPic("w-risk", mc("¿Qué es esto?", ["{option}", "{risk}", "{estimate}"], 1, "{risk}: el riesgo.")),
          withPic("w-consent", mc("¿Qué es esto?", ["{surgeon}", "{treatment}", "{consent form}"], 2, "{consent form}: el formulario de consentimiento.")),
          withPic("w-bill", mc("¿Qué es esto?", ["{bill}", "{option}", "{recovery}"], 0, "{bill}: la cuenta.")),
          vet(withPic("w-crate", mc("¿Qué es esto?", ["{on a leash}", "{crate}", "{arthritis}"], 1, "{crate}: la jaula de descanso."))),
          team(withPic("w-lab", mc("¿Qué es esto?", ["{lab}", "{point}", "{potassium}"], 0, "{lab}: el laboratorio."))),
          team(withPic("w-mixed", mc("¿Qué es esto?", ["{tube}", "{The sample got mixed up.}", "{critical result}"], 1, "{The sample got mixed up.}: las etiquetas están cambiadas.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted. Primero hable, luego compare.", steps: [
        aloud("Dígalo en inglés", "Dígalo en voz alta y luego toque el botón para ver y oír una buena manera de decirlo.", [
          ask("Diga que tiene los resultados.", "I have your test results.", "Tengo sus resultados."),
          ask("Diga que la prueba salió negativa y que es buena noticia.", "The test was negative. That's good news.", "La prueba salió negativa. Es una buena noticia."),
          human(ask("Diga que va a estar dormido todo el tiempo.", "You'll be asleep the whole time.", "Va a estar dormido todo el tiempo.")),
          vet(ask("Diga que el perro debe descansar y no debe correr.", "He should rest. He shouldn't run.", "Debe descansar. No debe correr.")),
          vet(ask("Diga que tiene dos opciones.", "You have two options.", "Tiene dos opciones.")),
          ask("Diga que no tiene que decidir hoy.", "You don't have to decide today.", "No tiene que decidir hoy."),
          ask("Pregunte si tiene más preguntas.", "Do you have any other questions?", "¿Tiene alguna otra pregunta?"),
          team(ask("Diga que el laboratorio llamó con un resultado crítico.", "The lab called with a critical result.", "Llamaron del laboratorio con un resultado crítico.")),
          team(ask("Diga que necesita otra muestra.", "We need a new sample.", "Necesitamos otra muestra."))
        ])
      ] }
    },

    encounter: {
      what: { both: "El señor Baker recibe su resultado; Max necesita una operación cara; y el laboratorio llama a Luis con un número peligroso.",
        human: "El señor Baker recibe su resultado y necesita una operación. Y el laboratorio llama a Luis con un número peligroso.",
        vet: "Max necesita una operación cara y su dueño tiene que elegir. Y el laboratorio llama a Luis con un número peligroso." },
      left: ["Dr. Patel", "Grace", "Dr. Reed", "Megan", "Denise", "Karen"],
      lines: [
        // 0–22: the hospital
        ["Dr. Patel", "Mr. Baker, I have the results of your scan.", "Señor Baker, tengo el resultado de su tomografía."],
        ["Mr. Baker", "Is it bad?", "¿Es malo?"],
        ["Dr. Patel", "You have appendicitis. Your appendix is infected, and it has to come out.", "Tiene apendicitis. Su apéndice está infectado y hay que sacarlo."],
        ["Mrs. Baker", "So he needs surgery? Today?", "¿Entonces lo tienen que operar? ¿Hoy?"],
        ["Dr. Patel", "Yes, this afternoon. If we wait, it could burst, and that's much more serious.", "Sí, esta tarde. Si esperamos, se puede reventar, y eso es mucho más grave."],
        ["Mr. Baker", "How is the surgery done?", "¿Cómo se hace la operación?"],
        ["Dr. Patel", "It's usually done through three small cuts. You'll be asleep the whole time, and it takes about an hour.", "Normalmente se hace con tres cortes pequeños. Va a estar dormido todo el tiempo, y tarda como una hora."],
        ["Mr. Baker", "What are the risks?", "¿Cuáles son los riesgos?"],
        ["Dr. Patel", "The main ones are bleeding and infection. They're not common, and we'll watch you closely.", "Los principales son sangrado e infección. No son frecuentes, y lo vamos a vigilar de cerca."],
        ["Mrs. Baker", "How long will he be in the hospital?", "¿Cuánto tiempo va a estar en el hospital?"],
        ["Dr. Patel", "Most people go home the next day.", "La mayoría se va a su casa al día siguiente."],
        ["Dr. Patel", "Do you have any other questions before you sign the consent form?", "¿Tiene alguna otra pregunta antes de firmar el consentimiento?"],
        ["Mr. Baker", "Do I have to sign it right now?", "¿Lo tengo que firmar ahora mismo?"],
        ["Dr. Patel", "No. Take a few minutes and read it. But we shouldn't wait too long.", "No. Tómese unos minutos y léalo. Pero no debemos esperar demasiado."],
        ["Mr. Baker", "Okay. I'm just really scared.", "Está bien. Es que tengo mucho miedo."],
        ["Grace", "That's completely normal. I'll stay with you until you go in.", "Es completamente normal. Me quedo con usted hasta que entre."],
        ["Mr. Baker", "Can I have a sip of water? My mouth is so dry.", "¿Me da un traguito de agua? Tengo la boca muy seca."],
        ["Grace", "I'm sorry, you can't drink anything before surgery. But I can wet your lips.", "Lo siento, no puede tomar nada antes de la operación. Pero le puedo mojar los labios."],
        ["Mrs. Baker", "Do we have to pay today?", "¿Tenemos que pagar hoy?"],
        ["Grace", "No, you don't have to pay today. Someone can talk to you about insurance tomorrow.", "No, no tienen que pagar hoy. Alguien puede hablar con ustedes del seguro mañana."],
        ["Mrs. Baker", "Thank goodness. Where should I wait?", "Menos mal. ¿Dónde debo esperar?"],
        ["Grace", "On the second floor. The surgeon will come out and talk to you when it's over.", "En el segundo piso. La cirujana va a salir a hablar con usted cuando termine."],
        ["Mrs. Baker", "Thank you, Grace. For everything.", "Gracias, Grace. Por todo."],
        // 23–41: the vet clinic
        ["Dr. Reed", "Mr. Hayes, Max is awake, and I have his X-rays. Would you like to see them?", "Señor Hayes, Max ya despertó y tengo sus radiografías. ¿Las quiere ver?"],
        ["Mr. Hayes", "Yes, please.", "Sí, por favor."],
        ["Dr. Reed", "This is his good knee, and this is the bad one. See how this bone is farther forward?", "Esta es la rodilla buena y esta es la mala. ¿Ve cómo este hueso está más adelante?"],
        ["Mr. Hayes", "Yeah, I see it. Is it broken?", "Sí, ya lo veo. ¿Está roto?"],
        ["Dr. Reed", "No, nothing's broken. But the ligament is torn, so the knee isn't stable.", "No, no hay nada roto. Pero el ligamento está desgarrado, así que la rodilla no está firme."],
        ["Mr. Hayes", "Can it heal on its own?", "¿Puede sanar solo?"],
        ["Dr. Reed", "In a small dog, sometimes. But Max weighs seventy pounds. For a big dog, surgery is usually the better option.", "En un perro pequeño, a veces. Pero Max pesa setenta libras. Para un perro grande, normalmente es mejor operar."],
        ["Mr. Hayes", "How much does it cost?", "¿Cuánto cuesta?"],
        ["Dr. Reed", "It's expensive, I know. It's between three and four thousand dollars, and that includes the checkups.", "Es caro, lo sé. Entre tres mil y cuatro mil dólares, y eso incluye las revisiones."],
        ["Mr. Hayes", "Wow. I can't pay that all at once.", "Uy. No puedo pagar eso de una sola vez."],
        ["Dr. Reed", "You don't have to decide today, and we have a payment plan.", "No tiene que decidir hoy, y tenemos un plan de pagos."],
        ["Mr. Hayes", "And what if I don't do the surgery?", "¿Y si no lo opero?"],
        ["Dr. Reed", "He could get better with rest and pain medicine, but he would probably always limp a little.", "Podría mejorar con reposo y medicina para el dolor, pero probablemente siempre cojearía un poco."],
        ["Mr. Hayes", "He loves to run. I want to do it.", "Le encanta correr. Quiero que lo operen."],
        ["Dr. Reed", "Okay. Until then, he shouldn't run, jump or climb stairs.", "Está bien. Hasta entonces, no debe correr, saltar ni subir escaleras."],
        ["Mr. Hayes", "Does he have to stay in his crate all day?", "¿Tiene que estar en su jaula todo el día?"],
        ["Megan", "No, he doesn't have to. But he has to be on a leash outside, even in the yard.", "No, no hace falta. Pero afuera tiene que estar con correa, hasta en el patio."],
        ["Mr. Hayes", "Got it. And no more ibuprofen.", "Entendido. Y nada de ibuprofeno."],
        ["Megan", "Exactly. Come on, let's look at the payment plan together.", "Exacto. Venga, vamos a ver juntos el plan de pagos."],
        // 42–58: the team
        ["Karen", "Hi, this is Karen from the lab. I have a critical result for David Brooks.", "Hola, soy Karen, del laboratorio. Tengo un resultado crítico de David Brooks."],
        ["Luis", "Okay, let me get a pen. This is Luis, his nurse. Go ahead.", "Bien, déjeme buscar una pluma. Soy Luis, su enfermero. Dígame."],
        ["Karen", "His potassium is six point eight.", "Su potasio es de 6.8."],
        ["Luis", "Six point eight. Is that right?", "Seis punto ocho. ¿Correcto?"],
        ["Karen", "That's right. Can you read back his name and date of birth, please?", "Correcto. ¿Me repite su nombre y su fecha de nacimiento, por favor?"],
        ["Luis", "David Brooks, April ninth, nineteen forty-eight. Potassium, six point eight.", "David Brooks, nueve de abril de 1948. Potasio, 6.8."],
        ["Karen", "Correct. I have ten forty.", "Correcto. Yo tengo las diez cuarenta."],
        ["Luis", "Ten forty. I'll tell the doctor right now. Thank you.", "Diez cuarenta. Se lo digo al doctor ahora mismo. Gracias."],
        ["Luis", "Denise, Mr. Brooks has a potassium of six point eight. I have to call Dr. Patel, right?", "Denise, el señor Brooks tiene el potasio en 6.8. Tengo que llamar al doctor Patel, ¿verdad?"],
        ["Denise", "Yes, right away. That can be dangerous for his heart. Is he on the monitor?", "Sí, enseguida. Eso puede ser peligroso para el corazón. ¿Está en el monitor?"],
        ["Luis", "Yes, he is. Do I have to take another sample?", "Sí. ¿Tengo que tomar otra muestra?"],
        ["Denise", "Probably. Sometimes the cells break in the tube, and the number looks higher than it really is.", "Probablemente. A veces las células se rompen en el tubo, y el número se ve más alto de lo que es."],
        ["Luis", "Should I label it here at the desk?", "¿La etiqueto aquí, en el escritorio?"],
        ["Denise", "No, never at the desk. You have to label it at the bedside, after you check his band.", "No, nunca en el escritorio. Tienes que etiquetarla junto a la cama, después de revisar su pulsera."],
        ["Luis", "Because tubes get mixed up.", "Porque los tubos se confunden."],
        ["Denise", "Exactly. You call the doctor, and I'll get the tubes.", "Exacto. Tú llama al doctor y yo traigo los tubos."],
        ["Luis", "Thanks. I'm calling him now.", "Gracias. Lo estoy llamando."]
      ],
      expressions: [
        ["Dar un resultado", "I have the results of your scan.", "Tengo el resultado de su tomografía."],
        ["Dar un resultado", "Your appendix is infected, and it has to come out.", "Su apéndice está infectado y hay que sacarlo.", "human"],
        ["Dar un resultado", "The ligament is torn, so the knee isn't stable.", "El ligamento está desgarrado, así que la rodilla no está firme.", "vet"],
        ["Explicar", "You'll be asleep the whole time, and it takes about an hour.", "Va a estar dormido todo el tiempo, y tarda como una hora.", "human"],
        ["Explicar", "For a big dog, surgery is usually the better option.", "Para un perro grande, normalmente es mejor operar.", "vet"],
        ["Dar tiempo", "Take a few minutes and read it.", "Tómese unos minutos y léalo.", "human"],
        ["Dar tiempo", "You don't have to decide today.", "No tiene que decidir hoy."],
        ["Dar tiempo", "Do you have any other questions?", "¿Tiene alguna otra pregunta?"],
        ["Acompañar", "That's completely normal. I'll stay with you until you go in.", "Es completamente normal. Me quedo con usted hasta que entre.", "human"],
        ["Acompañar", "Let's look at the payment plan together.", "Vamos a ver juntos el plan de pagos."],
        ["El laboratorio", "Let me get a pen. Go ahead.", "Déjeme buscar una pluma. Dígame."],
        ["El laboratorio", "I'll tell the doctor right now.", "Se lo digo al doctor ahora mismo."]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "Un resultado, una operación el mismo día y un hombre con miedo.", steps: [
          K.intro("El cuarto del señor Baker, a mediodía.", "El doctor Patel trae el resultado de la tomografía.",
            [["Dr. Patel", "el médico"], ["Grace", "la enfermera"], ["Mr. Baker", "el paciente"], ["Mrs. Baker", "su esposa"]], "Fíjese en que el doctor explica con palabras cortas y luego pregunta si hay dudas."),
          scene("El resultado", 0, 10, "Qué tiene y qué le van a hacer.", "¿Por qué no pueden esperar?", mc("¿Por qué no conviene esperar?", ["Porque el apéndice se puede reventar", "Porque mañana no hay cirujano", "Porque el seguro no lo cubre"], 0, "{If we wait, it could burst, and that's much more serious.}")),
          scene("Las dudas", 11, 22, "La firma, el miedo, el agua y la cuenta.", "¿Tienen que pagar hoy?", mc("¿Tienen que pagar hoy?", ["Sí, antes de la operación", "No, mañana hablan del seguro", "Solo la mitad"], 1, "{You don't have to pay today.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tf("The surgery takes about three hours.", "La operación tarda unas tres horas.", false, "{about an hour}: como una hora. Son tres cortes pequeños."),
            tfl("Mr. Baker will probably go home tomorrow.", "El señor Baker probablemente se irá mañana.", true, "{Most people go home the next day.}"),
            tf("Mr. Baker can drink a little water.", "El señor Baker puede tomar un poco de agua.", false, "{You can't drink anything before surgery.}")
          ]),
          tap("Encuentre la línea", "Toque la línea que responde la pregunta.", [2, 6, 8, 13, 15], [
            ["¿Qué línea dice qué tiene, en palabras sencillas?", 2, "{Your appendix is infected.}"],
            ["¿Qué línea le da tiempo al paciente?", 13, "{Take a few minutes and read it.}"],
            ["¿Qué línea acompaña a alguien con miedo?", 15, "{That's completely normal. I'll stay with you…}"]
          ])
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "Las radiografías de Max, dos opciones y un precio que asusta.", steps: [
          K.intro("Consultorio de la veterinaria, por la tarde.", "La doctora le enseña al señor Hayes las radiografías de Max.",
            [["Dr. Reed", "la veterinaria"], ["Megan", "técnica veterinaria"], ["Mr. Hayes", "el dueño de Max"]], "Fíjese en cómo la doctora habla del dinero: sin rodeos y sin presionar."),
          scene("Las radiografías", 23, 29, "Qué tiene la rodilla de Max.", "¿Se puede curar solo?", mc("¿Se puede curar solo?", ["A veces, en un perro pequeño; Max es grande", "Sí, en una semana", "No, en ningún perro"], 0, "{In a small dog, sometimes. But Max weighs seventy pounds.}")),
          scene("El precio y la decisión", 30, 41, "Cuánto cuesta, qué pasa si no se opera y qué puede hacer Max mientras.", "¿Qué decide el señor Hayes?", mc("¿Qué decide el señor Hayes?", ["Operarlo", "Darle solo medicina", "Pedir otra opinión"], 0, "{He loves to run. I want to do it.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("The bone is broken.", "El hueso está roto.", false, "{Nothing's broken.} Lo desgarrado es el ligamento: {torn}."),
            tf("The price includes the checkups.", "El precio incluye las revisiones.", true, "{That includes the checkups.}"),
            tfl("Max has to stay in his crate all day.", "Max tiene que estar en la jaula todo el día.", false, "{He doesn't have to.} Pero con correa afuera, sí: {he has to be on a leash}.")
          ]),
          items("Hablar de dinero", "", [
            mc("Un dueño se queda callado al oír el precio. Usted dice:", ["{You don't have to decide today. We have a payment plan.}", "{If you love him, you'll pay.}"], 0, "Nunca use el cariño para presionar."),
            mc("Pregunta: {What if I don't do the surgery?} Usted:", ["Le explica con honestidad qué pasaría", "Le dice que tiene que operarlo"], 0, "La doctora explica las dos opciones, sin juzgar.")
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "El laboratorio llama con un potasio peligroso. Luis lo anota, lo repite y avisa.", steps: [
          K.intro("El puesto de enfermería. Suena el teléfono.", "Un resultado crítico es un número tan alto o tan bajo que hay que avisar enseguida. Los valores de esta escena son un ejemplo.",
            [["Karen", "del laboratorio"], ["Luis", "el enfermero del señor Brooks"], ["Denise", "su compañera"]], "Por teléfono no se ven las caras. Escuche cuántas cosas se repiten."),
          scene("La llamada", 42, 49, "El resultado, repetido completo.", "¿Qué le pide Karen a Luis?", mc("¿Qué le pide Karen a Luis?", ["Que repita el nombre y la fecha de nacimiento", "Que tome otra muestra", "Que llame al doctor por ella"], 0, "{Can you read back his name and date of birth, please?}")),
          scene("¿Y ahora qué?", 50, 58, "El monitor, otra muestra y dónde se etiqueta.", "¿Dónde se etiqueta el tubo?", mc("¿Dónde se etiqueta el tubo?", ["En el escritorio, con calma", "Junto a la cama, después de revisar la pulsera", "En el laboratorio"], 1, "{You have to label it at the bedside, after you check his band.}")),
          order("Al recibir un resultado crítico", "Ponga en orden lo que hace Luis.", ["Let me get a pen.", "Six point eight. Is that right?", "David Brooks, April ninth, nineteen forty-eight.", "I'll tell the doctor right now."], "Anotar, repetir el número, repetir la identidad y avisar."),
          items("Escuche y anote", "", [
            ml("His potassium is five point nine.", "Anote el valor.", ["5.9", "9.5", "5.09"], 0, "{five point nine}."),
            ml("Her hemoglobin is seven point two.", "Anote el valor.", ["7.2", "2.7", "72"], 0, "{seven point two}."),
            ml("His blood sugar is forty-one.", "Anote el valor.", ["41", "14", "401"], 0, "{forty-one}: 41. Muy bajo: avise enseguida.")
          ])
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y cómo comprobar que la persona entendió.", steps: [
          K.expr(),
          note("Explicar sin tecnicismos", [
            "Use la palabra corta y luego, si hace falta, la técnica: {You have a clot in your leg. It's called a DVT.} No al revés.",
            "Si un paciente dice {Okay} a todo, no sabe usted si entendió. Más abajo, y en la próxima lección, aprenderá a preguntar para comprobar sin que la persona se sienta examinada.",
            "El consentimiento es de la persona que opera. Si usted es enfermero o asistente y el paciente no entendió, dígalo: {I think he still has questions about the surgery.}"
          ], [
            mc("¿Cuál entiende mejor un paciente?", ["{You have a deep vein thrombosis.}", "{You have a blood clot in your leg.}"], 1, "La palabra corta primero."),
            mc("El paciente va a firmar, pero le dice a usted que no entendió. Usted:", ["Le explica usted la operación", "Avisa a la cirujana que todavía tiene preguntas"], 1, "{I think he still has questions about the surgery.}")
          ])
        ] }
      ]
    },

    grammar: [
      { title: "Hay que, no hace falta, no debe", en: "have to · don't have to · should · must not", what: "Un error aquí puede hacer daño: «no tiene que» y «no debe» son cosas muy distintas.",
        explain: { what: "Cuatro niveles, del obligatorio al prohibido.", steps: [
          table("Los niveles", "", ["", "inglés", "español"], [
            ["obligatorio", "{You have to stay on the leash.}", "Tiene que…"], ["consejo", "{You should rest.}", "Debería, conviene…"], ["mejor no", "{You shouldn't drive.}", "No debería…"], ["no hace falta", "{You don't have to fast.}", "No tiene que… (pero puede)"], ["prohibido", "{You can't eat before surgery.} / {You must not…}", "No puede, no debe…"]
          ], { warn: "{You don't have to take it} = no hace falta que lo tome. Si de verdad no debe tomarlo, diga {You can't take it} o {Don't take it}." }),
          still("Las formas de have to", "Cambia como **have**. En preguntas, con **do**.",
            [["Él tiene que descansar.", "He **has to** rest."], ["No hace falta que ella ayune.", "She **doesn't have to** fast."], ["¿Tengo que firmar?", "**Do I have to** sign?"], ["Tuvo que esperar.", "He **had to** wait."], ["Va a tener que volver.", "He**'ll have to** come back."]],
            { warn: "Después de {should}, {can}, {must}: el verbo solo, sin {to}. {You should rest}, nunca {should to rest}." })
        ] },
        practice: { what: "Un punto que protege al paciente: practíquelo bien.", steps: [
          items("¿Qué quiere decir?", "", [
            mc("{You don't have to stop eating before this test.}", ["Está prohibido comer.", "Puede comer.", "Tiene que comer."], 1, "No hace falta ayunar: puede comer."),
            mc("{You can't eat before this test.}", ["Puede comer.", "No puede comer."], 1, "{can't}: no está permitido."),
            mc("{He shouldn't climb stairs.}", ["Mejor que no suba escaleras", "No hace falta que suba escaleras"], 0, "{shouldn't}: no conviene."),
            mc("{She doesn't have to come back.}", ["No debe volver", "No hace falta que vuelva"], 1, "{doesn't have to}: no es necesario."),
            mc("{You must not get this wet.}", ["No lo moje", "No hace falta mojarlo"], 0, "{must not}: prohibido.")
          ]),
          items("¿Cuál dice usted?", "", [
            mc("El paciente no puede manejar mientras toma la medicina.", ["{You don't have to drive.}", "{You can't drive.}"], 1, "Es una prohibición: {can't}."),
            mc("No hace falta que venga mañana.", ["{You don't have to come tomorrow.}", "{You must not come tomorrow.}"], 0, "No es necesario."),
            mc("Ella tiene que tomarla con comida.", ["{She has to take it with food.}", "{She have to take it with food.}"], 0, "{She has to}."),
            vet(mc("Max no debe saltar.", ["{Max shouldn't jump.}", "{Max shouldn't to jump.}"], 0, "{shouldn't} + verbo, sin {to}.")),
            mc("¿Tengo que quedarme?", ["{Have I to stay?}", "{Do I have to stay?}"], 1, "{Do I have to…?}")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Tiene que descansar (usted).", null, "You have to rest.", ["You need to rest."], ["{You have to} + verbo"], "{You have to rest.}"),
            ty("No tiene que pagar hoy (usted).", null, "You don't have to pay today.", ["You don't need to pay today."], ["{You don't have to…}", "pagar = {pay}"], "{You don't have to pay today.}"),
            ty("No puede comer nada (usted).", null, "You can't eat anything.", ["You cannot eat anything.", "You must not eat anything."], ["{You can't…}", "nada, después de {can't}: {anything}"], "{You can't eat anything.}"),
            ty("Él debería beber más agua.", null, "He should drink more water.", [], ["{He should} + verbo, sin {to}"], "{He should drink more water.}")
          ])
        ] },
        use: { what: "Instrucciones que se entienden.", steps: [
          aloud("Dígalo claramente", "Dígalo en voz alta y compare.", [
            ask("Que no puede comer ni beber nada después de medianoche.", "You can't eat or drink anything after midnight.", "No puede comer ni beber nada después de medianoche."),
            ask("Que no hace falta que ayune para este análisis.", "You don't have to fast for this blood test.", "No hace falta que ayune para este análisis."),
            ask("Que debe caminar un poco todos los días.", "You should walk a little every day.", "Debe caminar un poco todos los días."),
            vet(ask("Que el perro tiene que usar el cono todo el tiempo.", "He has to wear the cone all the time.", "Tiene que usar el cono todo el tiempo.")),
            ask("Que no tiene que decidir ahora.", "You don't have to decide right now.", "No tiene que decidir ahora.")
          ])
        ] }
      },
      { title: "Cómo se hace: is done, will be", en: "It's done with… · You'll be moved to…", what: "Para explicar lo que le van a hacer a alguien, sin decir quién.",
        explain: { what: "La voz pasiva, solo lo que se usa en el hospital.", steps: [
          still("Se hace, lo llevan, le ponen", "El español dice «se hace» o «le van a poner». El inglés usa **be** + el verbo terminado en -ed (o su forma irregular).",
            [["Se hace con tres cortes.", "It**'s done** through three small cuts."], ["Lo van a llevar al quirófano.", "You**'ll be taken** to the operating room."], ["Le van a dar una medicina.", "You**'ll be given** some medicine."], ["La muestra se mandó al laboratorio.", "The sample **was sent** to the lab."], ["El ligamento está desgarrado.", "The ligament **is torn**."]],
            { warn: "Si alguien pregunta {Who is going to do it?}, conteste con la persona: {Dr. Shah is going to do the surgery}." }),
          table("Las formas más útiles", "", ["verbo", "forma", "en una frase"], [
            ["{do}", "{done}", "{The scan is done here.}"], ["{give}", "{given}", "{He was given a sedative.}"], ["{take}", "{taken}", "{She was taken upstairs.}"], ["{send}", "{sent}", "{It was sent to the lab.}"], ["{break}", "{broken}", "{Nothing is broken.}"], ["{move}", "{moved}", "{He'll be moved to room six.}"]
          ])
        ] },
        practice: { what: "Elegir y completar.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Se hace con anestesia.", ["{It makes with anesthesia.}", "{It's done with anesthesia.}"], 1, "«Se hace»: {it's done}."),
            mc("La muestra se mandó ayer.", ["{The sample was sent yesterday.}", "{The sample was send yesterday.}"], 0, "{send} → {sent}."),
            mc("Le van a dar un antibiótico.", ["{You'll be given an antibiotic.}", "{You'll give an antibiotic.}"], 0, "{You'll give} diría que usted lo da."),
            mc("Lo van a pasar a otro cuarto.", ["{He'll be moved to another room.}", "{He'll move another room.}"], 0, "{be moved}: lo mueven.")
          ]),
          gap("Antes de la operación", "Toque la palabra que va en cada hueco.", "You'll be ___ to the second floor at two. The surgery is ___ with anesthesia, so you won't ___ anything. Later, you'll be ___ something for pain, and you'll be ___ to a quiet room.",
            [["taken", "llevado", "{You'll be taken}"], ["done", "hecho", "{It's done with anesthesia}"], ["feel", "sentir", "{you won't feel}"], ["given", "dado", "{you'll be given}"], ["moved", "pasado", "{you'll be moved}"]],
            ["take", "gave"], "Esa palabra no va aquí.", "Lo van a llevar al segundo piso a las dos. La operación se hace con anestesia, así que no va a sentir nada. Después le van a dar algo para el dolor, y lo van a pasar a un cuarto tranquilo.")
        ] },
        use: { what: "Explique una prueba o una operación.", steps: [
          aloud("¿Qué me van a hacer?", "Conteste en voz alta.", [
            sp("Ms. Adams", "How is the test done?", "¿Cómo se hace la prueba?", "It's done with a small needle, and it only takes a few minutes.", "Se hace con una aguja pequeña, y solo tarda unos minutos."),
            sp("Mr. Turner", "Where are they taking me?", "¿Adónde me llevan?", "You're being taken to radiology for your X-ray.", "Lo están llevando a radiología para su radiografía."),
            vet(sp("Mr. Hayes", "Will he be awake?", "¿Va a estar despierto?", "No, he'll be asleep, and he'll be given something for the pain.", "No, va a estar dormido, y le van a dar algo para el dolor."))
          ])
        ] }
      },
      { title: "Comparar", en: "higher than · better · too high", what: "Más alto, mejor, demasiado: para explicar un resultado o ayudar a elegir.",
        explain: { what: "Palabras cortas y largas.", steps: [
          table("Dos maneras", "", ["", "comparar dos", "el máximo"], [
            ["cortas: -er", "{Your sugar is higher than last week.}", "{the highest}"], ["largas: more", "{Surgery is more expensive.}", "{the most expensive}"], ["bueno", "{He's better today.}", "{the best option}"], ["malo", "{The pain is worse at night.}", "{the worst pain}"], ["lejos", "{The bone is farther forward.}", "{the farthest}"]
          ], { warn: "No junte las dos: {more better} y {more higher} no existen." }),
          still("Demasiado, bastante, mucho más", "",
            [["Está demasiado alto.", "It's **too** high."], ["Es mucho más grave.", "It's **much more** serious."], ["No está bastante alto.", "It's **not high enough**."], ["Tan pronto como sea posible.", "**As** soon **as** possible."]],
            { warn: "{too} es siempre un problema: {too much medicine} es una sobredosis. Para «muy» use {very} o {really}." })
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Hoy está mejor.", ["{He's more good today.}", "{He's better today.}"], 1, "{good} → {better}."),
            mc("Su presión es más alta que ayer.", ["{Your blood pressure is higher than yesterday.}", "{Your blood pressure is more high that yesterday.}"], 0, "{higher than}."),
            mc("Esta medicina es más barata.", ["{This medicine is cheaper.}", "{This medicine is more cheap.}"], 0, "{cheap} es corta: {cheaper}."),
            mc("Le dieron demasiada insulina.", ["{He was given very much insulin.}", "{He was given too much insulin.}"], 1, "Demasiada, un problema: {too much}."),
            mc("¿Cuál es la mejor opción?", ["{What's the best option?}", "{What's the better option of all?}"], 0, "{the best}: la mejor de todas.")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Su azúcar está demasiado alta (de usted).", null, "Your blood sugar is too high.", ["Your sugar is too high."], ["{too} + {high}", "su = {your}"], "{Your blood sugar is too high.}"),
            ty("El dolor es peor de noche.", null, "The pain is worse at night.", [], ["{bad} → {worse}"], "{The pain is worse at night.}"),
            ty("La cirugía es más cara.", null, "Surgery is more expensive.", ["The surgery is more expensive."], ["{expensive} es larga: {more…}"], "{Surgery is more expensive.}")
          ])
        ] },
        use: { what: "Compare dos opciones.", steps: [
          vet(aloud("Dos opciones para Max", "Explíquelas al dueño en voz alta y compare.", [
            ask("Diga que la operación es más cara, pero que él podrá correr.", "Surgery is more expensive, but he'll be able to run again.", "La operación es más cara, pero va a poder correr otra vez."),
            ask("Diga que el reposo es más barato, pero tarda más.", "Rest is cheaper, but it takes longer.", "El reposo es más barato, pero tarda más."),
            ask("Diga que usted decide (él) y que no hay prisa.", "It's up to you. There's no rush.", "Usted decide. No hay prisa.")
          ])),
          human(aloud("Dos medicinas", "Explíqueselas a un paciente en voz alta y compare.", [
            ask("Diga que esta es más fuerte, pero da más sueño.", "This one is stronger, but it makes you sleepier.", "Esta es más fuerte, pero da más sueño."),
            ask("Diga que la genérica es más barata y funciona igual de bien.", "The generic is cheaper, and it works just as well.", "La genérica es más barata y funciona igual de bien."),
            ask("Diga que su presión está mejor que ayer.", "Your blood pressure is better than yesterday.", "Su presión está mejor que ayer.")
          ])),
          write("Un mensaje corto", "Escriba en inglés un mensaje de tres frases para el equipo: el azúcar de la señora Adams está más alta que ayer; es 310; usted ya llamó al doctor.",
            "Ms. Adams's blood sugar is higher than yesterday. It's 310. I already called the doctor.", "El azúcar de la señora Adams está más alta que ayer. Es 310. Ya llamé al doctor.",
            ["Usé higher than.", "Escribí el número.", "Dije lo que ya hice."])
        ] }
      },
      team({ title: "Contar lo que dijo otro", en: "She says that… · The lab called to say…", what: "Pasar un mensaje sin cambiarlo.",
        explain: { what: "Decir quién dijo qué, y a qué hora.", steps: [
          still("Pasar el mensaje", "Diga quién, qué y cuándo. Con **says** puede repetir casi lo mismo que oyó. Con una petición, **wants us to** o **asked me to**.",
            [["La doctora dice que puede comer.", "The doctor **says** he can eat."], ["Llamaron del laboratorio.", "The lab **called** at ten forty."], ["El doctor quiere que lo revisemos.", "The doctor **wants us to** check on him."], ["La esposa me pidió que le explicara.", "His wife **asked me to** explain it."]],
            { warn: "{say} y {tell}: {She said that…} pero {She told me that…}. {tell} lleva siempre a quién." }),
          table("say o tell", "", ["{say} (sin persona)", "{tell} (con persona)"], [
            ["{He says it hurts.}", "{He told me it hurts.}"], ["{What did she say?}", "{What did she tell you?}"], ["", "{Tell her to wait, please.}"]
          ])
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Say o tell?", "", [
            mc("Me dijo que le duele.", ["{He told me it hurts.}", "{He said me it hurts.}"], 0, "Con persona: {told me}."),
            mc("¿Qué dijo el doctor?", ["{What did the doctor say?}", "{What did the doctor tell?}"], 0, "Sin persona: {say}."),
            mc("Dile que espere.", ["{Tell him to wait.}", "{Say him to wait.}"], 0, "{Tell him to…}"),
            mc("La doctora quiere que lo cambiemos de cuarto.", ["{The doctor wants that we move him.}", "{The doctor wants us to move him.}"], 1, "{wants us to} + verbo.")
          ]),
          items("Escriba el mensaje", "Escríbalo en inglés.", [
            ty("Llamaron del laboratorio.", null, "The lab called.", [], ["{The lab…}", "{call} → {called}"], "{The lab called.}"),
            ty("El doctor dice que ella puede comer.", null, "The doctor says she can eat.", ["The doctor says that she can eat."], ["{The doctor says…}"], "{The doctor says she can eat.}")
          ])
        ] },
        use: { what: "Pase el mensaje.", steps: [
          aloud("A su compañera", "Lea la situación y pase el mensaje en voz alta.", [
            ask("El laboratorio llamó a las tres: el azúcar de la señora Adams es cuarenta y ocho.", "The lab called at three. Ms. Adams's blood sugar is forty-eight.", "Llamaron del laboratorio a las tres. El azúcar de la señora Adams es de cuarenta y ocho."),
            ask("El doctor quiere que le tomemos la presión cada quince minutos.", "The doctor wants us to check his blood pressure every fifteen minutes. One, five.", "El doctor quiere que le tomemos la presión cada quince minutos. Uno, cinco."),
            ask("La hija preguntó si puede quedarse esta noche.", "His daughter asked if she can stay tonight.", "Su hija preguntó si se puede quedar esta noche.")
          ])
        ] }
      }),
      { title: "Pronunciación: -ed y th", en: "-ed / th", what: "El pasado que casi no se oye, y un sonido que no existe en gran parte del español.",
        explain: { what: "Tres finales y una lengua entre los dientes.", steps: [
          table("Los tres sonidos de -ed", "Casi nunca se dice «ed». Solo después de t o d.", ["suena", "ejemplos", "cómo"], [
            ["t", "{stopped, helped, checked}", "stopt, jelpt, chekt"], ["d", "{called, swelled, changed}", "cold, sueld, chéinchd"], ["id", "{started, needed, vomited}", "STÁR-tid, NÍ-did"]
          ], { warn: "{infected} termina en id: in-FÉK-tid. Pero {stopped} es una sola sílaba: stopt, no «stóped»." }),
          still("El sonido th", "Saque un poquito la lengua entre los dientes y sople. En casi toda América Latina se dice s; en inglés {thank} y {sank} son palabras distintas.",
            [["gracias", "**th**ank you"], ["garganta", "**th**roat"], ["boca", "mou**th**"], ["respirar (con voz)", "brea**th**e"]])
        ] },
        practice: { what: "Oír la diferencia.", steps: [
          pairs("¿Cuál oyó?", "Escuche y toque la palabra. Cada vez suena una de las dos.", [["mouth", "mouse", "boca", "ratón"], ["thick", "sick", "grueso", "enfermo"], ["thumb", "some", "pulgar", "algo de"], ["three", "tree", "tres", "árbol"], ["death", "deaf", "muerte", "sordo"], ["call", "called", "llamar", "llamó"], ["help", "helped", "ayudar", "ayudó"], ["breath", "breathe", "respiración", "respirar"]]),
          items("¿Hoy o ayer?", "Escuche si la frase es en pasado.", [
            ml("They helped him sit up.", "¿Cuándo?", ["Todos los días", "Ya pasó"], 1, "{helped} (jelpt): ayudaron."),
            ml("I call her every night.", "¿Cuándo?", ["Todas las noches", "Ya pasó"], 0, "{call}, sin d.")
          ])
        ] },
        use: { what: "Repita y grabe.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare su voz con el modelo.", [
            ["I **checked** her blood sugar and **called** the doctor.", "Le revisé el azúcar y llamé al doctor.", "{checked} (chekt), {called} (cold): una sílaba cada una."],
            ["**Three** patients have sore **throats**.", "Tres pacientes tienen dolor de garganta.", "La lengua entre los dientes en {three} y {throats}."],
            ["Take a deep **breath**. **Breathe** out.", "Respire hondo. Exhale.", "{breath} con e corta y soplo; {breathe} con i larga y voz."]
          ])
        ] }
      }
    ],

    talk: {
      what: "Conversaciones en las que manda usted. Conteste preguntas difíciles, compare opciones y tome un resultado por teléfono.",
      units: [
        human({ id: "interview-human", title: "Antes de una operación", what: "Compruebe qué entendió la paciente y qué le preocupa. Las respuestas cambian cada vez.", steps: [
          interview("La noche antes", { setting: "Cuarto del hospital, a las nueve de la noche. A la paciente la operan mañana.", patient: "Ms. Adams", chartTitle: "Antes de la operación",
            intro: "Haga cada pregunta en inglés, en voz alta. Luego escuche la respuesta y anótela.",
            goals: [
              ["qué le explicó la cirujana, en sus propias palabras.", ["Can you tell me, in your own words, what the surgeon said?"], "Qué entendió", ["Le van a quitar un bulto", "Le van a arreglar la rodilla", "No entendió bien"],
                [["They're taking out a lump in my breast.", "Me van a quitar un bulto del pecho.", 0], ["They're fixing my knee.", "Me van a arreglar la rodilla.", 1], ["Honestly? I didn't follow half of it.", "¿La verdad? No entendí ni la mitad.", 2]], "{I didn't follow}: no entendí. Avise a la cirujana antes de que firme."],
              ["qué le preocupa.", ["What worries you the most?", "Is anything worrying you?"], "Le preocupa", ["El dolor", "No despertar", "El costo", "Quién cuida a sus hijos"],
                [["How much it's going to hurt.", "Cuánto me va a doler.", 0], ["That I won't wake up.", "Que no voy a despertar.", 1], ["The bill.", "La cuenta.", 2], ["Who's going to watch my kids.", "Quién va a cuidar a mis hijos.", 3]]],
              ["cuándo comió por última vez.", ["When did you last eat?"], "Última comida", ["A las 6 p. m.", "A las 8:30 p. m.", "Nada desde el mediodía"],
                [["I had dinner at six.", "Cené a las seis.", 0], ["Eight thirty. A few crackers.", "A las ocho y media. Unas galletas.", 1], ["Nothing since lunch.", "Nada desde el almuerzo.", 2]]],
              ["si tiene dientes postizos o lentes de contacto.", ["Do you have any false teeth or contact lenses?"], "Dientes / lentes", ["Lentes de contacto", "Dentadura", "Ninguno"],
                [["I wear contacts.", "Uso lentes de contacto.", 0], ["My top teeth come out.", "Los de arriba me los quito.", 1], ["Neither.", "Ninguno de los dos.", 2]], "{contacts}: lentes de contacto. {Neither}: ni lo uno ni lo otro."],
              ["quién la va a llevar a casa.", ["Who's going to drive you home?"], "Regreso a casa", ["Su hermana", "No tiene a nadie", "Un amigo"],
                [["My sister's coming.", "Viene mi hermana.", 0], ["I was going to take the bus.", "Iba a tomar el autobús.", 1], ["A friend from work.", "Un amigo del trabajo.", 2]], "Después de la anestesia no puede irse sola: {You can't go home alone.}"]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "Ayudar al dueño a decidir", what: "La gata necesita quitarse unos dientes. Averigüe qué le importa a su dueña.", steps: [
          interview("Conversación sobre el tratamiento", { setting: "Consultorio de la veterinaria. La gata Nala tiene los dientes muy mal.", patient: "Ms. Green", chartTitle: "Notas para la doctora",
            intro: "Haga cada pregunta en voz alta. Escuche a la dueña y tome notas.",
            goals: [
              ["si tiene preguntas sobre el resultado.", ["Do you have any questions about the results?"], "Dudas", ["Si es grave", "Si le duele", "Ninguna"],
                [["Is it really that serious?", "¿De veras es tan grave?", 0], ["Is she in pain right now?", "¿Le duele ahora?", 1], ["No, it's pretty clear.", "No, está bastante claro.", 2]]],
              ["qué le preocupa más.", ["What worries you the most?"], "Le preocupa", ["La anestesia", "El costo", "Que deje de comer"],
                [["The anesthesia. She's fifteen.", "La anestesia. Tiene quince años.", 0], ["Honestly, the cost.", "La verdad, el costo.", 1], ["That she won't eat afterwards.", "Que no coma después.", 2]]],
              ["si quiere ver el plan de pagos.", ["Would you like to see the payment plan?"], "Pago", ["Sí, plan de pagos", "Paga completo", "Necesita pensarlo"],
                [["Yes, please. That would help.", "Sí, por favor. Me ayudaría.", 0], ["No, I'll pay for it all.", "No, lo pago todo.", 1], ["Let me think about it.", "Déjeme pensarlo.", 2]]],
              ["qué come la gata ahora.", ["What does she eat now?", "What is she eating?"], "Comida", ["Solo comida blanda", "Croquetas", "Casi nada"],
                [["Only soft food.", "Solo comida blanda.", 0], ["Dry food, but she drops it.", "Croquetas, pero se le caen.", 1], ["Hardly anything.", "Casi nada.", 2]]],
              ["cuándo la puede traer.", ["When can you bring her in?"], "Fecha", ["El martes", "El jueves", "Esta semana no puede"],
                [["Tuesday works for me.", "El martes me queda bien.", 0], ["Is Thursday okay?", "¿Puede ser el jueves?", 1], ["Not this week. I'm working doubles.", "Esta semana no. Trabajo doble turno.", 2]], "{Tuesday works for me}: el martes me queda bien. ¡Ojo con {Tuesday} (TIÚS-dei) y {Thursday} (THÉRS-dei)!"]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "Preguntas sobre resultados, dinero y miedo. Escuche, responda en voz alta y compare.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta. Luego vea y oiga una buena respuesta.", [
            human(sp("Ms. Adams", "Is it cancer?", "¿Es cáncer?", "I don't have that answer. I'll ask the doctor to come and talk to you.", "Yo no tengo esa respuesta. Voy a pedirle al doctor que venga a hablar con usted.")),
            human(sp("Mrs. Baker", "Is he out of surgery yet?", "¿Ya salió de la operación?", "Not yet. The surgeon will come and talk to you as soon as it's over.", "Todavía no. La cirujana vendrá a hablar con usted en cuanto termine.")),
            human(sp("Mr. Baker", "Do I have to do this?", "¿Tengo que hacer esto?", "It's your decision. Would you like to talk to the doctor again?", "Es su decisión. ¿Quiere hablar otra vez con el doctor?")),
            vet(sp("Mr. Hayes", "What would you do if he were your dog?", "¿Qué haría usted si fuera su perro?", "It's a hard decision. Both options are okay. Let's go over them again.", "Es una decisión difícil. Las dos opciones están bien. Vamos a repasarlas.")),
            vet(sp("Ms. Green", "Why is it so expensive?", "¿Por qué es tan caro?", "I know it's a lot. The price includes the anesthesia, the tests and the medicine.", "Sé que es mucho. El precio incluye la anestesia, los análisis y la medicina.")),
            sp("Susan", "My test was negative. Is that bad?", "Mi prueba salió negativa. ¿Es malo?", "No, it's good news. It means they didn't find an infection.", "No, es una buena noticia. Quiere decir que no encontraron ninguna infección."),
            sp("Mr. Brooks", "I can't afford this medicine.", "No puedo pagar esta medicina.", "Thank you for telling me. Let me find out what help is available.", "Gracias por decírmelo. Déjeme averiguar qué ayuda hay."),
            sp("Denise", "Did you label those tubes?", "¿Etiquetaste esos tubos?", "Yes, at the bedside, after I checked her band.", "Sí, junto a la cama, después de revisar su pulsera.")
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Usted pasa cada línea al otro idioma.", steps: [
          human(interpret("El resultado de Rosa", "Hable en primera persona. Un resultado importante, en la vida real, siempre con un intérprete calificado.", [
            ["Dr. Patel", "Your arm isn't broken. That's good news.", "Su brazo no está roto. Es una buena noticia.", "es"],
            ["Rosa", "Thank God. So why does it hurt so much?", "Gracias a Dios. ¿Entonces por qué me duele tanto?", "en"],
            ["Dr. Patel", "You have a bad sprain. You should rest it for a week.", "Tiene un esguince fuerte. Debe descansarlo una semana.", "es"],
            ["Rosa", "I clean houses. Do I have to stop working?", "Limpio casas. ¿Tengo que dejar de trabajar?", "en"],
            ["Dr. Patel", "You shouldn't lift anything heavy. I can write a letter for your boss.", "No debe levantar nada pesado. Le puedo hacer una carta para su jefe.", "es"],
            ["Rosa", "Yes, please. That would help a lot.", "Sí, por favor. Me ayudaría mucho.", "en"]
          ])),
          vet(interpret("El resultado de la perra de Rosa", "Hable en primera persona, como si usted fuera quien habla.", [
            ["Dr. Reed", "Her blood tests show an infection.", "Sus análisis de sangre muestran una infección.", "es"],
            ["Rosa", "Is it serious?", "¿Es grave?", "en"],
            ["Dr. Reed", "It can be, but we caught it early.", "Puede serlo, pero la encontramos a tiempo.", "es"],
            ["Rosa", "Does she have to stay here tonight?", "¿Tiene que quedarse aquí esta noche?", "en"],
            ["Dr. Reed", "She doesn't have to, but it would be safer.", "No es obligatorio, pero sería más seguro.", "es"],
            ["Rosa", "How much does one night cost?", "¿Cuánto cuesta una noche?", "en"],
            ["Dr. Reed", "Megan will give you an estimate before you decide.", "Megan le va a dar un presupuesto antes de que decida.", "es"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted lleva la conversación. Elija qué decir, dígalo en inglés y luego oiga un modelo.", steps: [
          human(role("El hijo pregunta por su papá", "El señor Turner se cayó de una escalera. Su hijo Kevin espera noticias. Usted ya tiene permiso del paciente para contarle.", "Kevin", {
            start: ["Hi, I'm Kevin Turner. Is my dad okay?", "Hola, soy Kevin Turner. ¿Está bien mi papá?", ["Preséntese y diga que su papá está despierto y hablando.", "Hi, Kevin. I'm Ana, his nurse. He's awake, and he's talking.", "awake"]],
            awake: ["Oh, thank God. Did he break anything?", "Ay, gracias a Dios. ¿Se rompió algo?", ["Diga que tiene la pierna rota y dos costillas.", "Yes. His leg is broken, and two ribs.", "broken"]],
            broken: ["Two ribs? Is that serious?", "¿Dos costillas? ¿Es grave?", ["Diga que duele mucho, pero que las costillas sanan solas.", "It hurts a lot, but ribs usually heal on their own.", "leg"], ["Diga que el doctor le puede explicar más.", "The doctor can tell you more about that.", "leg"]],
            leg: ["And his leg?", "¿Y la pierna?", ["Diga que lo tienen que operar mañana.", "He has to have surgery tomorrow.", "surgery"]],
            surgery: ["Tomorrow? Can I see him now?", "¿Mañana? ¿Lo puedo ver ahora?", ["Diga que sí, pero solo unos minutos: tiene que descansar.", "Yes, but only for a few minutes. He should rest.", "visit"]],
            visit: ["Do I have to wear a mask or something?", "¿Me tengo que poner cubrebocas o algo?", ["Diga que no hace falta, pero que se lave las manos.", "You don't have to, but please wash your hands.", "end"]],
            end: ["Okay. Thanks for explaining everything.", "Está bien. Gracias por explicarme todo."]
          })),
          vet(role("El presupuesto", "La veterinaria ya explicó el tratamiento de Rocky: más pruebas para unos ganglios inflamados. El señor Cooper tiene dudas.", "Mr. Cooper", {
            start: ["So, she wants more tests. How much is all this?", "Entonces quiere más pruebas. ¿Cuánto es todo esto?", ["Diga que aquí está el presupuesto: entre trescientos y cuatrocientos dólares.", "Here's the estimate. It's between three and four hundred dollars.", "price"]],
            price: ["Does he really have to do them today?", "¿De veras hay que hacerlas hoy?", ["Diga que no es obligatorio, pero que la doctora no quisiera esperar mucho.", "He doesn't have to, but the vet doesn't want to wait too long.", "why"]],
            why: ["What are they looking for?", "¿Qué están buscando?", ["Diga que quieren saber por qué están hinchados los ganglios.", "They want to find out why his lymph nodes are swollen.", "serious"], ["Diga que la doctora se lo puede explicar mejor.", "Dr. Reed can explain that better than I can. I'll get her.", "serious"]],
            serious: ["Is it serious?", "¿Es grave?", ["Diga que todavía no lo saben, y que por eso hacen las pruebas.", "We don't know yet. That's why we want to do the tests.", "pay"]],
            pay: ["Okay, do them. But I get paid on Friday.", "Está bien, háganlas. Pero me pagan el viernes.", ["Diga que no tiene que pagar todo hoy; hay un plan de pagos.", "You don't have to pay it all today. We have a payment plan.", "end"]],
            end: ["Thank you. He's all I've got, you know.", "Gracias. Él es todo lo que tengo, ¿sabe?"]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: llama el laboratorio", what: "Tome un resultado crítico por teléfono. Repita todo: el nombre, la fecha, el número y la hora.", steps: [
          role("Un resultado crítico", "Suena el teléfono. Usted es la enfermera o el enfermero de la señora Adams, nacida el 3 de mayo de 1958. Los valores son un ejemplo.", "Karen", {
            start: ["Hi, this is Karen from the lab. Are you Ms. Adams's nurse?", "Hola, soy Karen, del laboratorio. ¿Usted es la enfermera de la señora Adams?", ["Diga que sí, su nombre, y que va a buscar una pluma.", "Yes, this is Ana. Let me get a pen. Okay, go ahead.", "number"]],
            number: ["Her blood sugar is forty-one.", "Su azúcar es de cuarenta y uno.", ["Repita el número cifra por cifra.", "Forty-one. Four, one. Is that right?", "name"], ["Pida que lo repita.", "Sorry, could you repeat that?", "again"]],
            again: ["Forty-one. Four, one.", "Cuarenta y uno. Cuatro, uno.", ["Repítalo.", "Forty-one. Four, one.", "name"]],
            name: ["Correct. Can you read back her name and date of birth?", "Correcto. ¿Me repite su nombre y su fecha de nacimiento?", ["Dígalos.", "Nancy Adams, May third, nineteen fifty-eight.", "time"]],
            time: ["Thank you. I have two fifteen.", "Gracias. Tengo las dos y quince.", ["Confirme la hora y diga que avisa al doctor ahora mismo.", "Two fifteen. One, five. I'll check on her and call the doctor right now.", "end"]],
            end: ["Great. Thanks, Ana.", "Muy bien. Gracias, Ana."]
          })
        ] })
      ]
    }
  });
})(window.Kit);
