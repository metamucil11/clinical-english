/* Lesson 6 · Going home / De regreso a casa.
   Hospital: discharge instructions after an appendix operation. Clinic: Max goes home after knee surgery.
   Team: Denise hands three patients over to Luis. All sentences were written for this course; instructions are examples for language practice only.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, write, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 6, track: "core",
    titleEn: "Going home", titleEs: "De regreso a casa",
    subtitle: { both: "Dar instrucciones para la casa, comprobar que se entendieron y decir cuándo hay que llamar. Y pasar el turno.",
      human: "Dar instrucciones de alta, comprobar que se entendieron y decir cuándo hay que llamar. Y pasar el turno.",
      vet: "Explicar al dueño los cuidados en casa, comprobar que los entendió y decirle cuándo llamar. Y pasar el turno." },
    goal: { both: "Al terminar podrá explicar los cuidados en casa paso a paso, comprobar sin examinar a nadie que se entendieron, decir cuándo llamar, y dar y recibir un reporte de cambio de turno.",
      human: "Al terminar podrá explicar los cuidados en casa paso a paso, comprobar sin examinar a nadie que se entendieron, decir cuándo llamar, y dar y recibir un reporte de cambio de turno.",
      vet: "Al terminar podrá explicar al dueño los cuidados en casa, comprobar que los entendió, ayudarle a resolver problemas prácticos, y dar y recibir un reporte de cambio de turno." },
    goals: [
      ["Puedo dar instrucciones de alta.", "I can give discharge instructions.", "human"],
      ["Puedo explicar al dueño los cuidados después de una operación.", "I can explain home care to an owner.", "vet"],
      ["Puedo decir qué quiero que haga alguien: I want you to…", "I can say what I want someone to do."],
      ["Puedo decir cuándo hay que llamar o volver.", "I can say when to call or come back."],
      ["Puedo comprobar que la persona entendió, sin que se sienta examinada.", "I can check that someone understood."],
      ["Digo con la sílaba correcta palabras como hospital y medicine.", "I can stress words correctly."],
      ["Puedo dar y recibir un reporte de cambio de turno.", "I can give and take a shift report.", "team"]
    ],

    words: [
      { title: "Cuidados en casa", decks: [
        { title: "La herida y el descanso", words: [
          w("Keep it clean and dry.", "Manténgala limpia y seca.", "p", "kip it clin and DRÁI"),
          w("to change the bandage", "cambiar la venda", "v", "tu chéinch de BÁN-dich"),
          w("to take a shower / a bath", "ducharse / bañarse en la tina", "v", "tu téik a SHÁU-er / a BATH", { note: "En el hospital importa la diferencia: {shower} es de pie, con regadera; {bath} es sentado en la tina, con la herida bajo el agua." }),
          w("to soak", "remojar", "v", "tu sóuk"),
          w("to lift heavy things", "levantar cosas pesadas", "v", "tu lift JÉ-vi things"),
          w("ten pounds", "diez libras (unos 4.5 kilos)", "n", "ten PÁUNDS"),
          w("to rest", "descansar", "v", "tu rest"),
          w("to walk a little every day", "caminar un poco todos los días", "v", ""),
          w("to go back to work", "volver al trabajo", "v", "tu góu bak tu UÉRK"),
          w("follow-up appointment", "la cita de seguimiento", "n", "FÓ-lou-ap a-PÓINT-ment")
        ] },
        { title: "Medicinas y comida", words: [
          w("pharmacy", "la farmacia", "n", "FÁR-ma-si"),
          w("to pick up", "recoger", "v", "tu pik ÁP", { example: ["You can pick up your prescription downstairs.", "Puede recoger su receta abajo."] }),
          w("refill", "la renovación (de una receta)", "n", "RÍ-fil"),
          w("to finish all the pills", "terminar todas las pastillas", "v", "", { note: "Con los antibióticos: {Finish all of them, even if you feel better.}" }),
          w("It can make you sleepy.", "Puede darle sueño.", "p", ""),
          w("light food", "la comida ligera", "n", "láit fud"),
          w("plenty of water", "bastante agua", "n", "PLÉN-ti of UÓ-ter"),
          w("Don't drink alcohol with this.", "No tome alcohol con esto.", "p", ""),
          w("fasting", "en ayunas", "a", "FÁS-ting", { example: ["Are you fasting?", "¿Está en ayunas?"] })
        ] }
      ] },
      { title: "Cuándo llamar", decks: [
        { title: "Señales de alerta", words: [
          w("Call us if…", "Llámenos si…", "p", "col as IF"),
          w("Go to the ER if…", "Vaya a emergencias si…", "p", ""),
          w("a fever over a hundred and one", "fiebre de más de 101 °F", "n", "", { note: "101 °F son 38.3 °C. Si la persona usa grados Celsius, dígale los dos números." }),
          w("red and warm", "roja y caliente", "a", "red and UÁRM"),
          w("pus", "el pus", "n", "pas"),
          w("to smell bad", "oler mal", "v", "tu smel BAD"),
          w("It won't stop bleeding.", "No deja de sangrar.", "p", ""),
          w("to open up", "abrirse (una herida)", "v", "tu ÓU-pen ap"),
          w("Don't wait.", "No espere.", "p", "dóunt UÉIT"),
          w("twenty-four hours a day", "las veinticuatro horas", "r", "")
        ] },
        { title: "Comprobar que se entendió", words: [
          w("Let's go over your instructions.", "Vamos a repasar sus instrucciones.", "p", ""),
          w("I want to make sure I explained it well.", "Quiero asegurarme de que lo expliqué bien.", "p", "", { note: "Ponga la responsabilidad en usted, no en el paciente. Nunca {Did you understand?}: casi todos contestan que sí." }),
          w("Can you tell me how you're going to take it?", "¿Me puede decir cómo se la va a tomar?", "p", ""),
          w("What questions do you have?", "¿Qué preguntas tiene?", "p", "", { note: "Mejor que {Do you have any questions?}: da por hecho que las hay, y la gente se anima." }),
          w("Is there anyone who can help you?", "¿Hay alguien que lo pueda ayudar?", "p", ""),
          w("I'll write it down for you.", "Se lo escribo.", "p", ""),
          w("Take care of yourself.", "Cuídese.", "p", "")
        ] }
      ] },
      vet({ title: "Max vuelve a casa", decks: [
        { title: "Cuidados del animal en casa", words: [
          w("to lick", "lamer", "v", "tu lik", { example: ["Don't let him lick the stitches.", "No lo deje lamerse los puntos."] }),
          w("Don't let him jump.", "No lo deje saltar.", "p", ""),
          w("water bowl", "el plato del agua", "n", "UÓ-ter bóul"),
          w("to go to the bathroom", "hacer sus necesidades", "v", "", { note: "Sí, también se dice de un perro: {Take him out to go to the bathroom.}" }),
          w("a short leash", "una correa corta", "n", "a short lish"),
          w("Hide the pill in some cheese.", "Esconda la pastilla en un poco de queso.", "p", ""),
          w("to carry him", "cargarlo", "v", "tu KÉ-ri jim"),
          w("checkup", "la revisión", "n", "CHÉK-ap")
        ] }
      ] }),
      team({ title: "El cambio de turno", decks: [
        { title: "El reporte", words: [
          w("shift report / handoff", "el reporte de cambio de turno", "n", "shift ri-PÓRT / JÁND-of"),
          w("stable", "estable", "a", "STÉI-bel"),
          w("confused", "confundido, desorientado", "a", "con-FIÚST"),
          w("due", "que toca (a tal hora)", "a", "du", { example: ["His antibiotic is due at eight.", "El antibiótico le toca a las ocho."] }),
          w("Anything I should watch for?", "¿Algo a lo que deba estar atento?", "p", ""),
          w("Is that new?", "¿Eso es nuevo?", "p", "is dat NIÚ"),
          w("catheter", "la sonda", "n", "KÁ-the-ter"),
          w("bed alarm", "la alarma de la cama", "n", "bed a-LÁRM"),
          w("by nine", "a más tardar a las nueve", "r", "bái NÁIN", { note: "{by nine}: a las nueve o antes. {until nine}: hasta las nueve." }),
          w("Have a good shift.", "Que tengas buen turno.", "p", ""),
          w("Get some sleep!", "¡Que descanses!", "p", "")
        ] }
      ] })
    ],

    vocabulary: {
      what: "Las palabras de un alta: cuidados, medicinas, señales de alerta y las preguntas para comprobar que se entendió.",
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        match("En casa", "Toque una frase y luego su significado.", [["to rest", "descansar"], ["to pick up", "recoger"], ["to soak", "remojar"], ["pharmacy", "la farmacia"], ["light food", "la comida ligera"]]),
        items("¿Llamar o no llamar?", "Lea lo que dice el paciente por teléfono y decida.", [
          mc("{The cut is a little sore.}", ["Normal los primeros días", "Que vaya a emergencias"], 0, "{sore}: adolorida. Se espera."),
          mc("{The cut is red and warm, and it smells bad.}", ["Normal", "Hay que verla hoy"], 1, "Señales de infección."),
          mc("{It won't stop bleeding.}", ["Que espere a su cita", "Que venga ahora"], 1, "{It won't stop}: no para."),
          mc("{I ran out of pain pills.}", ["Hay que hablar de una renovación", "Es una emergencia"], 0, "{to run out}: acabarse. {refill}: renovación.")
        ]),
        items("Escuche", "Escuche y elija lo que oyó.", [
          ml("You can take a shower, but no baths.", "¿Qué puede hacer?", ["Ducharse", "Bañarse en la tina", "Las dos cosas"], 0, "{shower} sí, {bath} no."),
          ml("Finish all the pills, even if you feel better.", "¿Cuándo deja de tomarlas?", ["Cuando se sienta mejor", "Cuando se acaben"], 1, "{even if you feel better}: aunque se sienta mejor."),
          vet(ml("Don't let him lick the stitches.", "¿Qué hay que evitar?", ["Que se lama los puntos", "Que suba escaleras", "Que coma"], 0, "{Don't let him…}: no lo deje…")),
          team(ml("She has to pee by nine.", "¿Qué quiere decir?", ["Tiene que orinar a las nueve o antes", "Tiene que esperar hasta las nueve"], 0, "{by nine}: a más tardar a las nueve.")),
          team(ml("Her pain medicine is due at eleven thirty.", "¿Qué pasa a las 11:30?", ["Le toca la medicina", "Le quitan la medicina"], 0, "{due}: que toca."))
        ]),
        items("La que sobra", "", [
          odd(["fever", "pus", "smells bad", "pharmacy"], 3, "Tres son señales de alerta; {pharmacy} es la farmacia."),
          odd(["Keep it dry.", "Don't lift heavy things.", "Walk a little.", "Get some sleep!"], 3, "Tres son instrucciones de alta; {Get some sleep!} es una despedida entre compañeros.")
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-change", mc("¿Qué es esto?", ["{to soak}", "{to change the bandage}", "{to rest}"], 1, "{to change the bandage}: cambiar la venda.")),
          withPic("w-heavy", mc("¿Qué es esto?", ["{to lift heavy things}", "{to walk a little every day}", "{to go back to work}"], 0, "{to lift heavy things}: levantar cosas pesadas.")),
          withPic("w-pharmacy", mc("¿Qué es esto?", ["{refill}", "{fasting}", "{pharmacy}"], 2, "{pharmacy}: la farmacia.")),
          withPic("w-lightfood", mc("¿Qué es esto?", ["{plenty of water}", "{light food}", "{to finish all the pills}"], 1, "{light food}: la comida ligera.")),
          withPic("w-redwarm", mc("¿Qué es esto?", ["{red and warm}", "{to open up}", "{pus}"], 0, "{red and warm}: roja y caliente.")),
          withPic("w-noalcohol", mc("¿Qué es esto?", ["{Don't wait.}", "{Don't drink alcohol with this.}", "{It can make you sleepy.}"], 1, "{Don't drink alcohol with this.}: no tome alcohol con esto.")),
          vet(withPic("w-waterbowl", mc("¿Qué es esto?", ["{to lick}", "{to carry him}", "{water bowl}"], 2, "{water bowl}: el plato del agua."))),
          vet(withPic("w-carry", mc("¿Qué es esto?", ["{to carry him}", "{to lick}", "{checkup}"], 0, "{to carry him}: cargarlo."))),
          team(withPic("w-confused", mc("¿Qué es esto?", ["{stable}", "{due}", "{confused}"], 2, "{confused}: confundido."))),
          team(withPic("w-bedalarm", mc("¿Qué es esto?", ["{bed alarm}", "{catheter}", "{shift report / handoff}"], 0, "{bed alarm}: la alarma de la cama.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted. Primero hable, luego compare.", steps: [
        aloud("Dígalo en inglés", "Dígalo en voz alta y luego toque el botón para ver y oír una buena manera de decirlo.", [
          ask("Diga que van a repasar las instrucciones.", "Let's go over your instructions.", "Vamos a repasar sus instrucciones."),
          ask("Diga que mantenga la herida limpia y seca.", "Keep the cut clean and dry.", "Mantenga la herida limpia y seca."),
          human(ask("Diga que no levante cosas pesadas por cuatro semanas.", "Don't lift anything heavy for four weeks.", "No levante nada pesado por cuatro semanas.")),
          vet(ask("Diga que no lo deje saltar ni correr.", "Don't let him jump or run.", "No lo deje saltar ni correr.")),
          ask("Diga que llame si tiene fiebre.", "Call us if you have a fever.", "Llámenos si tiene fiebre."),
          ask("Pregunte qué preguntas tiene.", "What questions do you have?", "¿Qué preguntas tiene?"),
          ask("Pida que le diga cómo se va a tomar la medicina.", "Can you tell me how you're going to take it?", "¿Me puede decir cómo se la va a tomar?"),
          team(ask("Pregunte si hay algo a lo que deba estar atento.", "Is there anything I should watch for?", "¿Hay algo a lo que deba estar atento?")),
          team(ask("Diga que el antibiótico le toca a las ocho.", "His antibiotic is due at eight.", "El antibiótico le toca a las ocho."))
        ])
      ] }
    },

    encounter: {
      what: { both: "El señor Baker se va a su casa después de la operación; Max también, con un dueño que vive en un tercer piso; y Denise le entrega tres pacientes a Luis.",
        human: "El señor Baker se va a su casa después de la operación, y Denise le entrega tres pacientes a Luis.",
        vet: "Max se va a casa después de la operación, con un dueño que vive en un tercer piso, y Denise le entrega tres pacientes a Luis." },
      left: ["Grace", "Megan", "Denise"],
      lines: [
        // 0–23: the hospital
        ["Grace", "Good morning, Mr. Baker. You're going home today! How are you feeling?", "Buenos días, señor Baker. ¡Hoy se va a su casa! ¿Cómo se siente?"],
        ["Mr. Baker", "Sore, but much better. I can't wait to sleep in my own bed.", "Adolorido, pero mucho mejor. Me muero por dormir en mi cama."],
        ["Grace", "I bet. Let's go over your instructions. Do you want your wife to listen, too?", "Me lo imagino. Vamos a repasar sus instrucciones. ¿Quiere que su esposa también escuche?"],
        ["Mr. Baker", "Yes, please. She remembers everything.", "Sí, por favor. Ella se acuerda de todo."],
        ["Grace", "First, the cuts. Keep them clean and dry. You can take a shower tomorrow, but no baths for two weeks.", "Primero, las heridas. Manténgalas limpias y secas. Mañana se puede duchar, pero nada de tina por dos semanas."],
        ["Mrs. Baker", "Do I have to change the bandage?", "¿Tengo que cambiar la venda?"],
        ["Grace", "Yes, once a day. Wash your hands before you touch it.", "Sí, una vez al día. Lávese las manos antes de tocarla."],
        ["Grace", "For the next four weeks, I don't want you to lift anything heavier than ten pounds.", "Las próximas cuatro semanas, no quiero que levante nada que pese más de diez libras."],
        ["Mr. Baker", "Ten pounds? My grandson weighs more than that.", "¿Diez libras? Mi nieto pesa más que eso."],
        ["Grace", "Then ask him to sit next to you on the couch.", "Entonces pídale que se siente a su lado en el sofá."],
        ["Mr. Baker", "When can I go back to work? I drive a truck.", "¿Cuándo puedo volver al trabajo? Manejo un camión."],
        ["Grace", "The doctor wants you to stay home for two weeks. And don't drive while you're taking the strong pain medicine.", "El doctor quiere que se quede en casa dos semanas. Y no maneje mientras tome la medicina fuerte para el dolor."],
        ["Mrs. Baker", "How often does he take it?", "¿Cada cuánto la toma?"],
        ["Grace", "One tablet every six hours, only if he needs it. It can make him constipated, so he should drink plenty of water and walk a little every day.", "Una pastilla cada seis horas, solo si la necesita. Lo puede estreñir, así que debe tomar bastante agua y caminar un poco todos los días."],
        ["Mr. Baker", "When should I worry?", "¿Cuándo me debo preocupar?"],
        ["Grace", "Call us if you have a fever over a hundred and one, if the cuts get red and warm, or if you can't stop throwing up.", "Llámenos si tiene más de 101 de fiebre, si las heridas se ponen rojas y calientes o si no puede dejar de vomitar."],
        ["Mrs. Baker", "What if it's the middle of the night?", "¿Y si es a medianoche?"],
        ["Grace", "You can call this number twenty-four hours a day. In an emergency, call nine one one.", "Puede llamar a este número las veinticuatro horas. En una emergencia, llame al 911."],
        ["Grace", "I want to make sure I explained it well. Can you tell me what you're going to do at home?", "Quiero asegurarme de que lo expliqué bien. ¿Me puede decir qué va a hacer en casa?"],
        ["Mr. Baker", "No heavy things, no driving, walk a little, and call if I get a fever.", "Nada pesado, no manejar, caminar un poco y llamar si me da fiebre."],
        ["Mrs. Baker", "And I change the bandage once a day.", "Y yo le cambio la venda una vez al día."],
        ["Grace", "Perfect. Your follow-up appointment is on the fifteenth at nine thirty.", "Perfecto. Su cita de seguimiento es el quince a las nueve y media."],
        ["Mr. Baker", "Thank you for everything, Grace.", "Gracias por todo, Grace."],
        ["Grace", "You're welcome. Take care of yourself.", "De nada. Cuídese."],
        // 24–44: the vet clinic
        ["Megan", "Here's your boy! Max did great. He's still a little sleepy.", "¡Aquí está su muchacho! A Max le fue muy bien. Todavía está un poco dormido."],
        ["Mr. Hayes", "Hey, buddy! Look at that cone. Does he have to wear it?", "¡Hola, amigo! Mira ese cono. ¿Lo tiene que usar?"],
        ["Megan", "Yes, all the time, for two weeks. We don't want him to lick the stitches.", "Sí, todo el tiempo, por dos semanas. No queremos que se lama los puntos."],
        ["Mr. Hayes", "He's going to hate it.", "Lo va a odiar."],
        ["Megan", "They all do. Just make sure he can reach his water bowl.", "Todos lo odian. Solo asegúrese de que alcance el plato del agua."],
        ["Mr. Hayes", "What about walks?", "¿Y los paseos?"],
        ["Megan", "Only to go to the bathroom, on a short leash. Five minutes, until his next checkup.", "Solo para hacer sus necesidades, con una correa corta. Cinco minutos, hasta su próxima revisión."],
        ["Mr. Hayes", "And food?", "¿Y la comida?"],
        ["Megan", "Give him half of his dinner tonight. If he throws up, don't give him any more, and call us.", "Esta noche dele la mitad de su cena. Si vomita, no le dé más y llámenos."],
        ["Mr. Hayes", "Okay. What are these pills?", "Está bien. ¿Qué son estas pastillas?"],
        ["Megan", "They're for pain, and they're made for dogs. One twice a day with food, for ten days.", "Son para el dolor y están hechas para perros. Una dos veces al día con comida, por diez días."],
        ["Mr. Hayes", "No ibuprofen. I remember.", "Nada de ibuprofeno. Me acuerdo."],
        ["Megan", "I know you do! Look at the stitches every day. If they look red or smell bad, I want you to bring him in.", "¡Ya lo sé! Revise los puntos todos los días. Si se ven rojos o huelen mal, quiero que lo traiga."],
        ["Mr. Hayes", "I live alone on the third floor. I can't carry him up the stairs.", "Vivo solo en un tercer piso. No lo puedo cargar por las escaleras."],
        ["Megan", "Is there anyone who can help you? A neighbor, maybe?", "¿Hay alguien que lo pueda ayudar? ¿Un vecino, quizás?"],
        ["Mr. Hayes", "Maybe. I don't like to ask people for favors.", "Quizás. No me gusta pedir favores."],
        ["Megan", "I understand. But ask him to help you, just for the first few days. You need to rest, too.", "Lo entiendo. Pero pídale que lo ayude, solo los primeros días. Usted también necesita descansar."],
        ["Mr. Hayes", "You're right. I'll text him now.", "Tiene razón. Le mando un mensaje ahora."],
        ["Megan", "Great. Before you go, can you tell me how you're going to give him the pills?", "Muy bien. Antes de irse, ¿me puede decir cómo le va a dar las pastillas?"],
        ["Mr. Hayes", "One in the morning and one at night, with food.", "Una en la mañana y otra en la noche, con comida."],
        ["Megan", "Perfect. See you on Friday. Bye, Max!", "Perfecto. Nos vemos el viernes. ¡Adiós, Max!"],
        // 45–62: the team
        ["Denise", "Are you ready for report? I have three patients for you.", "¿Listo para el reporte? Tengo tres pacientes para ti."],
        ["Luis", "Ready. Let me get my paper.", "Listo. Déjame sacar mi hoja."],
        ["Denise", "Room two, Mr. Brooks. His potassium was high yesterday, but it's normal now.", "Cuarto dos, el señor Brooks. Ayer tenía el potasio alto, pero ya está normal."],
        ["Luis", "Is he still on the monitor?", "¿Sigue en el monitor?"],
        ["Denise", "Yes, until tomorrow. He's been a little confused tonight, so the bed alarm is on.", "Sí, hasta mañana. Esta noche ha estado un poco confundido, así que la alarma de la cama está puesta."],
        ["Luis", "Is that new, or is he always like that?", "¿Eso es nuevo o siempre es así?"],
        ["Denise", "It's new. The doctor knows, and he wants us to check on him every hour.", "Es nuevo. El doctor lo sabe, y quiere que lo revisemos cada hora."],
        ["Luis", "Every hour. Okay. Is he due for any medicines?", "Cada hora. Bien. ¿Le toca alguna medicina?"],
        ["Denise", "His antibiotic is due at eight. He hasn't had it yet.", "El antibiótico le toca a las ocho. Todavía no se lo han dado."],
        ["Luis", "Got it. And room four?", "Entendido. ¿Y el cuarto cuatro?"],
        ["Denise", "Mrs. Carter had her gallbladder out yesterday. She's walking, and her pain is a three.", "A la señora Carter le quitaron la vesícula ayer. Está caminando y su dolor es de tres."],
        ["Luis", "When did she last have something for pain?", "¿Cuándo le dieron algo para el dolor por última vez?"],
        ["Denise", "At five thirty. She can have more at eleven thirty if she needs it.", "A las cinco y media. Le puedes dar más a las once y media si lo necesita."],
        ["Luis", "Anything I should watch for?", "¿Algo a lo que deba estar atento?"],
        ["Denise", "She hasn't peed since the catheter came out. If she hasn't gone by nine, call the doctor.", "No ha orinado desde que le quitaron la sonda. Si a las nueve no ha ido, llama al doctor."],
        ["Luis", "By nine. And Mr. Johnson in room six?", "A las nueve. ¿Y el señor Johnson, del cuarto seis?"],
        ["Denise", "He's stable. His wife wants someone to explain his new pills to her.", "Está estable. Su esposa quiere que alguien le explique las pastillas nuevas."],
        ["Luis", "I can do that. Get some sleep, Denise.", "Yo lo hago. Que descanses, Denise."]
      ],
      expressions: [
        ["Empezar", "Let's go over your instructions.", "Vamos a repasar sus instrucciones."],
        ["Dar instrucciones", "Keep them clean and dry.", "Manténgalas limpias y secas."],
        ["Dar instrucciones", "I don't want you to lift anything heavier than ten pounds.", "No quiero que levante nada que pese más de diez libras.", "human"],
        ["Dar instrucciones", "We don't want him to lick the stitches.", "No queremos que se lama los puntos.", "vet"],
        ["Dar instrucciones", "Just make sure he can reach his water bowl.", "Solo asegúrese de que alcance el plato del agua.", "vet"],
        ["Cuándo llamar", "Call us if the cuts get red and warm.", "Llámenos si las heridas se ponen rojas y calientes."],
        ["Cuándo llamar", "You can call this number twenty-four hours a day.", "Puede llamar a este número las veinticuatro horas."],
        ["Comprobar", "I want to make sure I explained it well.", "Quiero asegurarme de que lo expliqué bien."],
        ["Comprobar", "Can you tell me what you're going to do at home?", "¿Me puede decir qué va a hacer en casa?"],
        ["Ayudar", "Is there anyone who can help you?", "¿Hay alguien que lo pueda ayudar?"],
        ["Cambio de turno", "Is that new, or is he always like that?", "¿Eso es nuevo o siempre es así?"],
        ["Cambio de turno", "Anything I should watch for?", "¿Algo a lo que deba estar atento?"]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "El alta del señor Baker: heridas, peso, medicinas y cuándo llamar.", steps: [
          K.intro("El cuarto del señor Baker, dos días después de la operación.", "Grace repasa las instrucciones para la casa con él y con su esposa.",
            [["Grace", "la enfermera"], ["Mr. Baker", "el paciente, camionero"], ["Mrs. Baker", "su esposa"]], "Fíjese en cómo Grace comprueba al final que se entendió."),
          scene("Las instrucciones", 0, 13, "Heridas, peso, trabajo y medicina.", "¿Cuándo puede volver a trabajar?", mc("¿Cuánto tiempo debe quedarse en casa?", ["Dos semanas", "Cuatro semanas", "Hasta el quince"], 0, "{The doctor wants you to stay home for two weeks.} Cuatro semanas son para no levantar peso.")),
          scene("Cuándo preocuparse", 14, 23, "Señales de alerta, y las instrucciones repetidas por el paciente.", "¿Cuándo deben llamar?", mc("¿Con cuál de estas cosas deben llamar?", ["Las heridas están rojas y calientes", "Está un poco adolorido", "Tiene sueño por la medicina"], 0, "{If the cuts get red and warm.} Lo demás se espera.")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tf("Mr. Baker can take a bath tomorrow.", "El señor Baker se puede bañar en la tina mañana.", false, "{You can take a shower tomorrow, but no baths.}"),
            tfl("He takes the pain medicine every six hours if he needs it.", "Toma la medicina cada seis horas si la necesita.", true, "{Only if he needs it.}"),
            tf("His wife will change the bandage twice a day.", "Su esposa le va a cambiar la venda dos veces al día.", false, "{Once a day}: una vez.")
          ]),
          items("Comprobar que se entendió", "", [
            mc("¿Por qué Grace dice {I want to make sure I explained it well}?", ["Porque cree que el señor Baker no es muy listo", "Para que el señor Baker no sienta que lo están examinando"], 1, "La responsabilidad es de quien explica."),
            mc("¿Cuál pregunta comprueba de verdad?", ["{Did you understand?}", "{Can you tell me how you're going to take it?}"], 1, "A la primera, casi todos dicen {yes}.")
          ])
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "Max se va a casa con un cono y su dueño con una preocupación: el tercer piso.", steps: [
          K.intro("La recepción de la clínica, al día siguiente de la operación.", "Megan le entrega a Max y repasa los cuidados con el señor Hayes.",
            [["Megan", "técnica veterinaria"], ["Mr. Hayes", "el dueño de Max; vive solo en un tercer piso"]], "Fíjese en cómo Megan resuelve un problema que no es del perro."),
          scene("Los cuidados de Max", 24, 36, "El cono, los paseos, la comida y las pastillas.", "¿Cómo son los paseos?", mc("¿Cómo deben ser los paseos de Max?", ["Cortos, con correa, solo para sus necesidades", "Largos, para que haga ejercicio", "Ninguno; no puede salir"], 0, "{Only to go to the bathroom, on a short leash. Five minutes.}")),
          scene("Un tercer piso", 37, 44, "El señor Hayes no lo puede cargar.", "¿Quién lo va a ayudar?", mc("¿A quién le va a pedir ayuda?", ["A un vecino", "A Megan", "A su hermano"], 0, "{A neighbor, maybe?… I'll text him now.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("Max can eat his whole dinner tonight.", "Max puede comer toda su cena esta noche.", false, "{Half of his dinner}: la mitad."),
            tf("Max has to wear the cone all the time.", "Max tiene que usar el cono todo el tiempo.", true, "{All the time, for two weeks.}"),
            tfl("The pills are safe for dogs.", "Las pastillas son seguras para perros.", true, "{They're made for dogs.}")
          ]),
          tap("Encuentre la línea", "Toque la línea que responde la pregunta.", [26, 28, 36, 38, 42], [
            ["¿Con qué línea se preocupa Megan por el dueño?", 38, "{Is there anyone who can help you?}"],
            ["¿Con qué línea comprueba que entendió?", 42, "{Can you tell me how you're going to give him the pills?}"],
            ["¿Qué línea dice cuándo traerlo?", 36, "{If they look red or smell bad, I want you to bring him in.}"]
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "Denise termina su turno y le entrega tres pacientes a Luis.", steps: [
          K.intro("El puesto de enfermería, a las siete de la noche.", "En el cambio de turno se pierden datos. Por eso Luis pregunta y repite.",
            [["Denise", "termina su turno"], ["Luis", "empieza el suyo"]], "Tome notas mientras escucha, como Luis."),
          scene("Cuarto dos", 45, 53, "El señor Brooks, un poco confundido.", "¿Qué hay de nuevo?", mc("¿Qué hay de nuevo en el señor Brooks?", ["Está confundido", "Tiene el potasio alto", "Tiene fiebre"], 0, "{He's been a little confused tonight… It's new.} La pregunta de Luis, {Is that new?}, es la más importante.")),
          scene("Cuartos cuatro y seis", 54, 62, "La señora Carter y el señor Johnson.", "¿Cuándo hay que llamar al doctor por la señora Carter?", mc("¿Cuándo debe llamar Luis al doctor por la señora Carter?", ["Si no ha orinado a las nueve", "Si su dolor es de tres", "A las once y media"], 0, "{If she hasn't gone by nine, call the doctor.}")),
          match("¿Qué paciente?", "Una cada dato con su cuarto.", [["antibiotic due at eight", "Cuarto 2"], ["hasn't peed since the catheter came out", "Cuarto 4"], ["wife wants someone to explain the pills", "Cuarto 6"]]),
          items("Las horas", "Escuche y anote.", [
            ml("She can have more at eleven thirty.", "¿A qué hora?", ["11:13", "11:30", "7:30"], 1, "{thirty}: 30, con el golpe al principio."),
            ml("His antibiotic is due at eight.", "¿A qué hora le toca?", ["8:00", "18:00"], 0, "{due at eight}. Si hay duda: {Eight in the morning or eight at night?}")
          ])
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y las instrucciones escritas.", steps: [
          K.expr(),
          note("Instrucciones que la gente sí sigue", [
            "Tres cosas, no diez. Empiece por lo más importante y dígalo dos veces.",
            "Pregunte por la vida real de la persona: escaleras, trabajo, quién ayuda, si puede pagar la medicina. {Is there anything that might make this hard at home?}",
            "Las instrucciones escritas deben estar en el idioma que la persona lee. Si no es el inglés, pídalas: {Do we have these instructions in Spanish?}"
          ], [
            mc("Un paciente dice que sí a todo, pero mira a su hija antes de contestar. Usted:", ["Le da el papel y se despide", "Le pide que le cuente cómo lo va a hacer"], 1, "{Can you tell me how you're going to do it at home?}"),
            mc("Un paciente lee mejor en español. Usted pide:", ["{Do we have these instructions in Spanish?}", "{Can his son translate it?}"], 0, "Un familiar, sobre todo un niño, no debe ser el intérprete.")
          ])
        ] }
      ]
    },

    grammar: [
      { title: "Quiero que usted…", en: "I want you to… · Ask him to… · Tell her to…", what: "El punto que más cuesta a quien habla español: aquí no hay «que».",
        explain: { what: "Verbo + persona + to.", steps: [
          still("Persona, y luego to", "El español dice «quiero **que** descanse». El inglés dice «quiero **usted descansar**»: **want + you + to rest**.",
            [["Quiero que descanse.", "I want **you to rest**."], ["No quiero que levante peso.", "I don't want **you to lift** anything."], ["El doctor quiere que ella coma.", "The doctor wants **her to eat**."], ["Pídale que lo ayude.", "Ask **him to help** you."], ["Dígale que me llame.", "Tell **her to call** me."], ["Necesito que firme aquí.", "I need **you to sign** here."]],
            { warn: "Nunca {I want that you rest}. Es el error más frecuente, y el que más delata el español." }),
          table("Me, him, her, them", "La persona va en esta forma.", ["", "", "ejemplo"], [
            ["yo", "{me}", "{He wants me to stay.}"], ["él", "{him}", "{Ask him to sit down.}"], ["ella", "{her}", "{Tell her to call us.}"], ["nosotros", "{us}", "{She wants us to check.}"], ["ellos, ustedes", "{them, you}", "{I need them to wait.}"]
          ], { warn: "Con {let} y {help}, sin {to}: {Don't let him jump. Help her sit up.}" })
        ] },
        practice: { what: "Tres ejercicios: vale la pena.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Quiero que camine todos los días.", ["{I want that you walk every day.}", "{I want you to walk every day.}", "{I want you walk every day.}"], 1, "{want you to walk}."),
            mc("La doctora quiere que él se quede.", ["{The doctor wants him to stay.}", "{The doctor wants he stays.}"], 0, "{wants him to stay}."),
            mc("Dígale (a ella) que espere.", ["{Tell her to wait.}", "{Tell to her that wait.}"], 0, "{Tell her to…}"),
            mc("No quiero que maneje.", ["{I want you don't drive.}", "{I don't want you to drive.}"], 1, "El «no» va con {want}: {I don't want you to…}"),
            vet(mc("No lo deje saltar.", ["{Don't let him to jump.}", "{Don't let him jump.}"], 1, "{let} no lleva {to}.")),
            mc("¿Quiere que llame a su hija?", ["{Do you want me to call your daughter?}", "{Do you want that I call your daughter?}"], 0, "{Do you want me to…?}: una pregunta muy amable.")
          ]),
          gap("El mensaje del doctor", "Toque la palabra que va en cada hueco.", "The doctor wants ___ to rest at home. He doesn't want you ___ drive. Ask your son ___ pick up your medicine, and tell ___ to come inside when he gets here. I need you ___ sign this first.",
            [["you", "usted", "{wants you to rest}"], ["to", "", "{want you to drive}"], ["to", "", "{ask your son to…}"], ["him", "a él", "{tell him to…}"], ["to", "", "{need you to sign}"]],
            ["that", "he"], "Esa palabra no va aquí.", "El doctor quiere que descanse en casa. No quiere que maneje. Pídale a su hijo que recoja su medicina, y dígale que entre cuando llegue. Primero necesito que firme esto."),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Quiero que descanse.", null, "I want you to rest.", ["I want you to get some rest."], ["{I want you…}", "{…to rest}"], "{I want you to rest.}"),
            ty("Pídale (a él) que lo ayude.", null, "Ask him to help you.", [], ["{Ask him…}", "{…to help you}"], "{Ask him to help you.}"),
            ty("La doctora quiere que ella tome más agua.", null, "The doctor wants her to drink more water.", [], ["{The doctor wants her…}", "{…to drink}"], "{The doctor wants her to drink more water.}"),
            ty("¿Quiere que lo llame mañana?", null, "Do you want me to call you tomorrow?", ["Would you like me to call you tomorrow?"], ["{Do you want me…?}", "{…to call you}"], "{Do you want me to call you tomorrow?}")
          ])
        ] },
        use: { what: "Dígalo sin pensar en «que».", steps: [
          build("Arme la frase", "Una pieza de cada columna. En español está lo que quiere decir.", ["quién quiere", "a quién", "qué"],
            [["I want", "The doctor wants", "I don't want", "Ask"], ["you", "him", "your neighbor", "her"], ["to rest.", "to lift anything heavy.", "to help you.", "to come back on Friday."]],
            [["Quiero que él descanse.", [0, 1, 0]], ["El doctor quiere que ella vuelva el viernes.", [1, 3, 3]], ["No quiero que usted levante nada pesado.", [2, 0, 1]], ["Pídale a su vecino que lo ayude.", [3, 2, 2]]], "Léala en voz alta antes de seguir.", ""),
          aloud("Sin «que»", "Dígalo en voz alta y compare.", [
            ask("Quiere que camine diez minutos al día.", "I want you to walk ten minutes a day.", "Quiero que camine diez minutos al día."),
            ask("No quiere que tome aspirina.", "I don't want you to take aspirin.", "No quiero que tome aspirina."),
            vet(ask("Quiere que le revise los puntos todos los días.", "I want you to look at the stitches every day.", "Quiero que revise los puntos todos los días.")),
            ask("Pregunte si quiere que se lo explique otra vez.", "Do you want me to explain it again?", "¿Quiere que se lo explique otra vez?"),
            ask("Pida que le diga a su esposa que llame.", "Tell your wife to call us.", "Dígale a su esposa que nos llame.")
          ])
        ] }
      },
      { title: "Si pasa esto, haga aquello", en: "Call us if… · If he throws up, …", what: "Para las señales de alerta. En la parte del «si», siempre presente.",
        explain: { what: "Dos órdenes, un presente.", steps: [
          still("If + presente", "Puede empezar por cualquiera de las dos partes. La coma solo hace falta si empieza por **if**.",
            [["Llámenos si tiene fiebre.", "Call us **if you have** a fever."], ["Si vomita, no le dé más comida.", "**If he throws up,** don't give him any more food."], ["Si empeora, vaya a emergencias.", "**If it gets worse,** go to the ER."], ["Si no mejora en dos días, vuelva.", "**If you don't feel better** in two days, come back."]],
            { warn: "No use {will} junto a {if}: {If it will hurt} ✗. {If it hurts} ✓." }),
          table("When, unless, even if", "", ["palabra", "significado", "ejemplo"], [
            ["{when}", "cuando (seguro que pasa)", "{Take it when you wake up.}"], ["{unless}", "a menos que", "{Don't take it unless you have pain.}"], ["{even if}", "aunque", "{Finish them even if you feel better.}"], ["{in case}", "por si", "{Keep this number in case you need it.}"]
          ])
        ] },
        practice: { what: "Elegir y escribir.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Si le sube la fiebre, llámenos.", ["{If your fever will go up, call us.}", "{If your fever goes up, call us.}"], 1, "{if} + presente."),
            mc("No la tome a menos que tenga dolor.", ["{Don't take it unless you have pain.}", "{Don't take it unless you don't have pain.}"], 0, "{unless} ya lleva el «no»."),
            mc("Termínelas aunque se sienta mejor.", ["{Finish them if you feel better.}", "{Finish them even if you feel better.}"], 1, "{even if}: aunque."),
            vet(mc("Si no come mañana, tráigala.", ["{If she doesn't eat tomorrow, bring her in.}", "{If she won't to eat tomorrow, bring her in.}"], 0, "{If she doesn't eat}."))
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Llámenos si tiene fiebre.", null, "Call us if you have a fever.", ["Call us if you get a fever.", "If you have a fever, call us."], ["{Call us if…}", "{…you have a fever}"], "{Call us if you have a fever.}"),
            ty("Si empeora, vuelva.", null, "If it gets worse, come back.", ["If you get worse, come back.", "Come back if it gets worse."], ["empeorar = {get worse}", "{it gets}, con -s"], "{If it gets worse, come back.}")
          ])
        ] },
        use: { what: "Diga cuándo llamar.", steps: [
          frame("Sus instrucciones de alerta", "Elija y complete tres señales de alerta. Luego léalas en voz alta y grábese.", "Call us if you have a fever. If the cut gets red, come in the same day. If you can't breathe, call nine one one.", "Llámenos si tiene fiebre. Si la herida se pone roja, venga el mismo día. Si no puede respirar, llame al 911.", [
            ["Call us if {1}.", "Llámenos si …", ["qué señal", ["you have a fever", "tiene fiebre"], ["you can't keep anything down", "todo lo vomita"], ["he won't eat", "no quiere comer (el animal)"]]],
            ["If {1}, come in the same day.", "Si …, venga el mismo día.", ["qué señal", ["the cut gets red", "la herida se pone roja"], ["the stitches open up", "se abren los puntos"], ["the pain gets worse", "el dolor empeora"]]],
            ["If {1}, don't wait.", "Si …, no espere.", ["emergencia", ["you can't breathe", "no puede respirar"], ["it won't stop bleeding", "no deja de sangrar"], ["he can't stand up", "no se puede parar"]]]
          ])
        ] }
      },
      { title: "Antes, después, hasta, asegúrese", en: "before eating · until Friday · make sure…", what: "Las palabras que ponen las instrucciones en orden.",
        explain: { what: "Cuatro palabras y un -ing.", steps: [
          table("Poner en orden", "", ["palabra", "con cosa u hora", "con acción"], [
            ["{before}", "{before breakfast}", "{before eating}"], ["{after}", "{after the surgery}", "{after taking a shower}"], ["{until}", "{until Friday}", "{until the pills are gone}"], ["{while}", "", "{while you're taking this}"]
          ], { warn: "Después de {before} y {after}, la acción lleva **-ing**: {before eating}, no {before to eat}." }),
          still("Make sure", "Para algo que no se puede olvidar: **make sure** + persona + verbo en presente.",
            [["Asegúrese de que tome agua.", "**Make sure** he drinks water."], ["Asegúrese de terminarlas.", "**Make sure** you finish them."], ["Asegúrese de que esté cerrada.", "**Make sure** it's closed."], ["No la moje.", "**Don't get** it wet."], ["Manténgala levantada.", "**Keep** it up on a pillow."]])
        ] },
        practice: { what: "Elegir y completar.", steps: [
          items("¿Cuál está bien?", "", [
            mc("Lávese las manos antes de tocarla.", ["{Wash your hands before to touch it.}", "{Wash your hands before touching it.}"], 1, "{before} + -ing. También {before you touch it}."),
            mc("No coma hasta mañana.", ["{Don't eat until tomorrow.}", "{Don't eat to tomorrow.}"], 0, "{until}: hasta (tiempo)."),
            mc("Camine hasta la puerta.", ["{Walk until the door.}", "{Walk to the door.}"], 1, "Hasta un lugar es {to}, no {until}."),
            mc("Asegúrese de tomarla con comida.", ["{Make sure you take it with food.}", "{Assure to take it with food.}"], 0, "{Make sure you…}")
          ]),
          items("¿Until o by?", "", [
            mc("Llame a más tardar el viernes.", ["{Call us until Friday.}", "{Call us by Friday.}"], 1, "{by}: a más tardar."),
            mc("Quédese en casa hasta el viernes.", ["{Stay home until Friday.}", "{Stay home by Friday.}"], 0, "{until}: todo el tiempo, hasta ese día.")
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Lávese las manos antes de comer.", null, "Wash your hands before eating.", ["Wash your hands before you eat."], ["{Wash your hands…}", "{before} + -ing"], "{Wash your hands before eating.}"),
            ty("Asegúrese de tomar agua.", null, "Make sure you drink water.", ["Make sure to drink water."], ["{Make sure you…}"], "{Make sure you drink water.}")
          ])
        ] },
        use: { what: "Póngalo por escrito.", steps: [
          write("Una hoja de instrucciones", "Escriba en inglés cuatro instrucciones cortas para la casa. Puede ser para una persona o para un animal.",
            "Keep the bandage clean and dry. Take one pill twice a day with food until they're gone. Don't lift anything heavy. Call us if you have a fever.", "Mantenga la venda limpia y seca. Tome una pastilla dos veces al día con comida hasta que se acaben. No levante nada pesado. Llámenos si tiene fiebre.",
            ["Cada instrucción es corta.", "Dije cuánto y cada cuánto.", "Usé until, before o after.", "Dije cuándo llamar."]),
          aloud("Dígalo también", "Dígalo en voz alta y compare.", [
            ask("Que tome la medicina después de comer.", "Take the medicine after eating.", "Tome la medicina después de comer."),
            ask("Que no maneje mientras la toma.", "Don't drive while you're taking it.", "No maneje mientras la toma."),
            vet(ask("Que use el cono hasta la próxima revisión.", "He has to wear the cone until his next checkup.", "Tiene que usar el cono hasta su próxima revisión."))
          ])
        ] }
      },
      team({ title: "Dar el turno", en: "He's been… · She's due for… · Watch for…", what: "Un reporte corto: quién es, qué cambió, qué toca y qué vigilar.",
        explain: { what: "El mismo orden para cada paciente.", steps: [
          table("Cuatro líneas por paciente", "", ["qué", "inglés"], [
            ["quién y por qué", "{Room four, Mrs. Carter. She had her gallbladder out yesterday.}"], ["cómo ha estado", "{She's been walking. Her pain is a three.}"], ["qué le toca", "{She's due for pain medicine at eleven thirty.}"], ["qué vigilar", "{Watch for a fever. Call the doctor if she hasn't peed by nine.}"]
          ]),
          still("Las preguntas de quien recibe", "Quien recibe el turno pregunta. Estas tres sirven siempre.",
            [["¿es nuevo?", "**Is that new?**"], ["¿la última vez?", "**When did she last** have something for pain?"], ["¿qué vigilo?", "**Anything I should** watch for?"]])
        ] },
        practice: { what: "Escuchar y escribir.", steps: [
          items("¿Qué falta en el reporte?", "", [
            mc("{Room two, Mr. Brooks. He's confused.} ¿Qué pregunta primero?", ["{Is that new?}", "{What's his favorite food?}"], 0, "Lo nuevo es lo que importa."),
            mc("{She can have more pain medicine.} ¿Qué pregunta?", ["{When did she last have it?}", "{Why does she have pain?}"], 0, "La hora de la última dosis evita una dosis doble."),
            mc("{He's stable.} Usted quiere saber si hay algo pendiente.", ["{Is there anything left to do?}", "{Is he stable?}"], 0, "{left to do}: pendiente.")
          ]),
          write("Escriba su reporte", "Cuarto ocho, señor Turner. Lo operaron de la pierna ayer. Su dolor es de cinco. Le toca medicina a las diez. Vigilar si le da fiebre. Escriba cinco frases cortas en inglés.",
            "Room eight, Mr. Turner. He had leg surgery yesterday. His pain is a five. He's due for pain medicine at ten. Watch for a fever.", "Cuarto ocho, el señor Turner. Lo operaron de la pierna ayer. Su dolor es de cinco. Le toca medicina para el dolor a las diez. Vigilar si le da fiebre.",
            ["Dije el cuarto y el nombre.", "Dije qué le hicieron y cuándo.", "Dije qué le toca y a qué hora.", "Dije qué vigilar."])
        ] },
        use: { what: "Dé el reporte en voz alta.", steps: [
          aloud("Reporte de un paciente", "Cuente cada parte en voz alta y compare.", [
            ask("Cuarto seis, el señor Johnson; está estable.", "Room six, Mr. Johnson. He's stable.", "Cuarto seis, el señor Johnson. Está estable."),
            ask("Ha dormido casi todo el día.", "He's been sleeping most of the day.", "Ha dormido casi todo el día."),
            ask("Le tocan sus pastillas a las nueve.", "His pills are due at nine.", "Sus pastillas le tocan a las nueve."),
            ask("Que no se levante solo.", "Don't let him get up alone.", "No lo dejes levantarse solo.")
          ])
        ] }
      }),
      { title: "Pronunciación: la sílaba fuerte", en: "HOSpital, not hospiTAL", what: "Muchas palabras médicas se parecen en los dos idiomas. El golpe no.",
        explain: { what: "Si el golpe va en otra sílaba, no lo entienden.", steps: [
          table("Palabras parecidas, golpe distinto", "", ["español", "inglés", "dónde va el golpe"], [
            ["hospi**tal**", "{hospital}", "**JÓS**-pi-tal"], ["medi**ci**na", "{medicine}", "**MÉ**-di-sin"], ["a**ler**gia", "{allergy}", "**Á**-ler-dyi"], ["tempera**tu**ra", "{temperature}", "**TÉM**-pra-cher"], ["farma**cia**", "{pharmacy}", "**FÁR**-ma-si"], ["ci**ru**jano", "{surgeon}", "**SÉR**-dyen"], ["emer**gen**cia", "{emergency}", "i-**MÉR**-dyen-si"], ["anti**bió**tico", "{antibiotic}", "an-ti-bai-**Ó**-tik"], ["infec**ción**", "{infection}", "in-**FÉK**-shen"]
          ], { warn: "Las terminadas en {-tion} (infección, operación) llevan el golpe justo antes: in-**FÉK**-shen, o-pe-**RÉI**-shen." }),
          still("Las demás sílabas se encogen", "En inglés las sílabas débiles casi desaparecen, con un sonido corto parecido a «eh» relajado. {Medicine} tiene casi dos sílabas; {temperature}, tres.",
            [["cómodo", "**com**fortable (KÁMF-ter-bel)"], ["verduras", "**veg**etables (VÉCH-ta-bels)"], ["diferente", "**diff**erent (DÍ-frent)"], ["interesante", "**in**teresting (ÍN-tres-ting)"]])
        ] },
        practice: { what: "Oír el golpe.", steps: [
          pairs("¿Cuál oyó?", "Escuche y toque la palabra. Se parecen, pero el golpe cambia.", [["allergy", "allergic", "alergia (Á-ler-dyi)", "alérgico (a-LÉR-dyik)"], ["operate", "operation", "operar (Ó-pe-reit)", "operación (o-pe-RÉI-shen)"], ["personal", "personnel", "personal, privado (PÉR-so-nal)", "el personal (per-so-NÉL)"], ["diabetes", "diabetic", "diabetes (dai-a-BÍ-tis)", "diabético (dai-a-BÉ-tik)"], ["desert", "dessert", "desierto (DÉ-sert)", "postre (di-SÉRT)"], ["medicine", "medicinal", "medicina (MÉ-di-sin)", "medicinal (me-DÍ-si-nal)"]]),
          items("¿Dónde va el golpe?", "", [
            mc("{hospital}", ["JÓS-pi-tal", "jos-PÍ-tal", "jos-pi-TÁL"], 0, "En la primera."),
            mc("{emergency}", ["É-mer-dyen-si", "i-MÉR-dyen-si", "i-mer-DYÉN-si"], 1, "En la segunda."),
            mc("{temperature}", ["TÉM-pra-cher", "tem-PÉ-ra-cher", "tem-pe-RÁ-cher"], 0, "En la primera, y casi se comen una sílaba.")
          ])
        ] },
        use: { what: "Repita y grabe.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare su voz con el modelo.", [
            ["Pick up your **med**icine at the **phar**macy.", "Recoja su medicina en la farmacia.", "Golpe fuerte en la primera sílaba de las dos."],
            ["Is your **tem**perature over a **hun**dred and one?", "¿Tiene más de 101 de temperatura?", "TÉM-pra-cher."],
            ["He's a**ller**gic to this antibi**ot**ic.", "Es alérgico a este antibiótico.", "a-LÉR-dyik; an-ti-bai-Ó-tik."],
            ["Are you **com**fortable?", "¿Está cómodo?", "KÁMF-ter-bel: solo tres sílabas."]
          ])
        ] }
      }
    ],

    talk: {
      what: "Conversaciones en las que manda usted. Averigüe cómo es la casa de la persona, explique los cuidados, compruebe que se entendieron y entregue el turno.",
      units: [
        human({ id: "interview-human", title: "¿Está listo para irse a casa?", what: "Antes del alta, averigüe cómo es la casa del paciente y quién lo ayuda.", steps: [
          interview("Preguntas antes del alta", { setting: "Cuarto del hospital. Al señor Turner lo operaron de la pierna y se va hoy.", patient: "Mr. Turner", chartTitle: "Plan de alta",
            intro: "Haga cada pregunta en inglés, en voz alta. Luego escuche la respuesta y anótela.",
            goals: [
              ["quién lo ayuda en casa.", ["Who can help you at home?", "Is there anyone who can help you at home?"], "Ayuda", ["Su hijo", "Nadie", "Una vecina"],
                [["My son's staying with me this week.", "Mi hijo se queda conmigo esta semana.", 0], ["Nobody. I live by myself.", "Nadie. Vivo solo.", 1], ["My neighbor checks on me.", "Mi vecina me echa un ojo.", 2]], "{to check on someone}: ir a ver cómo está."],
              ["si tiene escaleras.", ["Do you have stairs at home?", "Are there any stairs at your house?"], "Escaleras", ["Ninguna", "Tres escalones afuera", "El dormitorio está arriba"],
                [["No, it's all one floor.", "No, es de un solo piso.", 0], ["Just three steps out front.", "Solo tres escalones al frente.", 1], ["My bedroom's upstairs.", "Mi cuarto está arriba.", 2]]],
              ["cómo se va a ir a casa.", ["How are you getting home?"], "Transporte", ["Lo lleva su hijo", "En taxi", "No sabe"],
                [["Kevin's picking me up.", "Kevin viene por mí.", 0], ["I'll take a cab.", "Tomo un taxi.", 1], ["I haven't figured that out yet.", "Todavía no lo sé.", 2]], "{to figure out}: resolver, averiguar."],
              ["si puede pagar sus medicinas.", ["Will you be able to pay for your medicines?", "Will it be hard to pay for your medicines?"], "Medicinas", ["Sin problema", "Necesita ayuda", "No sabe si las cubre el seguro"],
                [["Yeah, no problem.", "Sí, sin problema.", 0], ["To be honest, money's tight.", "La verdad, ando corto de dinero.", 1], ["I'm not sure my insurance covers them.", "No sé si mi seguro las cubre.", 2]], "{money's tight}: ando corto de dinero."],
              ["qué va a hacer si le da fiebre.", ["What are you going to do if you get a fever?"], "Comprobar", ["Llamar al número de la hoja", "Esperar a su cita", "Tomar una aspirina"],
                [["Call the number on this paper.", "Llamar al número de esta hoja.", 0], ["I'd just wait for my appointment.", "Pues esperar a mi cita.", 1], ["Take an aspirin, I guess.", "Tomarme una aspirina, supongo.", 2]], "Si contesta otra cosa, explíquelo de nuevo con calma: {Let me explain that part again.}"]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "¿Cómo le va en casa?", what: "Llame a la dueña dos días después de una operación y averigüe cómo sigue la gata.", steps: [
          interview("Llamada de seguimiento", { setting: "Teléfono de la clínica. A la gata Nala le quitaron cuatro dientes el martes.", patient: "Ms. Green", chartTitle: "Llamada de seguimiento",
            intro: "Haga cada pregunta en voz alta. Escuche a la dueña y tome notas.",
            goals: [
              ["cómo está Nala.", ["How is Nala doing?", "How's she doing?"], "Cómo está", ["Mucho mejor", "Dormida casi todo el tiempo", "No es la misma"],
                [["So much better!", "¡Mucho mejor!", 0], ["She's sleeping a lot.", "Está durmiendo mucho.", 1], ["She's just not herself.", "No es la misma.", 2]]],
              ["si está comiendo.", ["Is she eating?"], "Comida", ["Bien", "Solo la comida blanda", "Nada desde ayer"],
                [["Like a horse.", "Como un caballo.", 0], ["Only the soft food.", "Solo la comida blanda.", 1], ["Not since yesterday.", "Nada desde ayer.", 2]], "{to eat like a horse}: comer muchísimo. Si no come desde ayer, avise a la doctora."],
              ["si le está dando las pastillas.", ["Are you giving her the pills?", "Is she taking her pills?"], "Pastillas", ["Todas", "Las escupe", "Se le olvidó una"],
                [["Yep, twice a day.", "Sí, dos veces al día.", 0], ["She spits them out!", "¡Las escupe!", 1], ["I missed one last night.", "Se me olvidó una anoche.", 2]], "{to spit out}: escupir."],
              ["si ha visto sangre.", ["Have you seen any blood?"], "Sangre", ["Nada", "Un poco en el agua", "Bastante"],
                [["No, none.", "No, nada.", 0], ["A little pink in her water.", "Un poco rosada el agua.", 1], ["Yes, quite a bit this morning.", "Sí, bastante esta mañana.", 2]], "{quite a bit}: bastante. No es {a bit}, un poquito."],
              ["qué preguntas tiene.", ["What questions do you have?"], "Preguntas", ["Cuándo es la revisión", "Cuándo puede comer croquetas", "Ninguna"],
                [["When's her checkup again?", "¿Cuándo era la revisión?", 0], ["When can she have dry food?", "¿Cuándo puede comer croquetas?", 1], ["None. Thanks for calling!", "Ninguna. ¡Gracias por llamar!", 2]]]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "Las últimas preguntas antes de irse. Escuche, responda en voz alta y compare.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta. Luego vea y oiga una buena respuesta.", [
            human(sp("Mr. Baker", "When can I drive?", "¿Cuándo puedo manejar?", "Not while you're taking the strong pain medicine. Ask the doctor at your follow-up.", "No mientras esté tomando la medicina fuerte. Pregúntele al doctor en su cita de seguimiento.")),
            human(sp("Mrs. Baker", "What if the bandage gets wet?", "¿Y si se moja la venda?", "Change it right away, and make sure the cut is dry.", "Cámbiela enseguida, y asegúrese de que la herida esté seca.")),
            human(sp("Mr. Turner", "Do I have to finish all these pills?", "¿Me tengo que terminar todas estas pastillas?", "Yes, finish all of them, even if you feel better.", "Sí, termínelas todas, aunque se sienta mejor.")),
            vet(sp("Mr. Hayes", "He's crying. Can I take the cone off for a while?", "Está llorando. ¿Le puedo quitar el cono un rato?", "Please don't. If he licks the stitches, they can open up.", "Por favor, no. Si se lame los puntos, se pueden abrir.")),
            vet(sp("Ms. Green", "She won't take the pill. What do I do?", "No quiere tomarse la pastilla. ¿Qué hago?", "Try hiding it in some soft food. If that doesn't work, call us.", "Pruebe a esconderla en un poco de comida blanda. Si no funciona, llámenos.")),
            withPic("w-pharmacy", sp("Susan", "Which pharmacy did you send it to?", "¿A qué farmacia la mandaron?", "I'll check. Which pharmacy do you usually use?", "Déjeme ver. ¿Qué farmacia usa normalmente?")),
            sp("Denise", "Did he get his antibiotic?", "¿Le dieron el antibiótico?", "Yes, at eight. The next one is due at two.", "Sí, a las ocho. El próximo le toca a las dos.")
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Usted pasa cada línea al otro idioma.", steps: [
          human(interpret("El alta de Rosa", "Hable en primera persona. Las instrucciones de alta, en la vida real, con un intérprete calificado.", [
            ["Grace", "Take one pill every eight hours with food.", "Tome una pastilla cada ocho horas con comida.", "es"],
            ["Rosa", "What if I forget one?", "¿Y si se me olvida una?", "en"],
            ["Grace", "Take it when you remember, but don't take two together.", "Tómela cuando se acuerde, pero no tome dos juntas.", "es"],
            ["Rosa", "When can I go back to work?", "¿Cuándo puedo volver al trabajo?", "en"],
            ["Grace", "The doctor wants you to rest your arm until Monday.", "El doctor quiere que descanse el brazo hasta el lunes.", "es"],
            ["Rosa", "Can you give me the instructions in Spanish?", "¿Me puede dar las instrucciones en español?", "en"],
            ["Grace", "Of course. And call us if your fingers get numb.", "Por supuesto. Y llámenos si se le duermen los dedos.", "es"]
          ])),
          vet(interpret("La perra de Rosa vuelve a casa", "Hable en primera persona, como si usted fuera quien habla.", [
            ["Megan", "She needs one pill a day for ten days.", "Necesita una pastilla al día por diez días.", "es"],
            ["Rosa", "She hates pills. She spits them out.", "Odia las pastillas. Las escupe.", "en"],
            ["Megan", "Try hiding it in a little chicken.", "Pruebe a esconderla en un poco de pollo.", "es"],
            ["Rosa", "Can she play with my children?", "¿Puede jugar con mis hijos?", "en"],
            ["Megan", "Not yet. We want her to rest for three days.", "Todavía no. Queremos que descanse tres días.", "es"],
            ["Rosa", "When do I bring her back?", "¿Cuándo la traigo de nuevo?", "en"],
            ["Megan", "Next Thursday, or sooner if she stops eating.", "El próximo jueves, o antes si deja de comer.", "es"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted da el alta. Explique, escuche y compruebe que se entendió.", steps: [
          human(role("Las pastillas nuevas del señor Johnson", "La señora Johnson quiere entender las pastillas nuevas de su esposo. Una es un anticoagulante, una vez al día.", "Mrs. Johnson", {
            start: ["They gave him three new pills. I'm so confused.", "Le dieron tres pastillas nuevas. Estoy hecha un lío.", ["Diga que las van a repasar juntas, de una en una.", "That's okay. Let's go over them together, one at a time.", "one"]],
            one: ["Okay. What's this little one for?", "Bueno. ¿Para qué es esta chiquita?", ["Diga que es un anticoagulante, una vez al día.", "It's a blood thinner. He takes it once a day.", "once"]],
            once: ["Can he take it with his aspirin?", "¿La puede tomar con su aspirina?", ["Diga que es buena pregunta y que se lo va a preguntar al doctor.", "Good question. Let me ask the doctor before you go.", "signs"]],
            signs: ["Is there anything I should worry about?", "¿Hay algo de lo que me deba preocupar?", ["Que llame si sangra y no para, o si se cae y se golpea la cabeza.", "Call us if he's bleeding and it won't stop, or if he falls and hits his head.", "forget"]],
            forget: ["And if he forgets one?", "¿Y si se le olvida una?", ["Que no tome dos juntas.", "He shouldn't take two together. Call us if you're not sure.", "teach"]],
            teach: ["Okay.", "Está bien.", ["Compruebe: quiere asegurarse de que lo explicó bien.", "I want to make sure I explained it well. Can you tell me how he's going to take it?", "back"]],
            back: ["One a day. Never two. And I call if he bleeds or hits his head.", "Una al día. Nunca dos. Y llamo si sangra o se golpea la cabeza.", ["Diga que perfecto y ofrezca escribírselo.", "Perfect. I'll write it down for you.", "end"]],
            end: ["You explain things so well. Thank you, dear.", "Usted explica muy bien. Muchas gracias."]
          })),
          vet(role("Un gatito que se va a casa", "Emily se lleva a su gatito después de una operación. Tiene otro gato y dos niños.", "Emily", {
            start: ["Hi! I'm here to pick up my kitten.", "¡Hola! Vengo por mi gatito.", ["Diga que le fue muy bien y que van a repasar los cuidados.", "Hi! He did great. Let's go over his instructions.", "cone"]],
            cone: ["Does he have to wear that cone at home?", "¿Tiene que usar ese cono en casa?", ["Diga que sí, por diez días; no quieren que se lama los puntos.", "Yes, for ten days. We don't want him to lick the stitches.", "kids"]],
            kids: ["Ten days! My kids are going to want to play with him.", "¡Diez días! Mis hijos van a querer jugar con él.", ["Pida que los niños esperen: tiene que descansar.", "Ask them to wait a few days. He needs to rest.", "cat"], ["Que no lo dejen saltar.", "They can pet him, but don't let him jump.", "cat"]],
            cat: ["And our other cat? He's pretty rough.", "¿Y nuestro otro gato? Es bastante brusco.", ["Que los tenga en cuartos separados unos días.", "Keep them in separate rooms for a few days.", "call"]],
            call: ["Okay. When should I call you?", "Está bien. ¿Cuándo los debo llamar?", ["Si no come mañana, o si los puntos se ponen rojos.", "Call us if he doesn't eat tomorrow, or if the stitches get red.", "teach"]],
            teach: ["Got it.", "Entendido.", ["Compruebe que lo explicó bien.", "I want to make sure I explained it well. What are you going to do about the cone?", "back"]],
            back: ["Keep it on for ten days, even if he cries.", "Dejárselo diez días, aunque llore.", ["Diga que perfecto y que la revisión es el martes.", "Perfect. His checkup is on Tuesday.", "end"]],
            end: ["Thank you so much! Come on, little guy.", "¡Muchísimas gracias! Vamos, chiquito."]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: entregue el turno", what: "Usted termina su turno. Entregue a la señora Adams a Denise y conteste sus preguntas.", steps: [
          role("El reporte de la señora Adams", "Cuarto tres, señora Adams. La operaron ayer. Dolor de cuatro. Última medicina para el dolor a las cuatro; le toca a las diez. Se mareó al levantarse, y eso es nuevo.", "Denise", {
            start: ["Hi! I'm ready for report. Who do you have?", "¡Hola! Lista para el reporte. ¿A quién tienes?", ["Cuarto tres, la señora Adams; la operaron ayer.", "Room three, Ms. Adams. She had surgery yesterday.", "pain"]],
            pain: ["How's her pain?", "¿Cómo está su dolor?", ["Que es de cuatro.", "It's a four.", "last"]],
            last: ["When did she last have something for pain?", "¿Cuándo le dieron algo para el dolor por última vez?", ["A las cuatro; la próxima le toca a las diez.", "At four. The next one is due at ten.", "watch"]],
            watch: ["Anything I should watch for?", "¿Algo a lo que deba estar atenta?", ["Que se mareó al levantarse.", "Yes. She got dizzy when she stood up.", "new"]],
            new: ["Is that new?", "¿Eso es nuevo?", ["Que sí, y que ya se lo dijo al doctor.", "Yes, it's new. I told the doctor.", "plan"], ["Que sí, y que no la deje levantarse sola.", "Yes. Please don't let her get up alone.", "plan"]],
            plan: ["Okay. So: room three, dizzy when she stands, pain medicine at ten.", "Bien. Entonces: cuarto tres, se marea al pararse, medicina para el dolor a las diez.", ["Confirme y dele las gracias.", "That's right. Thanks, Denise. Have a good shift.", "end"]],
            end: ["Thanks. Now go home and get some sleep!", "Gracias. ¡Ahora vete a casa y descansa!"]
          })
        ] })
      ]
    }
  });
})(window.Kit);
