/* Lesson 7 · Emergencies / Emergencias.
   Hospital: a man who fell off a ladder, and his son. Clinic: a dog that ate rat poison, and her owner.
   Team: a code, with short orders repeated back. All sentences were written for this course; no drug doses are given.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, write, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 7, track: "core",
    titleEn: "Emergencies", titleEs: "Emergencias",
    subtitle: { both: "Preguntar qué pasó cuando no hay tiempo, dar órdenes cortas y calmar a quien está al lado. Y trabajar en equipo durante un código.",
      human: "Preguntar qué pasó cuando no hay tiempo, dar órdenes cortas y calmar a la familia. Y trabajar en equipo durante un código.",
      vet: "Preguntar qué pasó cuando no hay tiempo, dar órdenes cortas y cuidar también al dueño. Y trabajar en equipo durante un código." },
    goal: { both: "Al terminar podrá averiguar qué pasó en una emergencia, entender un relato rápido en pasado, dar y repetir órdenes cortas, y calmar a un familiar o a un dueño.",
      human: "Al terminar podrá averiguar qué pasó en una emergencia, entender un relato rápido en pasado, dar y repetir órdenes cortas, y calmar a un familiar.",
      vet: "Al terminar podrá averiguar qué pasó en una emergencia, entender un relato rápido en pasado, dar y repetir órdenes cortas, y cuidar al dueño." },
    goals: [
      ["Puedo preguntar qué pasó, cuándo y cómo.", "I can ask what happened, when and how."],
      ["Puedo entender y contar un accidente: He was cleaning when he fell.", "I can tell the story of an accident."],
      ["Puedo hablar con el familiar de un herido.", "I can talk to an injured patient's family.", "human"],
      ["Puedo atender un envenenamiento y cuidar al dueño.", "I can handle a poisoning and look after the owner.", "vet"],
      ["Puedo dar órdenes cortas y pedir ayuda a gritos.", "I can give short orders and call for help."],
      ["Uso bien los pasados irregulares más comunes.", "I can use common irregular past verbs."],
      ["Puedo repetir una orden durante un código.", "I can repeat an order back during a code.", "team"]
    ],

    words: [
      { title: "Qué pasó", decks: [
        { title: "Accidentes", words: [
          w("accident", "el accidente", "n", "ÁK-si-dent"),
          w("He fell off a ladder.", "Se cayó de una escalera (de mano).", "p", "", { note: "{ladder} es la escalera de mano; las escaleras de un edificio son {stairs}." }),
          w("He hit his head.", "Se golpeó la cabeza.", "p", "ji jit jis JED"),
          w("She got burned.", "Se quemó.", "p", "shi got BERND"),
          w("She was hit by a car.", "La atropelló un carro.", "p", ""),
          w("He cut himself.", "Se cortó.", "p", "ji CAT jim-self"),
          w("She got bitten.", "La mordieron.", "p", "shi got BÍ-ten"),
          w("He's choking.", "Se está ahogando (con algo).", "p", "jis CHÓU-king", { note: "{choking}: algo le tapa la garganta. {drowning}: ahogarse en agua." }),
          w("He collapsed.", "Se desplomó.", "p", "ji co-LÁPST"),
          w("wound", "la herida", "n", "uúnd"),
          w("crash", "el choque; el golpe fuerte", "n", "crash")
        ] },
        { title: "Estado del paciente", words: [
          w("awake", "despierto, consciente", "a", "a-UÉIK"),
          w("unconscious", "inconsciente", "a", "an-CÓN-shes"),
          w("He's not breathing.", "No respira.", "p", "jis not BRÍ-ding"),
          w("There's no pulse.", "No hay pulso.", "p", "ders nóu PALS"),
          w("pale", "pálido", "a", "péil"),
          w("He isn't making sense.", "Dice cosas sin sentido.", "p", ""),
          w("in shock", "en estado de shock", "p", "in SHOK"),
          w("Is he going to make it?", "¿Se va a salvar?", "p", "", { note: "{to make it}: sobrevivir, lograrlo. Nadie pregunta aquí por «hacer» algo." }),
          w("It wasn't your fault.", "No fue su culpa.", "p", "it UÁS-ent iur FOLT")
        ] }
      ] },
      { title: "Actuar rápido", decks: [
        { title: "Pedir ayuda", words: [
          w("I need help in here!", "¡Necesito ayuda aquí!", "p", "ái nid JELP in jíer"),
          w("Call nine one one!", "¡Llamen al 911!", "p", "col náin uán UÁN"),
          w("Stay with me.", "Quédese conmigo. No se duerma.", "p", "stéi UÍTH mi"),
          w("Don't move.", "No se mueva.", "p", "dóunt MUV"),
          w("Can you hear me?", "¿Me oye?", "p", "can iu JÍER mi"),
          w("Squeeze my hand.", "Apriéteme la mano.", "p", "skuís mái JAND"),
          w("Press here, hard.", "Presione aquí, fuerte.", "p", "pres jíer JARD"),
          w("Step back, please.", "Hágase para atrás, por favor.", "p", "step BAK, plis"),
          w("Hurry!", "¡Rápido!", "p", "JÉ-ri"),
          w("ambulance", "la ambulancia", "n", "ÁM-biu-lens"),
          w("stretcher", "la camilla", "n", "STRÉ-cher")
        ] },
        { title: "Preguntas rápidas", words: [
          w("What time did it happen?", "¿A qué hora pasó?", "p", ""),
          w("How far did he fall?", "¿De qué altura se cayó?", "p", ""),
          w("Did he pass out?", "¿Perdió el conocimiento?", "p", ""),
          w("Did you see it happen?", "¿Usted lo vio?", "p", ""),
          w("How much was missing?", "¿Cuánto faltaba?", "p", ""),
          w("What was he doing?", "¿Qué estaba haciendo?", "p", "uát uás ji DÚING"),
          w("Is anyone else hurt?", "¿Hay alguien más herido?", "p", "")
        ] }
      ] },
      vet({ title: "Animales en peligro", decks: [
        { title: "Envenenamientos", words: [
          w("rat poison", "el veneno para ratas", "n", "RAT póison"),
          w("to swallow", "tragar", "v", "tu SUÓ-lou"),
          w("He got into the chocolate.", "Se metió en el chocolate.", "p", "", { note: "{to get into} + cosa: encontrarla y comérsela. Lo dicen mucho de perros y de niños." }),
          w("grapes and raisins", "las uvas y las pasas", "n", "gréips and RÉI-sens", { note: "Peligrosas para los perros, igual que el chocolate, la cebolla y el xilitol." }),
          w("antifreeze", "el anticongelante", "n", "ÁN-ti-fris"),
          w("to make her throw up", "hacerla vomitar", "v", ""),
          w("Good thinking.", "Buena idea.", "p", "gud THÍN-king"),
          w("It bit someone.", "Mordió a alguien.", "p", "")
        ] }
      ] }),
      team({ title: "El código", decks: [
        { title: "Órdenes de un código", words: [
          w("code blue", "el código azul (paro cardíaco)", "n", "cóud BLU"),
          w("compressions", "las compresiones", "n", "com-PRÉ-shens"),
          w("crash cart", "el carro de paro", "n", "KRASH cart"),
          w("Hold compressions.", "Paren las compresiones.", "p", "", { note: "Aquí {hold} es «parar un momento», no «sostener»." }),
          w("Clear!", "¡Despejen! ¡Nadie lo toque!", "p", "clíer"),
          w("Shock delivered.", "Descarga dada.", "p", "shok di-LÍ-verd"),
          w("I've got a pulse.", "Tengo pulso.", "p", "áiv got a PALS"),
          w("Can someone take over?", "¿Alguien me releva?", "p", ""),
          w("Switch!", "¡Cambio!", "p", "suích"),
          w("I'm on it.", "Yo me encargo.", "p", "áim ÓN it"),
          w("Who's keeping time?", "¿Quién lleva el tiempo?", "p", "")
        ] }
      ] })
    ],

    vocabulary: {
      what: "Accidentes, órdenes cortas y preguntas rápidas. En una emergencia las frases son de tres o cuatro palabras.",
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        match("Órdenes cortas", "Toque una orden y luego su significado.", [["Stay with me.", "Quédese conmigo."], ["Don't move.", "No se mueva."], ["Step back, please.", "Hágase para atrás, por favor."], ["Press here, hard.", "Presione aquí, fuerte."], ["Squeeze my hand.", "Apriéteme la mano."]]),
        items("¿Qué hace usted primero?", "", [
          mc("{He's choking!} ¿Qué pasa?", ["Algo le tapa la garganta.", "Tiene tos desde ayer.", "Se está riendo."], 0, "{choking}: se ahoga con algo."),
          mc("{She collapsed in the hallway.} ¿Qué pasó?", ["Se desplomó en el pasillo.", "Se perdió en el pasillo."], 0, "{to collapse}: desplomarse."),
          mc("{Is he going to make it?} ¿Qué quiere saber la familia?", ["Si va a sobrevivir", "Si va a llegar a tiempo a la cita", "Quién lo va a operar"], 0, "{to make it}: salvarse, lograrlo."),
          vet(mc("{He got into the trash.} ¿Qué hizo el perro?", ["Se metió en la basura y comió de ahí.", "Se cayó en la basura."], 0, "{to get into}: encontrar algo y comérselo.")),
          team(mc("{Hold compressions.} Usted:", ["Sigue con las compresiones", "Para las compresiones"], 1, "En un código, {hold} es parar un momento."))
        ]),
        items("Escuche", "Escuche y elija lo que oyó.", [
          ml("He was hit by a car.", "¿Qué pasó?", ["Lo atropelló un carro.", "Chocó su carro.", "Se cayó del carro."], 0, "{hit by a car}: atropellado."),
          ml("What was he doing?", "¿Qué le preguntan?", ["Qué estaba haciendo", "Dónde estaba", "Cómo está"], 0, "{What was he doing?}"),
          ml("Can you hear me?", "¿Qué quiere saber la enfermera?", ["Si la oye", "Si está aquí", "Si le duele"], 0, "{hear}: oír. Suena casi igual que {here}, aquí."),
          vet(ml("The chocolate is gone.", "¿Qué pasó con el chocolate?", ["Ya no está.", "Está en la mesa.", "Se echó a perder."], 0, "{gone}: ya no está.")),
          team(ml("I'm getting tired. Can someone take over?", "¿Qué pide?", ["Que alguien lo releve", "Que traigan el carro", "Que paren"], 0, "{to take over}: relevar."))
        ]),
        items("La que sobra", "", [
          odd(["awake", "unconscious", "pale", "ladder"], 3, "Tres describen a un paciente; {ladder} es una escalera de mano."),
          vet(odd(["grapes", "chocolate", "antifreeze", "leash"], 3, "Tres son venenosos para un perro; {leash} es la correa."))
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-ambulance", mc("¿Qué es esto?", ["{ambulance}", "{stretcher}", "{crash}"], 0, "{ambulance}: la ambulancia.")),
          withPic("w-felladder", mc("¿Qué es esto?", ["{He cut himself.}", "{He fell off a ladder.}", "{He's choking.}"], 1, "{He fell off a ladder.}: se cayó de una escalera.")),
          withPic("w-stretcher", mc("¿Qué es esto?", ["{ambulance}", "{wound}", "{stretcher}"], 2, "{stretcher}: la camilla. {ambulance} es el vehículo.")),
          withPic("w-burned", mc("¿Qué es esto?", ["{She got bitten.}", "{She got burned.}", "{She was hit by a car.}"], 1, "{She got burned.}: se quemó.")),
          withPic("w-presshere", mc("¿Qué es esto?", ["{Press here, hard.}", "{Step back, please.}", "{Squeeze my hand.}"], 0, "{Press here, hard.}: presione aquí, fuerte.")),
          withPic("w-unconscious", mc("¿Qué es esto?", ["{awake}", "{in shock}", "{unconscious}"], 2, "{unconscious}: inconsciente.")),
          vet(withPic("w-grapes", mc("¿Qué es esto?", ["{rat poison}", "{grapes and raisins}", "{antifreeze}"], 1, "{grapes and raisins}: las uvas y las pasas."))),
          vet(withPic("w-antifreeze", mc("¿Qué es esto?", ["{antifreeze}", "{rat poison}", "{to swallow}"], 0, "{antifreeze}: el anticongelante."))),
          team(withPic("w-crashcart", mc("¿Qué es esto?", ["{compressions}", "{code blue}", "{crash cart}"], 2, "{crash cart}: el carro de paro."))),
          team(withPic("w-clear", mc("¿Qué es esto?", ["{Hold compressions.}", "{Clear!}", "{Switch!}"], 1, "{Clear!}: nadie toca al paciente.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted. En una emergencia, corto y claro.", steps: [
        aloud("Corto y claro", "Dígalo en voz alta y luego toque el botón para ver y oír una buena manera de decirlo.", [
          ask("Grite que necesita ayuda aquí.", "I need help in here!", "¡Necesito ayuda aquí!"),
          ask("Pregunte si lo oye.", "Can you hear me?", "¿Me oye?"),
          ask("Diga que no se mueva.", "Don't move.", "No se mueva."),
          ask("Pregunte qué pasó.", "What happened?", "¿Qué pasó?"),
          human(ask("Pregunte si perdió el conocimiento.", "Did he pass out?", "¿Perdió el conocimiento?")),
          vet(ask("Pregunte si trajo la caja.", "Did you bring the box?", "¿Trajo la caja?")),
          ask("Pida a un familiar que se haga para atrás.", "Step back, please. We're taking care of him.", "Hágase para atrás, por favor. Lo estamos atendiendo."),
          ask("Diga que no fue su culpa.", "It wasn't your fault.", "No fue su culpa."),
          team(ask("Diga que usted se encarga.", "I'm on it.", "Yo me encargo.")),
          team(ask("Pida que alguien lo releve.", "Can someone take over?", "¿Alguien me releva?"))
        ])
      ] }
    },

    encounter: {
      what: { both: "El señor Turner llega después de caerse de una escalera; Daisy se comió un veneno; y el equipo entra corriendo al cuarto seis.",
        human: "El señor Turner llega después de caerse de una escalera, y el equipo entra corriendo al cuarto seis.",
        vet: "Daisy se comió un veneno en el garaje, y el equipo entra corriendo al cuarto seis." },
      left: ["Grace", "Dr. Patel", "Megan", "Dr. Reed", "Dr. Shah", "Denise"],
      lines: [
        // 0–22: the hospital
        ["Grace", "What happened?", "¿Qué pasó?"],
        ["Kevin", "My dad fell off a ladder. He was cleaning the gutters when it slipped.", "Mi papá se cayó de una escalera. Estaba limpiando las canaletas cuando se resbaló."],
        ["Grace", "When did it happen?", "¿Cuándo pasó?"],
        ["Kevin", "About forty minutes ago. I was mowing the lawn, and I heard a crash.", "Hace unos cuarenta minutos. Yo estaba cortando el pasto y oí un golpe."],
        ["Grace", "How far did he fall?", "¿De qué altura se cayó?"],
        ["Kevin", "Maybe ten feet. He landed on his side.", "Quizás diez pies. Cayó de lado."],
        ["Grace", "Did he pass out?", "¿Perdió el conocimiento?"],
        ["Kevin", "For a few seconds, I think. When I got to him, he was talking, but he wasn't making sense.", "Unos segundos, creo. Cuando llegué, estaba hablando, pero decía cosas sin sentido."],
        ["Dr. Patel", "Mr. Turner, I'm Dr. Patel. Don't move your neck. Do you know where you are?", "Señor Turner, soy el doctor Patel. No mueva el cuello. ¿Sabe dónde está?"],
        ["Mr. Turner", "In the hospital. My leg… it really hurts.", "En el hospital. La pierna… me duele mucho."],
        ["Dr. Patel", "I know. We're going to give you something for that. Can you move your toes?", "Lo sé. Le vamos a dar algo para eso. ¿Puede mover los dedos de los pies?"],
        ["Mr. Turner", "Yeah. But it hurts when I breathe, too.", "Sí. Pero también me duele al respirar."],
        ["Dr. Patel", "Grace, he needs two IVs, a chest X-ray and a CT of his head.", "Grace, necesita dos vías, una radiografía de tórax y una tomografía de la cabeza."],
        ["Grace", "Two IVs, chest X-ray, CT head. I'm on it.", "Dos vías, radiografía de tórax, tomografía de la cabeza. Yo me encargo."],
        ["Grace", "Kevin, does your dad take a blood thinner?", "Kevin, ¿su papá toma un anticoagulante?"],
        ["Kevin", "Yes! For his heart. I forgot to tell the ambulance.", "¡Sí! Para el corazón. Se me olvidó decírselo a los de la ambulancia."],
        ["Grace", "That's really important. Do you know the name of it?", "Eso es muy importante. ¿Sabe cómo se llama?"],
        ["Kevin", "No, but I took a picture of the bottle once. Here.", "No, pero una vez le saqué una foto al frasco. Tenga."],
        ["Grace", "That's perfect.", "Perfecto."],
        ["Kevin", "Is he going to make it? I was supposed to hold the ladder.", "¿Se va a salvar? Yo tenía que detener la escalera."],
        ["Grace", "He's awake, and he's talking. Those are good signs. It wasn't your fault, Kevin.", "Está despierto y está hablando. Son buenas señales. No fue su culpa, Kevin."],
        ["Kevin", "Can I stay with him?", "¿Me puedo quedar con él?"],
        ["Grace", "Stand right here, where he can see you. Talk to him.", "Quédese aquí, donde lo pueda ver. Háblele."],
        // 23–41: the vet clinic
        ["Mrs. Walker", "Please help! I think Daisy ate rat poison!", "¡Ayúdenme, por favor! ¡Creo que Daisy se comió veneno para ratas!"],
        ["Megan", "Okay, I've got her. Come with me. When did she eat it?", "Bien, la tengo. Venga conmigo. ¿Cuándo se lo comió?"],
        ["Mrs. Walker", "I'm not sure. I was making dinner, and when I went out to the garage, the box was open.", "No estoy segura. Estaba haciendo la cena, y cuando salí al garaje, la caja estaba abierta."],
        ["Megan", "What time was that?", "¿A qué hora fue eso?"],
        ["Mrs. Walker", "Around six. I saw her in the kitchen at five thirty, and she was fine.", "Como a las seis. La vi en la cocina a las cinco y media, y estaba bien."],
        ["Megan", "So, less than an hour ago. Did you bring the box?", "Entonces, hace menos de una hora. ¿Trajo la caja?"],
        ["Mrs. Walker", "Yes, it's in my bag.", "Sí, está en mi bolsa."],
        ["Megan", "Good thinking. Dr. Reed! Daisy ate rat poison less than an hour ago. Here's the box.", "Buena idea. ¡Doctora Reed! Daisy comió veneno para ratas hace menos de una hora. Aquí está la caja."],
        ["Dr. Reed", "This kind stops the blood from clotting. How much was missing?", "Este tipo impide que la sangre coagule. ¿Cuánto faltaba?"],
        ["Mrs. Walker", "About half. Is she going to die?", "Como la mitad. ¿Se va a morir?"],
        ["Dr. Reed", "You got here fast, and that gives her a very good chance. We're going to make her throw up right now.", "Llegó rápido, y eso le da muy buenas posibilidades. Vamos a hacerla vomitar ahora mismo."],
        ["Mrs. Walker", "But she looks normal. She was wagging her tail in the car.", "Pero se ve normal. En el carro iba moviendo la cola."],
        ["Dr. Reed", "With this poison, dogs often don't look sick for several days. She'll need medicine and blood tests for a few weeks.", "Con este veneno, muchas veces los perros no se ven enfermos hasta varios días después. Va a necesitar medicina y análisis durante unas semanas."],
        ["Megan", "Mrs. Walker, you're shaking. Sit down. Did you touch the poison?", "Señora Walker, está temblando. Siéntese. ¿Tocó el veneno?"],
        ["Mrs. Walker", "Yes, I picked it up with my hands.", "Sí, lo recogí con las manos."],
        ["Megan", "Then let's wash your hands. The sink is right here. Are there any children at home?", "Entonces vamos a lavarle las manos. El lavabo está aquí mismo. ¿Hay niños en su casa?"],
        ["Mrs. Walker", "My granddaughter! She was playing in the garage this afternoon.", "¡Mi nieta! Estuvo jugando en el garaje esta tarde."],
        ["Megan", "Call home now and ask if she touched it. If she did, call Poison Control. I'll write down the number.", "Llame a su casa ahora y pregunte si lo tocó. Si lo tocó, llame a Poison Control. Le escribo el número."],
        ["Mrs. Walker", "Okay. Thank you, Megan. My hands won't stop shaking.", "Está bien. Gracias, Megan. No me dejan de temblar las manos."],
        // 42–62: the team
        ["Luis", "I need help! Room six! He's not breathing!", "¡Necesito ayuda! ¡Cuarto seis! ¡No respira!"],
        ["Denise", "I'm coming! Luis, start compressions. I'm calling the code.", "¡Voy! Luis, empieza las compresiones. Yo llamo el código."],
        ["Luis", "Starting compressions.", "Empiezo las compresiones."],
        ["Denise", "Code blue, room six. The cart is on its way.", "Código azul, cuarto seis. El carro viene en camino."],
        ["Dr. Shah", "I'm Dr. Shah, and I'm leading this code. What happened?", "Soy la doctora Shah y dirijo este código. ¿Qué pasó?"],
        ["Luis", "It's Mr. Johnson. He was talking to me, and then he stopped answering. There was no pulse.", "Es el señor Johnson. Estaba hablando conmigo y de pronto dejó de contestar. No había pulso."],
        ["Dr. Shah", "Okay. Denise, put the pads on, please.", "Bien. Denise, pon los parches, por favor."],
        ["Denise", "Putting the pads on. Pads are on.", "Pongo los parches. Parches puestos."],
        ["Dr. Shah", "Hold compressions. Everybody clear?", "Paren las compresiones. ¿Todos despejados?"],
        ["Denise", "Clear!", "¡Despejado!"],
        ["Dr. Shah", "Shock delivered. Go back to compressions.", "Descarga dada. Vuelvan a las compresiones."],
        ["Luis", "Back on compressions. I'm getting tired. Can someone take over?", "De vuelta a las compresiones. Me estoy cansando. ¿Alguien me releva?"],
        ["Denise", "I'm right behind you. Ready? Switch!", "Estoy detrás de ti. ¿Listo? ¡Cambio!"],
        ["Dr. Shah", "Hold compressions. I've got a pulse.", "Paren las compresiones. Tengo pulso."],
        ["Denise", "We've got a pulse!", "¡Tenemos pulso!"],
        ["Dr. Shah", "Good work, everybody. Luis, please write down the time.", "Buen trabajo, todos. Luis, anota la hora, por favor."],
        ["Luis", "Six fifty-two. It's written down.", "Seis cincuenta y dos. Anotado."],
        ["Dr. Shah", "Where's his wife?", "¿Dónde está su esposa?"],
        ["Luis", "She went to get coffee just before it happened.", "Fue por un café justo antes de que pasara."],
        ["Dr. Shah", "I'll go and talk to her. You called for help fast, Luis. That made the difference.", "Voy a hablar con ella. Pediste ayuda rápido, Luis. Eso marcó la diferencia."],
        ["Denise", "Come on. Let's sit down for five minutes and talk about it.", "Ven. Vamos a sentarnos cinco minutos y a hablar de esto."]
      ],
      expressions: [
        ["Averiguar", "What happened?", "¿Qué pasó?"],
        ["Averiguar", "How far did he fall?", "¿De qué altura se cayó?", "human"],
        ["Averiguar", "Did he pass out?", "¿Perdió el conocimiento?", "human"],
        ["Averiguar", "How much was missing?", "¿Cuánto faltaba?", "vet"],
        ["Averiguar", "Did you bring the box?", "¿Trajo la caja?", "vet"],
        ["Dar órdenes", "Don't move your neck.", "No mueva el cuello.", "human"],
        ["Dar órdenes", "Come with me.", "Venga conmigo."],
        ["Calmar a la familia", "He's awake, and he's talking. Those are good signs.", "Está despierto y está hablando. Son buenas señales.", "human"],
        ["Calmar a la familia", "It wasn't your fault.", "No fue su culpa."],
        ["Calmar al dueño", "You got here fast, and that gives her a very good chance.", "Llegó rápido, y eso le da muy buenas posibilidades.", "vet"],
        ["En un código", "Starting compressions.", "Empiezo las compresiones."],
        ["En un código", "I'm on it.", "Yo me encargo."],
        ["En un código", "Can someone take over?", "¿Alguien me releva?"]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "La tarde en que llegó el señor Turner. Su hijo cuenta lo que pasó.", steps: [
          K.intro("Emergencias, un sábado por la tarde.", "Así llegó el señor Turner, unos días antes de su operación de la pierna. Kevin habla rápido y tiene miedo.",
            [["Grace", "enfermera"], ["Dr. Patel", "el médico"], ["Mr. Turner", "se cayó de una escalera"], ["Kevin", "su hijo"]], "Fíjese en qué estaba pasando y qué pasó de golpe."),
          scene("Qué pasó", 0, 7, "Kevin cuenta el accidente.", "¿Qué estaba haciendo el señor Turner?", mc("¿Qué estaba haciendo el señor Turner cuando se cayó?", ["Limpiando las canaletas", "Cortando el pasto", "Pintando la casa"], 0, "{He was cleaning the gutters when it slipped.} El que cortaba el pasto era Kevin.")),
          scene("El equipo actúa", 8, 22, "Órdenes cortas, un dato importante y un hijo que se siente culpable.", "¿Qué se le olvidó a Kevin?", mc("¿Qué se le olvidó a Kevin decir a los de la ambulancia?", ["Que su papá toma un anticoagulante", "Que su papá es alérgico a la penicilina", "Que se cayó"], 0, "{For his heart. I forgot to tell the ambulance.} Con un golpe en la cabeza, es urgente saberlo.")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tf("Mr. Turner passed out for a few seconds.", "El señor Turner perdió el conocimiento unos segundos.", true, "{For a few seconds, I think.}"),
            tfl("It happened four hours ago.", "Pasó hace cuatro horas.", false, "{About forty minutes ago.}"),
            tf("Mr. Turner can move his toes.", "El señor Turner puede mover los dedos de los pies.", true, "{Yeah. But it hurts when I breathe, too.}")
          ]),
          order("Lo que pasó, en orden", "Ponga en orden la historia de Kevin.", ["Mr. Turner was cleaning the gutters.", "The ladder slipped, and he fell.", "Kevin heard a crash.", "Mr. Turner passed out for a few seconds.", "The ambulance took him to the hospital."], "Primero lo que estaba pasando ({was cleaning}), luego lo que pasó ({slipped, fell, heard}).")
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "Daisy se comió un veneno. Hay que actuar en minutos, y cuidar también a la señora Walker y a su nieta.", steps: [
          K.intro("La clínica, casi a la hora de cerrar.", "La señora Walker entra corriendo con Daisy en brazos.",
            [["Megan", "técnica veterinaria"], ["Dr. Reed", "la veterinaria"], ["Mrs. Walker", "la dueña de Daisy"]], "Fíjese en las preguntas: cuándo, cuánto y qué producto era."),
          scene("El veneno", 23, 33, "Megan pregunta mientras camina.", "¿Cuánto tiempo ha pasado?", mc("¿Cuánto tiempo ha pasado desde que Daisy se lo comió?", ["Menos de una hora", "Unas tres horas", "Un día"], 0, "Estaba bien a las cinco y media, y la caja estaba abierta a las seis.")),
          scene("Daisy, la dueña y la nieta", 34, 41, "Daisy se ve bien, y ese es el peligro. Megan piensa en las personas.", "¿Por qué es importante la nieta?", mc("¿Por qué pregunta Megan si hay niños en la casa?", ["Porque un niño pudo tocar el veneno", "Porque los niños asustan a Daisy", "Para saber quién cuida a Daisy"], 0, "{She was playing in the garage this afternoon.} Una emergencia de animales puede ser también de personas.")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("Daisy already looks very sick.", "Daisy ya se ve muy enferma.", false, "{She looks normal.} Con este veneno, eso no quiere decir que esté bien."),
            tf("Mrs. Walker brought the box.", "La señora Walker trajo la caja.", true, "{It's in my bag.} El producto exacto cambia el tratamiento."),
            tfl("Daisy will need medicine for a few weeks.", "Daisy va a necesitar medicina durante unas semanas.", true, "{for a few weeks}")
          ]),
          tap("Encuentre la línea", "Toque la línea que responde la pregunta.", [28, 31, 33, 35, 38], [
            ["¿Qué línea pregunta cuánto veneno se comió?", 31, "{How much was missing?}"],
            ["¿Qué línea da esperanza sin prometer?", 33, "{That gives her a very good chance.}"],
            ["¿Qué línea piensa en los niños?", 38, "{Are there any children at home?}"]
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "Un código azul. Órdenes cortas, y cada una se repite.", steps: [
          K.intro("Cuarto seis, a las siete menos diez.", "El señor Johnson deja de responder mientras habla con Luis. Esta escena es para practicar el idioma; los pasos clínicos los enseña su curso de reanimación.",
            [["Luis", "enfermero"], ["Denise", "enfermera"], ["Dr. Shah", "la doctora que dirige el código"]], "Fíjese en que cada orden se repite al hacerla."),
          scene("El código (1)", 42, 51, "Pedir ayuda, compresiones y parches.", "¿Qué hizo Luis primero?", mc("¿Qué hizo Luis primero?", ["Gritar pidiendo ayuda y decir el cuarto", "Buscar a la esposa", "Anotar la hora"], 0, "{I need help! Room six! He's not breathing!} Qué, dónde y por qué, en tres frases.")),
          scene("El código (2)", 52, 62, "El relevo, el pulso y lo que viene después.", "¿Qué dice Luis cuando se cansa?", mc("¿Qué hace Luis cuando se cansa?", ["Lo dice y pide relevo", "Sigue sin decir nada", "Se va del cuarto"], 0, "{I'm getting tired. Can someone take over?} Decirlo es parte del trabajo, no una debilidad.")),
          items("La orden y su eco", "Cada orden se contesta repitiéndola. Elija el eco correcto.", [
            mc("{Denise, put the pads on, please.}", ["{Okay.}", "{Putting the pads on.}"], 1, "Se repite la acción con -ing: así todos saben que se está haciendo."),
            mc("{Luis, start compressions.}", ["{Starting compressions.}", "{Yes, doctor, in a moment.}"], 0, "El eco, y a la vez la acción."),
            mc("{Write down the time, please.}", ["{Six fifty-two. It's written down.}", "{I think it's seven.}"], 0, "El dato exacto y la confirmación."),
            ml("Six fifty-two.", "¿Qué hora anota?", ["6:52", "6:25", "5:62"], 0, "{fifty-two}: 52.")
          ])
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y qué decir a quien espera noticias.", steps: [
          K.expr(),
          note("Emergencias en Estados Unidos", [
            "El número es el **911**. Diga primero **dónde está**, y luego qué pasó: {I'm at 200 Oak Street. A man isn't breathing.} Puede pedir un intérprete: {Spanish, please.}",
            "Para envenenamientos de personas, {Poison Control} atiende gratis las 24 horas en el **1-800-222-1222**. Para animales hay líneas aparte, y suelen cobrar.",
            "Con la familia, no prometa {He's going to be fine}. Diga lo que ve: {He's awake. The doctor is with him. I'll tell you as soon as I know more.}"
          ], [
            mc("Llama al 911. ¿Qué dice primero?", ["Dónde está", "Su nombre completo", "Cómo empezó todo"], 0, "Si se corta la llamada, al menos saben adónde ir."),
            mc("{Is he going to be okay?} Usted no lo sabe.", ["{Yes, don't worry.}", "{He's awake, and the doctor is with him. I'll tell you as soon as I know more.}"], 1, "Verdad, y algo a qué agarrarse.")
          ])
        ] }
      ]
    },

    grammar: [
      { title: "Estaba haciendo… cuando", en: "He was cleaning when he fell.", what: "Para contar un accidente hacen falta dos pasados: el fondo y el golpe.",
        explain: { what: "Lo que estaba pasando y lo que pasó de pronto.", steps: [
          still("El fondo y el golpe", "Es igual que en español: «estaba limpiando» (fondo) y «se cayó» (golpe).",
            [["Estaba limpiando cuando se cayó.", "He **was cleaning** when he **fell**."], ["Yo estaba cocinando y oí un golpe.", "I **was cooking**, and I **heard** a crash."], ["¿Qué estaba haciendo?", "What **was he doing**?"], ["Mientras dormían, empezó el fuego.", "**While** they **were sleeping**, the fire **started**."]]),
          table("La forma", "", ["", "fondo", "golpe"], [
            ["yo, él, ella", "{was + -ing}", "{fell, slipped, passed out}"], ["tú, nosotros, ellos", "{were + -ing}", ""], ["negación", "{He wasn't wearing a helmet.}", "{He didn't pass out.}"], ["pregunta", "{Were you driving?}", "{Did you hit your head?}"]
          ], { warn: "Para una acción corta que ya terminó, no use -ing: {He was falling} suena como si todavía estuviera en el aire." })
        ] },
        practice: { what: "Elegir y completar.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Estaba bajando las escaleras cuando se resbaló.", ["{She was going down the stairs when she slipped.}", "{She went down the stairs when she was slipping.}"], 0, "Fondo: {was going}. Golpe: {slipped}."),
            mc("¿Qué estaba haciendo usted?", ["{What did you doing?}", "{What were you doing?}"], 1, "{What were you doing?}"),
            mc("No llevaba cinturón.", ["{He wasn't wearing a seat belt.}", "{He wasn't wear a seat belt.}"], 0, "{wasn't wearing}. {seat belt}: cinturón de seguridad."),
            mc("Mientras comíamos, empezó a ahogarse.", ["{While we were eating, he started to choke.}", "{While we ate, he was starting to choke.}"], 0, "Fondo con {while}: {we were eating}. Golpe: {he started}."),
            vet(mc("Estaba jugando en el patio cuando la mordió una víbora.", ["{She was playing in the yard when a snake bit her.}", "{She played in the yard when a snake was biting her.}"], 0, "Golpe: {bit}."))
          ]),
          gap("Un accidente en la cocina", "Toque la palabra que va en cada hueco.", "I ___ making soup when the phone ___. While I was ___, my son ___ the pot. The hot soup ___ on his arm.",
            [["was", "estaba", "{I was making}"], ["rang", "sonó", "{ring} → {rang}"], ["talking", "hablando", "{while I was talking}"], ["pulled", "jaló", "Acción corta: {pulled}"], ["fell", "cayó", "{fall} → {fell}"]],
            ["were", "falling"], "Esa palabra no va aquí.", "Estaba haciendo sopa cuando sonó el teléfono. Mientras hablaba, mi hijo jaló la olla. La sopa caliente le cayó en el brazo."),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("¿Qué estaba haciendo él?", null, "What was he doing?", [], ["{What was he…?}", "{…doing}"], "{What was he doing?}"),
            ty("Él estaba manejando cuando se desmayó.", null, "He was driving when he passed out.", ["He was driving when he fainted."], ["{He was driving…}", "{…when he passed out}"], "{He was driving when he passed out.}")
          ])
        ] },
        use: { what: "Cuente un accidente.", steps: [
          frame("¿Qué pasó?", "Elija y arme la historia de un accidente. Luego cuéntela en voz alta y grábela.", "She was riding her bike when a car hit her. She hit her head, but she didn't pass out. It happened about an hour ago.", "Iba en bicicleta cuando la golpeó un carro. Se golpeó la cabeza, pero no perdió el conocimiento. Pasó hace como una hora.", [
            ["{1}", "El fondo", ["qué estaba pasando", ["She was riding her bike", "iba en bicicleta"], ["He was working on the roof", "trabajaba en el techo"], ["The dog was playing in the street", "el perro jugaba en la calle"]]],
            ["when {1}.", "El golpe", ["qué pasó de pronto", ["a car hit her", "la golpeó un carro"], ["he slipped", "se resbaló"], ["a car hit him", "lo golpeó un carro"]]],
            ["It happened {1}.", "Cuándo pasó", ["cuándo", ["about an hour ago", "hace como una hora"], ["ten minutes ago", "hace diez minutos"], ["this morning", "esta mañana"]]]
          ])
        ] }
      },
      { title: "Pasados irregulares", en: "fell · hit · broke · bit", what: "Los verbos de una emergencia casi nunca terminan en -ed. Son pocos: vale la pena sabérselos.",
        explain: { what: "Los dieciséis que más oirá.", steps: [
          table("De tres en tres", "Dígalos en voz alta con su frase.", ["hoy", "pasó", "en una frase"], [
            ["{fall}", "{fell}", "{He fell off the bed.}"], ["{break}", "{broke}", "{She broke her wrist.}"], ["{hit}", "{hit}", "{He hit his head.}"], ["{cut}", "{cut}", "{I cut my finger.}"], ["{hurt}", "{hurt}", "{She hurt her back.}"], ["{bite}", "{bit}", "{The dog bit him.}"],
            ["{find}", "{found}", "{I found her on the floor.}"], ["{hear}", "{heard}", "{I heard a crash.}"], ["{see}", "{saw}", "{I saw it happen.}"]
          ], { warn: "{hit}, {cut} y {hurt} no cambian: el contexto dice si es hoy o ayer." }),
          table("Y siete más", "", ["hoy", "pasó", "en una frase"], [
            ["{come}", "{came}", "{The ambulance came fast.}"], ["{go}", "{went}", "{She went home.}"], ["{run}", "{ran}", "{He ran into the street.}"], ["{drink}", "{drank}", "{He drank some bleach.}"], ["{swallow}", "{swallowed}", "{She swallowed a coin.} (regular)"], ["{stop}", "{stopped}", "{He stopped breathing.} (regular)"], ["{think}", "{thought}", "{I thought he was asleep.}"]
          ], { warn: "Con {did} y {didn't} todos vuelven a su forma simple: {Did he fall? He didn't break anything.}" })
        ] },
        practice: { what: "Tres ejercicios: aquí hace falta repetir.", steps: [
          match("Hoy y ayer", "Toque un verbo y luego su pasado.", [["fall", "fell"], ["break", "broke"], ["bite", "bit"], ["find", "found"], ["hear", "heard"], ["run", "ran"]]),
          gap("El relato de una vecina", "Toque el pasado que va en cada hueco.", "I ___ a loud noise, so I ___ next door. I ___ her on the kitchen floor. She ___ me she ___ her hip. The ambulance ___ in five minutes.",
            [["heard", "oí", "{hear}"], ["went", "fui", "{go}"], ["found", "encontré", "{find}"], ["told", "dijo", "{tell}"], ["hurt", "se lastimó", "{hurt} no cambia"], ["came", "llegó", "{come}"]],
            ["finded", "comed"], "Esa forma no existe.", "Oí un ruido fuerte y fui a la casa de al lado. La encontré en el piso de la cocina. Me dijo que se lastimó la cadera. La ambulancia llegó en cinco minutos."),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Se rompió la muñeca (ella).", null, "She broke her wrist.", [], ["{break} → {broke}", "la muñeca de ella = {her wrist}"], "{She broke her wrist.}"),
            ty("Lo encontré en el baño.", null, "I found him in the bathroom.", ["I found him in the restroom."], ["{find} → {found}"], "{I found him in the bathroom.}"),
            ty("El perro la mordió.", null, "The dog bit her.", [], ["{bite} → {bit}"], "{The dog bit her.}"),
            ty("¿Se golpeó la cabeza (usted)?", null, "Did you hit your head?", [], ["{Did you…?}", "golpear = {hit}"], "{Did you hit your head?}"),
            ty("Él dejó de respirar.", null, "He stopped breathing.", [], ["{stop} → {stopped}", "Después de {stop}: -ing"], "{He stopped breathing.}")
          ])
        ] },
        use: { what: "Cuéntelo sin parar.", steps: [
          aloud("En pasado", "Dígalo en voz alta y compare.", [
            ask("Diga que se cayó de la cama y se golpeó la cabeza (él).", "He fell out of bed and hit his head.", "Se cayó de la cama y se golpeó la cabeza."),
            vet(ask("Diga que el gato corrió a la calle y lo golpeó un carro.", "The cat ran into the street, and a car hit him.", "El gato corrió a la calle y lo golpeó un carro.")),
            ask("Diga que usted lo encontró en el piso hace diez minutos.", "I found him on the floor ten minutes ago.", "Lo encontré en el piso hace diez minutos."),
            ask("Diga que pensó que estaba dormida.", "I thought she was asleep.", "Pensé que estaba dormida.")
          ])
        ] }
      },
      { title: "Hace cuánto", en: "ago · for · when · while", what: "Colocar cada cosa en el tiempo, sin perder un minuto.",
        explain: { what: "Cuatro palabras y su lugar.", steps: [
          table("Dónde va cada una", "", ["palabra", "significa", "ejemplo"], [
            ["{ago}", "hace (va al final)", "{It happened an hour ago.}"], ["{for}", "durante", "{He was unconscious for a minute.}"], ["{when}", "cuando", "{When I got there, she was awake.}"], ["{while}", "mientras", "{While I was calling, he stopped breathing.}"], ["{then}", "luego", "{Then the ambulance came.}"]
          ], { warn: "«Hace una hora» no empieza por {makes} ni por {ago}: {an hour ago}, con {ago} al final." }),
          still("Dos «hace» distintos", "En español usamos «hace» para las dos cosas. En inglés no.",
            [["Pasó hace una hora.", "It happened an hour **ago**."], ["Hace una hora que le duele.", "It's been hurting **for** an hour."]])
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Pasó hace veinte minutos.", ["{It happened ago twenty minutes.}", "{It happened twenty minutes ago.}"], 1, "{ago} va al final."),
            mc("Estuvo inconsciente dos minutos.", ["{He was unconscious for two minutes.}", "{He was unconscious two minutes ago.}"], 0, "Durante: {for}."),
            mc("Cuando llegué, ya respiraba.", ["{When I got there, he was breathing.}", "{While I got there, he breathed.}"], 0, "{When I got there…}")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Pasó hace una hora.", null, "It happened an hour ago.", ["It happened one hour ago."], ["{It happened…}", "{ago} al final"], "{It happened an hour ago.}"),
            ty("¿Cuánto tiempo estuvo inconsciente (ella)?", null, "How long was she unconscious?", ["How long was she passed out?"], ["{How long was she…?}"], "{How long was she unconscious?}")
          ])
        ] },
        use: { what: "Preguntas rápidas a un testigo.", steps: [
          aloud("Al testigo", "Pregunte en voz alta, rápido y claro.", [
            ask("Cuánto tiempo hace que pasó.", "How long ago did it happen?", "¿Cuánto hace que pasó?"),
            ask("Cuánto tiempo estuvo inconsciente.", "How long was he unconscious?", "¿Cuánto tiempo estuvo inconsciente?"),
            ask("Qué estaba haciendo cuando se cayó.", "What was he doing when he fell?", "¿Qué estaba haciendo cuando se cayó?"),
            vet(ask("Cuánto comió, y cuándo.", "How much did he eat, and when?", "¿Cuánto comió, y cuándo?"))
          ])
        ] }
      },
      team({ title: "Orden y eco", en: "Start compressions. — Starting compressions.", what: "En inglés se llama closed loop: la orden, el eco y el listo.",
        explain: { what: "Tres frases cortas por cada orden.", steps: [
          still("Las tres partes", "Quien dirige dice un nombre y una orden. Quien la hace la repite con **-ing**. Al terminar, avisa.",
            [["la orden", "Denise, **put the pads on**."], ["el eco", "**Putting** the pads on."], ["listo", "Pads **are on**."]],
            { warn: "Diga siempre un nombre. {Somebody get the cart!} hace que nadie vaya; {Luis, get the cart} sí funciona." }),
          still("Hablar claro bajo presión", "Está permitido, y se espera, que diga lo que ve o lo que necesita.",
            [["pedir relevo", "**I'm getting tired.** Can someone take over?"], ["no oyó", "**Say again?**"], ["ver un problema", "**Wait.** He's allergic to that."], ["proponer", "**Should we** call his wife?"]])
        ] },
        practice: { what: "Haga el eco.", steps: [
          items("Escriba el eco", "Repita la orden con -ing, sin decir quién.", [
            ty("La orden: {Get the cart.}", "Get the cart.", "Getting the cart.", ["I'm getting the cart."], ["{get} → {getting}"], "{Getting the cart.}"),
            ty("La orden: {Call the doctor.}", "Call the doctor.", "Calling the doctor.", ["I'm calling the doctor."], ["{call} → {calling}"], "{Calling the doctor.}"),
            ty("La orden: {Check his pulse.}", "Check his pulse.", "Checking his pulse.", ["I'm checking his pulse."], ["{check} → {checking}"], "{Checking his pulse.}")
          ]),
          items("¿Qué dice?", "", [
            mc("Va a dar un medicamento al que el paciente es alérgico. Usted:", ["{Wait. He's allergic to that.}", "{Excuse me, doctor, I'm sorry to interrupt, but maybe…}"], 0, "En una emergencia, corto y claro. {Wait} o {Stop} detienen todo."),
            mc("No oyó la orden.", ["{Say again?}", "{Yes.}"], 0, "Nunca conteste {yes} a algo que no oyó.")
          ])
        ] },
        use: { what: "Conteste rápido.", steps: [
          aloud("El eco, en voz alta", "Oiga la orden y repítala enseguida.", [
            sp("Dr. Shah", "Get a new set of vitals, please.", "Tomen los signos otra vez, por favor.", "Getting a new set of vitals.", "Tomo los signos otra vez."),
            sp("Dr. Shah", "Luis, take over compressions.", "Luis, toma las compresiones.", "Taking over compressions.", "Tomo las compresiones."),
            sp("Dr. Shah", "Can you call the family?", "¿Puedes llamar a la familia?", "Calling the family now.", "Llamo a la familia ahora."),
            sp("Denise", "Somebody hold this!", "¡Que alguien detenga esto!", "I've got it.", "Lo tengo.")
          ])
        ] }
      }),
      { title: "Pronunciación: v, sh y h", en: "v / b · sh / ch · h", what: "Tres sonidos que en una emergencia no se pueden confundir.",
        explain: { what: "Dónde se ponen los dientes y la lengua.", steps: [
          table("Tres parejas", "", ["sonido", "cómo", "ejemplos"], [
            ["{v}", "los dientes de arriba en el labio de abajo, con voz", "{vein, vomit, vitals, heavy}"], ["{b}", "los labios juntos, siempre", "{blood, baby, able}"], ["{sh}", "el sonido de pedir silencio", "{shock, shot, shoulder}"], ["{ch}", "como en «chico»", "{chest, check, choke}"], ["{h}", "un soplo suave, sin raspar la garganta", "{hand, help, heart, hurt}"]
          ], { warn: "La {h} no es nuestra j: no raspe. Y no la calle: {heart} sin h suena a {art}, arte." })
        ] },
        practice: { what: "Oír la diferencia.", steps: [
          pairs("¿Cuál oyó?", "Escuche y toque la palabra. Cada vez suena una de las dos.", [["shock", "chalk", "descarga; estado de shock", "tiza"], ["vest", "best", "chaleco", "el mejor"], ["very", "berry", "muy", "baya"], ["shoe", "chew", "zapato", "masticar"], ["heart", "art", "corazón", "arte"], ["hear", "ear", "oír", "oído, oreja"], ["share", "chair", "compartir", "silla"], ["hill", "ill", "colina", "enfermo"]]),
          items("En una frase", "", [
            ml("Can you chew on this side?", "¿Qué le preguntan?", ["Si puede masticar de este lado", "Si le queda este zapato"], 0, "{chew}: masticar."),
            ml("His heart stopped.", "¿Qué pasó?", ["Se le paró el corazón.", "Dejó de dibujar."], 0, "{heart}, con soplo.")
          ])
        ] },
        use: { what: "Repita y grabe.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare su voz con el modelo.", [
            ["**Help!** He's not breathing!", "¡Ayuda! ¡No respira!", "Un soplo, y luego fuerte: JELP."],
            ["**Check** his **vitals** and his **chest**.", "Revise sus signos vitales y su pecho.", "ch, v con dientes, ch."],
            ["She's in **shock**. Her **hands** are cold.", "Está en shock. Tiene las manos frías.", "sh largo; {hands} con soplo."],
            ["I can't find a **vein**.", "No encuentro una vena.", "Dientes en el labio: vvvéin."]
          ])
        ] }
      }
    ],

    talk: {
      what: "Conversaciones en las que manda usted. Pregunte rápido, tome notas, calme a alguien y haga el eco de cada orden.",
      units: [
        human({ id: "interview-human", title: "¿Qué pasó?", what: "Una mujer trae a su esposo después de un accidente. Averigüe lo importante en cinco preguntas.", steps: [
          interview("Preguntas a un familiar", { setting: "Entrada de emergencias. El paciente ya va en la camilla; su esposa se queda con usted.", patient: "Mrs. Baker", chartTitle: "Notas del accidente",
            intro: "Haga cada pregunta en inglés, en voz alta. Luego escuche la respuesta y anótela.",
            goals: [
              ["qué pasó.", ["What happened?", "Can you tell me what happened?"], "Qué pasó", ["Se cayó en la ducha", "Lo atropelló un carro", "Se desplomó en la cocina", "Se cortó con una sierra"],
                [["He slipped in the shower.", "Se resbaló en la ducha.", 0], ["A car hit him in the parking lot.", "Lo golpeó un carro en el estacionamiento.", 1], ["He just collapsed in the kitchen.", "Se desplomó en la cocina.", 2], ["He was using the saw, and he cut his hand.", "Estaba usando la sierra y se cortó la mano.", 3]]],
              ["cuánto hace que pasó.", ["When did it happen?", "How long ago did it happen?"], "Cuándo", ["Hace 15 minutos", "Hace 50 minutos", "Hace 2 horas"],
                [["Fifteen minutes ago.", "Hace quince minutos.", 0], ["Fifty minutes ago.", "Hace cincuenta minutos.", 1], ["A couple of hours ago. He didn't want to come.", "Hace un par de horas. No quería venir.", 2]]],
              ["si perdió el conocimiento.", ["Did he pass out?", "Did he lose consciousness?"], "Conocimiento", ["No", "Unos segundos", "Varios minutos"],
                [["No, he was awake the whole time.", "No, estuvo despierto todo el tiempo.", 0], ["Just for a few seconds.", "Solo unos segundos.", 1], ["He was out for three or four minutes.", "Estuvo inconsciente tres o cuatro minutos.", 2]], "{He was out}: estaba inconsciente. No es «estaba afuera»."],
              ["si toma un anticoagulante.", ["Does he take a blood thinner?", "Is he on any blood thinners?"], "Anticoagulante", ["No", "Sí, no sabe cuál", "Solo aspirina"],
                [["No, he doesn't take anything.", "No, no toma nada.", 0], ["Yes, but I can't remember the name.", "Sí, pero no me acuerdo del nombre.", 1], ["Just a baby aspirin.", "Solo una aspirina infantil.", 2]]],
              ["si bebió alcohol hoy.", ["Did he drink any alcohol today?", "Has he had anything to drink today?"], "Alcohol", ["No", "Una cerveza", "Bastante"],
                [["No, nothing.", "No, nada.", 0], ["One beer with lunch.", "Una cerveza en el almuerzo.", 1], ["Quite a bit, yes.", "Bastante, sí.", 2]], "{anything to drink}, así solo, casi siempre se refiere a alcohol."]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "Una llamada de emergencia", what: "Suena el teléfono de la clínica: un perro comió algo. Averigüe lo importante y diga que venga.", steps: [
          interview("Llamada de emergencia", { setting: "Teléfono de la clínica. Un hombre habla muy rápido.", patient: "Tyler", chartTitle: "Notas de la llamada",
            intro: "Haga cada pregunta en voz alta. Escuche al dueño y anote.",
            goals: [
              ["qué comió el perro.", ["What did she eat?", "What did your dog eat?"], "Qué comió", ["Chocolate", "Uvas", "Anticongelante", "Un calcetín"],
                [["She got into a box of chocolates.", "Se metió en una caja de chocolates.", 0], ["A whole bag of grapes.", "Una bolsa entera de uvas.", 1], ["She was licking antifreeze in the garage.", "Estaba lamiendo anticongelante en el garaje.", 2], ["One of my socks.", "Uno de mis calcetines.", 3]]],
              ["cuánto comió.", ["How much did she eat?", "How much was missing?"], "Cuánto", ["Un poco", "La mitad", "Todo"],
                [["Just a little.", "Solo un poco.", 0], ["Half of it, maybe.", "La mitad, quizás.", 1], ["All of it. It's gone.", "Todo. Ya no queda nada.", 2]]],
              ["cuándo fue.", ["When did it happen?", "How long ago was it?"], "Cuándo", ["Hace 10 minutos", "Hace 1 hora", "No sabe; estaba trabajando"],
                [["Ten minutes ago.", "Hace diez minutos.", 0], ["About an hour ago.", "Hace como una hora.", 1], ["I don't know. I was at work.", "No sé. Estaba en el trabajo.", 2]]],
              ["cuánto pesa.", ["How much does she weigh?"], "Peso", ["13 libras", "30 libras", "70 libras"],
                [["Thirteen pounds. She's tiny.", "Trece libras. Es chiquita.", 0], ["Around thirty.", "Como treinta.", 1], ["Seventy. She's a big girl.", "Setenta. Es grandota.", 2]], "{thirteen} con el golpe al final; {thirty}, al principio."],
              ["cómo se porta ahora.", ["How is she acting now?", "Is she acting normal?"], "Ahora", ["Normal", "Temblando", "Vomitando", "No se puede parar"],
                [["Totally normal.", "Totalmente normal.", 0], ["She's shaking.", "Está temblando.", 1], ["She keeps throwing up.", "No deja de vomitar.", 2], ["She can't stand up.", "No se puede parar.", 3]], "Aunque se vea normal: {Please bring her in right now.}"]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "Gente asustada. Frases cortas, verdaderas y amables. Escuche, responda en voz alta y compare.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta. Luego vea y oiga una buena respuesta.", [
            human(sp("Kevin", "What are they doing to him?", "¿Qué le están haciendo?", "They're checking his head and his chest. I'll tell you as soon as I know more.", "Le están revisando la cabeza y el pecho. Le aviso en cuanto sepa más.")),
            human(sp("Mrs. Johnson", "Why can't I go in?", "¿Por qué no puedo entrar?", "The team needs space to help him. I'll stay here with you.", "El equipo necesita espacio para ayudarlo. Yo me quedo aquí con usted.")),
            human(sp("Mr. Turner", "Am I dying?", "¿Me estoy muriendo?", "You're badly hurt, but you're awake, and the whole team is here. Stay with me.", "Está muy lastimado, pero está despierto, y aquí está todo el equipo. Quédese conmigo.")),
            vet(sp("Mrs. Walker", "Is it my fault?", "¿Es mi culpa?", "No. Accidents happen. You brought her in fast, and you brought the box.", "No. Los accidentes pasan. La trajo rápido, y trajo la caja.")),
            vet(sp("Tyler", "She looks fine. Do I really have to come in?", "Se ve bien. ¿De veras tengo que ir?", "Yes, please. She can get very sick later. Bring the package with you.", "Sí, por favor. Puede ponerse muy mal más tarde. Traiga el paquete.")),
            withPic("w-needhelp", sp("Susan", "Somebody passed out in the parking lot!", "¡Alguien se desmayó en el estacionamiento!", "I'm coming. Show me where. Is he breathing?", "Voy. Enséñeme dónde. ¿Respira?")),
            withPic("w-crashcart", sp("Denise", "Who's got the cart?", "¿Quién trae el carro?", "I've got it. It's on its way.", "Yo lo traigo. Viene en camino."))
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Usted pasa cada línea al otro idioma, rápido.", steps: [
          human(interpret("El hijo de Rosa", "Hable en primera persona. En una emergencia real, pida un intérprete por teléfono o video enseguida; mientras llega, ayude con lo urgente.", [
            ["Grace", "What happened to him?", "¿Qué le pasó?", "es"],
            ["Rosa", "He was playing, and he swallowed a coin.", "Estaba jugando y se tragó una moneda.", "en"],
            ["Grace", "How long ago?", "¿Hace cuánto?", "es"],
            ["Rosa", "Ten minutes ago. He couldn't talk.", "Hace diez minutos. No podía hablar.", "en"],
            ["Grace", "Is he breathing better now?", "¿Ya respira mejor?", "es"],
            ["Rosa", "Yes, but he's crying. He says it hurts here.", "Sí, pero está llorando. Dice que le duele aquí.", "en"],
            ["Grace", "You did the right thing. Come with me.", "Hizo lo correcto. Venga conmigo.", "es"]
          ])),
          vet(interpret("La perra de Rosa y las pastillas", "Hable en primera persona, como si usted fuera quien habla.", [
            ["Dr. Reed", "What did she eat?", "¿Qué comió?", "es"],
            ["Rosa", "She ate my mother's heart pills.", "Se comió las pastillas del corazón de mi mamá.", "en"],
            ["Dr. Reed", "How many were in the bottle?", "¿Cuántas había en el frasco?", "es"],
            ["Rosa", "About ten. I found it empty.", "Como diez. Lo encontré vacío.", "en"],
            ["Dr. Reed", "We have to act fast. When did you find it?", "Tenemos que actuar rápido. ¿Cuándo lo encontró?", "es"],
            ["Rosa", "Twenty minutes ago. I came right away.", "Hace veinte minutos. Vine enseguida.", "en"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted lleva la conversación. Elija qué decir, dígalo en inglés y luego oiga un modelo.", steps: [
          human(role("Un hombre se desmaya en la sala de espera", "Una mujer grita. El señor Brooks está en el piso, junto a su silla.", "Susan", {
            start: ["Help! This man just fell over!", "¡Ayuda! ¡Este hombre se acaba de caer!", ["Diga que ya va y pregúntele al hombre si lo oye.", "I'm coming! Sir, can you hear me?", "hear"]],
            hear: ["He's not answering!", "¡No contesta!", ["Diga que respira y pida que llamen a la enfermera.", "He's breathing. Go to the front desk and tell them we need help.", "go"], ["Pida ayuda a gritos.", "I need help in here! The waiting room!", "go"]],
            go: ["Okay, they're coming. Oh, his eyes are open!", "Bien, ya vienen. ¡Ay, abrió los ojos!", ["Diga que no se mueva y pregunte cómo se llama.", "Don't move, sir. What's your name?", "what"]],
            what: ["He said David. Should I give him some water?", "Dijo David. ¿Le doy agua?", ["Diga que no, nada por ahora, y pregunte si lo vio caer.", "No, nothing for now. Did you see it happen?", "saw"]],
            saw: ["Yes. He stood up, he got really pale, and he went down.", "Sí. Se levantó, se puso muy pálido y se cayó.", ["Pregunte si se golpeó la cabeza.", "Did he hit his head?", "head"]],
            head: ["I think so. On the chair.", "Creo que sí. Con la silla.", ["Dé las gracias y pídale que se haga para atrás.", "Thank you. That really helps. Step back a little, please.", "end"]],
            end: ["Of course. I hope he's okay.", "Claro. Ojalá esté bien."]
          })),
          vet(role("Un perro atropellado", "El señor Cooper trae en brazos a un perro que encontró en la calle. El perro está vivo.", "Mr. Cooper", {
            start: ["A car hit him! He's not even my dog!", "¡Lo golpeó un carro! ¡Ni siquiera es mi perro!", ["Diga que venga con usted y pregunte cuándo pasó.", "Come with me. When did it happen?", "when"]],
            when: ["Five minutes ago, right out front.", "Hace cinco minutos, aquí enfrente.", ["Pregunte si lo vio.", "Did you see it happen?", "saw"], ["Pídale que lo ponga aquí, despacio.", "Put him down here, slowly.", "saw"]],
            saw: ["Yeah. He was running after a cat. The car didn't stop.", "Sí. Iba corriendo detrás de un gato. El carro no se detuvo.", ["Pregunte si el perro lo mordió.", "Did he bite you?", "bite"]],
            bite: ["He got my hand a little. It's nothing.", "Me alcanzó un poco la mano. No es nada.", ["Diga que hay que lavar esa mano ahora y que debe verlo un doctor.", "Let's wash that hand now. You should see a doctor today.", "doctor"]],
            doctor: ["For this little thing?", "¿Por esta cosita?", ["Explique que no sabemos si el perro tiene sus vacunas.", "Yes. We don't know if he's had his rabies shot.", "dog"]],
            dog: ["Okay, okay. Is he going to make it?", "Está bien. ¿Se va a salvar?", ["Diga que todavía no lo sabe, pero que la doctora está con él.", "We don't know yet, but the vet is with him now.", "end"]],
            end: ["If nobody comes for him, call me. Rocky could use a friend.", "Si nadie viene por él, llámenme. A Rocky le vendría bien un amigo."]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: haga el eco", what: "Usted está en el código. Repita cada orden, avise cuando termine y pida lo que necesite.", steps: [
          role("Código en el cuarto dos", "Usted llegó primero. La doctora Shah entra y toma el mando. Esto es para practicar el idioma; siga siempre la capacitación de su centro.", "Dr. Shah", {
            start: ["I'm Dr. Shah. What happened?", "Soy la doctora Shah. ¿Qué pasó?", ["Diga que lo encontró en el piso y que no había pulso.", "I found him on the floor. There was no pulse.", "comp"]],
            comp: ["Okay. Start compressions.", "Bien. Empieza las compresiones.", ["Haga el eco.", "Starting compressions.", "allergy"]],
            allergy: ["Does anybody know his allergies?", "¿Alguien sabe a qué es alérgico?", ["Diga que a la penicilina.", "He's allergic to penicillin.", "tired"], ["Diga que lo va a buscar en su pulsera.", "Checking his band. Penicillin.", "tired"]],
            tired: ["Thank you. How are you doing on compressions?", "Gracias. ¿Cómo vas con las compresiones?", ["Diga que se está cansando y pida relevo.", "I'm getting tired. Can someone take over?", "switch"]],
            switch: ["Denise, take over. Ready? Switch! You, please write down the times.", "Denise, releva. ¿Listos? ¡Cambio! Tú, anota las horas, por favor.", ["Haga el eco.", "Writing down the times.", "hold"]],
            hold: ["Hold compressions. I've got a pulse. What time is it?", "Paren las compresiones. Tengo pulso. ¿Qué hora es?", ["Las tres y dieciocho: uno, ocho.", "Three eighteen. One, eight. It's written down.", "end"]],
            end: ["Great work. Let's all meet in five minutes and talk about it.", "Excelente trabajo. Nos vemos todos en cinco minutos para hablarlo."]
          })
        ] })
      ]
    }
  });
})(window.Kit);
