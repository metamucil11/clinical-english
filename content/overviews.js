/* Para qué sirve cada parte: la gramática en breve y una meta para cada pantalla.
   What each part is for: the grammar in short, and a goal for every screen. Texts are in Spanish, the learner's language.
   Loaded after the lessons. It adds to them and changes nothing in them.
   Every English example here is a sentence from the lessons, so it already has its recording (the tests check this).

   RULES  "lesson.point": s = in short, w = when you use it, h = how it works, x = examples ("English = Spanish"),
          o = watch out, b = what it builds on ("lesson.point").
   REVIEW lesson: earlier points that come back in its conversations.
   GOALS  lesson: { part: "goal of screen 1|goal of screen 2|…" }; "-" = the standard line for that kind of screen.
          The order is the order in the lesson file, with the screens of both sides (people and animals). */
(function (root) {
  "use strict";
  const RULES = {
    // ---------- Lección 1 ----------
    "1.1": { s: "La pregunta empieza con una palabra que va antes de la persona.", w: "Cada vez que pregunta algo: nombre, seguro, fiebre, dolor.", h: ["Con {be} y {can}, esa palabra pasa adelante: {Is she…?}, {Can you…?}", "Con los demás verbos, ponga {do} o {does}: {Do you have…?}, {Does he bite?}", "La palabra de pregunta va primero de todo: {What}, {Where}, {When}."], x: ["Do you have a fever? = ¿Tiene fiebre?", "Can you move your fingers? = ¿Puede mover los dedos?"] },
    "1.2": { s: "Ser, estar y muchas veces «tener» son el mismo verbo: {be}.", w: "Para presentarse, y para decir cómo está alguien.", h: ["Quién y cómo: {I'm your nurse}, {She's tired}.", "Edad, hambre, sed, frío y miedo también van con {be}: {I'm cold}.", "Síntomas, enfermedades y citas van con {have}: {I have a fever}."], x: ["I'm thirsty. = Tengo sed.", "He has a cough. = Tiene tos."], o: "La edad no lleva {have}: {I'm fifty years old}." },
    "1.3": { s: "Hay un solo {you}; el respeto está en cómo se pide.", w: "Al pedir, ofrecer o tocar a alguien.", h: ["Pedir: {Could you…, please?}", "Ofrecer: {Would you like…?}", "Pedir permiso: {Is it okay if…?}"], x: ["Would you like some water? = ¿Quiere un poco de agua?", "Could you sign here, please? = ¿Podría firmar aquí, por favor?"], b: ["1.1"] },
    "1.4": { s: "Una cosa o varias, y «¿cómo hago…?» con {How do I}.", w: "Los primeros días: dónde están las cosas y cómo funcionan.", h: ["Una: {Where's…?}, {There's…}. Varias: {Where are…?}, {There are…}", "Para pedir instrucciones: {How do I…?}, {Where do I…?}, {Who do I…?}"], x: ["Where are the gloves? = ¿Dónde están los guantes?", "How do I turn this on? = ¿Cómo enciendo esto?"], b: ["1.1"] },
    "1.5": { s: "Las letras tienen otro nombre en inglés, y se aclaran con una palabra.", w: "Con apellidos, correos y claves, sobre todo por teléfono.", h: ["Las que más engañan: la {E} suena «i» y la {I} suena «ái».", "Para aclarar, diga la letra, {as in} y una palabra."], x: ["V as in Victor = V de Victor", "B as in boy = B de «boy»"] },
    // ---------- Lección 2 ----------
    "2.1": { s: "Lo que duele es el sujeto, y lleva {my}, {your}, {his} o {her}.", w: "Para preguntar por un dolor y para contarlo.", h: ["Una parte: {My arm hurts}. Varias: {My legs hurt}.", "Cabeza, estómago, espalda: también {I have a headache}.", "Con el cuerpo, nunca «the»: {Lift your arm}."], x: ["My back hurts. = Me duele la espalda.", "Does your knee hurt? = ¿Le duele la rodilla?"], b: ["1.1", "1.2"] },
    "2.2": { s: "Una forma para lo de siempre y otra, con {-ing}, para ahora.", w: "Para separar una costumbre de un síntoma.", h: ["Siempre: {She takes insulin}. Ahora: {She's sweating}.", "Al preguntar: {Does he…?} para siempre, {Is he …ing?} para ahora."], x: ["He isn't eating. = No está comiendo.", "She takes insulin. = Toma insulina."], b: ["1.1", "1.2"] },
    "2.3": { s: "Lo que empezó antes y sigue lleva {have} o {has}, no el presente.", w: "Para preguntar desde cuándo, con cada síntoma.", h: ["La pregunta: {How long has it been hurting?}", "Cuánto tiempo: {for two days}. Desde qué momento: {since Monday}."], x: ["I've had a cough since Monday. = Tengo tos desde el lunes.", "How long has it been hurting? = ¿Cuánto tiempo lleva doliéndole?"], b: ["2.2"] },
    "2.4": { s: "Un aviso tiene cuatro partes, siempre en el mismo orden.", w: "Cuando un paciente está peor y necesita a alguien.", h: ["1. Qué pasa y con quién: {I'm worried about…}", "2. Qué tiene desde antes. 3. Qué ve usted ahora.", "4. Qué necesita: {Can you come and see her?}"], x: ["I'm worried about Mrs. Carter in room four. = Me preocupa la señora Carter, del cuarto cuatro.", "Can you come and see her? = ¿Puede venir a verla?"], b: ["2.2", "2.3"] },
    "2.5": { s: "La s del principio va sola, y la última consonante se dice.", w: "En {stomach}, {spine}, {swollen}, y en casi cualquier palabra corta.", h: ["Empiece directo con la s, sin una e delante.", "La consonante del final cambia la palabra: {foot} y {food}."], x: ["stomach = estómago", "swollen = hinchado"] },
    // ---------- Lección 3 ----------
    "3.1": { s: "{Did} hace la pregunta en pasado, y el verbo queda simple.", w: "Para lo que pasó en un momento: ayer, anoche, a las ocho.", h: ["Pregunta: {Did you take…?} No: {I didn't take it}.", "Al contestar que sí, el verbo cambia: {I took it at eight}.", "Los verbos más comunes son irregulares: {gave}, {had}, {ate}, {felt}."], x: ["Did you take your medicine? = ¿Tomó su medicina?", "I took two pills. = Tomé dos pastillas."], b: ["1.1"] },
    "3.2": { s: "{Have you ever} pregunta si pasó; {did} pregunta cuándo.", w: "Para la historia clínica: operaciones, enfermedades, reacciones.", h: ["Primero: {Have you ever had…?}", "Si dicen que sí, los detalles van con {did} o {was}: {When was that?}", "Después de {have}, la tercera forma: {had}, {been}, {taken}, {eaten}."], x: ["Have you ever had surgery? = ¿Lo han operado alguna vez?", "When was that? = ¿Cuándo fue?"], b: ["2.3", "3.1"] },
    "3.3": { s: "Una dosis se dice en orden: cuánto, cada cuánto, cómo.", w: "Al leer una etiqueta y al explicar una medicina.", h: ["{Take one pill}, {twice a day}, {with food}.", "{once}, {twice}, y luego {three times}.", "{every eight hours}: cada ocho horas."], x: ["Take it with food. = Tómela con comida.", "Take one pill twice a day. = Tome una pastilla dos veces al día."], o: "{once} no es «once» (11): es una vez." },
    "3.4": { s: "Lo que oyó, dígalo otra vez, cifra por cifra.", w: "Con cada número: dosis, cuartos, resultados.", h: ["Repita: {So that's…}", "Si duda entre dos: {Did you say fifteen or fifty?}", "Si no coincide: {I got a different number.}"], x: ["Did you say fifteen or fifty? = ¿Dijo quince o cincuenta?", "I got a different number. = A mí me sale otro número."], b: ["3.1"] },
    "3.5": { s: "En {fifteen} la fuerza va al final; en {fifty}, al principio.", w: "Con cualquier número entre 13 y 90.", h: ["13 a 19: el final es largo y fuerte.", "30, 40, 50: el principio es fuerte y el final, corto.", "Si hay duda, cifra por cifra."], x: ["fifteen = quince", "fifty = cincuenta"], b: ["3.4"] },
    // ---------- Lección 4 ----------
    "4.1": { s: "Un verbo corto y una palabrita: la palabrita cambia el significado.", w: "En casi todas las indicaciones de un examen.", h: ["{sit down} es sentarse; {sit up}, incorporarse.", "Con {it}, {him}, {her}, la palabrita va al final: {Take it off.}"], x: ["Take off your shoes. = Quítese los zapatos.", "Take it off. = Quítesela."] },
    "4.2": { s: "{Can you… for me?} suena mejor que la orden sola.", w: "Cuando necesita que alguien se mueva, o que se quede quieto.", h: ["Lo normal: {Can you lift your arm for me?}", "Lo importante: {I need you to hold still.}", "Solo si es urgente, la orden sola: {Don't move!}"], x: ["Can you lift your arm for me? = ¿Me levanta el brazo?", "I need you to hold still. = Necesito que se quede quieto."], b: ["1.3"] },
    "4.3": { s: "Antes de tocar, diga qué va a hacer y qué va a sentir.", w: "Antes de cada paso de un procedimiento.", h: ["Lo que hace usted: {I'm going to…}", "Lo que va a sentir la persona: {You'll feel…}", "Lo que quizás pase: {This might sting.} Lo que no: {It won't hurt.}"], x: ["You'll feel a little pinch. = Va a sentir un piquetito.", "This might sting. = Puede que le arda."], b: ["1.2"] },
    "4.4": { s: "Pida los pasos, compruebe y pregunte qué pasa si algo falla.", w: "Con cualquier aparato nuevo.", h: ["Pedir los pasos: {Can you walk me through it?}", "Comprobar: {Is this right?}", "Si algo falla: {What if the alarm goes off?}"], x: ["What do I do next? = ¿Qué hago después?", "First, plug it in. = Primero, enchúfela."], b: ["1.4", "4.1"] },
    "4.5": { s: "El inglés tiene dos íes: una corta y relajada, y otra larga.", w: "En {sit} y {seat}, {hip} y {heap}, {slip} y {sleep}.", h: ["Larga: labios en sonrisa, sonido alargado.", "Corta: boca relajada, entre i y e."], x: ["sit = sentarse", "seat = asiento"], b: ["2.5"] },
    // ---------- Lección 5 ----------
    "5.1": { s: "Hay que, conviene, no hace falta, está prohibido: cada uno tiene su palabra.", w: "En las reglas antes y después de un tratamiento.", h: ["Obligatorio: {have to}, {has to}. Consejo: {should}.", "No hace falta: {don't have to}. Prohibido: {can't}, {must not}."], x: ["You don't have to fast. = No tiene que ayunar.", "You can't eat before surgery. = No puede comer antes de la operación."], o: "{You don't have to eat} quiere decir que puede elegir. No es una prohibición.", b: ["1.1"] },
    "5.2": { s: "{Be} más la tercera forma: «se hace», «lo van a llevar».", w: "Para explicar una prueba sin decir quién la hace.", h: ["Ahora o siempre: {It's done…} Después: {You'll be taken…}", "Antes: {It was sent to the lab.}", "La tercera forma se aprende de memoria: {done}, {given}, {taken}, {sent}."], x: ["The scan is done here. = La tomografía se hace aquí.", "You'll be given some medicine. = Le van a dar una medicina."], b: ["4.3", "3.2"] },
    "5.3": { s: "Palabra corta, {-er}; palabra larga, {more}.", w: "Para explicar un resultado o comparar dos opciones.", h: ["{higher than}, {more expensive than}.", "Dos distintas: {better}, {worse}.", "{too high}: demasiado alto."], x: ["He's better today. = Hoy está mejor.", "It's too high. = Está demasiado alto."] },
    "5.4": { s: "Diga quién, qué y a qué hora, sin cambiar el mensaje.", w: "Al pasar un recado del laboratorio, del médico o de la familia.", h: ["{The doctor says…} y luego lo que oyó.", "Una petición: {The doctor wants us to…}", "Con persona, {tell}: {He told me…} Sin persona, {say}."], x: ["The lab called. = Llamaron del laboratorio.", "He told me it hurts. = Me dijo que le duele."], b: ["3.1", "3.4"] },
    "5.5": { s: "La {-ed} casi no se oye, y la {th} se hace con la lengua entre los dientes.", w: "En {helped}, {called}, {started}; en {throat}, {thank you}, {mouth}.", h: ["{helped} termina en t; {called}, en d.", "Solo después de t o d se oye una sílaba más: {started}.", "th: saque un poquito la lengua y sople."], x: ["thank you = gracias", "throat = garganta"], b: ["2.5", "3.1"] },
    // ---------- Lección 6 ----------
    "6.1": { s: "No hay «que»: {want}, la persona, {to} y el verbo.", w: "Para dar consejos y pasar lo que quiere el médico.", h: ["{I want you to rest}: quiero que descanse.", "Igual con {need}, {ask} y {tell}.", "La persona va como {me}, {him}, {her}, {us}, {them}."], x: ["I want you to rest. = Quiero que descanse.", "Tell her to call me. = Dígale que me llame."], b: ["4.2"] },
    "6.2": { s: "En la parte del «si», el verbo va en presente.", w: "En cada señal de alerta.", h: ["{Call us if…} o, al revés, {If he throws up, …}", "Coma solo si empieza por {if}.", "{unless}: a menos que. {even if}: aunque."], x: ["Call us if you have a fever. = Llámenos si tiene fiebre.", "If it gets worse, go to the ER. = Si empeora, vaya a emergencias."], b: ["2.2"] },
    "6.3": { s: "Antes, después, hasta y mientras; y {make sure} para lo que no se olvida.", w: "Para poner las instrucciones en orden.", h: ["Con una acción: {before eating}, {after taking a shower}.", "{until Friday}: hasta el viernes. {by Friday}: a más tardar el viernes.", "{Make sure he drinks water.}"], x: ["Wash your hands before eating. = Lávese las manos antes de comer.", "Make sure you finish them. = Asegúrese de terminarlas."] },
    "6.4": { s: "Para cada paciente: quién es, cómo ha estado, qué le toca y qué vigilar.", w: "Al dar o recibir el turno.", h: ["{She's been walking.} {She's due for…} {Watch for…}", "Quien recibe pregunta: {Is that new?}"], x: ["Is that new? = ¿Eso es nuevo?", "She's been walking. = Ha estado caminando."], b: ["2.3", "2.4"] },
    "6.5": { s: "Muchas palabras médicas se parecen, pero el golpe va en otra sílaba.", w: "En {hospital}, {medicine}, {allergy}, {pharmacy}, {emergency}.", h: ["Diga fuerte y larga la sílaba del golpe.", "Las demás casi desaparecen."], x: ["medicine = medicina", "pharmacy = farmacia"], b: ["3.5"] },
    // ---------- Lección 7 ----------
    "7.1": { s: "El fondo va con {was …ing}; el golpe, con el pasado simple.", w: "Para contar o entender un accidente.", h: ["Fondo: {He was cleaning}. Golpe: {when he fell}.", "Se unen con {when} o con {while}.", "La pregunta: {What was he doing?}"], x: ["He was cleaning when he fell. = Estaba limpiando cuando se cayó.", "What was he doing? = ¿Qué estaba haciendo?"], b: ["2.2", "3.1"] },
    "7.2": { s: "Los verbos de los accidentes son irregulares: hay que sabérselos.", w: "Cada vez que alguien cuenta qué pasó.", h: ["Cambian: {fell}, {broke}, {bit}, {found}.", "No cambian: {hit}, {cut}, {hurt}.", "Después de {did}, la forma simple: {Did he fall?}"], x: ["She broke her wrist. = Se rompió la muñeca.", "He hit his head. = Se golpeó la cabeza."], b: ["3.1"] },
    "7.3": { s: "{Ago} va al final; {for} dice cuánto duró.", w: "Para saber cuándo pasó y cuánto tiempo duró.", h: ["«Pasó hace una hora»: {an hour ago}.", "«Hace una hora que le duele»: {for an hour}.", "{when}: cuando. {while}: mientras."], x: ["It happened an hour ago. = Pasó hace una hora.", "He was unconscious for a minute. = Estuvo inconsciente un minuto."], b: ["2.3"] },
    "7.4": { s: "La orden, el eco y el aviso de que ya está.", w: "En una emergencia, con cada orden.", h: ["Repita la orden con {-ing}: {Putting the pads on.}", "Al terminar, avise.", "Si no oyó: {Say again?} Si ve un problema: {Wait.}"], x: ["Say again? = ¿Me repite?", "Wait. He's allergic to that. = Espere. Es alérgico a eso."], b: ["2.2", "3.4"] },
    "7.5": { s: "Tres sonidos: la {v} con los dientes, la {sh} suave y la {h} como un soplo.", w: "En {vomit}, {shock}, {chest}, {heart}, {hand}.", h: ["v: los dientes de arriba tocan el labio de abajo.", "sh: el sonido de pedir silencio. ch: como en «chico».", "h: solo aire, sin raspar la garganta."], x: ["shock = descarga", "chest = pecho"], b: ["5.5"] },
    // ---------- Lección 8 ----------
    "8.1": { s: "{Would}, {could} y {might} le quitan dureza a lo que dice.", w: "En una conversación difícil, casi en cada frase.", h: ["Ofrecer: {Would you like…?} Proponer: {We could…}", "Lo que quizás pase: {You might…}", "Después va el verbo solo, sin {to}: {It might help.}"], x: ["Would you like some water? = ¿Quiere un poco de agua?", "We could call your daughter. = Podríamos llamar a su hija."], b: ["1.3", "4.3"] },
    "8.2": { s: "La pregunta metida en otra frase no se voltea.", w: "Para preguntar algo delicado sin sonar brusco.", h: ["Empiece con {Do you know…} o {Could you tell me…}", "Después, el orden de una frase normal: {where she is}.", "Si es de sí o no, use {if}."], x: ["Do you know where she is? = ¿Sabe dónde está?", "Could you tell me what happened? = ¿Me podría decir qué pasó?"], b: ["1.1", "8.1"] },
    "8.3": { s: "Escuche, reconozca, discúlpese y haga algo, en ese orden.", w: "Con una persona enojada o asustada.", h: ["{I can see you're upset.} {I'm sorry that happened.}", "Para lo que no se hizo: {should have} y la tercera forma."], x: ["I should have called you. = Debí llamarlo.", "I'm sorry that happened. = Siento que haya pasado eso."], b: ["5.1", "3.2"] },
    "8.4": { s: "Se puede apoyar, decir que no y corregir siendo honesto y amable.", w: "Entre compañeros, en un día difícil.", h: ["Apoyar: {I'm here if you need me.}", "Decir que no: {I can't right now.}", "Corregir: {Can I show you something?}"], x: ["I can't right now. = Ahora no puedo.", "Can I show you something? = ¿Te enseño algo?"], b: ["8.1"] },
    "8.5": { s: "Junte las palabras y baje la voz al final.", w: "Cuando consuela a alguien.", h: ["{I'm}, {you'd}, {we'll}: juntas suenan cercanas.", "En una pregunta de sí o no la voz sube; al consolar, baja."], x: ["I'm so sorry. = Lo siento mucho.", "We'll take care of him. = Nosotros lo cuidamos."], b: ["6.5"] }
  };

  // Lines of the conversations that show each point: the words that find the line, at most two are shown (those of the chosen side).
  const LINES = {
    "1.1": "Can you move your fingers?|Does she bite|Do you know how to use it?", "1.2": "I'm his daughter|I'm a little worried|She's eight.", "1.3": "Could you give me your good arm|Would you like some water?", "1.4": "where are the thermometers|who do I call if I need help",
    "2.1": "Where does it hurt?|touch his belly", "2.2": "she's sweating and shaking|He drinks a little|It comes and goes", "2.3": "My stomach has been hurting|He's been throwing up since", "2.4": "I'm worried about the patient", "2.5": "I still feel sick to my stomach|I haven't slept much",
    "3.1": "Did you take your medicines|When did you give it to him?", "3.2": "Have you ever had a heart attack|Has he ever had a bad reaction", "3.3": "metformin twice a day|Two milligrams, IV, now", "3.4": "And how much did you draw up?|Let me check. Two divided", "3.5": "someone heard fifteen",
    "4.1": "Please lie down on your back|plug it in and turn it on|Sit down for a minute", "4.2": "can you hold him still, please?|can you give me a hand?|Try to hold still", "4.3": "I'm going to press gently|he won't feel a thing", "4.4": "Can you walk me through it?|what if the alarm goes off?", "4.5": "It's freezing in here|I'm going to bend his knee",
    "5.1": "you don't have to pay today|he shouldn't run, jump|You have to label it", "5.2": "It's usually done through|nothing's broken", "5.3": "that's much more serious|surgery is usually the better option", "5.4": "Mr. Brooks has a potassium", "5.5": "My mouth is so dry|It's between three and four thousand",
    "6.1": "I don't want you to lift|We don't want him to lick|he wants us to check on him", "6.2": "Call us if you have a fever|If he throws up, don't give", "6.3": "Wash your hands before|make sure he can reach", "6.4": "Is he due for any medicines?|He's been a little confused", "6.5": "In an emergency, call|His antibiotic is due",
    "7.1": "He was cleaning the gutters|I was making dinner", "7.2": "I took a picture of the bottle|I saw her in the kitchen", "7.3": "About forty minutes ago|less than an hour ago. Did you", "7.4": "Starting compressions|Putting the pads on", "7.5": "a chest X-ray and a CT|Shock delivered",
    "8.1": "would it be okay if we sat down|Treatment might give him|would you rather be quiet", "8.2": "I don't know where she is|Do you know what happens afterwards?", "8.3": "I'm so sorry.|I should have stayed", "8.4": "I'll cover for you|Are you okay?", "8.5": "I'll go with you|You're not doing this to him"
  };

  // Earlier points that come back in the conversations of a lesson, each with one line.
  const REVIEW = {
    2: { "1.1": "Does the pain go anywhere|Is he drinking water?", "1.2": "She's fifty-two", "1.3": "Can I get you some coffee" },
    3: { "1.1": "Do you have any medical problems?|Do you have the bottle", "2.2": "What medicines do you take every day?", "2.3": "He's had diabetes for" },
    4: { "1.3": "Would you like another blanket?", "2.1": "Does it hurt more|any dog can bite when it hurts", "3.1": "Last time, I passed out|I think he tore a ligament" },
    5: { "1.3": "Can I have a sip of water?|Would you like to see them?", "3.4": "Six point eight. Is that right?", "4.3": "we'll watch you closely" },
    6: { "3.1": "When did she last have", "3.3": "One tablet every six hours|One twice a day with food", "5.1": "Do I have to change the bandage?|Does he have to wear it?" },
    7: { "2.1": "it really hurts", "3.1": "Did he pass out?|Did you touch the poison?", "4.1": "I picked it up|put the pads on, please", "4.3": "We're going to give you something|We're going to make her throw up" },
    8: { "4.3": "What am I going to do now?", "5.1": "You don't have to do anything right now|You don't have to decide this minute", "7.1": "I was just talking to him", "7.2": "He made me laugh, too|when my wife died|I brought her some water" }
  };

  // The same kind of screen has the same goal in every lesson.
  const STANDARD = {
    "Antes de escuchar": "Saber quién habla, dónde y por qué, antes de escuchar.", "¿Verdadero o falso?": "Comprobar que siguió la conversación.", "Expresiones útiles": "Reunir líneas completas que puede usar tal cual.", "Encuentre la línea": "Encontrar las palabras exactas que usaron.", "La que sobra": "Agrupar palabras por su significado y saber por qué una sobra.", "¿Qué es esto?": "Pasar del dibujo a la palabra en inglés, sin pensar en español.",
    "Responda": "Contestar enseguida una pregunta que no esperaba.", "Diez palabras": "Traer de vuelta las diez palabras que más necesita.", "¿Qué sabe hacer ahora?": "Mirar atrás: qué ya sabe hacer y qué conviene repasar.", "Todas las palabras": "Buscar cualquier palabra de esta lección en un solo lugar."
  };

  const GOALS = {
    1: {
      vp: "Saber leer la ayuda de pronunciación que va debajo de las palabras.|Conocer a la gente con quien trabaja.|Conocer las primeras palabras de la clínica.|Elegir el saludo o la frase que va con el momento.|Captar de oído lo que le preguntan en la recepción.|-|-",
      vy: "Saludar y decir quién es, de memoria.",
      h: "-|Seguir un primer contacto: nombre, fecha de nacimiento y qué pasó.|Averiguar cómo se cayó y qué necesita.|-|Unir cada línea con quien la dijo.|-",
      c: "-|Seguir un registro: los datos de la dueña y el problema de la perra.|Fijarse en cómo Megan calma a la dueña mientras trabaja.|-|Anotar bien números y direcciones.",
      t: "-|Seguir a dos compañeros que se conocen.|Entender cómo se usa el monitor y a quién preguntar.|Ver cuánto captó de una charla rápida entre compañeros.|Poner las instrucciones en el orden en que se hacen.",
      f: "-|Saber cómo llamar a la gente con respeto.",
      g1e: "Ver qué va antes de la persona en cada pregunta.|Tener todas las palabras de pregunta en un solo lugar.", g1p: "Reconocer la pregunta bien hecha.|Poner la palabra que falta en una charla de recepción.|Escribir preguntas completas de memoria.", g1u: "Armar preguntas enteras, pieza por pieza.|Hacer las preguntas en voz alta, sin leer.",
      g2e: "Saber cuándo «soy», «estoy» y «tengo» son {be}.|Saber qué sí va con {have}.", g2p: "Elegir entre los dos verbos por el significado.|Decir cómo está alguien, de memoria.", g2u: "Tener lista su propia presentación.",
      g3e: "Oír cómo una orden se vuelve un pedido.|Saber qué suena amable y qué suena brusco en inglés.", g3p: "Convertir una orden en un pedido amable.|Elegir lo que suena mejor con un paciente.", g3u: "Pedir y ofrecer cosas con cortesía.",
      g4e: "Distinguir una cosa de varias al preguntar.|Aprender cinco preguntas para los primeros días.", g4p: "Elegir la palabra correcta para una cosa o para varias.|Escribir preguntas a un compañero.", g4u: "Preguntar dónde está algo y cómo se llama.",
      g5e: "Conocer las letras que más confunden.|Aprender a aclarar una letra con una palabra.", g5p: "Distinguir de oído letras parecidas.|Escribir un apellido que le deletrean.", g5u: "Deletrear en voz alta con claridad.",
      ih: "Registrar a una paciente usted solo y anotar las respuestas.", iv: "Registrar a un dueño y a su perro usted solo, y anotar.", q: "Contestar las primeras preguntas que le hacen.", n: "Pasar al otro idioma una charla de recepción.|Pasar al otro idioma una charla entre veterinaria y dueña.",
      r: "Llevar una llegada completa, del saludo a la sala de espera.|Recibir a una gata enferma y a su dueña preocupada.", tt: "Presentarse a una compañera y ubicarse.", rv: "-|-|-"
    },
    2: {
      vp: "Entender cómo la gente cuenta sus síntomas todos los días.|Conocer las palabras para describir un dolor.|No caer en las palabras que engañan.|Captar el síntoma de oído.|-|-", vy: "Preguntar por el dolor y los síntomas, de memoria.",
      h: "-|Seguir cómo la enfermera averigua dónde duele y desde cuándo.|Seguir las preguntas sobre otros síntomas y lo que sigue.|-|-",
      c: "-|Seguir lo que el dueño ha visto en casa.|Oír cómo atienden también al dueño.|-|Elegir palabras que alivien al dueño.",
      t: "-|Seguir a Luis cuando avisa que una paciente está peor.|Fijarse en cómo se confirma un número dudoso.|Anotar números sin equivocarse.|Conocer el orden de un buen aviso.",
      f: "-|Oír lo que hay detrás de un {I'm fine}.",
      g1e: "Conocer tres maneras de decir que algo duele.|Usar «mi» y «su» con el cuerpo, donde el español dice «el».", g1p: "Reconocer la frase correcta.|Escribir frases sobre un dolor, de memoria.", g1u: "Preguntar por un dolor y contar el suyo.",
      g2e: "Ver las dos formas lado a lado.|Ver cómo cambia el sentido con la forma.", g2p: "Decidir: ¿una costumbre o algo de ahora?|Completar notas sobre un paciente.|Escribir lo que ve y lo que es costumbre.", g2u: "Contar lo que le está pasando a un paciente.",
      g3e: "Ver cómo se dice lo que empezó antes y sigue.|Saber qué va con {for} y qué con {since}.", g3p: "Elegir entre {for} y {since}.|Reconocer la frase correcta.|Escribir desde cuándo, de memoria.", g3u: "Preguntar cuánto tiempo lleva un síntoma.",
      g4e: "Aprender de memoria las cuatro partes de un aviso.", g4p: "Notar qué parte falta en un aviso.|Escribir un aviso completo sobre un paciente.", g4u: "Dar un aviso de corrido, en voz alta.",
      g5e: "Empezar una palabra con s, sin la «e».|Decir la consonante del final.", g5p: "Distinguir de oído palabras casi iguales.", g5u: "Decir estos sonidos en frases enteras.",
      ih: "Averiguar usted solo todo sobre un dolor.", iv: "Averiguar con la dueña qué le pasa a la gata.", q: "Contestar preguntas difíciles sin prometer de más.", n: "Pasar al otro idioma una charla sobre un dolor.|Pasar al otro idioma una charla sobre una gata enferma.",
      r: "Atender a una mujer mareada.|Preguntar por un perro que cojea y cuidar a su dueño.", tt: "Avisar que un paciente está peor y confirmar lo que le piden.", rv: "-|-|-"
    },
    3: {
      vp: "Saber cada cuánto se toma una medicina.|Entender cómo la gente cuenta sus enfermedades.|Leer una etiqueta sin equivocarse.|Captar de oído una enfermedad o una medicina.|-", vy: "Preguntar por enfermedades, operaciones y medicinas, de memoria.",
      h: "-|Seguir las preguntas sobre enfermedades y medicinas.|Averiguar qué alergia tiene y qué le pasó.|-|Llenar una ficha de oído.",
      c: "-|Averiguar qué tomó el perro, cuánto y cuándo.|Seguir la historia del perro y el plan de la doctora.|-|Elegir palabras que no hagan sentir culpa.",
      t: "-|Seguir una verificación de dosis, número por número.|Seguir qué se hace con lo que sobra y qué se pregunta al final.|Conocer el orden de una doble verificación.|Saber qué decir cuando un número no coincide.",
      f: "-|Preguntar por alcohol, drogas y otras medicinas sin juzgar.",
      g1e: "Ver cómo {did} hace todo el trabajo.|Conocer los pasados que oirá todos los días.", g1p: "Reconocer la frase correcta en pasado.|Escribir preguntas y respuestas en pasado.", g1u: "Preguntar qué comió, qué tomó y a qué hora.",
      g2e: "Saber por qué se empieza con {have} y se sigue con {did}.|Conocer la forma que va después de {have}.", g2p: "Decidir: ¿alguna vez, o en qué momento?|Completar una historia clínica corta.|Escribir preguntas de historia, de memoria.", g2u: "Preguntar si pasó y luego cuándo.",
      g3e: "Ver el orden fijo de una indicación.|Decir una, dos o tres veces al día.", g3p: "Anotar una dosis de oído.|Escribir una indicación completa.", g3u: "Armar indicaciones, pieza por pieza.|Explicar una dosis en voz alta.",
      g4e: "Aprender frases que evitan un error.", g4p: "Elegir cómo confirmar un número dudoso.|Escribir preguntas para confirmar.", g4u: "Confirmar y corregir números con una compañera.",
      g5e: "Oír dónde va la fuerza en cada número.", g5p: "Distinguir de oído dos números parecidos.|Anotar un número dentro de una frase.", g5u: "Decir los números para que nadie se confunda.",
      ih: "Tomar usted solo la historia de una paciente nueva.", iv: "Tomar usted solo la historia de una perra nueva.", q: "Contestar sobre medicinas, o decir que va a averiguar.", n: "Pasar al otro idioma una lista de medicinas, con números exactos.|Pasar al otro idioma una consulta por una planta.",
      r: "Averiguar qué toma alguien y a qué es alérgico.|Averiguar por teléfono qué se comió un gatito.", tt: "Pedir una doble verificación y decir cada número.", rv: "-|-|-"
    },
    4: {
      vp: "Conocer las indicaciones de un examen.|Elegir la frase que va con cada paso.|Entender de oído una indicación.|-|-", vy: "Dar indicaciones sencillas, de memoria.",
      h: "-|Seguir un examen, una indicación tras otra.|Oír cómo ponen una vía a un hombre que odia las agujas.|-|Conocer el orden de lo que se dice al poner una vía.",
      c: "-|Seguir el examen de la pata y lo que hace el dueño.|Averiguar para qué es el sedante y qué va a pasar.|-|Saber cómo ayudar a un dueño nervioso.",
      t: "-|Seguir a una compañera que explica un aparato.|Entender cómo mueven juntos a una paciente.|Poner en orden los pasos de la bomba.|Saber qué decir cuando está aprendiendo.",
      f: "-|Cuidar la privacidad y el respeto durante un examen.",
      g1e: "Ver cómo la palabrita cambia el verbo.|Saber dónde va {it} en estas frases.", g1p: "Poner la palabrita que falta.|Reconocer el orden correcto.|Escribir indicaciones de memoria.", g1u: "Guiar a alguien solo con la voz.",
      g2e: "Ordenar las indicaciones, de suave a urgente.|Ver cómo se dice «necesito que» sin «que».", g2p: "Elegir la forma que va con el momento.|Suavizar una orden.", g2u: "Dar indicaciones con calma.",
      g3e: "Conocer cuatro maneras de avisar lo que viene.|Ver cómo se forma cada una.", g3p: "Elegir el aviso correcto.|Completar lo que se dice antes de sacar sangre.", g3u: "Explicar un procedimiento antes de hacerlo.",
      g4e: "Aprender cuatro preguntas que sirven con cualquier aparato.|Contar los pasos en orden.", g4p: "Elegir la pregunta que necesita.|Escribir preguntas sobre un aparato.", g4u: "Enseñar un aparato en cinco pasos.",
      g5e: "Conocer las dos íes del inglés.", g5p: "Distinguir de oído la i corta de la larga.|Captar la palabra dentro de una frase.", g5u: "Decir las dos íes en frases enteras.",
      ih: "Comprobar que una paciente está lista para su tomografía.", iv: "Comprobar que una perra está lista para el sedante.", q: "Contestar a gente nerviosa con frases claras.", n: "Pasar al otro idioma las indicaciones de una radiografía.|Pasar al otro idioma una charla sobre unos puntos.",
      r: "Sacar sangre a alguien que tiene miedo.|Atender a un gato asustado y a su dueña.", tt: "Aprender a usar un aparato y pedir ayuda.", rv: "-|-|-"
    },
    5: {
      vp: "Cambiar un término técnico por palabras sencillas.|Conocer las palabras del tratamiento.|Saber si un resultado es bueno o malo.|Captar de oído qué hay que hacer.|-|-", vy: "Dar un resultado, de memoria.",
      h: "-|Seguir cómo se explica un resultado y una operación.|Averiguar qué le preocupa y cómo le contestan.|-|-",
      c: "-|Seguir lo que muestran las radiografías.|Comparar las opciones y el precio.|-|Hablar de dinero sin presionar.",
      t: "-|Seguir una llamada del laboratorio.|Averiguar qué se hace después de un resultado crítico.|Conocer el orden al recibir un resultado crítico.|Anotar un valor de oído.",
      f: "-|Explicar algo de modo que cualquiera lo entienda.",
      g1e: "Ver los niveles, de obligatorio a prohibido.|Conocer las formas de {have to}.", g1p: "Entender qué se puede y qué no.|Elegir la regla que quiere dar.|Escribir reglas de memoria.", g1u: "Dar reglas que nadie entienda mal.",
      g2e: "Ver cómo se dice «se hace» y «lo van a llevar».|Conocer las formas que más se usan.", g2p: "Reconocer la frase correcta.|Completar lo que se dice antes de una operación.", g2u: "Explicar cómo se hace una prueba.",
      g3e: "Saber cuándo va {-er} y cuándo {more}.|Decir demasiado, bastante y mucho más.", g3p: "Elegir la comparación correcta.|Escribir comparaciones de memoria.", g3u: "Comparar dos tratamientos para un perro.|Comparar dos medicinas para un paciente.|Escribir un mensaje corto al equipo.",
      g4e: "Pasar un mensaje sin cambiarlo.|Saber cuándo va {say} y cuándo {tell}.", g4p: "Elegir entre los dos verbos.|Escribir un mensaje de otra persona.", g4u: "Pasar un mensaje en voz alta: quién, qué y cuándo.",
      g5e: "Conocer los tres finales del pasado.|Poner la lengua en su lugar para la {th}.", g5p: "Distinguir de oído palabras casi iguales.|Oír si ya pasó o si pasa siempre.", g5u: "Decir estos sonidos en frases enteras.",
      ih: "Averiguar qué entendió la paciente y qué le preocupa.", iv: "Averiguar qué le importa más a la dueña.", q: "Contestar sobre resultados y dinero, sin decir de más.", n: "Pasar al otro idioma un resultado importante.|Pasar al otro idioma el resultado de una perra.",
      r: "Dar noticias a un hijo preocupado.|Explicar un presupuesto con respeto.", tt: "Tomar un resultado por teléfono y repetirlo todo.", rv: "-|-|-"
    },
    6: {
      vp: "Conocer las frases para cuidarse en casa.|Distinguir lo normal de lo que hay que ver hoy.|Captar de oído una instrucción.|-|-", vy: "Dar instrucciones para la casa, de memoria.",
      h: "-|Seguir las instrucciones sobre la herida, el peso y las medicinas.|Averiguar cuándo hay que llamar.|-|Saber cómo comprobar que alguien entendió.",
      c: "-|Seguir los cuidados de un perro operado.|Ver cómo resuelven un problema de la vida real.|-|-",
      t: "-|Seguir el reporte del primer paciente.|Seguir el reporte de otros dos.|Unir cada dato con su paciente.|Anotar una hora de oído.",
      f: "-|Dar instrucciones que la gente pueda seguir.",
      g1e: "Ver cómo se dice «quiero que» sin «que».|Tener las formas de la persona en un solo lugar.", g1p: "Reconocer la frase correcta.|Completar un mensaje del doctor.|Escribir lo que alguien quiere que se haga.", g1u: "Armar frases enteras, pieza por pieza.|Decirlo en voz alta sin pensar en «que».",
      g2e: "Ver qué verbo va después de {if}.|Conocer otras cuatro palabras para unir frases.", g2p: "Elegir la frase que lo dice bien.|Escribir señales de alerta, de memoria.", g2u: "Explicar tres señales de alerta.",
      g3e: "Poner una instrucción antes, después o hasta.|Decir lo que no se puede olvidar.", g3p: "Elegir la palabra de tiempo correcta.|Distinguir «hasta» de «a más tardar».|Escribir instrucciones en orden.", g3u: "Escribir una hoja de instrucciones.|Dar esas instrucciones en voz alta.",
      g4e: "Aprender las cuatro líneas de un reporte.|Aprender tres preguntas para quien recibe.", g4p: "Notar qué falta en un reporte.|Escribir el reporte de un paciente.", g4u: "Dar un reporte en voz alta, parte por parte.",
      g5e: "Ver dónde va el golpe en palabras parecidas.|Oír cómo se encogen las demás sílabas.", g5p: "Distinguir de oído palabras parecidas.|Saber dónde va el golpe.", g5u: "Decir palabras médicas con el golpe en su lugar.",
      ih: "Averiguar si el paciente estará bien en su casa.", iv: "Averiguar por teléfono cómo sigue una gata operada.", q: "Contestar las últimas preguntas antes del alta.", n: "Pasar al otro idioma las instrucciones de un alta.|Pasar al otro idioma los cuidados de una perra.",
      r: "Explicar pastillas nuevas y comprobar que se entendió.|Dar el alta a un gatito que vive con niños.", tt: "Entregar a una paciente y contestar preguntas.", rv: "-|-|-"
    },
    7: {
      vp: "Conocer las órdenes cortas.|Entender qué pasa en cada emergencia.|Captar de oído qué ocurrió.|-|-", vy: "Decir lo urgente, corto y claro.",
      h: "-|Seguir a un testigo que cuenta un accidente.|Seguir al equipo cuando examina y da órdenes.|-|Poner una historia en el orden en que pasó.",
      c: "-|Seguir preguntas rápidas a una dueña asustada.|Averiguar el plan y cómo calman a la familia.|-|-",
      t: "-|Seguir los primeros minutos de un código.|Fijarse en cómo cada orden se repite.|Repetir una orden para que todos sepan que se hace.",
      f: "-|Saber qué decir al 911 y a quien espera noticias.",
      g1e: "Separar lo que estaba pasando de lo que pasó de pronto.|Tener las formas de los dos pasados en un solo lugar.", g1p: "Reconocer la frase correcta.|Completar la historia de un accidente.|Escribir los dos pasados en una frase.", g1u: "Contar un accidente de principio a fin.",
      g2e: "Aprender los nueve pasados más comunes.|Aprender siete más.", g2p: "Unir cada verbo con su pasado.|Completar el relato de una vecina.|Escribir qué pasó, de memoria.", g2u: "Contar qué pasó sin detenerse.",
      g3e: "Saber qué palabra usar y dónde ponerla.|Separar los dos «hace» del español.", g3p: "Elegir la frase correcta.|Escribir hace cuánto pasó.", g3u: "Preguntar rápido a un testigo.",
      g4e: "Aprender las tres partes: orden, eco y listo.|Decir lo que ve y lo que necesita.", g4p: "Convertir una orden en su eco.|Elegir qué decir cuando algo no está bien.", g4u: "Repetir una orden enseguida, en voz alta.",
      g5e: "Saber dónde van los dientes y la lengua.", g5p: "Distinguir de oído palabras casi iguales.|Captar la palabra dentro de una frase.", g5u: "Decir estos sonidos en frases enteras.",
      ih: "Averiguar lo importante de un accidente en cinco preguntas.", iv: "Averiguar por teléfono qué comió un perro.", q: "Contestar a gente asustada con la verdad y con calma.", n: "Pasar al otro idioma una emergencia, sin demora.|Pasar al otro idioma una consulta por unas pastillas.",
      r: "Actuar cuando alguien se desmaya.|Recibir a un perro atropellado y a quien lo trajo.", tt: "Trabajar en un código: repetir, avisar y pedir.", rv: "-|-|-"
    },
    8: {
      vp: "Conocer frases para acompañar a alguien.|Saber qué ayuda y qué no ayuda.|Entender una noticia difícil de oído.|-|-", vy: "Decir lo más importante con suavidad, de memoria.",
      h: "-|Fijarse en cómo el doctor prepara la noticia y luego la da.|Seguir cómo la acompañan a despedirse.|Reconocer qué palabras ayudaron.|-",
      c: "-|Seguir una charla honesta sobre un perro muy enfermo.|Seguir cómo se prepara la despedida.|-|Entender por qué esas palabras alivian.",
      t: "-|Notar cómo una compañera ve que Luis no está bien.|Oír qué le ofrece y por qué ayuda.|Entender lo que hay detrás de sus palabras.",
      f: "-|Preguntar antes de rezar, tocar o abrazar.",
      g1e: "Saber para qué sirve cada palabra.|Oír lo mismo dicho duro y dicho suave.", g1p: "Oír cuál frase es más suave.|Reconocer la frase correcta.|Completar una conversación delicada.|Escribir frases suaves, de memoria.", g1u: "Ofrecer y proponer en voz baja.",
      g2e: "Ver qué pasa con la pregunta dentro de otra frase.|Usar {if} cuando la respuesta es sí o no.", g2p: "Reconocer el orden correcto.|Ordenar una pregunta por partes.|Convertir una pregunta directa en una con tacto.", g2u: "Hacer una pregunta delicada en voz alta.",
      g3e: "Aprender cuatro pasos para una persona enojada.|Reconocer algo que no se hizo bien.", g3p: "Elegir qué decir primero y qué después.|Escribir una disculpa clara.", g3u: "Contestar con calma a una queja.",
      g4e: "Aprender frases para tres conversaciones difíciles.", g4p: "Elegir qué decirle a un compañero.|Escribir un mensaje a una compañera triste.", g4u: "Apoyar, decir que no y corregir, en voz alta.",
      g5e: "Juntar las palabras para sonar cercano.|Saber cuándo sube y cuándo baja la voz.", g5p: "Oír diferencias muy pequeñas.|Distinguir {can} de {can't} de oído.", g5u: "Decir frases de consuelo con calidez.",
      ih: "Averiguar con tacto qué sabe y qué necesita una hija.", iv: "Ayudar a una dueña a pensar en los días de su gato.", q: "Contestar preguntas sin respuesta fácil, sin prisa.", n: "Pasar al otro idioma una noticia difícil, tal como es.|Pasar al otro idioma una despedida.",
      r: "Acompañar a un hijo enojado y con miedo.|Llamar a un dueño que perdió a su perro.", tt: "Acompañar a una compañera después de un día terrible.", rv: "-|-|-"
    }
  };
  const PART = { vp: "vocabulary/practice", vy: "vocabulary/yourturn", h: "story/hospital", c: "story/clinic", t: "story/team", f: "story/further", ih: "together/interview-human", iv: "together/interview-vet", q: "together/theyask", n: "together/interpret", r: "together/roleplay", tt: "together/team-talk", rv: "together/review" };
  const partOf = k => PART[k] || k.replace(/^g(\d)([epu])$/, (_, n, t) => "grammar/" + n + "-" + { e: "explanation", p: "practice", u: "use" }[t]);

  // ---------- Put it in ----------
  // A step remembers its place in the lesson file (nth, set in content/kit.js), so a goal stays with its screen when one side is left out.
  const problems = [], all = {}, chapters = root.CHAPTERS || [];
  const unitsIn = ch => ch.sections.flatMap(s => s.groups.flatMap(g => g.units.map(u => ({ s, g, u }))));
  chapters.forEach(ch => {
    const n = Number(ch.lessonId.replace(/\D/g, "")), L = root.LESSONS.find(x => x.id === ch.lessonId), story = L.sections.story.episode.lines, units = unitsIn(ch), gr = ch.sections.find(s => s.id === "grammar");
    ch.rules = gr.groups.map(g => {
      const id = n + "." + g.number, d = RULES[id]; if (!d) { problems.push("no rule " + id); return null; }
      return all[id] = { id, n: g.number, lesson: n, lessonId: ch.lessonId, title: g.title, short: d.s, when: d.w, how: d.h, ex: d.x.map(e => { const c = e.split(" = "); return { am: c[0], en: c[1] }; }), watch: d.o || null, builds: d.b || [] };
    }).filter(Boolean);
    ch.ruleOf = id => all[id] || null;
    ch.review = Object.keys(REVIEW[n] || {}).filter(id => all[id]);
    // Goals
    units.forEach(x => x.u.steps.forEach(y => { if (STANDARD[y.title]) y.aim = STANDARD[y.title]; }));
    Object.keys(GOALS[n] || {}).forEach(k => {
      const at = partOf(k), x = units.find(y => y.s.id + "/" + y.u.id === at), list = GOALS[n][k].split("|"); if (!x) return; // a part of the other side
      if (x.u.of !== list.length) { problems.push("goals " + n + " " + k + ": " + list.length + " for " + x.u.of + " screens"); return; }
      x.u.steps.forEach(y => { const t = list[y.nth - 1]; if (t && t !== "-") y.aim = t; });
    });
    units.forEach(x => x.u.steps.forEach(y => { if (y.kind !== "deck" && !y.aim) problems.push("no goal " + n + " " + x.s.id + "/" + x.u.id + " " + y.nth + " " + y.title); }));
    // The grammar of the conversations, in lines the learner has just heard (only those of the chosen side)
    const st = ch.sections.find(s => s.id === "story"), heard = new Set(), used = new Set(); st.groups.forEach(g => g.units.forEach(u => u.steps.forEach(y => { if (y.kind === "scene") for (let i = y.from; i <= y.to; i++) heard.add(i); })));
    const linesFor = (words, most) => { const hit = (words || "").split("|").filter(Boolean).map(t => { const i = story.findIndex(l => l.am.includes(t)); if (i < 0) problems.push("lesson " + n + ": no line has \"" + t + "\""); return i; }).filter(i => heard.has(i) && !used.has(i)).slice(0, most); hit.forEach(i => used.add(i)); return hit.map(i => ({ am: story[i].am, en: story[i].en, who: story[i].speaker })); };
    const uses = ch.rules.map(r => ({ id: r.id, ex: linesFor(LINES[r.id], 2) })).filter(x => x.ex.length), back = ch.review.map(id => ({ id, ex: linesFor(REVIEW[n][id], 1) })).filter(x => x.ex.length);
    if (uses.length) st.groups[st.groups.length - 1].units.push({ id: "grammar-here", title: "La gramática de estas conversaciones", what: "Vea qué es nuevo y qué ya conoce, en líneas que acaba de oír.", of: 1, steps: [{ kind: "overview", id: "c" + n + "-story-grammar", nth: 1, title: "La gramática de estas conversaciones", min: 2, uses, back, aim: "Fijarse en la gramática nueva antes de estudiarla. Todavía no hay que aprenderla." }] });
  });
  root.Overviews = { all, problems };
})(typeof window === "undefined" ? globalThis : window);
