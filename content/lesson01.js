/* Lesson 1 · Arrival and introductions / Llegada y presentación.
   Hospital: a triage nurse checks in a man who fell. Clinic: a vet tech checks in a dog and looks after its owner.
   Team: Luis, whose first language is Spanish, starts a new job. All sentences were written for this course.
   Format: content/kit.js. human(x) / vet(x) / team(x) mark a part for one side (chosen on the main page). */
(function (K) {
  const { w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, scene, note, role, interview, interpret, human, vet, team, withPic } = K;

  K.lesson({
    number: 1, track: "core",
    titleEn: "Arrival and introductions", titleEs: "Llegada y presentación",
    subtitle: { both: "Saludar, confirmar quién es la persona y preguntar por qué vino. En el hospital, en la veterinaria y con sus compañeros.",
      human: "Saludar, confirmar quién es el paciente y preguntar por qué vino. Y conocer a sus compañeros.",
      vet: "Saludar al dueño, registrar al animal y atender al dueño. Y conocer a sus compañeros." },
    goal: { both: "Al terminar podrá saludar, presentarse, confirmar los datos, preguntar por qué vino la persona y entender la respuesta, pedir que le repitan, y conocer a un compañero nuevo.",
      human: "Al terminar podrá saludar a un paciente, presentarse, confirmar sus datos, preguntar por qué vino y entender la respuesta, pedir que le repitan, y conocer a un compañero nuevo.",
      vet: "Al terminar podrá saludar al dueño, registrar al animal, entender qué le pasa, atender al dueño mientras espera, pedir que le repitan, y conocer a un compañero nuevo." },
    goals: [
      ["Puedo saludar, presentarme y decir qué trabajo hago.", "I can greet people and introduce myself."],
      ["Puedo confirmar el nombre y la fecha de nacimiento de un paciente.", "I can check a patient's name and date of birth.", "human"],
      ["Puedo registrar a un animal: nombre, edad, raza, el problema y si muerde.", "I can check in an animal.", "vet"],
      ["Puedo atender al dueño mientras espera.", "I can look after the owner.", "vet"],
      ["Puedo preguntar por qué vino la persona y entender una respuesta corta.", "I can ask what brings someone in."],
      ["Puedo pedir que me repitan o que hablen más despacio, sin pena.", "I can ask someone to repeat or slow down."],
      ["Puedo pedir las cosas con cortesía.", "I can ask politely."],
      ["Puedo preguntar a un compañero dónde están las cosas y cómo funcionan.", "I can ask a co-worker where things are.", "team"]
    ],

    // ================= Words and phrases =================
    words: [
      { title: "Personas y lugares", decks: [
        { title: "Quién es quién", words: [
          w("doctor", "el doctor / la doctora", "n", "DÓC-tor", { note: "En inglés la palabra es la misma para un hombre y una mujer. Eso vale para casi todos los trabajos: {doctor}, {nurse}, {teacher}." }),
          w("nurse", "el enfermero / la enfermera", "n", "ners"),
          w("patient", "el paciente / la paciente", "n", "PÉI-shent"),
          w("interpreter", "el intérprete / la intérprete", "n", "in-TÉR-pre-ter"),
          w("family member", "el familiar", "n", "FÁ-mi-li MÉM-ber", { example: ["Is a family member with you?", "¿Viene con un familiar?"] }),
          w("husband / wife", "el esposo / la esposa", "n", "JÁS-band / uáif"),
          w("son / daughter", "el hijo / la hija", "n", "san / DÓ-ter", { note: "En {daughter} las letras {gh} no se pronuncian." }),
          w("parents", "los padres (papá y mamá)", "n", "PÉ-rents", { note: "¡Ojo! {parents} son solo el papá y la mamá. Los parientes son {relatives}." }),
          w("front desk", "la recepción", "n", "frónt desk")
        ] },
        { title: "Lugares", words: [
          w("emergency room (ER)", "la sala de emergencias", "n", "i-MÉR-dyen-si rum", { accept: ["emergency room", "ER"], note: "Casi todos dicen {the ER} (i-AR)." }),
          w("waiting room", "la sala de espera", "n", "UÉI-ting rum"),
          w("exam room", "el consultorio (donde se examina)", "n", "ek-SÁM rum"),
          w("restroom / bathroom", "el baño", "n", "RÉST-rum / BÁTH-rum", { note: "En lugares públicos se dice {restroom}. En casa, {bathroom}." }),
          w("hallway", "el pasillo", "n", "JÓL-uei"),
          w("on the right / on the left", "a la derecha / a la izquierda", "p", "on de ráit / on de left"),
          w("bed", "la cama", "n", "bed"),
          w("appointment", "la cita", "n", "a-PÓINT-ment", { example: ["I have a ten o'clock appointment.", "Tengo una cita a las diez."] }),
          w("wheelchair", "la silla de ruedas", "n", "UÍL-cher"),
          w("elevator", "el ascensor, el elevador", "n", "É-le-vei-ter")
        ] }
      ] },
      { title: "Saludar y pedir ayuda", decks: [
        { title: "Hola y bienvenido", words: [
          w("Good morning.", "Buenos días.", "p", "gud MÓR-ning"),
          w("Good afternoon.", "Buenas tardes.", "p", "gud af-ter-NÚN"),
          w("Good evening.", "Buenas noches (al llegar).", "p", "gud ÍV-ning", { note: "Para saludar de noche: {Good evening}. {Good night} es solo para despedirse." }),
          w("Nice to meet you.", "Mucho gusto.", "p", "náis tu MÍT iu"),
          w("My name is Grace.", "Me llamo Grace.", "p", "mái néim is"),
          w("I'm a nurse.", "Soy enfermera.", "p", "áim a ners", { note: "Con los trabajos hace falta {a}: {I'm a nurse}, nunca {I'm nurse}." }),
          w("I'm your nurse today.", "Hoy soy su enfermera.", "p", "áim iur ners tu-DÉI"),
          w("How are you?", "¿Cómo está?", "p", "JÁU ar iu"),
          w("Come in, please.", "Pase, por favor.", "p", "cam ÍN, plis"),
          w("Come this way, please.", "Pase por aquí, por favor.", "p", "cam dis UÉI, plis"),
          w("Please have a seat.", "Tome asiento, por favor.", "p", "plis jav a SIT"),
          w("Thanks for waiting.", "Gracias por esperar.", "p", "thanks for UÉI-ting")
        ] },
        { title: "Cuando no entiende", words: [
          w("I'm sorry, I didn't catch that.", "Perdón, no le entendí.", "p", "", { note: "{I didn't catch that} es lo que dice cualquier persona cuando no oyó bien. No suena a que usted no sabe inglés." }),
          w("Could you say that again?", "¿Puede repetirlo?", "p", "cud iu séi dat a-GUÉN"),
          w("Could you speak more slowly, please?", "¿Puede hablar más despacio, por favor?", "p", "", { accept: ["Could you speak a little slower, please?"] }),
          w("What does that mean?", "¿Qué significa eso?", "p", "uát das dat MIN"),
          w("Could you spell that for me?", "¿Me lo puede deletrear?", "p", "cud iu SPEL dat for mi"),
          w("Let me make sure I understand.", "Déjeme confirmar que entendí.", "p", ""),
          w("Let me check.", "Déjeme averiguar.", "p", "let mi CHEK", { note: "Mejor que un sí por compromiso. Si no sabe, diga {Let me check} y pregunte." }),
          w("I'll get someone to help.", "Voy a buscar a alguien que ayude.", "p", "")
        ] },
        { title: "Cortesía", words: [
          w("Thank you so much.", "Muchísimas gracias.", "p", "thenk iu sóu mach"),
          w("You're welcome.", "De nada.", "p", "iur UÉL-cam"),
          w("One moment, please.", "Un momento, por favor.", "p", "uán MÓU-ment, plis"),
          w("I'll be right back.", "Ahora vuelvo.", "p", "áil bi ráit bak"),
          w("right away", "enseguida", "r", "ráit a-UÉI"),
          w("Don't worry.", "No se preocupe.", "p", "dóunt UÉ-ri"),
          w("I'm sorry to hear that.", "Cuánto lo siento.", "p", "áim SÓ-ri tu jíer dat"),
          w("Excuse me.", "Disculpe. Con permiso.", "p", "eks-KIÚS mi"),
          w("Let me know if you need anything.", "Avíseme si necesita algo.", "p", ""),
          w("Here you go.", "Aquí tiene.", "p", "jíer iu góu")
        ] }
      ] },
      { title: "Quién es la persona", decks: [
        { title: "Preguntas de datos", words: [
          w("What's your name?", "¿Cómo se llama?", "p", "uáts iur NÉIM"),
          w("What's your full name?", "¿Cuál es su nombre completo?", "p", "uáts iur ful NÉIM"),
          w("What's your date of birth?", "¿Cuál es su fecha de nacimiento?", "p", "uáts iur déit of BERTH"),
          w("How old are you?", "¿Cuántos años tiene?", "p", "jáu ÓULD ar iu"),
          w("How do you spell your last name?", "¿Cómo se escribe su apellido?", "p", ""),
          w("What's your address?", "¿Cuál es su dirección?", "p", "uáts iur Á-dres"),
          w("What's a good phone number for you?", "¿A qué número lo podemos llamar?", "p", ""),
          w("Do you have insurance?", "¿Tiene seguro médico?", "p", "du iu jav in-SHÚ-rans"),
          w("Do you have an ID?", "¿Tiene una identificación?", "p", "du iu jav an ái-DÍ"),
          w("Who's with you today?", "¿Quién viene con usted?", "p", "jus UÍTH iu tu-DÉI"),
          w("Would you like an interpreter?", "¿Quiere un intérprete?", "p", "")
        ] },
        { title: "Palabras de los formularios", words: [
          w("first name", "el nombre", "n", "ferst néim"),
          w("last name", "el apellido", "n", "last néim", { note: "En los formularios suele haber un solo {last name}. Si el paciente tiene dos apellidos, pregunte cómo aparece en su identificación." }),
          w("date of birth (DOB)", "la fecha de nacimiento", "n", "déit of berth", { accept: ["date of birth", "DOB"], note: "En Estados Unidos va primero el MES: 03/12/1967 es el 12 de marzo. Es una de las confusiones más comunes." }),
          w("address", "la dirección", "n", "Á-dres"),
          w("health insurance", "el seguro médico", "n", "jelth in-SHÚ-rans"),
          w("ID band", "la pulsera de identificación", "n", "ái-DÍ band"),
          w("form", "el formulario", "n", "form"),
          w("to fill out", "llenar (un formulario)", "v", "tu fil ÁUT", { example: ["Please fill out this form.", "Llene este formulario, por favor."] }),
          w("to sign", "firmar", "v", "tu SÁIN", { example: ["Please sign here.", "Firme aquí, por favor."] }),
          w("emergency contact", "el contacto de emergencia", "n", "i-MÉR-dyen-si CÓN-tact")
        ] }
      ] },
      { title: "Por qué vino", decks: [
        { title: "Preguntar el motivo", words: [
          w("What brings you in today?", "¿Qué le trae por aquí hoy?", "p", "uát brings iu ÍN tu-déi"),
          w("How can I help you?", "¿En qué le puedo ayudar?", "p", "jáu can ái JELP iu"),
          w("What happened?", "¿Qué pasó?", "p", "uát JÁ-pend"),
          w("What's going on?", "¿Qué le pasa?", "p", "uáts góuin ON"),
          w("When did it start?", "¿Cuándo empezó?", "p", "uén did it START"),
          w("I don't feel well.", "Me siento mal.", "p", "ái dóunt fil uél"),
          w("It hurts.", "Me duele.", "p", "it JERTS", { example: ["My arm hurts.", "Me duele el brazo."] }),
          w("I fell.", "Me caí.", "p", "ái FEL"),
          w("I have a fever.", "Tengo fiebre.", "p", "ái jav a FÍ-ver"),
          w("pain", "el dolor", "n", "péin"),
          w("since yesterday", "desde ayer", "p", "sins IÉS-ter-dei"),
          w("this morning", "esta mañana", "p", "dis MÓR-ning"),
          w("to get worse", "empeorar", "v", "tu guet UÉRS", { example: ["If the pain gets worse, let me know.", "Si el dolor empeora, avíseme."] })
        ] },
        vet({ title: "En la recepción de la veterinaria", words: [
          w("vet (veterinarian)", "el veterinario / la veterinaria", "n", "vet", { accept: ["vet", "veterinarian"] }),
          w("vet tech", "el técnico veterinario / la técnica veterinaria", "n", "vet tek"),
          w("owner", "el dueño / la dueña", "n", "ÓU-ner"),
          w("pet", "la mascota", "n", "pet"),
          w("dog / puppy", "el perro / el cachorro", "n", "dog / PÁ-pi"),
          w("cat / kitten", "el gato / el gatito", "n", "cat / KÍ-ten"),
          w("male / female", "macho / hembra", "a", "méil / FÍ-meil"),
          w("breed", "la raza", "n", "brid", { example: ["What breed is she?", "¿De qué raza es?"], note: "La raza de un animal es {breed}. {Race} es para personas o para carreras." }),
          w("What's your dog's name?", "¿Cómo se llama su perro?", "p", ""),
          w("How old is your cat?", "¿Cuántos años tiene su gato?", "p", ""),
          w("What's going on with your pet today?", "¿Qué le pasa hoy a su mascota?", "p", ""),
          w("Let's get his weight.", "Vamos a pesarlo.", "p", "lets guet jis UÉIT", { note: "{he, him, his} para macho; {she, her} para hembra. Con la mascota de alguien no se dice {it}: a los dueños no les gusta." }),
          w("scale", "la báscula", "n", "skéil"),
          w("Does he bite?", "¿Muerde?", "p", "das ji BÁIT"),
          w("muzzle", "el bozal", "n", "MÁ-sel"),
          w("leash", "la correa", "n", "lish"),
          w("carrier", "la transportadora", "n", "KÁ-ri-er"),
          w("She isn't eating.", "No está comiendo.", "p", "shi ÍS-ent Í-ting"),
          w("He's in good hands.", "Está en buenas manos.", "p", "jis in gud JANDS")
        ] })
      ] },
      team({ title: "Con el equipo", what: "Palabras para sus primeros días con compañeros que hablan inglés.", decks: [
        { title: "Conocer a los compañeros", words: [
          w("co-worker", "el compañero / la compañera de trabajo", "n", "CÓU-uer-ker"),
          w("team", "el equipo (de personas)", "n", "tim", { example: ["Welcome to the team!", "¡Bienvenido al equipo!"] }),
          w("shift", "el turno", "n", "shift", { example: ["I work the night shift.", "Trabajo en el turno de noche."] }),
          w("break", "el descanso", "n", "bréik"),
          w("charge nurse", "la enfermera a cargo del turno", "n", "charch ners"),
          w("I'm new here.", "Soy nuevo / nueva aquí.", "p", "áim niú jíer"),
          w("Today is my first day.", "Hoy es mi primer día.", "p", ""),
          w("I'll show you around.", "Te enseño el lugar.", "p", ""),
          w("English is my second language.", "El inglés es mi segundo idioma.", "p", "", { note: "Dígalo con naturalidad. Muchos compañeros le hablarán más claro: {English is my second language, so tell me if I say something wrong.}" }),
          w("You too.", "Igualmente.", "p", "iu TU")
        ] },
        { title: "Dónde están las cosas", words: [
          w("Where do we keep the gloves?", "¿Dónde guardamos los guantes?", "p", ""),
          w("supplies", "los materiales", "n", "sa-PLÁIS"),
          w("drawer", "el cajón", "n", "dror"),
          w("cabinet", "el armario, el gabinete", "n", "KÁ-bi-net"),
          w("gauze", "la gasa", "n", "gos", { note: "No tiene plural: {some gauze}, {a piece of gauze}." }),
          w("syringe", "la jeringa", "n", "si-RÍNCH"),
          w("thermometer", "el termómetro", "n", "ther-MÓ-mi-ter"),
          w("vital signs monitor", "el monitor de signos vitales", "n", "VÁI-tal sáins MÓ-ni-ter"),
          w("cuff", "el manguito (de la presión)", "n", "caf"),
          w("to turn on / to turn off", "encender / apagar", "v", "tu tern ON / OF"),
          w("How does it work?", "¿Cómo funciona?", "p", "jáu das it UÉRK"),
          w("Can you show me?", "¿Me enseñas?", "p", "can iu SHÓU mi"),
          w("Can you give me a hand?", "¿Me echas una mano?", "p", ""),
          w("If you have any questions, just ask.", "Si tienes dudas, pregunta.", "p", "")
        ] }
      ] })
    ],

    vocabulary: {
      what: { both: "Palabras y frases para los primeros minutos con un paciente o un dueño, y para el primer día con sus compañeros.", human: "Palabras y frases para los primeros minutos con un paciente, y para el primer día con sus compañeros.", vet: "Palabras y frases para los primeros minutos con un dueño y su animal, y para el primer día con sus compañeros." },
      practice: { what: "Práctica rápida con las palabras, antes de las conversaciones.", steps: [
        note("Cómo leer la pronunciación escrita", [
          "Debajo de muchas palabras verá una pronunciación escrita para quien lee en español: {wheelchair} aparece como UÍL-cher. Las MAYÚSCULAS son la sílaba fuerte.",
          "Es solo una ayuda aproximada: la voz manda. Una **j** en la pronunciación es una h suave, como un soplo: {help} (jelp). **sh** es el sonido para pedir silencio. **th** se dice con la lengua entre los dientes.",
          "Si no la quiere ver, quítela en Ajustes."
        ], [
          mc("En {appointment} (a-PÓINT-ment), ¿cuál es la sílaba fuerte?", ["La primera", "La segunda", "La tercera"], 1, "a-**PÓINT**-ment: la que está en mayúsculas.", { fixed: true })
        ]),
        match("Quién es quién", "Toque una palabra y luego su significado.", [["nurse", "el enfermero / la enfermera"], ["family member", "el familiar"], ["interpreter", "el intérprete"], ["waiting room", "la sala de espera"], ["exam room", "el consultorio"], ["shift", "el turno"]]),
        vet(match("En la clínica", "Toque una palabra y luego su significado.", [["owner", "el dueño"], ["scale", "la báscula"], ["leash", "la correa"], ["muzzle", "el bozal"], ["breed", "la raza"]])),
        items("La frase para cada momento", "¿Qué dice usted?", [
          mc("Son las ocho de la noche. Saluda a un paciente que llega.", ["{Good night.}", "{Good evening.}", "{Good afternoon.}"], 1, "{Good evening} para saludar. {Good night} es para despedirse."),
          mc("Alguien le habla y usted no entendió.", ["{I'm sorry, I didn't catch that.}", "{Yes, of course.}", "{You're welcome.}"], 0, "Nunca diga que sí si no entendió. {I didn't catch that}: no le entendí."),
          mc("Una señora ha esperado cuarenta minutos.", ["{Thanks for waiting.}", "{Nice to meet you.}", "{What happened?}"], 0, "{Thanks for waiting}: gracias por esperar."),
          mc("Tiene que ir por algo y volver.", ["{I'll be right back.}", "{Here you go.}", "{Come in, please.}"], 0, "{I'll be right back}: ahora vuelvo."),
          mc("Un paciente le pregunta algo que usted no sabe.", ["{Let me check.}", "{Yes.}", "{Don't worry.}"], 0, "{Let me check}: déjeme averiguar. En salud, adivinar es peligroso."),
          mc("Un paciente mayor le dice {Thank you}.", ["{Please.}", "{You're welcome.}", "{Nothing.}"], 1, "«De nada» es {You're welcome}, no {nothing}."),
          vet(mc("Una dueña está preocupada por su perra.", ["{She's in good hands.}", "{Please sign here.}", "{Does she bite?}"], 0, "{She's in good hands}: está en buenas manos.")),
          team(mc("No encuentra los guantes. Le pregunta a una compañera:", ["{Where do we keep the gloves?}", "{How old are the gloves?}", "{Who are the gloves?}"], 0, "{Where do we keep…?}: ¿dónde guardamos…?"))
        ]),
        items("Escuche", "Escuche y elija lo que oyó.", [
          ml("What's your date of birth?", "¿Qué le preguntan?", ["La fecha de nacimiento", "La dirección", "El nombre completo"], 0, "{date of birth}: fecha de nacimiento."),
          ml("How do you spell your last name?", "¿Qué le piden?", ["Que repita el nombre más despacio", "Que deletree el apellido", "Que firme el formulario"], 1, "{to spell}: deletrear. {last name}: apellido."),
          human(ml("I'm going to put this ID band on your wrist.", "¿Qué va a hacer la enfermera?", ["Ponerle una pulsera de identificación", "Tomarle la temperatura", "Llamar a su familia"], 0, "{ID band}: pulsera de identificación. {wrist}: muñeca.")),
          vet(ml("She hasn't eaten since yesterday.", "¿Cuál es el problema?", ["Se cayó ayer.", "No ha comido desde ayer.", "Está cansada desde esta mañana."], 1, "{She hasn't eaten}: no ha comido. {since yesterday}: desde ayer.")),
          vet(ml("Does he bite?", "¿Qué quiere saber la técnica?", ["Si el perro muerde", "Si el perro es macho", "Cuánto pesa el perro"], 0, "{to bite}: morder.")),
          ml("Let me know if you need anything.", "¿Qué dice la enfermera?", ["Firme aquí, por favor.", "Avíseme si necesita algo.", "Gracias por esperar."], 1, "{Let me know}: avíseme."),
          team(ml("The gauze is in the second drawer.", "¿Dónde está la gasa?", ["En el segundo cajón", "En el armario", "En el carrito"], 0, "{the second drawer}: el segundo cajón."))
        ]),
        items("La que sobra", "", [
          odd(["waiting room", "exam room", "front desk", "last name"], 3, "Tres son lugares; {last name} es el apellido."),
          vet(odd(["muzzle", "leash", "carrier", "bed"], 3, "Tres son cosas para traer a un animal; {bed} es la cama.")),
          odd(["What's your name?", "What's your date of birth?", "How old are you?", "Please have a seat."], 3, "Tres son preguntas; {Please have a seat} es una invitación."),
          team(odd(["gloves", "gauze", "syringe", "break"], 3, "Tres son materiales; {break} es el descanso."))
        ]),
        items("¿Qué es esto?", "Mire el dibujo. Diga la palabra en inglés en voz alta y luego elíjala.", [
          withPic("w-wheelchair", mc("¿Qué es esto?", ["{wheelchair}", "{bed}", "{elevator}"], 0, "{wheelchair}: la silla de ruedas.")),
          human(withPic("w-band", mc("¿Qué es esto?", ["{form}", "{ID band}", "{appointment}"], 1, "{ID band}: la pulsera de identificación."))),
          withPic("w-waiting", mc("¿Qué es esto?", ["{exam room}", "{hallway}", "{waiting room}"], 2, "{waiting room}: la sala de espera. En {exam room} se examina al paciente.")),
          vet(withPic("w-muzzle", mc("¿Qué es esto?", ["{leash}", "{muzzle}", "{carrier}"], 1, "{muzzle}: el bozal. {leash} es la correa."))),
          vet(withPic("w-carrier", mc("¿Qué es esto?", ["{carrier}", "{cabinet}", "{scale}"], 0, "{carrier}: la transportadora."))),
          withPic("w-elevator", mc("¿Qué es esto?", ["{drawer}", "{elevator}", "{hallway}"], 1, "{elevator}: el ascensor.")),
          team(withPic("w-syringe", mc("¿Qué es esto?", ["{thermometer}", "{gauze}", "{syringe}"], 2, "{syringe}: la jeringa."))),
          team(withPic("w-cuff", mc("¿Qué es esto?", ["{cuff}", "{gauze}", "{drawer}"], 0, "{cuff}: el manguito, la parte que aprieta el brazo."))),
          team(withPic("w-drawer", mc("¿Qué es esto?", ["{cabinet}", "{drawer}", "{bed}"], 1, "{drawer}: el cajón. {cabinet} es el armario.")))
        ])
      ] },
      yourturn: { what: "Ahora dígalo usted. Primero hable, luego compare.", steps: [
        aloud("Dígalo en inglés", "Dígalo en voz alta y luego toque el botón para ver y oír una buena manera de decirlo.", [
          ask("Salude por la mañana y diga su nombre.", "Good morning. My name is Ana.", "Buenos días. Me llamo Ana."),
          human(ask("Diga que hoy es usted su enfermera (o enfermero).", "I'm your nurse today.", "Hoy soy su enfermera.")),
          vet(ask("Diga que es técnico veterinario.", "I'm the vet tech.", "Soy el técnico veterinario.")),
          ask("Pregunte el nombre completo.", "What's your full name?", "¿Cuál es su nombre completo?"),
          human(ask("Pregunte la fecha de nacimiento.", "What's your date of birth?", "¿Cuál es su fecha de nacimiento?")),
          ask("Pregunte qué le trae por aquí hoy.", "What brings you in today?", "¿Qué le trae por aquí hoy?"),
          vet(ask("Pregunte cómo se llama el perro.", "What's your dog's name?", "¿Cómo se llama su perro?")),
          vet(ask("Pregunte si muerde.", "Does he bite?", "¿Muerde?")),
          ask("Diga que no entendió y pida que lo repita.", "I'm sorry, I didn't catch that. Could you say that again?", "Perdón, no le entendí. ¿Puede repetirlo?"),
          ask("Invite a sentarse: el doctor viene enseguida.", "Please have a seat. The doctor will be right with you.", "Tome asiento, por favor. El doctor viene enseguida."),
          team(ask("Pregunte a un compañero dónde guardan los guantes.", "Where do we keep the gloves?", "¿Dónde guardamos los guantes?")),
          team(ask("Pida a una compañera que le enseñe cómo funciona el monitor.", "Can you show me how the monitor works?", "¿Me enseñas cómo funciona el monitor?"))
        ])
      ] }
    },

    // ================= The encounter =================
    encounter: {
      what: { both: "Tres primeros encuentros: un hombre que se cayó, en emergencias; una perra que no come y su dueña preocupada, en la veterinaria; y el primer día de Luis en su nuevo trabajo. Primero escuche; luego compruebe lo que entendió.",
        human: "Un hombre que se cayó, en emergencias, y el primer día de Luis en su nuevo trabajo. Primero escuche; luego compruebe lo que entendió.",
        vet: "Una perra que no come y su dueña preocupada, en la veterinaria, y el primer día de Luis en su nuevo trabajo. Primero escuche; luego compruebe lo que entendió." },
      left: ["Grace", "Megan", "Denise"],
      glossary: { grace: "Grace (nombre)" },
      lines: [
        // 0–18: the hospital
        ["Grace", "Good afternoon. My name is Grace, and I'm a nurse. What's your name?", "Buenas tardes. Me llamo Grace y soy enfermera. ¿Cómo se llama?"],
        ["Mr. Miller", "Good afternoon. I'm Frank Miller.", "Buenas tardes. Soy Frank Miller."],
        ["Grace", "Nice to meet you, Mr. Miller. What's your date of birth?", "Mucho gusto, señor Miller. ¿Cuál es su fecha de nacimiento?"],
        ["Mr. Miller", "March twelfth, nineteen sixty-seven.", "Doce de marzo de mil novecientos sesenta y siete."],
        ["Grace", "Thank you. And who's with you today?", "Gracias. ¿Y quién viene con usted hoy?"],
        ["Katie", "I'm his daughter, Katie.", "Soy su hija, Katie."],
        ["Grace", "Nice to meet you, Katie. Mr. Miller, what brings you in today?", "Mucho gusto, Katie. Señor Miller, ¿qué le trae por aquí hoy?"],
        ["Mr. Miller", "I fell at home this morning, and my arm really hurts.", "Me caí en la casa esta mañana y me duele mucho el brazo."],
        ["Grace", "I'm sorry to hear that. Can you move your fingers?", "Cuánto lo siento. ¿Puede mover los dedos?"],
        ["Mr. Miller", "Yeah, but it hurts.", "Sí, pero me duele."],
        ["Mr. Miller", "I was coming down the steps and I kind of lost my footing.", "Venía bajando los escalones y como que perdí el equilibrio."],
        ["Grace", "I'm sorry, could you say that again, a little more slowly?", "Perdón, ¿puede repetirlo un poco más despacio?"],
        ["Mr. Miller", "Sure. I was coming down the steps, and I slipped.", "Claro. Venía bajando los escalones y me resbalé."],
        ["Grace", "Thank you. I'm going to put this ID band on your wrist. Could you give me your good arm, please?", "Gracias. Le voy a poner esta pulsera de identificación en la muñeca. ¿Me da el brazo bueno, por favor?"],
        ["Mr. Miller", "Here you go.", "Aquí tiene."],
        ["Grace", "Thanks. Please have a seat in the waiting room. The doctor will see you soon.", "Gracias. Tome asiento en la sala de espera, por favor. El doctor lo va a ver pronto."],
        ["Katie", "Is it going to take long?", "¿Va a tardar mucho?"],
        ["Grace", "About twenty minutes. If the pain gets worse, let me know right away.", "Unos veinte minutos. Si el dolor empeora, avíseme enseguida."],
        ["Mr. Miller", "Thank you, Grace.", "Gracias, Grace."],
        // 19–39: the vet clinic
        ["Megan", "Good morning, and welcome. I'm Megan, the vet tech. How can I help you?", "Buenos días y bienvenida. Soy Megan, la técnica veterinaria. ¿En qué le puedo ayudar?"],
        ["Mrs. Walker", "Hi. I have a ten o'clock appointment for my dog.", "Hola. Tengo una cita a las diez para mi perra."],
        ["Megan", "Great. Can I have your name, please?", "Muy bien. ¿Me da su nombre, por favor?"],
        ["Mrs. Walker", "Linda Walker.", "Linda Walker."],
        ["Megan", "Thank you, Mrs. Walker. Is your phone number still the same?", "Gracias, señora Walker. ¿Su número de teléfono sigue siendo el mismo?"],
        ["Mrs. Walker", "No, I have a new one. It's five five five, oh one eight two.", "No, tengo uno nuevo. Es el 555-0182."],
        ["Megan", "Got it. And what's your dog's name?", "Anotado. ¿Y cómo se llama su perra?"],
        ["Mrs. Walker", "Her name is Daisy.", "Se llama Daisy."],
        ["Megan", "What a pretty girl! How old is Daisy?", "¡Qué bonita! ¿Cuántos años tiene Daisy?"],
        ["Mrs. Walker", "She's eight.", "Tiene ocho."],
        ["Megan", "And what's going on with her today?", "¿Y qué le pasa hoy?"],
        ["Mrs. Walker", "She hasn't eaten since yesterday, and she's really tired. I'm a little worried.", "No ha comido desde ayer y está muy cansada. Estoy un poco preocupada."],
        ["Megan", "Of course you are. First, let's get her weight. Does she bite when she's scared?", "Es natural. Primero vamos a pesarla. ¿Muerde cuando tiene miedo?"],
        ["Mrs. Walker", "No, she's very sweet. But she doesn't like the scale.", "No, es muy buena. Pero no le gusta la báscula."],
        ["Megan", "Don't worry, I'll help her. Come this way, please.", "No se preocupe, yo la ayudo. Pase por aquí, por favor."],
        ["Megan", "Good girl, Daisy! She weighs forty-four pounds. Please have a seat in room two. The vet will be right with you.", "¡Muy bien, Daisy! Pesa cuarenta y cuatro libras. Tome asiento en el consultorio dos. La veterinaria viene enseguida."],
        ["Mrs. Walker", "Excuse me, where's the restroom?", "Disculpe, ¿dónde está el baño?"],
        ["Megan", "It's down the hall, on the left. Would you like some water? It's really hot today.", "Al fondo del pasillo, a la izquierda. ¿Quiere un poco de agua? Hoy hace mucho calor."],
        ["Mrs. Walker", "Yes, please. That's very kind of you.", "Sí, por favor. Qué amable."],
        ["Megan", "Here you go. And don't worry, Daisy is in good hands.", "Aquí tiene. Y no se preocupe, Daisy está en buenas manos."],
        ["Mrs. Walker", "Thank you so much, Megan.", "Muchísimas gracias, Megan."],
        // 40–57: the team
        ["Denise", "Hi! You must be the new guy. I'm Denise. I've worked here for five years.", "¡Hola! Tú debes de ser el nuevo. Soy Denise. Trabajo aquí desde hace cinco años."],
        ["Luis", "Hi, nice to meet you. I'm Luis. Today is my first day.", "Hola, mucho gusto. Soy Luis. Hoy es mi primer día."],
        ["Denise", "Welcome to the team! Come on, I'll show you around.", "¡Bienvenido al equipo! Ven, te enseño el lugar."],
        ["Denise", "We keep the gloves, the gauze and the syringes in this cabinet.", "Guardamos los guantes, la gasa y las jeringas en este armario."],
        ["Luis", "And where are the thermometers?", "¿Y dónde están los termómetros?"],
        ["Denise", "In the second drawer. And this is the vital signs monitor. Do you know how to use it?", "En el segundo cajón. Y este es el monitor de signos vitales. ¿Sabes usarlo?"],
        ["Luis", "Kind of. We had a different one at my last job.", "Más o menos. En mi otro trabajo teníamos uno diferente."],
        ["Denise", "No problem. First, you turn it on here. Then you put the cuff on and press this button.", "No hay problema. Primero lo enciendes aquí. Luego pones el manguito y presionas este botón."],
        ["Luis", "Sorry, what's the cuff?", "Perdón, ¿qué es el «cuff»?"],
        ["Denise", "This thing here. It goes around the arm, and it checks the blood pressure.", "Esto de aquí. Va alrededor del brazo y toma la presión."],
        ["Luis", "Oh, okay, the cuff. And where do I see the temperature?", "Ah, ya, el manguito. ¿Y dónde veo la temperatura?"],
        ["Denise", "Right here, at the bottom. If you have any questions, just ask.", "Aquí mismo, abajo. Si tienes dudas, pregunta."],
        ["Luis", "Thanks. What time is our break?", "Gracias. ¿A qué hora es nuestro descanso?"],
        ["Denise", "Usually at noon, but it depends on the day. When it's busy, we take turns.", "Normalmente a mediodía, pero depende del día. Cuando hay mucho trabajo, nos turnamos."],
        ["Luis", "And who do I call if I need help with a patient?", "¿Y a quién llamo si necesito ayuda con un paciente?"],
        ["Denise", "Me, or the charge nurse. Her name is on the board.", "A mí o a la enfermera a cargo. Su nombre está en el pizarrón."],
        ["Luis", "Got it. Thank you, Denise.", "Entendido. Gracias, Denise."],
        ["Denise", "You're welcome. You'll do great!", "De nada. ¡Te va a ir muy bien!"]
      ],
      expressions: [
        ["Saludar y presentarse", "Good afternoon. My name is Grace, and I'm a nurse.", "Buenas tardes. Me llamo Grace y soy enfermera."],
        ["Saludar y presentarse", "Good morning, and welcome. I'm Megan, the vet tech.", "Buenos días y bienvenida. Soy Megan, la técnica veterinaria.", "vet"],
        ["Preguntar", "What brings you in today?", "¿Qué le trae por aquí hoy?"],
        ["Preguntar", "And who's with you today?", "¿Y quién viene con usted hoy?", "human"],
        ["Preguntar", "Is your phone number still the same?", "¿Su número de teléfono sigue siendo el mismo?", "vet"],
        ["Preguntar", "Does she bite when she's scared?", "¿Muerde cuando tiene miedo?", "vet"],
        ["Cuando no entiende", "I'm sorry, could you say that again, a little more slowly?", "Perdón, ¿puede repetirlo un poco más despacio?"],
        ["Cuando no entiende", "Sorry, what's the cuff?", "Perdón, ¿qué es el «cuff»?"],
        ["Atender a la gente", "I'm sorry to hear that.", "Cuánto lo siento."],
        ["Atender a la gente", "Would you like some water?", "¿Quiere un poco de agua?"],
        ["Atender a la gente", "Don't worry, Daisy is in good hands.", "No se preocupe, Daisy está en buenas manos.", "vet"],
        ["Dar indicaciones", "Please have a seat in the waiting room.", "Tome asiento en la sala de espera, por favor."],
        ["Dar indicaciones", "It's down the hall, on the left.", "Al fondo del pasillo, a la izquierda."],
        ["Dar indicaciones", "If the pain gets worse, let me know right away.", "Si el dolor empeora, avíseme enseguida.", "human"],
        ["Con los compañeros", "Today is my first day.", "Hoy es mi primer día."],
        ["Con los compañeros", "Who do I call if I need help with a patient?", "¿A quién llamo si necesito ayuda con un paciente?"],
        ["Con los compañeros", "If you have any questions, just ask.", "Si tienes dudas, pregunta."]
      ],
      units: [
        human({ id: "hospital", title: "En el hospital", what: "La recepción de emergencias: un hombre que se cayó, y su hija.", steps: [
          K.intro("Sala de emergencias, al final de la tarde.", "Grace, enfermera de triaje, recibe a un hombre que se cayó en su casa.",
            [["Grace", "enfermera de triaje"], ["Mr. Miller", "Frank Miller, un paciente. Se cayó en su casa."], ["Katie", "su hija"]],
            "Escuche una vez sin el español. Luego toque «Español» solo en las líneas que lo necesite."),
          scene("En el triaje (1)", 0, 9, "Grace conoce al señor Miller y a su hija.", "¿Por qué vino?", mc("¿Por qué vino el señor Miller?", ["Tiene fiebre.", "Se cayó y le duele el brazo.", "No puede mover los dedos."], 1, "{I fell at home this morning, and my arm really hurts.} Sí puede mover los dedos ({Yeah, but it hurts}).")),
          scene("En el triaje (2)", 10, 18, "El señor Miller habla rápido y Grace pide que repita.", "¿Cómo se cayó?", mc("¿Cómo se cayó?", ["Se resbaló bajando los escalones.", "Se cayó de la cama.", "Se tropezó en la calle."], 0, "{I was coming down the steps, and I slipped.} {Lost my footing} quiere decir lo mismo. Grace no lo entendió la primera vez, y pidió que lo repitiera.")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tf("Mr. Miller fell in the street.", "El señor Miller se cayó en la calle.", false, "Se cayó {at home}, en su casa."),
            tfl("Katie is Mr. Miller's daughter.", "Katie es la hija del señor Miller.", true, "{I'm his daughter, Katie.}"),
            tf("Mr. Miller can move his fingers.", "El señor Miller puede mover los dedos.", true, "{Yeah, but it hurts.}"),
            tfl("They have to wait about two hours.", "Tienen que esperar unas dos horas.", false, "{About twenty minutes.}")
          ]),
          items("¿Quién lo dijo? ¿Qué dijo?", "", [
            mc("¿Quién lo dijo?", ["Grace", "Mr. Miller", "Katie"], 2, "A Katie le preocupa la espera.", { line: "Is it going to take long?", fixed: true }),
            mc("¿Quién lo dijo?", ["Grace", "Mr. Miller", "Katie"], 0, "Grace pide el brazo bueno, para la pulsera.", { line: "Could you give me your good arm, please?", fixed: true }),
            ml("March twelfth, nineteen sixty-seven.", "¿Cómo se escribe esa fecha en un formulario de Estados Unidos?", ["03/12/1967", "12/03/1967", "03/20/1967"], 0, "Primero el mes, luego el día: {March} = 03, {twelfth} = 12.")
          ]),
          tap("Encuentre la línea", "Toque la línea que responde la pregunta.", [8, 11, 13, 15, 17], [
            ["¿Con qué línea pide que le repitan?", 11, "{Could you say that again, a little more slowly?}"],
            ["¿Con qué línea pide permiso para poner la pulsera?", 13, "{Could you give me your good arm, please?}"],
            ["¿Qué línea dice qué hacer si el dolor empeora?", 17, "{If the pain gets worse, let me know right away.}"]
          ])
        ] }),
        vet({ id: "clinic", title: "En la veterinaria", what: "La recepción de una clínica veterinaria: una perra que no come y su dueña preocupada.", steps: [
          K.intro("Una clínica veterinaria, una mañana calurosa.", "Megan, técnica veterinaria, registra a Daisy y atiende también a su dueña.",
            [["Megan", "técnica veterinaria"], ["Mrs. Walker", "Linda Walker, la dueña de Daisy"], ["Daisy", "una perra de ocho años (no habla)"]],
            "Fíjese en cuánto se habla con la dueña sobre ella misma: sus datos, cómo se siente, adónde ir."),
          scene("El registro", 19, 30, "Megan toma los datos de la dueña y luego los de la perra.", "¿Qué le pasa a Daisy?", mc("¿Qué le pasa a Daisy?", ["Mordió a alguien.", "No ha comido desde ayer y está cansada.", "Se cayó de la báscula."], 1, "{She hasn't eaten since yesterday, and she's really tired.}")),
          scene("La báscula y la dueña", 31, 39, "Megan pesa a Daisy y atiende a la señora Walker.", "¿Qué le ofrece Megan a la dueña?", mc("¿Qué le ofrece Megan?", ["Agua", "Un café", "Una cobija para Daisy"], 0, "{Would you like some water? It's really hot today.}")),
          items("¿Verdadero o falso?", "Lea o escuche y decida.", [
            tfl("Mrs. Walker has a new phone number.", "La señora Walker tiene un número nuevo.", true, "{No, I have a new one.}"),
            tf("Daisy is eight years old.", "Daisy tiene ocho años.", true, "{She's eight.} En inglés la edad va con {be}."),
            tfl("Daisy bites when she's scared.", "Daisy muerde cuando tiene miedo.", false, "{No, she's very sweet.} Solo que no le gusta la báscula."),
            tf("Daisy weighs forty-four pounds.", "Daisy pesa cuarenta y cuatro libras.", true, "Son unos veinte kilos. En Estados Unidos los animales se pesan casi siempre en libras.")
          ]),
          items("Escuche y elija", "", [
            ml("It's five five five, oh one eight two.", "Anote el número nuevo.", ["555-0182", "555-1082", "555-0128"], 0, "En los teléfonos, el cero se dice {oh}, como la letra O."),
            ml("It's down the hall, on the left.", "¿Dónde está el baño?", ["Al fondo del pasillo, a la izquierda", "Junto a la recepción, a la derecha", "En el consultorio dos"], 0, "{down the hall}: por el pasillo. {on the left}: a la izquierda."),
            mc("¿Quién lo dijo?", ["Megan", "Mrs. Walker"], 0, "Megan tranquiliza a la dueña.", { line: "Daisy is in good hands.", fixed: true })
          ])
        ] }),
        team({ id: "team", title: "Con el equipo", what: "El primer día de Luis: presentarse, dónde están las cosas, cómo funciona el monitor y a quién pedir ayuda.", steps: [
          K.intro("Un hospital o una clínica, al empezar el turno de la mañana.", "Luis empieza hoy un trabajo nuevo. Su primer idioma es el español. Denise le enseña el lugar.",
            [["Denise", "cinco años en el equipo"], ["Luis", "nuevo; hoy es su primer día"]],
            "Fíjese en qué hace Luis cuando no conoce una palabra."),
          scene("El primer día (1)", 40, 47, "Presentaciones y materiales.", "¿Dónde están los termómetros?", mc("¿Dónde están los termómetros?", ["En el segundo cajón", "En el monitor", "En el armario"], 0, "{In the second drawer.}")),
          scene("El primer día (2)", 48, 57, "El manguito, el descanso y a quién llamar.", "¿Qué hace Luis cuando no conoce la palabra «cuff»?", mc("¿Qué hace Luis cuando no conoce la palabra {cuff}?", ["Pregunta qué es y luego la repite.", "Dice que sí, que la conoce.", "La busca en el teléfono."], 0, "{Sorry, what's the cuff?} … {Oh, okay, the cuff.} Preguntar y repetir: así se aprende una palabra en el trabajo.")),
          items("¿Qué entendió?", "", [
            tf("Denise has worked there for five years.", "Denise trabaja allí desde hace cinco años.", true, "{I've worked here for five years.}"),
            tfl("Luis knows this monitor very well.", "Luis conoce muy bien este monitor.", false, "{Kind of. We had a different one at my last job.} {Kind of}: más o menos."),
            ml("Usually at noon, but it depends on the day.", "¿Cuándo es el descanso?", ["Siempre a las doce", "Normalmente a mediodía, pero depende del día", "A las dos, después de los pacientes"], 1, "{Usually}: normalmente. {noon}: mediodía. ¡Ojo! {actually} no es «actualmente»: es «en realidad».")
          ]),
          order("Cómo funciona el monitor", "Ponga en orden los pasos de Denise.", ["You turn it on here.", "You put the cuff on.", "You press this button."], "Primero se enciende, luego el manguito y después el botón."),
        ] }),
        { id: "further", title: "Un poco más", what: "Líneas que usted puede usar, y cómo tratar a la gente en inglés.", steps: [
          K.expr(),
          note("Mr., Mrs., Ms. y los nombres", [
            "Con un paciente o un dueño adulto, empiece con {Mr.} (hombre) o {Ms.} (mujer) y el **apellido**: {Mr. Miller}, {Ms. Adams}. {Ms.} (se dice «mis», con s sonora) sirve para cualquier mujer; {Mrs.} (MÍ-sis) es para una mujer casada que lo usa.",
            "¡Ojo! {Mr.} va con el apellido, nunca con el nombre: no se dice {Mr. Frank}. Y {teacher} o {nurse} no se usan como «maestra» o «señorita» para llamar a alguien.",
            "Mucha gente le dirá: {Please, call me Frank.} Entonces use el nombre. Entre compañeros se usa el nombre desde el primer día, también con muchos jefes. A los médicos: {Dr. Patel}."
          ], [
            mc("Un paciente adulto se llama Frank Miller. Usted lo llama:", ["{Mr. Miller}", "{Mr. Frank}", "{Mister}"], 0, "{Mr.} con el apellido."),
            mc("No sabe si una paciente es casada. Escribe:", ["{Mrs. Adams}", "{Ms. Adams}", "{Miss}"], 1, "{Ms.} sirve siempre."),
            mc("El paciente le dice {Please, call me Frank.} Desde ahora usted lo llama:", ["{Mr. Miller}", "{Frank}"], 1, "Se lo está pidiendo: úselo.")
          ])
        ] }
      ]
    },

    // ================= How to say it =================
    grammar: [
      { title: "Preguntas: be, do y can", en: "What's…? Do you…? Can you…?", what: "En español basta con el tono. En inglés, la pregunta necesita una palabra que la empiece.",
        explain: { what: "Tres maneras de empezar una pregunta.", steps: [
          still("Tres tipos de pregunta", "En español «¿Tiene fiebre?» y «Tiene fiebre» llevan las mismas palabras. En inglés no: algo tiene que ir **antes** de la persona.",
            [["con be: se voltea", "**Is she** your daughter?"], ["con can: se voltea", "**Can you** move your fingers?"], ["con los demás verbos: do", "**Do you** have a fever?"], ["con he, she, it: does", "**Does he** bite?"], ["con palabra de pregunta", "**What** brings you in today?"]],
            { warn: "«¿Tiene fiebre?» no es {You have a fever?} ni {Have fever?}. Es {Do you have a fever?}" }),
          table("Las palabras de pregunta", "Van siempre al principio. En inglés solo hay un signo, al final: **?**", ["español", "inglés", "en el trabajo"], [
            ["¿qué? ¿cuál?", "{What…?}", "{What's your date of birth?}"], ["¿quién?", "{Who…?}", "{Who's with you?}"], ["¿dónde?", "{Where…?}", "{Where does it hurt?}"],
            ["¿cuándo?", "{When…?}", "{When did it start?}"], ["¿cómo?", "{How…?}", "{How do you spell that?}"], ["¿cuántos años?", "{How old…?}", "{How old are you?}"], ["¿por qué?", "{Why…?}", "{Why did you stop?}"]
          ], { warn: "Para datos, «cuál» es {What}: {What's your address?}, no {Which is your address?}" })
        ] },
        practice: { what: "Elegir, completar y escribir preguntas.", steps: [
          items("¿Cuál está bien?", "", [
            mc("¿Tiene seguro?", ["{You have insurance?}", "{Do you have insurance?}", "{Have you insurance?}"], 1, "Con {have} hace falta {do}: {Do you have…?}"),
            mc("¿Puede mover los dedos?", ["{Can you move your fingers?}", "{Do you can move your fingers?}"], 0, "{can} se voltea y no lleva {do}."),
            mc("¿Cuál es su número de teléfono?", ["{Which is your phone number?}", "{What's your phone number?}"], 1, "Para datos: {What's your…?}"),
            vet(mc("¿Muerde su perro?", ["{Do your dog bites?}", "{Does your dog bite?}", "{Does your dog bites?}"], 1, "La -s se va al {does}, y el verbo queda sin ella: {does… bite}.")),
            human(mc("¿Tiene su hijo fiebre?", ["{Does your son have a fever?}", "{Does your son has a fever?}", "{Do your son have a fever?}"], 0, "Con {does}, el verbo vuelve a su forma simple: {have}.")),
            mc("¿Quién viene con usted?", ["{Who's with you?}", "{Who you with?}"], 0, "{Who's} = {Who is}.")
          ]),
          gap("En la recepción", "Toque la palabra que va en cada hueco.", "___ your name? ___ do you spell that? ___ you have an ID? ___ you sign here, please? And ___ with you today?",
            [["What's", "¿cuál es?", "{What's your name?}"], ["How", "¿cómo?", "{How do you spell that?}"], ["Do", "pregunta con have", "{Do you have an ID?}"], ["Can", "¿puede?", "{Can you sign here?}"], ["who's", "¿quién es/está?", "{Who's with you?}"]],
            ["Does", "Where"], "Esa palabra no va aquí.", "¿Cómo se llama? ¿Cómo se escribe? ¿Tiene una identificación? ¿Puede firmar aquí, por favor? ¿Y quién viene con usted hoy?"),
          items("Escriba la pregunta", "Escríbala en inglés.", [
            ty("¿Tiene usted fiebre?", null, "Do you have a fever?", ["Do you have fever?"], ["Empiece con {Do you…}", "{Do you have a…?}"], "{Do you have a fever?} En inglés lleva {a}."),
            ty("¿Cuál es su apellido?", null, "What's your last name?", [], ["Empiece con {What's}.", "apellido = {last name}"], "{What's your last name?}"),
            ty("¿Dónde está el baño?", null, "Where's the restroom?", ["Where's the bathroom?"], ["Empiece con {Where's}.", "baño = {restroom}"], "{Where's} = {Where is}."),
            vet(ty("¿Muerde ella?", null, "Does she bite?", [], ["Empiece con {Does}.", "morder = {bite}, sin -s"], "{Does she bite?}")),
            human(ty("¿Tiene ella alergias?", null, "Does she have any allergies?", ["Does she have allergies?"], ["Empiece con {Does she…}", "Con {does} se usa {have}, no {has}."], "{Does she have…?} {any} es normal en las preguntas."))
          ])
        ] },
        use: { what: "Arme preguntas y hágalas en voz alta.", steps: [
          build("Arme la pregunta", "Una pieza de cada columna. En español está lo que usted quiere preguntar.", ["inicio", "centro", "final"],
            [["Do you", "Where", "Can you", "How old"], ["does it", "have", "is your", "sign"], ["insurance?", "hurt?", "here?", "daughter?"]],
            [["¿Tiene seguro?", [0, 1, 0]], ["¿Dónde le duele?", [1, 0, 1]], ["¿Puede firmar aquí?", [2, 3, 2]], ["¿Cuántos años tiene su hija?", [3, 2, 3]]], "Léala en voz alta antes de seguir.", ""),
          aloud("Pregúntelo", "Haga la pregunta en voz alta y luego compare.", [
            ask("Pregunte si tiene una identificación.", "Do you have an ID?", "¿Tiene una identificación?"),
            ask("Pregunte cuándo empezó.", "When did it start?", "¿Cuándo empezó?"),
            human(ask("Pregunte si le duele el brazo.", "Does your arm hurt?", "¿Le duele el brazo?")),
            vet(ask("Pregunte si el gato está comiendo.", "Is your cat eating?", "¿Está comiendo su gato?")),
            ask("Pregunte si puede deletrear su apellido.", "Can you spell your last name for me?", "¿Me puede deletrear su apellido?")
          ])
        ] }
      },
      { title: "¿Be o have?", en: "I'm · I have", what: "Soy, estoy y muchas veces «tengo» son la misma palabra en inglés: be.",
        explain: { what: "Un verbo donde el español usa tres.", steps: [
          table("be: ser, estar y a veces tener", "", ["español", "inglés", "ejemplo"], [
            ["soy (quién)", "{I'm}", "{I'm your nurse today.}"], ["está (cómo, dónde)", "{is}", "{She's tired.} {He's in room two.}"],
            ["tiene … años", "{is}", "{She's eight.} {I'm fifty years old.}"], ["tengo hambre, sed", "{I'm}", "{I'm hungry.} {I'm thirsty.}"], ["tengo frío, calor", "{I'm}", "{I'm cold.} {I'm hot.}"], ["tengo miedo, sueño", "{I'm}", "{I'm scared.} {I'm sleepy.}"]
          ], { warn: "{I have fifty years} no se entiende. La edad es siempre {be}: {I'm fifty}." }),
          table("have: síntomas y cosas", "Lo que uno sí «tiene»: enfermedades, síntomas, papeles, citas.", ["español", "inglés"], [
            ["Tengo fiebre.", "{I have a fever.}"], ["Tiene tos.", "{He has a cough.}"], ["Tengo una cita.", "{I have an appointment.}"], ["Tiene diabetes.", "{She has diabetes.}"]
          ], { warn: "Con {he, she, it} es {has}: {He has a cough}." })
        ] },
        practice: { what: "Elegir y corregir.", steps: [
          items("¿Be o have?", "", [
            mc("Tengo cincuenta años.", ["{I have fifty years.}", "{I'm fifty years old.}"], 1, "La edad va con {be}."),
            mc("Tiene una cita a las diez.", ["{She has a ten o'clock appointment.}", "{She is a ten o'clock appointment.}"], 0, "Una cita se tiene: {has}."),
            mc("¿Tiene frío?", ["{Do you have cold?}", "{Are you cold?}"], 1, "{Are you cold?} ¡Ojo! {I have a cold} es «tengo un resfriado»."),
            mc("El paciente tiene mucho dolor.", ["{He's in a lot of pain.}", "{He's a lot of pain.}"], 0, "{to be in pain}: tener dolor."),
            mc("Tengo miedo.", ["{I have scared.}", "{I'm scared.}"], 1, "{scared} es como «asustado»: {I'm scared}."),
            vet(mc("Mi gato tiene catorce años.", ["{My cat has fourteen years.}", "{My cat is fourteen.}"], 1, "{My cat is fourteen (years old).}"))
          ]),
          items("Escríbalo", "Escríbalo en inglés.", [
            ty("Tengo sed.", null, "I'm thirsty.", [], ["No es {I have}.", "{I'm…} + sediento: {thirsty}"], "{I'm thirsty.}"),
            ty("Ella tiene fiebre.", null, "She has a fever.", ["She has fever."], ["Un síntoma se tiene.", "Con {she}: {has}"], "{She has a fever.}"),
            ty("Él tiene ocho años.", null, "He's eight years old.", ["He's eight."], ["La edad va con {be}.", "{He's…}"], "{He's eight.} o {He's eight years old.}"),
            ty("Soy enfermero.", null, "I'm a nurse.", [], ["Los trabajos llevan {a}.", "{I'm a…}"], "{I'm a nurse}, con {a}.")
          ])
        ] },
        use: { what: "Preséntese a su manera.", steps: [
          frame("Su presentación", "Haga su propia presentación. Toque una sugerencia o escriba la suya. Luego léala en voz alta y grábela.", "Good morning. My name is Ana. I'm your nurse today. How are you feeling?", "Buenos días. Me llamo Ana. Hoy soy su enfermera. ¿Cómo se siente?", [
            ["{1}.", "El saludo", ["saludo", ["Good morning", "buenos días"], ["Good afternoon", "buenas tardes"], ["Good evening", "buenas noches"]]],
            ["My name is {1}.", "Me llamo …", ["su nombre", ["Ana", ""], ["Daniel", ""]]],
            ["I'm {1}.", "Soy …", ["su trabajo", ["your nurse today", "su enfermera hoy"], ["a medical assistant", "asistente médico"], ["the vet tech", "el técnico veterinario"], ["from housekeeping", "de limpieza"], ["here to take your blood pressure", "vengo a tomarle la presión"]]],
            ["{1}", "Una pregunta para empezar", ["pregunta", ["How are you feeling?", "¿cómo se siente?"], ["What brings you in today?", "¿qué le trae por aquí?"], ["How can I help you?", "¿en qué le ayudo?"]]]
          ])
        ] }
      },
      { title: "Cortesía sin «usted»", en: "please · could · would", what: "El inglés tiene un solo you. El respeto se muestra con otras palabras.",
        explain: { what: "Cómo suena respetuoso un pedido.", steps: [
          still("De orden a pedido", "No hay «tú» y «usted»: {you} es para todos. Lo que cambia es cómo se pide. Una orden sola suena seca, aunque lleve {please}.",
            [["suena a orden", "Sit down."], ["mejor", "**Please** have a seat."], ["pedir algo", "**Could you** sign here, please?"], ["ofrecer algo", "**Would you like** some water?"], ["pedir permiso", "**Is it okay if** I check your arm?"]],
            { warn: "Para ofrecer, no use {Do you want…?} con un paciente; suena brusco. Mejor {Would you like…?}" }),
          note("Lo que en inglés se oye como cortés", [
            "Diga {please} y {thank you} mucho más que en español. No decirlos se nota.",
            "Avise antes de tocar: {I'm going to take your blood pressure now. Is that okay?}",
            "{What?} para pedir que repitan suena rudo. Use {Sorry?} o {I'm sorry, I didn't catch that.}"
          ], [
            mc("No oyó bien a un paciente. Lo más amable:", ["{What?}", "{I'm sorry, I didn't catch that.}", "{Repeat.}"], 1, "{What?} y {Repeat} suenan secos."),
            mc("Quiere ofrecer una cobija:", ["{Do you want blanket?}", "{Would you like a blanket?}", "{Take the blanket.}"], 1, "{Would you like a…?}")
          ])
        ] },
        practice: { what: "Suavizar una orden.", steps: [
          items("Hágalo más amable", "Escriba el pedido con las palabras indicadas.", [
            ty("Empiece con {Could you}.", "Sign here.", "Could you sign here, please?", ["Could you sign here?", "Could you please sign here?"], ["{Could you} + el verbo.", "{Could you sign…?}"], "{Could you sign here, please?}"),
            ty("Empiece con {Could you}.", "Repeat that.", "Could you repeat that, please?", ["Could you repeat that?", "Could you please repeat that?"], ["{Could you} + el verbo.", "{Could you repeat…?}"], "{Could you repeat that, please?}"),
            ty("Ofrezca agua. Empiece con {Would you like}.", null, "Would you like some water?", ["Would you like water?", "Would you like some water, please?"], ["{Would you like some…?}", "agua = {water}"], "{Would you like some water?}"),
            ty("Dígalo con {have a seat}.", "Sit down.", "Please have a seat.", ["Have a seat, please.", "Have a seat."], ["{Please} + {have a seat}.", "{Please have a…}"], "{Please have a seat.}")
          ]),
          items("¿Cuál suena mejor?", "Con un paciente o un dueño.", [
            mc("Necesita la tarjeta del seguro.", ["{Give me your insurance card.}", "{Could I see your insurance card, please?}"], 1, "{Could I see…?}: ¿me permite ver…?"),
            mc("Quiere que esperen.", ["{Wait.}", "{One moment, please.}"], 1, "{One moment, please.}"),
            mc("Pregunta si puede entrar.", ["{Is it okay if I come in?}", "{I enter.}"], 0, "{Is it okay if I…?}: ¿le parece bien si…?")
          ])
        ] },
        use: { what: "Pida y ofrezca.", steps: [
          aloud("Con cortesía", "Dígalo en voz alta y compare.", [
            ask("Pida que firme aquí.", "Could you sign here, please?", "¿Puede firmar aquí, por favor?"),
            ask("Ofrezca una silla de ruedas.", "Would you like a wheelchair?", "¿Quiere una silla de ruedas?"),
            ask("Pregunte si le parece bien que revise el brazo.", "Is it okay if I check your arm?", "¿Le parece bien si le reviso el brazo?"),
            vet(ask("Ofrezca agua a la dueña.", "Would you like some water?", "¿Quiere un poco de agua?")),
            ask("Pida que hable más despacio.", "Could you speak more slowly, please?", "¿Puede hablar más despacio, por favor?")
          ])
        ] }
      },
      team({ title: "Dónde está y cómo funciona", en: "Where's…? · There's… · How do I…?", what: "Las preguntas de los primeros días, y las respuestas que oirá.",
        explain: { what: "Preguntar por cosas y por pasos.", steps: [
          table("Una cosa o varias", "«Está» y «están»; y «hay» en singular y plural.", ["", "una", "varias"], [
            ["¿dónde está(n)?", "{Where's the scale?}", "{Where are the gloves?}"], ["hay", "{There's a sink here.}", "{There are masks in that box.}"], ["no hay", "{There isn't any gauze.}", "{There aren't any gloves.}"]
          ], { warn: "«Hay» nunca es {have}: no {Here have gloves}, sino {There are gloves here}." }),
          still("Preguntar cómo se hace", "Para pedir instrucciones, la pregunta útil es **How do I…?**",
            [["¿cómo enciendo esto?", "**How do I** turn this on?"], ["¿dónde pongo…?", "**Where do I** put this?"], ["¿a quién le aviso?", "**Who do I** tell?"], ["¿cómo se llama esto?", "**What's this called?**"], ["¿lo hago bien?", "**Am I doing** this right?"]])
        ] },
        practice: { what: "Completar y escribir.", steps: [
          items("¿Is o are? ¿Do?", "", [
            mc("¿Dónde están las jeringas?", ["{Where is the syringes?}", "{Where are the syringes?}"], 1, "Varias: {are}."),
            mc("Hay guantes en el cajón.", ["{There are gloves in the drawer.}", "{Have gloves in the drawer.}"], 0, "«Hay» con varias cosas: {There are}."),
            mc("¿Cómo apago la alarma?", ["{How I turn off the alarm?}", "{How do I turn off the alarm?}"], 1, "{How do I…?}"),
            mc("No conoce el nombre de un aparato.", ["{How is called this?}", "{What's this called?}"], 1, "{What's this called?} Con esta pregunta aprenderá más palabras que con ninguna otra.")
          ]),
          items("Escríbalo", "Para un compañero.", [
            ty("¿Dónde están los guantes?", null, "Where are the gloves?", ["Where do we keep the gloves?"], ["Varios: {are}.", "{Where are the…?}"], "{Where are the gloves?}"),
            ty("¿Cómo enciendo el monitor?", null, "How do I turn on the monitor?", ["How do I turn the monitor on?"], ["{How do I…?}", "encender = {turn on}"], "{How do I turn on the monitor?}"),
            ty("¿Me puedes ayudar?", null, "Can you help me?", ["Could you help me?", "Can you give me a hand?"], ["{Can you…?}"], "{Can you help me?} o {Can you give me a hand?}")
          ])
        ] },
        use: { what: "Hable con un compañero.", steps: [
          aloud("Pregúntele a su compañero", "Dígalo en voz alta y compare.", [
            ask("Pregunte dónde guardan los termómetros.", "Where do we keep the thermometers?", "¿Dónde guardamos los termómetros?"),
            ask("Pregunte cómo se llama este aparato.", "What's this called?", "¿Cómo se llama esto?"),
            ask("Pida que le enseñe otra vez.", "Can you show me again?", "¿Me enseñas otra vez?"),
            ask("Pregunte si lo está haciendo bien.", "Am I doing this right?", "¿Lo estoy haciendo bien?"),
            ask("Pregunte a qué hora es el descanso.", "What time is our break?", "¿A qué hora es nuestro descanso?")
          ])
        ] }
      }),
      { title: "Pronunciación: deletrear", en: "Spelling it out", what: "Nombres, correos y claves se deletrean a diario. Unas pocas letras causan casi todos los errores.",
        explain: { what: "Las letras que confunden a quien habla español.", steps: [
          table("Letras que se confunden", "El nombre de la letra en inglés suena a otra letra en español.", ["letra", "suena", "palabra para aclarar"], [
            ["{A}", "éi", "{A as in apple}"], ["{E}", "i", "{E as in egg}"], ["{I}", "ái", "{I as in ice}"], ["{G}", "dyi", "{G as in girl}"], ["{J}", "dyéi", "{J as in John}"],
            ["{H}", "éich", "{H as in house}"], ["{R}", "ar", "{R as in red}"], ["{V}", "vi (dientes en el labio)", "{V as in Victor}"], ["{B}", "bi (labios juntos)", "{B as in boy}"], ["{Y}", "uái", "{Y as in yellow}"], ["{Z}", "si, con zumbido", "{Z as in zebra}"]
          ], { warn: "La E inglesa suena como nuestra i, y la A como «éi». Si oye «i», escriba **E**." }),
          still("Aclarar una letra", "En el teléfono, B, V, P, D y T suenan casi igual. Aclare con una palabra: **as in**.",
            [["B de boy", "B **as in** boy"], ["V de Victor", "V **as in** Victor"], ["¿con B o con V?", "Is that B **as in** boy or V **as in** Victor?"], ["doble ele", "double L"]])
        ] },
        practice: { what: "Oír las letras.", steps: [
          pairs("¿Qué letra oyó?", "Escuche y toque la letra. Cada vez suena una distinta.", [["A", "E", "éi", "i"], ["E", "I", "i", "ái"], ["G", "J", "dyi", "dyéi"], ["B", "V", "bi", "vi"], ["A", "H", "éi", "éich"], ["I", "Y", "ái", "uái"]]),
          items("Escriba el apellido", "Escuche cómo lo deletrean.", [
            ml("B, A, K, E, R.", "¿Qué apellido es?", ["{Baker}", "{Becker}", "{Backer}"], 0, "B-A-K-E-R: bi, éi, kéi, i, ar."),
            ml("G, R, E, E, N, E.", "¿Qué apellido es?", ["{Green}", "{Greene}", "{Grine}"], 1, "Con una E más al final: {Greene}. Por eso se pide que deletreen."),
            ml("R, E, I, D.", "¿Qué apellido es?", ["{Reed}", "{Ried}", "{Reid}"], 2, "E suena «i»; I suena «ái».")
          ])
        ] },
        use: { what: "Deletree usted.", steps: [
          echo("Repita y grabe", "Escuche, repita y grábese. Compare su voz con el modelo.", [
            ["Could you spell your **last name** for me?", "¿Me puede deletrear su apellido?", "La voz sube y se apoya en {last name}."],
            ["Is that **B** as in **boy**, or **V** as in **Victor**?", "¿Es B de boy o V de Victor?", "Para {V}, los dientes de arriba tocan el labio de abajo."],
            ["My last name is Garcia: **G, A, R, C, I, A**.", "Mi apellido es García: G, A, R, C, I, A.", "dyi, éi, ar, si, ái, éi. Practique después con su propio apellido."]
          ])
        ] }
      }
    ],

    // ================= Your turn to talk =================
    talk: {
      what: { both: "Conversaciones en las que manda usted. Usted pregunta en voz alta, le responden en voz alta y usted toma notas. Luego le preguntan a usted, sirve de enlace entre dos idiomas, dirige una llegada completa y conoce a una compañera.",
        human: "Conversaciones en las que manda usted. Usted pregunta, el paciente responde y usted toma notas. Luego le preguntan a usted, sirve de enlace entre dos idiomas, dirige una llegada completa y conoce a una compañera.",
        vet: "Conversaciones en las que manda usted. Usted pregunta, el dueño responde y usted toma notas. Luego le preguntan a usted, sirve de enlace entre dos idiomas, dirige una llegada completa y conoce a una compañera." },
      units: [
        human({ id: "interview-human", title: "Llegada: una paciente nueva", what: "Usted está en el triaje. Pregunte, escuche y llene la ficha. Las respuestas cambian cada vez.", steps: [
          interview("Registro en el triaje", { setting: "Sala de emergencias. Una mujer llega sola a la recepción.", patient: "Ms. Adams", chartTitle: "Notas de triaje",
            intro: "Haga cada pregunta en inglés, en voz alta. Luego escuche la respuesta y anótela.",
            goals: [
              ["su nombre completo.", ["What's your full name?", "Can I have your full name, please?"], "Nombre", ["Nancy Adams", "Nancy Adamson", "Anne Adams", "Nancy Evans"],
                [["Nancy Adams.", "Nancy Adams.", 0], ["It's Anne Adams. Anne with an E.", "Es Anne Adams. Anne con E.", 2]]],
              ["su fecha de nacimiento.", ["What's your date of birth?"], "Fecha de nacimiento", ["05/03/1958", "03/05/1958", "05/13/1968", "03/15/1985"],
                [["May third, nineteen fifty-eight.", "Tres de mayo de 1958.", 0], ["March fifth, nineteen fifty-eight.", "Cinco de marzo de 1958.", 1], ["Five, thirteen, sixty-eight.", "Cinco, trece, sesenta y ocho (13 de mayo de 1968).", 2]], "Primero el mes. Muchos lo dicen solo con números: {five, thirteen, sixty-eight}."],
              ["qué la trae por aquí hoy.", ["What brings you in today?", "How can I help you?"], "Motivo", ["Se cayó, dolor de muñeca", "Fiebre desde ayer", "Dolor de estómago desde la mañana", "Dolor de cabeza, una semana"],
                [["I fell on the sidewalk and hurt my wrist.", "Me caí en la acera y me lastimé la muñeca.", 0], ["I've been running a fever since yesterday.", "Tengo fiebre desde ayer.", 1], ["My stomach's been killing me since this morning.", "El estómago me está matando desde esta mañana.", 2], ["I've had this headache for a week.", "Tengo este dolor de cabeza desde hace una semana.", 3]], "{running a fever}: tener fiebre. {killing me}: me duele muchísimo; nadie se muere."],
              ["quién viene con ella.", ["Who's with you today?", "Is anyone with you?"], "Acompañante", ["Su esposo", "Su hijo", "Vino sola; su hija llega después", "Una vecina"],
                [["My husband. He's parking the car.", "Mi esposo. Está estacionando el carro.", 0], ["My son. He's in the waiting room.", "Mi hijo. Está en la sala de espera.", 1], ["I came by myself, but my daughter's coming later.", "Vine sola, pero mi hija viene más tarde.", 2], ["My neighbor. She gave me a ride.", "Mi vecina. Ella me trajo.", 3]], "{by myself}: sola. {gave me a ride}: me trajo en su carro."],
              ["si tiene alergias.", ["Do you have any allergies?", "Are you allergic to anything?"], "Alergias", ["Ninguna conocida", "Penicilina", "Látex"],
                [["Not that I know of.", "Que yo sepa, no.", 0], ["Yeah, penicillin.", "Sí, a la penicilina.", 1], ["Just latex.", "Solo al látex.", 2]], "{Not that I know of}: que yo sepa, no. La oirá todos los días."]
            ] })
        ] }),
        vet({ id: "interview-vet", title: "Llegada: un paciente nuevo en la veterinaria", what: "Usted está en la recepción. Un hombre llega con su perro. Tome sus datos y los del perro.", steps: [
          interview("Recepción de la clínica", { setting: "Clínica veterinaria. Un hombre entra con un perro de la correa.", patient: "Mr. Hayes", chartTitle: "Ficha del paciente",
            intro: "Haga cada pregunta en voz alta. Escuche al dueño y llene la ficha.",
            goals: [
              ["el nombre del dueño.", ["Can I have your name, please?", "What's your name?"], "Dueño", ["George Hayes", "George Hays", "Joe Hayes", "John Harris"],
                [["George Hayes. H, A, Y, E, S.", "George Hayes. H, A, Y, E, S.", 0], ["It's Joe. Joe Hayes.", "Es Joe. Joe Hayes.", 2], ["George Hays, no E.", "George Hays, sin E.", 1]]],
              ["un número de teléfono.", ["What's a good phone number for you?", "What's your phone number?"], "Teléfono", ["555-0148", "555-0184", "555-0140", "555-1048"],
                [["Five five five, oh one four eight.", "555-0148.", 0], ["Five five five, oh one eight four.", "555-0184.", 1], ["Five five five, oh one forty.", "555-0140.", 2]], "{oh one forty}: 0140. {forty} es 40."],
              ["el nombre del perro.", ["What's your dog's name?"], "Nombre", ["Max", "Rocky", "Luna", "Toby"],
                [["This is Max.", "Este es Max.", 0], ["Rocky. We call him Rock.", "Rocky. Le decimos Rock.", 1], ["Luna. She's a girl.", "Luna. Es hembra.", 2], ["Toby, like the cartoon.", "Toby, como el de los dibujos.", 3]]],
              ["la raza.", ["What breed is he?", "What kind of dog is he?"], "Raza", ["Chihuahua", "Pastor alemán", "Mestizo", "Labrador"],
                [["He's a chihuahua.", "Es chihuahua.", 0], ["German shepherd.", "Pastor alemán.", 1], ["He's a mutt. We got him from the shelter.", "Es mestizo. Lo adoptamos en el refugio.", 2], ["He's a Lab. Well, mostly.", "Es labrador. Bueno, casi todo.", 3]], "{mutt} o {mixed breed}: mestizo. {Lab}: labrador. {shelter}: refugio."],
              ["la edad.", ["How old is he?"], "Edad", ["6 meses", "2 años", "7 años", "12 años"],
                [["He's six months old.", "Tiene seis meses.", 0], ["He just turned two.", "Acaba de cumplir dos.", 1], ["Seven, I think.", "Siete, creo.", 2], ["Twelve. He's an old man.", "Doce. Es un viejito.", 3]], "{He just turned two}: acaba de cumplir dos."],
              ["qué le pasa.", ["What's going on with him today?", "What brings you in today?"], "Problema", ["No come desde ayer", "Vomitó esta mañana", "Cojea desde una caída", "Viene por vacunas"],
                [["He hasn't touched his food since yesterday.", "No ha tocado la comida desde ayer.", 0], ["He threw up twice this morning.", "Vomitó dos veces esta mañana.", 1], ["He fell down the stairs, and now he's limping.", "Se cayó por las escaleras y ahora cojea.", 2], ["Nothing serious. He's just here for his shots.", "Nada grave. Viene por sus vacunas.", 3]], "{to throw up}: vomitar, como lo dice la gente. {limping}: cojeando. {shots}: vacunas, inyecciones."],
              ["si muerde.", ["Does he bite?", "Has he ever bitten anyone?"], "¿Muerde?", ["No, muy tranquilo", "A veces, cuando tiene miedo", "Sí: usar bozal"],
                [["Oh no, he's a sweetheart.", "Ay, no, es un amor.", 0], ["Only when he's scared.", "Solo cuando tiene miedo.", 1], ["Yeah, you'd better use a muzzle.", "Sí, mejor póngale bozal.", 2]]]
            ] })
        ] }),
        { id: "theyask", title: "Le preguntan a usted", what: "Los pacientes, los dueños y los compañeros también preguntan. Escuche, responda en voz alta y compare.", steps: [
          aloud("Responda", "Escuche la pregunta y respóndala en voz alta. Luego vea y oiga una buena respuesta.", [
            human(sp("Katie", "Is the doctor going to take long?", "¿Va a tardar mucho el doctor?", "He'll be here in a few minutes.", "Viene en unos minutos.")),
            human(sp("Mr. Miller", "Excuse me, are you the doctor?", "Disculpe, ¿usted es el doctor?", "No, I'm the nurse. The doctor will be right with you.", "No, soy enfermero. El doctor viene enseguida.")),
            human(sp("Ms. Adams", "Can my son come in with me?", "¿Puede pasar mi hijo conmigo?", "Yes, of course. He can come in.", "Sí, claro. Puede pasar.")),
            withPic("w-restroom", sp("Mrs. Walker", "Where's the restroom?", "¿Dónde está el baño?", "It's down the hall, on the right.", "Al fondo del pasillo, a la derecha.")),
            vet(sp("Mr. Hayes", "Can I bring my dog in?", "¿Puedo pasar con mi perro?", "Yes, of course. Come this way.", "Sí, claro. Pase por aquí.")),
            vet(sp("Mrs. Walker", "Is Daisy going to be okay?", "¿Daisy se va a poner bien?", "The vet will see her right away. She's in good hands.", "La veterinaria la va a ver enseguida. Está en buenas manos.")),
            sp("Mr. Cooper", "Sorry, what did you say your name was?", "Perdón, ¿cómo dijo que se llama?", "My name is Ana. I'll write it on the board for you.", "Me llamo Ana. Se lo escribo en el pizarrón."),
            sp("Ms. Adams", "How much is this going to cost?", "¿Cuánto me va a costar esto?", "I'm not sure. Let me find someone who can help you with that.", "No estoy seguro. Déjeme buscar a alguien que le pueda ayudar con eso."),
            sp("Denise", "Hey, can you give me a hand with this patient?", "Oye, ¿me echas una mano con este paciente?", "Sure. What do you need?", "Claro. ¿Qué necesitas?"),
            sp("Denise", "Do you know how to use this monitor?", "¿Sabes usar este monitor?", "Not really. Can you show me?", "La verdad, no. ¿Me enseñas?")
          ])
        ] },
        { id: "interpret", title: "De un idioma al otro", what: "Una persona habla inglés y la otra español. Usted pasa cada línea al otro idioma.", steps: [
          human(interpret("En la recepción", "Hable en primera persona: diga {I fell}, «me caí», no «dice que se cayó». Esto es para practicar; en la consulta real, llame a un intérprete calificado.", [
            ["Dr. Patel", "Good morning. I'm Dr. Patel. What brings you in today?", "Buenos días. Soy el doctor Patel. ¿Qué le trae por aquí hoy?", "es"],
            ["Rosa", "I fell at home, and my arm hurts.", "Me caí en la casa y me duele el brazo.", "en"],
            ["Dr. Patel", "When did you fall?", "¿Cuándo se cayó?", "es"],
            ["Rosa", "This morning, around seven.", "Esta mañana, como a las siete.", "en"],
            ["Dr. Patel", "Can you move your fingers?", "¿Puede mover los dedos?", "es"],
            ["Rosa", "Yes, but it hurts a lot.", "Sí, pero me duele mucho.", "en"],
            ["Dr. Patel", "Okay. First, we're going to take an X-ray.", "Está bien. Primero vamos a tomarle una radiografía.", "es"],
            ["Rosa", "Is it going to take long?", "¿Va a tardar mucho?", "en"]
          ])),
          vet(interpret("La veterinaria y la dueña", "Hable en primera persona, como si usted fuera quien habla. Pase cada línea al otro idioma y compare.", [
            ["Dr. Reed", "Good morning. I'm Dr. Reed. What's going on with your dog?", "Buenos días. Soy la doctora Reed. ¿Qué le pasa a su perra?", "es"],
            ["Rosa", "She hasn't eaten since yesterday, and she's very tired.", "No ha comido desde ayer y está muy cansada.", "en"],
            ["Dr. Reed", "Has she thrown up?", "¿Ha vomitado?", "es"],
            ["Rosa", "No, but she's drinking a lot of water.", "No, pero está tomando mucha agua.", "en"],
            ["Dr. Reed", "I see. I'm going to examine her now.", "Entiendo. Voy a examinarla ahora.", "es"],
            ["Rosa", "Can I stay with her?", "¿Puedo quedarme con ella?", "en"],
            ["Dr. Reed", "Of course. You can help keep her calm.", "Claro. Usted puede ayudar a tranquilizarla.", "es"]
          ]))
        ] },
        { id: "roleplay", title: "Dirija la conversación", what: "Usted lleva una llegada completa. Elija lo que quiere decir, dígalo en inglés y luego oiga un modelo.", steps: [
          human(role("Triaje de noche", "Usted está en el triaje. Un hombre mayor se sienta frente a usted. Al presentarse, use su propio nombre.", "Mr. Johnson", {
            start: ["Good evening.", "Buenas noches.", ["Salúdelo y diga su nombre y su trabajo.", "Good evening. My name is Ana, and I'm a nurse.", "name"]],
            name: ["Nice to meet you. I'm Walter Johnson.", "Mucho gusto. Soy Walter Johnson.", ["Pida que deletree el apellido.", "Nice to meet you, Mr. Johnson. Could you spell your last name for me?", "spell"], ["Pregunte la fecha de nacimiento.", "Nice to meet you, Mr. Johnson. What's your date of birth?", "dob"]],
            spell: ["Sure. J, O, H, N, S, O, N.", "Claro. J, O, H, N, S, O, N.", ["Dé las gracias y pregunte la fecha de nacimiento.", "Thank you. And what's your date of birth?", "dob"]],
            dob: ["July twentieth, nineteen fifty.", "Veinte de julio de 1950.", ["Pregunte qué le trae por aquí.", "Thank you. What brings you in tonight?", "why"]],
            why: ["My chest feels really tight. It started about an hour ago.", "Siento el pecho muy apretado. Empezó hace como una hora.", ["Diga que lo siente y que va a buscar al doctor ahora mismo.", "I'm sorry to hear that. I'm going to get the doctor right now.", "urgent"], ["Pregunte si le duele en otra parte.", "Does it hurt anywhere else?", "where"]],
            where: ["Yeah, it goes down my left arm.", "Sí, me baja por el brazo izquierdo.", ["Dígale que no se levante: va por el doctor ahora mismo.", "Please don't get up. I'm going to get the doctor right now.", "urgent"]],
            urgent: ["Thank you. Can my wife come with me?", "Gracias. ¿Puede venir mi esposa conmigo?", ["Diga que sí, claro.", "Yes, of course. She can stay with you.", "end"]],
            end: ["Thank you. You're very kind.", "Gracias. Es muy amable."]
          })),
          vet(role("Una gata enferma", "Usted está en la recepción de la veterinaria. Una mujer llega con una gata en su transportadora. Atienda también a la dueña.", "Emily", {
            start: ["Hi. It's my cat. She's really sick.", "Hola. Es mi gata. Está muy mal.", ["Salúdela y pregunte su nombre.", "Good afternoon. Can I have your name, please?", "owner"]],
            owner: ["Emily Foster.", "Emily Foster.", ["Dé las gracias y pregunte cómo se llama la gata.", "Thank you. And what's your cat's name?", "name"]],
            name: ["Her name's Misty.", "Se llama Misty.", ["Pregunte qué le pasa a Misty.", "What's going on with Misty today?", "what"], ["Pregunte cuántos años tiene.", "How old is Misty?", "age"]],
            age: ["She's fourteen.", "Tiene catorce.", ["Pregunte qué le pasa.", "And what's going on with her?", "what"]],
            what: ["She hasn't eaten since Saturday, and she keeps throwing up. I'm so worried.", "No ha comido desde el sábado y no para de vomitar. Estoy muy preocupada.", ["Diga que entiende y que primero van a pesarla.", "I understand. First, let's get her weight.", "weigh"], ["Tranquilícela.", "I'm sorry to hear that. She's in good hands.", "calm"]],
            calm: ["Thank you. She's just so old.", "Gracias. Es que ya está muy viejita.", ["Diga que primero van a pesarla.", "I understand. First, let's get her weight.", "weigh"]],
            weigh: ["Do I need to take her out of the carrier?", "¿La tengo que sacar de la transportadora?", ["Diga que no se preocupe: usted ayuda.", "Don't worry. I'll help you.", "seat"]],
            seat: ["Oh, thank you.", "Ay, gracias.", ["Dígale que tome asiento en el consultorio uno: la veterinaria viene enseguida.", "Please have a seat in room one. The vet will be right with you.", "end"]],
            end: ["Thank you. You've been so nice.", "Gracias. Ha sido muy amable."]
          }))
        ] },
        team({ id: "team-talk", title: "Con el equipo: su primer día", what: "Usted es nuevo en el equipo. Preséntese y pregunte dónde están las cosas, cómo funcionan y a quién pedir ayuda.", steps: [
          role("El primer día en el turno", "Es su primer día. Se acerca una compañera.", "Denise", {
            start: ["Hi there! Are you new?", "¡Hola! ¿Eres nuevo?", ["Diga que sí, su nombre y que es su primer día.", "Yes, hi. I'm Ana. Today is my first day.", "hello"]],
            hello: ["Welcome! I'm Denise. What do you need to know?", "¡Bienvenida! Soy Denise. ¿Qué necesitas saber?", ["Pregunte dónde guardan los guantes y la gasa.", "Where do we keep the gloves and the gauze?", "supplies"], ["Pida que le enseñe cómo funciona el monitor.", "Can you show me how the monitor works?", "monitor"]],
            supplies: ["In the cabinet by the door. Syringes are in the top drawer.", "En el armario junto a la puerta. Las jeringas están en el cajón de arriba.", ["Dé las gracias y pregunte por el monitor.", "Thanks. And can you show me how the monitor works?", "monitor"], ["Confirme: las jeringas, en el cajón de arriba.", "So the syringes are in the top drawer. Got it. And how does the monitor work?", "monitor"]],
            monitor: ["Sure. Turn it on here, wrap the cuff around the arm, and hit start.", "Claro. Lo enciendes aquí, enrollas el manguito en el brazo y le das a «start».", ["Diga que no entendió y pida que lo repita más despacio.", "Sorry, could you say that again, a little slower?", "again"], ["Pregunte dónde se ve la temperatura.", "And where do I see the temperature?", "temp"]],
            again: ["No problem. One: turn it on. Two: put the cuff on the arm. Three: press start.", "No hay problema. Uno: enciéndelo. Dos: pon el manguito en el brazo. Tres: presiona «start».", ["Dé las gracias y pregunte a quién llama si necesita ayuda.", "Got it, thank you. Who do I call if I need help?", "help"]],
            temp: ["Right down here, see?", "Aquí abajo, ¿ves?", ["Diga que ya lo ve y pregunte a quién llama si necesita ayuda.", "Oh, I see it. Who do I call if I need help?", "help"]],
            help: ["Me, or the charge nurse. And your English is great, by the way.", "A mí o a la enfermera a cargo. Y hablas muy bien inglés, por cierto.", ["Dé las gracias y diga que le avise si dice algo mal.", "Thank you. Please tell me if I say something wrong.", "end"]],
            end: ["You got it. Come on, let's get started!", "Cuenta con eso. ¡Vamos, a empezar!"]
          })
        ] })
      ]
    }
  });
})(window.Kit);
