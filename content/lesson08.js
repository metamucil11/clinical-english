/* Lesson 8 · Difficult conversations / Conversaciones difíciles.
   Hospital: a doctor tells a woman her husband has died, and a nurse stays with her. Clinic: saying goodbye to a sick dog.
   Team: Denise supports Luis after a loss. All sentences were written for this course.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, write, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 8, track: "core",
    titleEn: "Difficult conversations", titleEs: "Conversaciones difíciles",
    subtitle: { both: "Acompañar a alguien en el peor día, disculparse, escuchar a quien está enojado y cuidar a un compañero.",
      human: "Acompañar a una familia en el peor día, disculparse, escuchar a quien está enojado y cuidar a un compañero.",
      vet: "Acompañar a un dueño en la despedida, disculparse, escuchar a quien está enojado y cuidar a un compañero." },
    goal: { both: "Al terminar podrá hablar con suavidad, acompañar a alguien que perdió a un ser querido, responder a una persona enojada, preguntar con tacto y apoyar a un compañero.",
      human: "Al terminar podrá hablar con suavidad, acompañar a una familia después de una pérdida, responder a una persona enojada, preguntar con tacto y apoyar a un compañero.",
      vet: "Al terminar podrá hablar con suavidad, acompañar a un dueño en la despedida de su animal, responder a una persona enojada, preguntar con tacto y apoyar a un compañero." },
    goals: [
      ["Puedo suavizar lo que digo con would, could y might.", "I can soften what I say."],
      ["Puedo acompañar a una familia después de una muerte.", "I can be with a family after a death.", "human"],
      ["Puedo acompañar a un dueño durante la eutanasia.", "I can be with an owner during euthanasia.", "vet"],
      ["Puedo preguntar con tacto: Do you know where…?", "I can ask gently, with indirect questions."],
      ["Puedo escuchar a una persona enojada sin discutir.", "I can listen to someone who is angry."],
      ["Puedo pedir perdón de verdad.", "I can apologize."],
      ["Puedo apoyar a un compañero y pedir apoyo.", "I can support a co-worker and ask for support.", "team"]
    ],

    words: [
      { title: "Malas noticias", decks: [
        { title: "Decirlo con claridad", words: [
          w("I'm afraid I have bad news.", "Me temo que tengo malas noticias.", "p", "", { note: "Aquí {I'm afraid} no es «tengo miedo»: es la manera suave de anunciar algo malo." }),
          w("I'm so sorry.", "Lo siento muchísimo.", "p", "áim sóu SÓ-ri", { note: "Cuando no sepa qué decir, esto basta. {Sorry} sirve para disculparse y también para acompañar." }),
          w("I'm sorry for your loss.", "Mi más sentido pésame.", "p", "áim SÓ-ri for iur LOS"),
          w("He died this morning.", "Murió esta mañana.", "p", "ji dáid dis MÓR-ning", { note: "Al dar la noticia se usa {died}, la palabra clara. Con {passed away} o {we lost him}, una persona en shock puede no entender." }),
          w("to pass away", "fallecer", "v", "tu pas a-UÉI", { note: "Suave y muy común al hablar después con la familia: {when your husband passed away}." }),
          w("We did everything we could.", "Hicimos todo lo posible.", "p", ""),
          w("He wasn't in pain.", "No sufrió.", "p", ""),
          w("cancer that has spread", "un cáncer que se ha extendido", "n", ""),
          w("There's nothing more we can do to cure it.", "Ya no hay nada que lo pueda curar.", "p", ""),
          w("to keep him comfortable", "que esté cómodo, sin dolor", "v", "tu kip jim KÁMF-ter-bel")
        ] },
        { title: "Acompañar en una pérdida", words: [
          w("Would you like some time alone?", "¿Quiere estar un rato a solas?", "p", ""),
          w("Take all the time you need.", "Tómese todo el tiempo que necesite.", "p", ""),
          w("You don't have to do anything right now.", "Ahora no tiene que hacer nada.", "p", ""),
          w("Is there someone I can call for you?", "¿Hay alguien a quien pueda llamar?", "p", ""),
          w("chaplain", "el capellán", "n", "CHÁ-plen"),
          w("tissues", "los pañuelos de papel", "n", "TÍ-shus"),
          w("peaceful", "en paz, tranquilo", "a", "PÍS-ful"),
          w("to grieve", "estar de luto, vivir el duelo", "v", "tu griv"),
          w("funeral home", "la funeraria", "n", "FIÚ-ne-ral jóum"),
          w("belongings", "las pertenencias", "n", "bi-LÓN-guings")
        ] }
      ] },
      { title: "Escuchar", decks: [
        { title: "Con alguien enojado", words: [
          w("I can see you're upset.", "Veo que está molesto.", "p", "", { note: "{upset} puede ser molesto, triste o alterado. Es una palabra segura cuando no sabe cuál de las tres." }),
          w("I hear you.", "Lo entiendo. Lo escucho.", "p", "ái JÍER iu"),
          w("That sounds really frustrating.", "Debe de ser muy frustrante.", "p", ""),
          w("You're right. I'm sorry.", "Tiene razón. Perdón.", "p", "iur RÁIT. áim SÓ-ri"),
          w("Let me see what I can do.", "Déjeme ver qué puedo hacer.", "p", ""),
          w("I made a mistake.", "Me equivoqué.", "p", "ái méid a mis-TÉIK"),
          w("complaint", "la queja", "n", "com-PLÉINT"),
          w("I need to stop you there.", "Necesito detenerlo ahí.", "p", "", { note: "Para poner un límite, con calma: {I want to help you, but I can't do that if you're yelling.}" })
        ] },
        { title: "Lo que ayuda decir", words: [
          w("I can't imagine how hard this is.", "No me imagino lo duro que es esto.", "p", ""),
          w("Tell me about him.", "Cuénteme de él.", "p", ""),
          w("I'll stay with you.", "Me quedo con usted.", "p", "áil stéi UÍTH iu"),
          w("I wish I had better news.", "Ojalá tuviera mejores noticias.", "p", ""),
          w("It's okay to cry.", "Está bien llorar.", "p", "its óu-KÉI tu CRÁI"),
          w("I don't know, but I'll find out.", "No lo sé, pero lo voy a averiguar.", "p", "")
        ] }
      ] },
      vet({ title: "Despedirse de un animal", decks: [
        { title: "La despedida", words: [
          w("to put him to sleep", "dormirlo (la eutanasia)", "v", "tu put jim tu SLIP", { note: "La familia lo dirá así. Usted diga al principio la palabra {euthanasia}, para que no haya dudas; sobre todo si hay niños." }),
          w("euthanasia", "la eutanasia", "n", "iu-tha-NÉI-sha"),
          w("It's time.", "Ya es hora.", "p", "its TÁIM"),
          w("good days and bad days", "días buenos y días malos", "n", ""),
          w("ashes", "las cenizas", "n", "Á-shes"),
          w("paw print", "la huella de la pata", "n", "PO print"),
          w("cremation", "la cremación", "n", "cri-MÉI-shen"),
          w("He's not suffering anymore.", "Ya no sufre.", "p", "")
        ] }
      ] }),
      team({ title: "Cuidarnos entre compañeros", decks: [
        { title: "Apoyar a un compañero", words: [
          w("Are you okay?", "¿Estás bien?", "p", "ar iu óu-KÉI"),
          w("Do you want to talk about it?", "¿Quieres hablar de eso?", "p", ""),
          w("You didn't miss anything.", "No se te pasó nada.", "p", ""),
          w("It's not your fault.", "No es tu culpa.", "p", ""),
          w("Take a break. I'll cover for you.", "Tómate un descanso. Yo te cubro.", "p", ""),
          w("to get some air", "salir a tomar aire", "v", "tu guet sam ÉR"),
          w("Thanks for having my back.", "Gracias por apoyarme.", "p", "", { note: "{to have someone's back}: apoyar a alguien, cuidarle la espalda." }),
          w("I'm here if you need me.", "Aquí estoy si me necesitas.", "p", ""),
          w("debrief", "la reunión para hablar de lo que pasó", "n", "di-BRIF")
        ] }
      ] })
    ],

    vocabulary: {
      what: "Palabras para los momentos difíciles. Aquí importan menos las palabras perfectas que el tono y la calma.",
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        match("Para acompañar", "Toque una frase y luego su significado.", [["I'll stay with you.", "Me quedo con usted."], ["Take all the time you need.", "Tómese todo el tiempo que necesite."], ["It's okay to cry.", "Está bien llorar."], ["Tell me about him.", "Cuénteme de él."], ["I hear you.", "Lo entiendo. Lo escucho."]]),
        items("¿Ayuda o no ayuda?", "La señora Johnson acaba de perder a su esposo. ¿Cuál le ayuda más?", [
          mc("Está llorando y no dice nada.", ["{At least he had a long life.}", "{I'm so sorry.}"], 1, "Las frases que empiezan con {At least…} (al menos…) duelen, aunque la intención sea buena."),
          mc("Dice que no puede creerlo.", ["{I know exactly how you feel.}", "{I can't imagine how hard this is.}"], 1, "Nadie sabe exactamente cómo se siente otra persona."),
          mc("Está sola en el cuarto.", ["{Would you like me to stay with you?}", "{You need to be strong.}"], 0, "Ofrezca compañía, no consejos."),
          mc("Mira una foto de su esposo.", ["{He's in a better place.}", "{Tell me about him.}"], 1, "No todos comparten la misma fe. Preguntar por él siempre ayuda.")
        ]),
        items("Escuche", "Escuche y elija lo que oyó.", [
          ml("I'm afraid the results aren't good.", "¿Qué dice?", ["Tiene miedo de los resultados.", "Los resultados no son buenos."], 1, "{I'm afraid…} anuncia una mala noticia."),
          human(ml("She passed away last night.", "¿Qué pasó?", ["Falleció.", "Se desmayó.", "Se fue de alta."], 0, "{passed away}: falleció. {passed out}: se desmayó.")),
          vet(ml("We had to put her to sleep.", "¿Qué pasó con su gata?", ["Le hicieron la eutanasia.", "Le dieron un sedante para una operación.", "Se quedó dormida."], 0, "{to put to sleep}: dormir a un animal para que no sufra. Diga {I'm so sorry}.")),
          team(ml("Go home. I'll cover for you.", "¿Qué ofrece su compañera?", ["Hacer su trabajo un rato", "Taparla con una cobija"], 0, "{to cover for someone}: cubrir a un compañero."))
        ]),
        items("La que sobra", "", [
          odd(["I'm so sorry.", "I'll stay with you.", "Tell me about him.", "At least he was old."], 3, "Tres acompañan; {At least…} le quita importancia al dolor."),
          vet(odd(["ashes", "paw print", "cremation", "leash"], 3, "Tres son de la despedida; {leash} es la correa."))
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-tissues", mc("¿Qué es esto?", ["{belongings}", "{tissues}", "{chaplain}"], 1, "{tissues}: los pañuelos de papel.")),
          withPic("w-chaplain", mc("¿Qué es esto?", ["{chaplain}", "{funeral home}", "{complaint}"], 0, "{chaplain}: el capellán.")),
          withPic("w-belongings", mc("¿Qué es esto?", ["{tissues}", "{to grieve}", "{belongings}"], 2, "{belongings}: las pertenencias.")),
          withPic("w-cry", mc("¿Qué es esto?", ["{It's okay to cry.}", "{I made a mistake.}", "{I need to stop you there.}"], 0, "{It's okay to cry.}: está bien llorar.")),
          withPic("w-stopthere", mc("¿Qué es esto?", ["{I hear you.}", "{I need to stop you there.}", "{Tell me about him.}"], 1, "{I need to stop you there.}: necesito detenerlo ahí.")),
          vet(withPic("w-pawprint", mc("¿Qué es esto?", ["{ashes}", "{It's time.}", "{paw print}"], 2, "{paw print}: la huella de la pata."))),
          vet(withPic("w-gooddays", mc("¿Qué es esto?", ["{good days and bad days}", "{cremation}", "{ashes}"], 0, "{good days and bad days}: días buenos y días malos."))),
          team(withPic("w-getair", mc("¿Qué es esto?", ["{debrief}", "{to get some air}", "{It's not your fault.}"], 1, "{to get some air}: salir a tomar aire."))),
          team(withPic("w-debrief", mc("¿Qué es esto?", ["{debrief}", "{to get some air}", "{Are you okay?}"], 0, "{debrief}: la reunión para hablar de lo que pasó.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted, despacio y en voz baja.", steps: [
        aloud("Con suavidad", "Dígalo en voz alta, despacio. Luego toque el botón para ver y oír una buena manera de decirlo.", [
          ask("Diga que lo siente muchísimo.", "I'm so sorry.", "Lo siento muchísimo."),
          ask("Diga que se queda con ella.", "I'll stay with you.", "Me quedo con usted."),
          ask("Pregunte si hay alguien a quien pueda llamar.", "Is there someone I can call for you?", "¿Hay alguien a quien pueda llamar?"),
          human(ask("Pregunte si quiere estar un rato a solas con él.", "Would you like some time alone with him?", "¿Quiere estar un rato a solas con él?")),
          vet(ask("Diga que puede abrazarlo todo el tiempo.", "You can hold him the whole time.", "Lo puede abrazar todo el tiempo.")),
          ask("Diga que ve que está molesto y que quiere ayudar.", "I can see you're upset. I want to help.", "Veo que está molesto. Quiero ayudar."),
          ask("Diga que se equivocó y pida perdón.", "I made a mistake. I'm sorry.", "Me equivoqué. Perdón."),
          team(ask("Pregunte a un compañero si quiere hablar.", "Do you want to talk about it?", "¿Quieres hablar de eso?")),
          team(ask("Dígale que descanse, que usted lo cubre.", "Take a break. I'll cover for you.", "Tómate un descanso. Yo te cubro."))
        ])
      ] }
    },

    encounter: {
      what: { both: "La señora Johnson recibe la peor noticia; el señor Cooper se despide de Rocky; y Denise busca a Luis después de un día muy duro. Vaya despacio. Puede parar cuando quiera.",
        human: "La señora Johnson recibe la peor noticia, y Denise busca a Luis después de un día muy duro. Vaya despacio. Puede parar cuando quiera.",
        vet: "El señor Cooper se despide de Rocky, y Denise busca a Luis después de un día muy duro. Vaya despacio. Puede parar cuando quiera." },
      left: ["Dr. Patel", "Grace", "Dr. Reed", "Megan", "Denise"],
      lines: [
        // 0–21: the hospital
        ["Dr. Patel", "Mrs. Johnson, would it be okay if we sat down somewhere quiet?", "Señora Johnson, ¿le parece bien si nos sentamos en un lugar tranquilo?"],
        ["Mrs. Johnson", "Where's Walter? What's going on?", "¿Dónde está Walter? ¿Qué pasa?"],
        ["Dr. Patel", "Is there anyone you'd like to have with you?", "¿Hay alguien que quisiera que estuviera con usted?"],
        ["Mrs. Johnson", "My daughter's on her way. Please, just tell me.", "Mi hija viene en camino. Por favor, dígamelo."],
        ["Dr. Patel", "I'm afraid I have very bad news. Walter's heart stopped again this morning, and we couldn't bring him back. He died at nine fifteen.", "Me temo que tengo muy malas noticias. El corazón de Walter se detuvo otra vez esta mañana, y no pudimos hacerlo volver. Murió a las nueve y quince."],
        ["Mrs. Johnson", "No. No, I was just talking to him last night.", "No. No, si anoche estuve hablando con él."],
        ["Dr. Patel", "I'm so sorry.", "Lo siento muchísimo."],
        ["Mrs. Johnson", "Did he suffer?", "¿Sufrió?"],
        ["Dr. Patel", "No. He was asleep. He wasn't in pain.", "No. Estaba dormido. No sentía dolor."],
        ["Mrs. Johnson", "I should have stayed. I went home to sleep.", "Debí quedarme. Me fui a la casa a dormir."],
        ["Dr. Patel", "You were here every day. He talked about you all the time.", "Usted estuvo aquí todos los días. Él hablaba de usted todo el tiempo."],
        ["Mrs. Johnson", "What am I going to do now?", "¿Qué voy a hacer ahora?"],
        ["Grace", "You don't have to do anything right now. I'm going to stay with you.", "Ahora no tiene que hacer nada. Yo me quedo con usted."],
        ["Mrs. Johnson", "Could I see him?", "¿Podría verlo?"],
        ["Grace", "Of course. I'll go with you, and you can take all the time you need.", "Por supuesto. Voy con usted, y puede tomarse todo el tiempo que necesite."],
        ["Grace", "Before we go in, I'd like to tell you what you'll see. He looks peaceful. There's still a small tube in his arm.", "Antes de entrar, quisiera decirle lo que va a ver. Se ve tranquilo. Todavía tiene un tubito en el brazo."],
        ["Mrs. Johnson", "Can I hold his hand?", "¿Le puedo tomar la mano?"],
        ["Grace", "Yes, you can. Would you like me to call a chaplain, or anyone else?", "Sí, claro. ¿Quiere que llame a un capellán o a alguien más?"],
        ["Mrs. Johnson", "Just my daughter. I don't know where she is.", "Solo a mi hija. No sé dónde está."],
        ["Grace", "I'll meet her at the front door and bring her to you.", "Yo la espero en la entrada y se la traigo."],
        ["Mrs. Johnson", "He liked you, you know. He said you made him laugh.", "Usted le caía bien, ¿sabe? Decía que lo hacía reír."],
        ["Grace", "He made me laugh, too. I'm so glad I met him.", "Él también me hacía reír a mí. Me alegro mucho de haberlo conocido."],
        // 22–42: the vet clinic
        ["Dr. Reed", "Mr. Cooper, thank you for coming in. Let's sit down. I have Rocky's results.", "Señor Cooper, gracias por venir. Vamos a sentarnos. Tengo los resultados de Rocky."],
        ["Mr. Cooper", "It's not good, is it?", "No es bueno, ¿verdad?"],
        ["Dr. Reed", "I'm afraid not. Rocky has lymphoma. It's a cancer, and it has spread.", "Me temo que no. Rocky tiene un linfoma. Es un cáncer, y se ha extendido."],
        ["Mr. Cooper", "Could you cure it?", "¿Lo podrían curar?"],
        ["Dr. Reed", "I wish we could. Treatment might give him a few more months, but it wouldn't cure him.", "Ojalá pudiéramos. El tratamiento quizás le daría unos meses más, pero no lo curaría."],
        ["Mr. Cooper", "He hasn't eaten in four days. He doesn't get up when I come home anymore.", "No ha comido en cuatro días. Ya no se levanta cuando llego a casa."],
        ["Dr. Reed", "I know. He's very tired, and he's in pain.", "Lo sé. Está muy cansado y tiene dolor."],
        ["Mr. Cooper", "What would you do?", "¿Usted qué haría?"],
        ["Dr. Reed", "I can't decide for you, but I can tell you what I see. I don't think he's having good days anymore.", "No puedo decidir por usted, pero le puedo decir lo que veo. No creo que ya tenga días buenos."],
        ["Mr. Cooper", "So you think it's time.", "Entonces cree que ya es hora."],
        ["Dr. Reed", "I think euthanasia might be the kindest thing we can do for him. You don't have to decide this minute.", "Creo que la eutanasia podría ser lo más bondadoso que podemos hacer por él. No tiene que decidirlo en este momento."],
        ["Mr. Cooper", "Would it hurt him?", "¿Le dolería?"],
        ["Dr. Reed", "No. First, we'd give him a sedative, and he'd fall asleep. Then a second injection would stop his heart. It's very peaceful.", "No. Primero le daríamos un sedante y se dormiría. Luego, una segunda inyección le detendría el corazón. Es muy tranquilo."],
        ["Mr. Cooper", "Could I stay with him?", "¿Me podría quedar con él?"],
        ["Dr. Reed", "Of course. You can hold him the whole time.", "Por supuesto. Lo puede abrazar todo el tiempo."],
        ["Mr. Cooper", "He was there for me when my wife died. I can't believe I'm doing this to him.", "Él me acompañó cuando murió mi esposa. No puedo creer que le esté haciendo esto."],
        ["Megan", "You're not doing this to him. You're doing it for him.", "No se lo está haciendo a él. Lo está haciendo por él."],
        ["Mr. Cooper", "Okay. Could I take him outside first? He loves the sun.", "Está bien. ¿Podría sacarlo primero? Le encanta el sol."],
        ["Megan", "Of course. Take all the time you need. I'll bring his blanket.", "Claro que sí. Tómese todo el tiempo que necesite. Yo le llevo su cobija."],
        ["Mr. Cooper", "Do you know what happens afterwards?", "¿Sabe qué pasa después?"],
        ["Megan", "We can talk about that whenever you're ready. Some people like to keep the ashes, or a paw print.", "Podemos hablar de eso cuando usted quiera. A algunas personas les gusta guardar las cenizas o una huella de su pata."],
        // 43–60: the team
        ["Denise", "Hey. I've been looking for you. Are you okay?", "Hola. Te estaba buscando. ¿Estás bien?"],
        ["Luis", "Not really. I was with Mr. Johnson all week.", "La verdad, no. Estuve con el señor Johnson toda la semana."],
        ["Denise", "I know. Do you want to talk about it, or would you rather be quiet for a while?", "Lo sé. ¿Quieres hablar de eso, o prefieres estar callado un rato?"],
        ["Luis", "I keep thinking I missed something. He told me he was tired this morning.", "No dejo de pensar que se me pasó algo. Me dijo que estaba cansado esta mañana."],
        ["Denise", "You told the doctor, and they checked him. You didn't miss anything.", "Se lo dijiste al doctor, y lo revisaron. No se te pasó nada."],
        ["Luis", "Could I have done something different?", "¿Podría haber hecho algo distinto?"],
        ["Denise", "No. His heart was very sick. You took good care of him until the end.", "No. Su corazón estaba muy enfermo. Lo cuidaste bien hasta el final."],
        ["Luis", "I didn't know what to say to his wife. My English just disappeared.", "No supe qué decirle a su esposa. El inglés se me borró."],
        ["Denise", "So what did you do?", "¿Y qué hiciste?"],
        ["Luis", "I brought her some water, and I sat with her.", "Le llevé agua y me senté con ella."],
        ["Denise", "That's exactly what she needed. Nobody needs perfect English for that.", "Eso es exactamente lo que necesitaba. Para eso nadie necesita un inglés perfecto."],
        ["Luis", "Thanks. I still have two patients to see.", "Gracias. Todavía tengo que ver a dos pacientes."],
        ["Denise", "I'll cover for you for fifteen minutes. Go outside and get some air.", "Yo te cubro quince minutos. Sal a tomar aire."],
        ["Luis", "Are you sure? You're busy, too.", "¿Segura? Tú también tienes trabajo."],
        ["Denise", "I'm sure. You'd do the same for me.", "Segura. Tú harías lo mismo por mí."],
        ["Luis", "I would. Thank you, Denise.", "Sí, lo haría. Gracias, Denise."],
        ["Denise", "And Luis? If it still hurts next week, talk to someone. I did, and it helped.", "Y, Luis, si la semana que entra te sigue doliendo, habla con alguien. Yo lo hice, y me ayudó."],
        ["Luis", "Okay. I will.", "Está bien. Lo haré."]
      ],
      expressions: [
        ["Dar una mala noticia", "I'm afraid I have very bad news.", "Me temo que tengo muy malas noticias."],
        ["Dar una mala noticia", "I wish we could.", "Ojalá pudiéramos.", "vet"],
        ["Acompañar", "I'm so sorry.", "Lo siento muchísimo."],
        ["Acompañar", "You don't have to do anything right now.", "Ahora no tiene que hacer nada."],
        ["Acompañar", "I'm going to stay with you.", "Yo me quedo con usted."],
        ["Acompañar", "Take all the time you need.", "Tómese todo el tiempo que necesite."],
        ["Preguntar con tacto", "Is there anyone you'd like to have with you?", "¿Hay alguien que quisiera que estuviera con usted?", "human"],
        ["Preguntar con tacto", "Would you like me to call a chaplain, or anyone else?", "¿Quiere que llame a un capellán o a alguien más?", "human"],
        ["Explicar con suavidad", "I'd like to tell you what you'll see.", "Quisiera decirle lo que va a ver.", "human"],
        ["Explicar con suavidad", "You're not doing this to him. You're doing it for him.", "No se lo está haciendo a él. Lo está haciendo por él.", "vet"],
        ["Con un compañero", "Do you want to talk about it, or would you rather be quiet for a while?", "¿Quieres hablar de eso, o prefieres estar callado un rato?"],
        ["Con un compañero", "I'll cover for you.", "Yo te cubro."]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "El señor Johnson murió esta mañana. El doctor Patel y Grace acompañan a su esposa.", steps: [
          K.intro("Un cuarto tranquilo, cerca de cuidados intensivos.", "La noticia la da siempre el médico. Lo que viene después lo hace muchas veces la enfermera.",
            [["Dr. Patel", "el médico"], ["Grace", "la enfermera"], ["Mrs. Johnson", "la esposa del señor Johnson"]], "Fíjese en los silencios y en lo cortas que son las frases."),
          scene("La noticia", 0, 11, "El doctor lo dice con palabras claras.", "¿Qué palabra usa el doctor?", mc("¿Qué palabra usa el doctor para decirlo?", ["{died}", "{gone}", "{lost}"], 0, "{He died at nine fifteen.} Una palabra que no deja dudas. Luego, {I'm so sorry}, y silencio.")),
          scene("Verlo", 12, 21, "Grace se queda, y la prepara para lo que va a ver.", "¿Qué hace Grace antes de entrar?", mc("¿Qué hace Grace antes de entrar al cuarto?", ["Le dice lo que va a ver", "Le pide que firme unos papeles", "Le da un sedante"], 0, "{I'd like to tell you what you'll see.} Así, el tubo no la toma por sorpresa.")),
          items("¿Qué ayudó?", "", [
            mc("{I should have stayed.} El doctor responde:", ["{You were here every day.}", "{Yes, that's a shame.}"], 0, "No discute el sentimiento; le recuerda algo verdadero."),
            mc("{What am I going to do now?} Grace no le da consejos. ¿Qué hace?", ["Le dice que ahora no tiene que hacer nada, y se queda", "Le explica los trámites de la funeraria"], 0, "Los trámites vienen después, cuando ella pregunte."),
            tf("Mr. Johnson was in pain when he died.", "El señor Johnson tenía dolor cuando murió.", false, "{He was asleep. He wasn't in pain.}")
          ]),
          tap("Encuentre la línea", "Toque la línea que responde la pregunta.", [2, 4, 12, 15, 17, 19], [
            ["¿Con qué línea se da la noticia?", 4, "Primero un aviso ({I'm afraid I have very bad news}), luego la palabra clara."],
            ["¿Con qué línea la prepara para lo que va a ver?", 15, "{I'd like to tell you what you'll see.}"],
            ["¿Con qué línea se ofrece algo práctico?", 19, "{I'll meet her at the front door and bring her to you.}"]
          ])
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "Los resultados de Rocky, una decisión y una despedida al sol.", steps: [
          K.intro("Un consultorio tranquilo, por la tarde.", "Rocky dejó de vomitar, pero las pruebas de los ganglios trajeron malas noticias.",
            [["Dr. Reed", "la veterinaria"], ["Megan", "técnica veterinaria"], ["Mr. Cooper", "el dueño de Rocky"]], "Fíjese en que la doctora no decide por él, pero tampoco lo deja solo."),
          scene("Los resultados", 22, 32, "La noticia, y una pregunta muy difícil.", "¿Qué contesta la doctora a «What would you do?»", mc("{What would you do?} ¿Qué contesta la doctora?", ["Que no puede decidir por él, pero le dice lo que ve", "Que ella lo haría hoy mismo", "Que no puede decir nada"], 0, "{I can't decide for you, but I can tell you what I see.}")),
          scene("La despedida", 33, 42, "Cómo sería, y qué quiere el señor Cooper para Rocky.", "¿Qué quiere hacer el señor Cooper primero?", mc("¿Qué quiere hacer el señor Cooper primero?", ["Sacar a Rocky al sol", "Llamar a su hermano", "Llevárselo a casa"], 0, "{Could I take him outside first? He loves the sun.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("Treatment would cure Rocky.", "El tratamiento curaría a Rocky.", false, "{It wouldn't cure him.} Quizás le daría unos meses."),
            tf("Mr. Cooper can stay with Rocky.", "El señor Cooper se puede quedar con Rocky.", true, "{You can hold him the whole time.}"),
            tf("Mr. Cooper lost his wife.", "El señor Cooper perdió a su esposa.", true, "{He was there for me when my wife died.} Este duelo trae el otro de vuelta.")
          ]),
          items("Las palabras de Megan", "", [
            mc("{You're not doing this to him. You're doing it for him.} ¿Qué cambia?", ["De hacerle algo malo a hacer algo por su bien", "Nada; las dos frases significan lo mismo"], 0, "{to him}: a él, algo malo. {for him}: por él, por su bien. Una palabra pequeña que le quita un peso enorme."),
            mc("El dueño pregunta por las cenizas. ¿Cuándo hablan de eso?", ["Cuando él esté listo", "Antes que nada, para cobrar"], 0, "{Whenever you're ready.}")
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "Denise encuentra a Luis solo, después de la muerte del señor Johnson.", steps: [
          K.intro("El cuarto de descanso, al mediodía.", "Luis cuidó al señor Johnson toda la semana.",
            [["Denise", "su compañera"], ["Luis", "enfermero"]], "Fíjese en que Denise pregunta antes de aconsejar."),
          scene("¿Estás bien?", 43, 50, "Luis repasa el día y busca su error.", "¿Qué cree Luis?", mc("¿Qué piensa Luis todo el tiempo?", ["Que se le pasó algo", "Que va a renunciar", "Que la doctora se equivocó"], 0, "{I keep thinking I missed something.} {I keep …ing}: no dejo de…")),
          scene("Quince minutos", 51, 60, "Lo que hizo por la señora Johnson, y un descanso.", "¿Qué hizo Luis por la señora Johnson?", mc("¿Qué hizo Luis cuando no encontró las palabras?", ["Le llevó agua y se sentó con ella", "Llamó a un intérprete", "Salió del cuarto"], 0, "{Nobody needs perfect English for that.}")),
          items("¿Qué dice Denise?", "", [
            mc("Luis se siente culpable. Denise:", ["Le recuerda lo que él sí hizo", "Le dice que no piense en eso"], 0, "{You told the doctor, and they checked him.} Un hecho, no solo consuelo."),
            mc("{You'd do the same for me.} ¿Qué quiere decir?", ["Que él haría lo mismo por ella", "Que ella hizo lo mismo ayer"], 0, "{You'd} = {You would}."),
            tfl("Denise has never talked to anyone about her own grief.", "Denise nunca ha hablado con nadie de su propio dolor.", false, "{I did, and it helped.}")
          ])
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y cómo cambian el duelo y el contacto de una cultura a otra.", steps: [
          K.expr(),
          note("Duelo, fe y distancia", [
            "Hay familias que lloran en voz alta y otras que no muestran nada. Las dos sufren. No interprete el silencio como frialdad.",
            "Antes de rezar con alguien, tocarlo o abrazarlo, pregunte: {Would you like a hug?} {Would you like to pray?} Si no comparte su fe, ofrezca al capellán, que atiende a personas de todas las religiones o de ninguna.",
            "Muchos hospitales tienen ayuda gratuita y privada para sus empleados. Suele llamarse {EAP} (i-éi-PÍ), {Employee Assistance Program}. Pregunte en su trabajo: usarla no es una debilidad."
          ], [
            mc("Una señora llora. Usted quisiera abrazarla. Primero:", ["{Would you like a hug?}", "{Don't cry.}"], 0, "Pregunte. Y nunca {Don't cry}: {It's okay to cry}."),
            mc("La familia no llora ni habla. Usted piensa:", ["Que no les importa", "Que cada persona vive el duelo a su manera"], 1, "El silencio también es dolor.")
          ])
        ] }
      ]
    },

    grammar: [
      { title: "Would, could, might", en: "Would you like…? · It might… · We could…", what: "Tres palabras que quitan dureza. Sin ellas, el inglés suena frío; con ellas, amable.",
        explain: { what: "Qué hace cada una.", steps: [
          table("Tres maneras de suavizar", "", ["", "para", "ejemplo"], [
            ["{would}", "ofrecer, imaginar (-ría)", "{Would you like some water? I would stay with him.}"], ["{could}", "pedir, proponer (podría)", "{Could I see him? We could call your daughter.}"], ["{might}", "quizás (puede que)", "{It might help to talk. She might be tired.}"]
          ], { warn: "Después de las tres: el verbo solo, sin {to} y sin -s. {She might need help}, no {She might needs} ni {might to need}." }),
          still("Lo mismo, duro y suave", "Una orden o una frase directa, dicha con suavidad.",
            [["¿Quiere sentarse?", "**Would you like to** sit down?"], ["Llame a su hija.", "**You could** call your daughter, **if you'd like**."], ["Va a sentir enojo.", "**You might** feel angry. That's normal."], ["Prefiero esperar.", "**I'd rather** wait."], ["Ojalá pudiéramos.", "**I wish** we could."]],
            { warn: "{I'd} = {I would}. {I'd like} (quisiera) no es {I like} (me gusta): {I'd like to talk to you}." })
        ] },
        practice: { what: "Un punto que lo cambia todo: cuatro ejercicios.", steps: [
          items("¿Cuál es más suave?", "", [
            mc("Ofrece llamar a alguien.", ["{Do you want I call somebody?}", "{Would you like me to call someone?}"], 1, "{Would you like me to…?}"),
            mc("Propone un descanso.", ["{We could take a break, if you'd like.}", "{Take a break now.}"], 0, "{We could…, if you'd like.}"),
            mc("No está seguro de la causa.", ["{It's the medicine.}", "{It might be the medicine.}"], 1, "{might}: puede que."),
            mc("Le piden algo que no se puede.", ["{No.}", "{I wish I could.}"], 1, "{I wish I could}: ojalá pudiera. Es un no, con cariño.")
          ]),
          items("¿Cuál está bien?", "", [
            mc("Quisiera hablar con usted.", ["{I like to talk to you.}", "{I'd like to talk to you.}"], 1, "{I'd like}: quisiera."),
            mc("Puede que ella necesite tiempo.", ["{She might need time.}", "{She might needs time.}"], 0, "{might} + verbo, sin -s."),
            mc("¿Podría usted firmar aquí?", ["{Could you to sign here?}", "{Could you sign here?}"], 1, "Sin {to}."),
            mc("Prefiero no hablar de eso.", ["{I'd rather not talk about it.}", "{I'd prefer no talk about it.}"], 0, "{I'd rather not} + verbo."),
            vet(mc("Le daríamos un sedante.", ["{We'd give him a sedative.}", "{We'd gave him a sedative.}"], 0, "{We'd} = {We would} + {give}."))
          ]),
          gap("Con suavidad", "Toque la palabra que va en cada hueco.", "Would you ___ some water? I'd like ___ tell you what will happen. You ___ feel tired later, and that's normal. We ___ call your sister, if you'd like. I ___ I had better news.",
            [["like", "quisiera", "{Would you like…?}"], ["to", "", "{I'd like to} + verbo"], ["might", "puede que", "{You might feel tired}"], ["could", "podríamos", "{We could call}"], ["wish", "ojalá", "{I wish I had…}"]],
            ["want", "hope"], "Esa palabra no va aquí.", "¿Quiere un poco de agua? Quisiera decirle lo que va a pasar. Puede que más tarde se sienta cansado, y es normal. Podríamos llamar a su hermana, si quiere. Ojalá tuviera mejores noticias."),
          items("Escríbalo con suavidad", "Escríbalo en inglés.", [
            ty("¿Quiere un poco de agua?", null, "Would you like some water?", ["Would you like water?"], ["{Would you like…?}"], "{Would you like some water?}"),
            ty("Podríamos llamar a su hija.", null, "We could call your daughter.", [], ["{We could} + verbo"], "{We could call your daughter.}"),
            ty("Ojalá pudiera.", null, "I wish I could.", [], ["ojalá = {I wish}"], "{I wish I could.}")
          ])
        ] },
        use: { what: "Dígalo despacio.", steps: [
          aloud("En voz baja", "Dígalo despacio, bajando la voz al final. Luego compare.", [
            ask("Pregunte si le parece bien sentarse un momento.", "Would it be okay if we sat down for a minute?", "¿Le parece bien si nos sentamos un momento?"),
            ask("Ofrezca llamar a alguien.", "Would you like me to call someone?", "¿Quiere que llame a alguien?"),
            ask("Diga que puede que ayude hablar.", "It might help to talk about it.", "Puede que le ayude hablar de eso."),
            ask("Le piden que él despierte ya. No se puede.", "I wish I could wake him up. We have to wait.", "Ojalá pudiera despertarlo. Tenemos que esperar."),
            ask("Diga que usted preferiría quedarse con ella.", "I'd rather stay with you.", "Prefiero quedarme con usted.")
          ])
        ] }
      },
      { title: "Preguntas con tacto", en: "Do you know where she is? · Could you tell me what happened?", what: "Preguntar de lado, en vez de frente. Cambia el orden de las palabras, y ahí se equivoca casi todo el mundo.",
        explain: { what: "La pregunta metida en otra frase.", steps: [
          still("La segunda parte no se voltea", "Si empieza con **Do you know…, Could you tell me…, I don't know…**, lo que sigue va en el orden de una frase normal, sin do, does ni did.",
            [["¿Dónde está?", "Where **is she**?"], ["¿Sabe dónde está?", "Do you know where **she is**?"], ["¿Qué pasó?", "What happened?"], ["¿Me podría decir qué pasó?", "Could you tell me **what happened**?"], ["¿Cuándo empezó?", "When **did it start**?"], ["¿Se acuerda de cuándo empezó?", "Do you remember when **it started**?"]],
            { warn: "No {Do you know where is she?}, sino {Do you know where she is?} En español el orden no cambia; en inglés sí." }),
          table("Sí o no: if", "Si la pregunta es de sí o no, use **if** en medio.", ["de frente", "con tacto"], [
            ["{Does she have any children?}", "{Do you know if she has any children?}"], ["{Is he in pain?}", "{Could you tell me if he's in pain?}"], ["{Did he eat?}", "{I'd like to know if he ate.}"], ["{Do you want an interpreter?}", "{I was wondering if you'd like an interpreter.}"]
          ])
        ] },
        practice: { what: "Lo más difícil del curso: vaya despacio.", steps: [
          items("¿Cuál está bien?", "", [
            mc("¿Sabe dónde está el baño?", ["{Do you know where is the restroom?}", "{Do you know where the restroom is?}"], 1, "{where the restroom is}: la persona o cosa, y luego {is}."),
            mc("¿Me podría decir cómo se llama?", ["{Could you tell me what your name is?}", "{Could you tell me what is your name?}"], 0, "{what your name is}."),
            mc("¿Se acuerda de cuándo empezó?", ["{Do you remember when did it start?}", "{Do you remember when it started?}"], 1, "Sin {did}: {when it started}."),
            mc("¿Sabe si él tomó su medicina?", ["{Do you know if he took his medicine?}", "{Do you know did he take his medicine?}"], 0, "Sí o no: {if}."),
            mc("No sé qué hora es.", ["{I don't know what time it is.}", "{I don't know what time is it.}"], 0, "{what time it is}."),
            vet(mc("¿Me podría decir qué comió?", ["{Could you tell me what he ate?}", "{Could you tell me what did he eat?}"], 0, "Sin {did}: {what he ate}."))
          ]),
          order("Ordene la pregunta", "Ponga las partes en orden: ¿Me podría decir si ella vive sola?", ["Could you tell me", "if", "she", "lives alone?"], "{Could you tell me if she lives alone?} Sin {does}, y con -s en {lives}."),
          items("Con tacto", "Convierta la pregunta. Empiece con las palabras indicadas.", [
            ty("Empiece con {Do you know}.", "Where is he?", "Do you know where he is?", [], ["{Do you know where…}", "{…he is?}"], "{Do you know where he is?}"),
            ty("Empiece con {Could you tell me}.", "What happened?", "Could you tell me what happened?", [], ["{Could you tell me…}", "Aquí no cambia nada: {what happened}"], "{Could you tell me what happened?}"),
            ty("Empiece con {Do you know if}.", "Is she allergic to anything?", "Do you know if she's allergic to anything?", ["Do you know if she is allergic to anything?"], ["{Do you know if she…}"], "{Do you know if she's allergic to anything?}"),
            ty("Empiece con {Do you remember}.", "When did he fall?", "Do you remember when he fell?", [], ["Sin {did}", "{fall} → {fell}"], "{Do you remember when he fell?}")
          ])
        ] },
        use: { what: "Pregunte de lado.", steps: [
          aloud("Con tacto", "Haga la pregunta en voz alta, con suavidad, y compare.", [
            ask("Pregunte si sabe quién lo va a recoger.", "Do you know who's going to pick you up?", "¿Sabe quién lo va a recoger?"),
            ask("Pregunte si le podría decir qué le preocupa.", "Could you tell me what worries you?", "¿Me podría decir qué le preocupa?"),
            human(ask("Pregunte si sabe si él tenía sus deseos por escrito.", "Do you know if he put his wishes in writing?", "¿Sabe si él dejó sus deseos por escrito?")),
            vet(ask("Pregunte si ha pensado qué quiere hacer después.", "Have you thought about what you'd like to do afterwards?", "¿Ha pensado qué le gustaría hacer después?")),
            ask("Diga que no sabe cuándo llega el doctor, pero lo va a averiguar.", "I don't know when the doctor is coming, but I'll find out.", "No sé cuándo viene el doctor, pero lo voy a averiguar.")
          ])
        ] }
      },
      { title: "Pedir perdón y escuchar", en: "I'm sorry that… · I should have…", what: "Una disculpa clara desarma más que una explicación larga.",
        explain: { what: "Con un paciente o un dueño enojado.", steps: [
          table("Cuatro pasos", "Sirven casi siempre, y en este orden.", ["paso", "inglés", "español"], [
            ["escuche", "{I can see you're upset. Tell me what happened.}", "Veo que está molesto. Cuénteme qué pasó."], ["reconozca", "{You waited three hours. That's too long.}", "Esperó tres horas. Es demasiado."], ["discúlpese", "{I'm sorry that happened.}", "Siento que haya pasado eso."], ["haga algo", "{Let me find out what's going on. I'll be back in five minutes.}", "Déjeme averiguar qué pasa. Vuelvo en cinco minutos."]
          ], { warn: "Evite {but}: {I'm sorry, but…} borra la disculpa. Y {Calm down} casi siempre enoja más." }),
          still("I should have…", "Para reconocer algo que no se hizo bien: **should have** + la tercera forma del verbo. Se oye «shuda».",
            [["Debí llamarlo.", "I **should have called** you."], ["Debí decírselo antes.", "I **should have told** you sooner."], ["No debí decir eso.", "I **shouldn't have said** that."]])
        ] },
        practice: { what: "Elegir y ordenar.", steps: [
          items("¿Qué dice usted?", "Un hombre levanta la voz: lleva tres horas esperando.", [
            mc("Lo primero:", ["{Calm down, sir.}", "{I can see you're upset. Tell me what happened.}"], 1, "{Calm down} suele empeorar las cosas."),
            mc("Después:", ["{Three hours is too long. I'm sorry.}", "{I'm sorry, but we're very busy.}"], 0, "Sin {but}."),
            mc("Y luego:", ["{There's nothing I can do.}", "{Let me find out what's going on.}"], 1, "Siempre hay algo: al menos averiguar."),
            mc("Le grita un insulto. Usted, con calma:", ["{I want to help you, but I can't do that if you're yelling.}", "{Don't talk to me like that!}"], 0, "Un límite, sin pelear. Si tiene miedo, aléjese y pida ayuda.")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Debí llamarlo antes.", null, "I should have called you sooner.", ["I should have called you earlier.", "I should have called you before."], ["{I should have…}", "{call} → {called}; antes = {sooner}"], "{I should have called you sooner.}"),
            ty("Siento que haya pasado eso.", null, "I'm sorry that happened.", ["I'm sorry this happened.", "I'm sorry that that happened."], ["{I'm sorry that…}"], "{I'm sorry that happened.}")
          ])
        ] },
        use: { what: "Responda a la persona, no al enojo.", steps: [
          aloud("Escuche y responda", "Oiga a la persona y conteste en voz alta, con calma.", [
            sp("Mr. Turner", "I've been pushing this button for twenty minutes!", "¡Llevo veinte minutos apretando este botón!", "I'm so sorry. Twenty minutes is too long. What do you need?", "Lo siento mucho. Veinte minutos es demasiado. ¿Qué necesita?"),
            sp("Ms. Green", "Nobody told me it was going to cost this much!", "¡Nadie me dijo que iba a costar tanto!", "You're right. We should have told you. Let's look at the bill together.", "Tiene razón. Debimos decírselo. Vamos a ver la cuenta juntos."),
            human(sp("Susan", "You people don't care about my mother!", "¡A ustedes no les importa mi mamá!", "I can see how worried you are. Tell me what's happening with her.", "Veo lo preocupada que está. Cuénteme qué le está pasando.")),
            vet(sp("Tyler", "You said she was fine, and now she's worse!", "¡Dijeron que estaba bien, y ahora está peor!", "I'm sorry. That must be scary. Bring her in now, and we'll look at her right away.", "Lo siento. Debe de asustar mucho. Tráigala ahora, y la vemos enseguida."))
          ])
        ] }
      },
      team({ title: "Apoyar, decir que no, corregir", en: "I'm here if you need me. · I can't right now. · Can I show you something?", what: "Tres conversaciones difíciles que tendrá con sus compañeros.",
        explain: { what: "Honesto y amable a la vez.", steps: [
          table("Con un compañero", "", ["para", "inglés", "español"], [
            ["apoyar", "{Rough day? I'm here if you need me.}", "¿Día difícil? Aquí estoy si me necesitas."], ["decir que no", "{I'd like to help, but I can't right now. Can it wait ten minutes?}", "Quisiera ayudarte, pero ahora no puedo. ¿Puede esperar diez minutos?"], ["corregir", "{Can I show you something? I think it goes this way.}", "¿Te enseño algo? Creo que va así."], ["recibir una corrección", "{Thanks for telling me. Can you show me?}", "Gracias por decírmelo. ¿Me enseñas?"], ["algo que le ofendió", "{I'd rather you didn't make jokes about my accent.}", "Preferiría que no hicieras bromas sobre mi acento."]
          ], { warn: "Usted tiene derecho a que lo respeten y a pedir que hablen más claro. Si las bromas siguen, hable con su supervisor: {Could I talk to you in private?}" })
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Qué dice usted?", "", [
            mc("Un compañero se puso mal los guantes estériles.", ["{Can I show you something? Your glove touched the table.}", "{You did it wrong.}"], 0, "Un hecho y una oferta, en privado y a tiempo."),
            mc("Una compañera le pide ayuda, pero su paciente se está cayendo.", ["{I can't right now. I'll come in five minutes.}", "{Okay…}"], 0, "Un no claro protege a los dos pacientes."),
            mc("Le dicen que cargó mal la bomba.", ["{It wasn't me.}", "{Thanks for telling me. Can you show me?}"], 1, "Quien recibe bien una corrección aprende más rápido.")
          ]),
          write("Un mensaje a un compañero", "Su compañera perdió a un paciente hoy. Escríbale en inglés un mensaje corto de tres o cuatro frases.",
            "Hi Denise. I heard about Mr. Johnson. I'm so sorry. You took great care of him. I'm here if you need me.", "Hola, Denise. Supe lo del señor Johnson. Lo siento mucho. Lo cuidaste muy bien. Aquí estoy si me necesitas.",
            ["Dije que lo siento.", "Dije algo verdadero que la persona hizo.", "Ofrecí ayuda.", "No di consejos."])
        ] },
        use: { what: "Hable con su compañero.", steps: [
          aloud("Entre compañeros", "Dígalo en voz alta y compare.", [
            sp("Denise", "I can't stop thinking about that little boy.", "No dejo de pensar en ese niño.", "I'm sorry. Do you want to talk about it?", "Lo siento. ¿Quieres hablar de eso?"),
            sp("Denise", "Can you take my patients for a minute?", "¿Puedes ver a mis pacientes un minuto?", "Sure. Take a break. I'll cover for you.", "Claro. Tómate un descanso. Yo te cubro."),
            ask("Pida a su supervisor hablar en privado.", "Could I talk to you in private?", "¿Podría hablar con usted en privado?"),
            ask("Agradezca a una compañera que lo apoyó.", "Thanks for having my back today.", "Gracias por apoyarme hoy.")
          ])
        ] }
      }),
      { title: "Pronunciación: suave y unido", en: "I'm · you'd · we'll", what: "En inglés, el cariño se oye en las contracciones, en el ritmo y en una voz que baja.",
        explain: { what: "Tres cosas que cambian el tono.", steps: [
          still("Junte las palabras", "Decir cada palabra completa suena a robot o a enojo. Las contracciones suenan cercanas.",
            [["áim", "**I'm** so sorry."], ["iud", "**You'd** do the same."], ["uíl", "**We'll** take care of him."], ["áid", "**I'd** like to sit with you."], ["dóunt", "You **don't** have to decide now."]]),
          still("Baje la voz al final", "En una pregunta de sí o no, la voz sube. En una frase de consuelo, **baja** y va más despacio. Haga una pausa entre frase y frase.",
            [["sube", "Would you like some **water**?"], ["baja", "I'm so **sorry**."], ["baja", "Take all the time you **need**."]])
        ] },
        practice: { what: "Oír lo pequeño.", steps: [
          pairs("¿Cuál oyó?", "Escuche y toque lo que oyó. La diferencia es muy pequeña y cambia el sentido.", [["I like to stay.", "I'd like to stay.", "Me gusta quedarme.", "Quisiera quedarme."], ["You can go in.", "You can't go in.", "Puede entrar.", "No puede entrar."], ["We call her.", "We'll call her.", "La llamamos (siempre).", "La vamos a llamar."], ["He was in pain.", "He wasn't in pain.", "Tenía dolor.", "No tenía dolor."], ["I should tell you.", "I shouldn't tell you.", "Debería decirle.", "No debería decirle."]]),
          items("¿Puede o no puede?", "Fíjese: {can} es débil (ken); {can't} es fuerte y largo (kant).", [
            ml("She can drink water now.", "¿Puede tomar agua?", ["Sí", "No"], 0, "{can} débil: shi ken DRINK."),
            ml("She can't drink water now.", "¿Puede tomar agua?", ["Sí", "No"], 1, "{can't} fuerte. Si tiene duda, pregunte: {Did you say she can or she can not?}")
          ])
        ] },
        use: { what: "Repita y grabe.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare no solo las palabras: compare la calma.", [
            ["I'm **so** sorry.", "Lo siento muchísimo.", "Alargue {so} y baje la voz. Luego, silencio."],
            ["You don't have to do anything right **now**.", "Ahora no tiene que hacer nada.", "Despacio, bajando al final."],
            ["Would you like me to **stay** with you?", "¿Quiere que me quede con usted?", "La voz sube un poco al final."],
            ["You're doing it **for** him.", "Lo está haciendo por él.", "Todo el peso en {for}."]
          ])
        ] }
      }
    ],

    talk: {
      what: "Conversaciones en las que manda usted. Aquí no hay prisa: haga pausas, baje la voz y escuche.",
      units: [
        human({ id: "interview-human", title: "Hablar con una familia", what: "El papá de Susan está muy enfermo. Averigüe con tacto qué sabe, qué le preocupa y qué necesita.", steps: [
          interview("Una conversación con la hija", { setting: "Un cuarto tranquilo del hospital. El papá de Susan está muy enfermo.", patient: "Susan", chartTitle: "Notas para el equipo",
            intro: "Pregunte despacio, en voz alta. Escuche la respuesta y anótela.",
            goals: [
              ["qué le han explicado.", ["Could you tell me what the doctors have said?", "What have the doctors told you?"], "Qué sabe", ["Que no se puede curar", "Que está mejorando", "No está segura"],
                [["They said there's no cure.", "Dijeron que no hay cura.", 0], ["He's getting better, right?", "Está mejorando, ¿verdad?", 1], ["They used a lot of big words.", "Usaron muchas palabras difíciles.", 2]], "Si lo que ella entendió no es lo que dijo el médico, no la corrija usted: pídale al médico que vuelva."],
              ["qué es lo más importante para su papá.", ["What's most important to your dad?", "Do you know what's important to him?"], "Lo importante", ["Estar en su casa", "No tener dolor", "Ver a su hermano"],
                [["He just wants to be at home.", "Solo quiere estar en su casa.", 0], ["He doesn't want to be in pain.", "No quiere tener dolor.", 1], ["He wants to see his brother.", "Quiere ver a su hermano.", 2]]],
              ["si él dejó sus deseos por escrito.", ["Do you know if he put his wishes in writing?"], "Por escrito", ["Sí, los tiene ella", "No", "No sabe"],
                [["Yes, I have a copy at home.", "Sí, tengo una copia en casa.", 0], ["No. We never talked about it.", "No. Nunca lo hablamos.", 1], ["Maybe. I'd have to ask my mom.", "Quizás. Tendría que preguntarle a mi mamá.", 2]], "En Estados Unidos estos papeles se llaman {advance directive} o {living will}."],
              ["si quiere que llame a alguien.", ["Would you like me to call someone?", "Is there someone I can call for you?"], "Llamar a", ["Su esposo", "El capellán", "Nadie"],
                [["My husband, please.", "A mi esposo, por favor.", 0], ["Is there a chaplain?", "¿Hay un capellán?", 1], ["No, I'd rather be alone for a bit.", "No, prefiero estar sola un rato.", 2]]],
              ["cómo está ella.", ["How are you doing?", "And how are you holding up?"], "Cómo está ella", ["No ha dormido", "No ha comido", "Tiene apoyo"],
                [["I haven't slept in two days.", "No he dormido en dos días.", 0], ["I can't eat.", "No puedo comer.", 1], ["My sister's helping me.", "Mi hermana me está ayudando.", 2]], "{How are you holding up?}: ¿cómo va aguantando? Una pregunta muy cálida."]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "¿Cómo está de verdad?", what: "Oliver, el gato de la señora Green, tiene diecinueve años. Ayúdela a pensar en cómo son sus días.", steps: [
          interview("Calidad de vida", { setting: "Consultorio tranquilo. La señora Green tiene a Oliver en las piernas.", patient: "Ms. Green", chartTitle: "Notas para la doctora",
            intro: "Pregunte despacio, en voz alta. Escuche la respuesta y anótela.",
            goals: [
              ["si Oliver todavía come.", ["Is he still eating?", "Could you tell me if he's still eating?"], "Come", ["Sí, bien", "Solo de la mano", "Ya no"],
                [["Yes, he loves his food.", "Sí, le encanta su comida.", 0], ["Only if I feed him by hand.", "Solo si le doy en la mano.", 1], ["Not anymore.", "Ya no.", 2]]],
              ["si tiene más días buenos o malos.", ["Does he have more good days or bad days?"], "Días", ["Más buenos", "Mitad y mitad", "Más malos"],
                [["More good days, I think.", "Más buenos, creo.", 0], ["About half and half.", "Como mitad y mitad.", 1], ["More bad days now.", "Ahora, más malos.", 2]]],
              ["qué cosas le gustaban a él.", ["What does he love to do?", "What did he love to do?"], "Le gusta", ["Dormir al sol", "Subirse a la cama con ella", "Mirar pájaros"],
                [["Sleeping in the sun.", "Dormir al sol.", 0], ["Climbing into bed with me. He can't anymore.", "Subirse a la cama conmigo. Ya no puede.", 1], ["Watching the birds.", "Mirar los pájaros.", 2]], "Si ya no puede hacer lo que más le gustaba, dígaselo a la doctora: es un dato importante."],
              ["qué le preocupa más.", ["What worries you the most?"], "Le preocupa", ["Que sufra", "Decidir demasiado pronto", "Decírselo a sus hijos"],
                [["That he's suffering and I can't tell.", "Que esté sufriendo y yo no me dé cuenta.", 0], ["That I'll do it too soon.", "Hacerlo demasiado pronto.", 1], ["Telling my kids.", "Decírselo a mis hijos.", 2]]],
              ["si quiere que alguien la acompañe.", ["Is there someone you'd like to have with you?"], "Compañía", ["Su hermana", "Sus hijos", "Nadie"],
                [["My sister. She'd want to say goodbye.", "Mi hermana. Querría despedirse.", 0], ["My kids are old enough, I think.", "Mis hijos ya tienen edad, creo.", 1], ["No. Just me and him.", "No. Solo él y yo.", 2]]]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "Preguntas sin respuesta fácil. Escuche, respire y conteste despacio. Luego compare.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta, sin prisa.", [
            human(sp("Mrs. Johnson", "Is he really gone?", "¿De veras se fue?", "Yes. I'm so sorry. He died this morning.", "Sí. Lo siento muchísimo. Murió esta mañana.")),
            human(sp("Susan", "How much time does he have?", "¿Cuánto tiempo le queda?", "I don't know. The doctor can talk to you about that. Would you like me to call him?", "No lo sé. El doctor puede hablar con usted de eso. ¿Quiere que lo llame?")),
            human(sp("Susan", "Can he hear me?", "¿Me puede oír?", "He might. Talk to him. Hold his hand.", "Puede que sí. Háblele. Tómele la mano.")),
            vet(sp("Mr. Cooper", "Am I giving up on him?", "¿Me estoy rindiendo?", "No. You're making sure he doesn't suffer.", "No. Está haciendo que no sufra.")),
            vet(sp("Ms. Green", "Will he know I'm there?", "¿Sabrá que estoy ahí?", "I think so. He knows your voice and your hands.", "Creo que sí. Conoce su voz y sus manos.")),
            sp("Mr. Turner", "Are you mad at me?", "¿Está enojada conmigo?", "Not at all. I'm sorry if it sounded that way.", "Para nada. Perdón si sonó así."),
            sp("Mr. Brooks", "I'm scared to go home by myself.", "Me da miedo irme solo a casa.", "Thank you for telling me. What worries you the most?", "Gracias por decírmelo. ¿Qué es lo que más le preocupa?"),
            sp("Denise", "Rough day, huh?", "Día difícil, ¿eh?", "Yeah. Do you have a minute? I'd like to talk.", "Sí. ¿Tienes un minuto? Quisiera hablar.")
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Vaya despacio y diga exactamente lo que oye, también lo difícil.", steps: [
          human(interpret("La mamá de Rosa", "Hable en primera persona. En la vida real, una noticia así se da siempre con un intérprete calificado, nunca con un familiar ni con un compañero que ayuda.", [
            ["Dr. Patel", "Thank you for coming. Would you like to sit down?", "Gracias por venir. ¿Quiere sentarse?", "es"],
            ["Rosa", "How is my mother?", "¿Cómo está mi mamá?", "en"],
            ["Dr. Patel", "She's very sick. The infection is in her blood.", "Está muy enferma. La infección está en la sangre.", "es"],
            ["Rosa", "Is she going to die?", "¿Se va a morir?", "en"],
            ["Dr. Patel", "She might. We're doing everything we can.", "Es posible. Estamos haciendo todo lo que podemos.", "es"],
            ["Rosa", "Could I see her now?", "¿La podría ver ahora?", "en"],
            ["Dr. Patel", "Yes, of course. Grace will go with you.", "Sí, por supuesto. Grace la acompaña.", "es"]
          ])),
          vet(interpret("La gata de Rosa", "Hable en primera persona, como si usted fuera quien habla.", [
            ["Dr. Reed", "Her kidneys aren't working anymore.", "Sus riñones ya no funcionan.", "es"],
            ["Rosa", "Is there anything we can do?", "¿Hay algo que podamos hacer?", "en"],
            ["Dr. Reed", "We can keep her comfortable for a few days.", "Podemos hacer que esté cómoda unos días.", "es"],
            ["Rosa", "My children want to say goodbye.", "Mis hijos se quieren despedir.", "en"],
            ["Dr. Reed", "Of course. Bring them this afternoon.", "Por supuesto. Tráigalos esta tarde.", "es"],
            ["Rosa", "What should I tell them?", "¿Qué les digo?", "en"],
            ["Dr. Reed", "Tell them the truth, in simple words. We'll help you.", "Dígales la verdad, con palabras sencillas. Nosotros le ayudamos.", "es"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted acompaña a alguien. No hay una sola respuesta correcta: elija lo que diría, dígalo despacio y oiga un modelo.", steps: [
          human(role("Un hijo enojado", "Kevin lleva horas sin noticias de su papá, que está en una operación. Está furioso, y debajo del enojo hay miedo.", "Kevin", {
            start: ["This is ridiculous! Nobody tells me anything!", "¡Esto es ridículo! ¡Nadie me dice nada!", ["Diga que ve que está molesto y pídale que le cuente.", "I can see you're upset. Tell me what's going on.", "tell"]],
            tell: ["They said two hours. It's been four!", "Dijeron dos horas. ¡Ya van cuatro!", ["Reconozca que es mucho y discúlpese.", "Four hours is a long time. I'm sorry nobody talked to you.", "sorry"], ["Diga que debieron avisarle.", "You're right. We should have told you.", "sorry"]],
            sorry: ["So what's happening? Did something go wrong?", "¿Entonces qué pasa? ¿Algo salió mal?", ["Diga que no lo sabe, pero que lo va a averiguar ahora.", "I don't know, but I'm going to find out right now.", "wait"]],
            wait: ["How long is that going to take?", "¿Y cuánto va a tardar eso?", ["Diga que vuelve en diez minutos, con noticias o sin ellas.", "I'll be back in ten minutes, even if I don't have any news.", "calm"]],
            calm: ["Okay. Sorry I yelled. I'm just… he's all I've got.", "Está bien. Perdón por gritar. Es que… es lo único que tengo.", ["Diga que lo entiende y ofrézcale algo.", "I understand. Would you like some coffee while you wait?", "end"], ["Diga que debe de dar mucho miedo.", "This must be really scary. I'll stay in touch.", "end"]],
            end: ["Yeah. Thank you. Really.", "Sí. Gracias. De veras."]
          })),
          vet(role("Una llamada después", "Una semana después de la muerte de Rocky, usted llama al señor Cooper para saber cómo está.", "Mr. Cooper", {
            start: ["Hello?", "¿Bueno?", ["Preséntese, de la clínica, y diga que llama para saber cómo está.", "Hi, Mr. Cooper. This is Ana from the clinic. I'm calling to see how you're doing.", "how"]],
            how: ["Oh. That's nice of you. It's… quiet here.", "Ah. Qué amable. Aquí todo está… muy callado.", ["Diga que se lo imagina, que Rocky era muy especial.", "I can imagine. Rocky was very special.", "miss"], ["Diga que lo siente mucho.", "I'm so sorry.", "miss"]],
            miss: ["I still open the door and wait for him. Isn't that silly?", "Todavía abro la puerta y lo espero. ¿No es una tontería?", ["Diga que no, para nada; lo quiso mucho tiempo.", "Not at all. You loved him for a long time.", "tell"]],
            tell: ["Twelve years. He used to steal my socks.", "Doce años. Me robaba los calcetines.", ["Pídale que le cuente más de él.", "Tell me more about him.", "story"]],
            story: ["Ha! He'd hide them under the couch. I found six yesterday.", "¡Ja! Los escondía debajo del sofá. Ayer encontré seis.", ["Diga que tienen la huella de su pata, cuando él quiera pasar.", "We have his paw print here, whenever you're ready.", "print"]],
            print: ["I'd like that. Maybe on Friday.", "Me gustaría. Quizás el viernes.", ["Ofrezca el número de un grupo de apoyo, si lo quiere.", "Of course. We also know a pet loss group, if you'd like the number.", "end"]],
            end: ["Maybe I would. Thanks for calling. It means a lot.", "Quizás sí. Gracias por llamar. Significa mucho."]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: estar ahí", what: "Denise tuvo un día terrible. Esta vez le toca a usted.", steps: [
          role("Ahora le toca a usted", "Encuentra a Denise sentada sola en el cuarto de descanso. Perdió a un paciente joven esta tarde.", "Denise", {
            start: ["Oh, hey. I'm fine.", "Ah, hola. Estoy bien.", ["Diga que supo lo de su paciente y que lo siente.", "I heard about your patient. I'm so sorry.", "heard"], ["Pregunte si puede sentarse con ella.", "Is it okay if I sit with you?", "sit"]],
            sit: ["Sure.", "Claro.", ["Diga que no tiene que hablar si no quiere.", "You don't have to talk if you don't want to.", "heard"]],
            heard: ["He was twenty-two. I keep seeing his mom's face.", "Tenía veintidós años. No dejo de ver la cara de su mamá.", ["Diga que no se imagina lo duro que es.", "I can't imagine how hard that is.", "blame"]],
            blame: ["Maybe if I had called the doctor sooner…", "Quizás si hubiera llamado antes al doctor…", ["Diga que hizo todo lo que pudo.", "You did everything you could.", "tired"], ["Diga que él no estuvo solo.", "You were with him. He wasn't alone.", "tired"]],
            tired: ["I'm so tired, and I still have three patients.", "Estoy muy cansada, y todavía tengo tres pacientes.", ["Ofrezca cubrirla quince minutos.", "I'll cover for you for fifteen minutes. Go get some air.", "cover"]],
            cover: ["You remembered that, huh?", "Te acordaste de eso, ¿eh?", ["Diga que ella hizo lo mismo por usted.", "You did the same for me.", "end"]],
            end: ["Thanks for having my back. I mean it.", "Gracias por apoyarme. Lo digo en serio."]
          })
        ] })
      ]
    }
  });
})(window.Kit);
