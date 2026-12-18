(function () {
  var FIGURAS = [
    { id: "metafora", nombre: "Metáfora" },
    { id: "comparacion", nombre: "Comparación o símil" },
    { id: "sinestesia", nombre: "Sinestesia" },
    { id: "metonimia", nombre: "Metonimia" },
    { id: "antitesis", nombre: "Antítesis" },
    { id: "personificacion", nombre: "Personificación" },
    { id: "hiperbole", nombre: "Hipérbole" },
    { id: "ironia", nombre: "Ironía" },
    { id: "anafora", nombre: "Anáfora" },
    { id: "paralelismo", nombre: "Paralelismo" },
    { id: "aliteracion", nombre: "Aliteración" },
    { id: "hiperbaton", nombre: "Hipérbaton" }
  ];

  var NOMBRE_POR_ID = {};
  FIGURAS.forEach(function (f) {
    NOMBRE_POR_ID[f.id] = f.nombre;
  });

  // 10 textos por figura (120) + 20 textos combinados (2 figuras) = 140 textos
  var BANCO_EJERCICIOS = [
    // --- METÁFORA (10) ---
    { texto: "Las [[0|perlas de tu boca]] iluminaban toda la estancia.", figuras: ["metafora"], explicaciones: ["Se identifica los dientes con «perlas» por su color blanco y brillo, sin nexo comparativo."] },
    { texto: "El [[0|oro de sus cabellos]] brillaba bajo el sol de la tarde.", figuras: ["metafora"], explicaciones: ["«Oro» sustituye directamente al cabello rubio."] },
    { texto: "Nuestras vidas son [[0|los ríos que van a dar en la mar]], que es el morir.", figuras: ["metafora"], explicaciones: ["Identifica la vida con un río y la muerte con el mar (Jorge Manrique)."] },
    { texto: "Un [[0|manto blanco]] cubrió los tejados del pueblo durante la madrugada.", figuras: ["metafora"], explicaciones: ["«Manto blanco» se refiere metafóricamente a la nieve."] },
    { texto: "En el cielo nocturno, [[0|la lámpara de plata]] guiaba a los viajeros.", figuras: ["metafora"], explicaciones: ["«La lámpara de plata» designa a la luna."] },
    { texto: "El [[0|invierno de su vida]] llegó sin que apenas se diera cuenta.", figuras: ["metafora"], explicaciones: ["«Invierno» equivale metafóricamente a la vejez."] },
    { texto: "Aquel examen fue [[0|un muro infranqueable]] para muchos estudiantes.", figuras: ["metafora"], explicaciones: ["Identifica la dificultad del examen con un muro."] },
    { texto: "Sus palabras fueron [[0|dardos envenenados]] que hirieron el orgullo de todos.", figuras: ["metafora"], explicaciones: ["Compara e identifica las palabras hirientes con dardos."] },
    { texto: "La [[0|primavera de la juventud]] se disfruta con intensidad.", figuras: ["metafora"], explicaciones: ["Identifica la juventud con la primavera."] },
    { texto: "El [[0|fuego de su mirada]] delataba la pasión que sentía.", figuras: ["metafora"], explicaciones: ["«Fuego» representa la intensidad o pasión de la mirada."] },

    // --- COMPARACIÓN O SÍMIL (10) ---
    { texto: "Sus ojos brillaban [[0|como dos luceros]] en mitad de la noche.", figuras: ["comparacion"], explicaciones: ["Relaciona los ojos con dos luceros mediante el nexo «como»."] },
    { texto: "Corría [[0|veloz cual gacela]] por el sendero del bosque.", figuras: ["comparacion"], explicaciones: ["Usa el nexo comparativo «cual» para unir la carrera con la gacela."] },
    { texto: "La nieve caía [[0|como plumas blancas]] sobre el jardín.", figuras: ["comparacion"], explicaciones: ["Compara los copos de nieve con plumas usando «como»."] },
    { texto: "Aquel hombre era [[0|fuerte como un roble]] a pesar de los años.", figuras: ["comparacion"], explicaciones: ["Establece una comparación explícita con «como»."] },
    { texto: "El silencio de la casa [[0|parecía una losa]] sobre nuestros hombros.", figuras: ["comparacion"], explicaciones: ["Utiliza el verbo comparativo «parecía»."] },
    { texto: "Su risa sonaba [[0|igual que un cascabel]] de cristal.", figuras: ["comparacion"], explicaciones: ["Compara la risa con un cascabel mediante «igual que»."] },
    { texto: "Las nubes avanzaban [[0|semejantes a barcos]] en un mar azul.", figuras: ["comparacion"], explicaciones: ["Emplea el nexo «semejantes a» para comparar las nubes con barcos."] },
    { texto: "Estaba tan quieto [[0|como una estatua]] de mármol.", figuras: ["comparacion"], explicaciones: ["Compara la quietud con una estatua usando «como»."] },
    { texto: "Sus manos estaban [[0|frías cual hielo]] de invierno.", figuras: ["comparacion"], explicaciones: ["Usa «cual» para comparar el frío de las manos con el hielo."] },
    { texto: "El tiempo se escapaba [[0|como agua entre los dedos]].", figuras: ["comparacion"], explicaciones: ["Compara el paso del tiempo con el agua mediante «como»."] },

    // --- SINESTESIA (10) ---
    { texto: "Nos envolvió [[0|un silencio dulce]] tras terminar el concierto.", figuras: ["sinestesia"], explicaciones: ["Une el oído («silencio») con el gusto («dulce»)."] },
    { texto: "Pintó el cuadro con [[0|colores cálidos]] y trazos suaves.", figuras: ["sinestesia"], explicaciones: ["Mezcla la vista («colores») con el tacto/temperatura («cálidos»)."] },
    { texto: "Tenía [[0|una voz áspera]] que resonaba en toda la sala.", figuras: ["sinestesia"], explicaciones: ["Asocia el oído («voz») con el tacto («áspera»)."] },
    { texto: "Escuchamos [[0|una melodía amarga]] que nos dejó pensativos.", figuras: ["sinestesia"], explicaciones: ["Combina el oído («melodía») con el gusto («amarga»)."] },
    { texto: "El perfume dejaba [[0|un aroma brillante]] en el pasillo.", figuras: ["sinestesia"], explicaciones: ["Une el olfato («aroma») con la vista («brillante»)."] },
    { texto: "Su [[0|mirada helada]] nos impidió acercarnos.", figuras: ["sinestesia"], explicaciones: ["Asocia la vista («mirada») con la sensación térmica («helada»)."] },
    { texto: "Aquel [[0|grito rojo]] rompió la calma de la mañana.", figuras: ["sinestesia"], explicaciones: ["Mezcla el sentido del oído («grito») con el de la vista («rojo»)."] },
    { texto: "Recordaba [[0|el sabor azul]] de los veranos junto al mar.", figuras: ["sinestesia"], explicaciones: ["Une el gusto («sabor») con la vista («azul»)."] },
    { texto: "Pronunció [[0|palabras suaves como terciopelo]] y llenas de calma.", figuras: ["sinestesia"], explicaciones: ["Asocia el habla/oído («palabras») con el tacto («suaves»)."] },
    { texto: "La habitación olía a [[0|tristeza gris]] después de la despedida.", figuras: ["sinestesia"], explicaciones: ["Combina el olfato («olía»), un sentimiento («tristeza») y un color («gris»)."] },

    // --- METONIMIA (10) ---
    { texto: "Después del partido, me bebí [[0|dos botellas de agua]] enteras.", figuras: ["metonimia"], explicaciones: ["Se nombra el continente («botellas») en lugar del contenido (el agua)."] },
    { texto: "En clase de literatura [[0|leímos a Cervantes]] durante todo el trimestre.", figuras: ["metonimia"], explicaciones: ["Se cita al autor («Cervantes») por su obra."] },
    { texto: "Pidió [[0|un Rioja]] para acompañar la cena de celebración.", figuras: ["metonimia"], explicaciones: ["Se designa el producto por su lugar de origen."] },
    { texto: "Es [[0|el mejor violín]] de toda la orquesta sinfónica.", figuras: ["metonimia"], explicaciones: ["Se nombra el instrumento («violín») en lugar del músico que lo toca."] },
    { texto: "El museo adquirió [[0|un Picasso]] de su época azul.", figuras: ["metonimia"], explicaciones: ["El nombre del pintor sustituye a una de sus obras."] },
    { texto: "Toda [[0|la ciudad salió a la calle]] para recibir al equipo.", figuras: ["metonimia"], explicaciones: ["Se nombra el lugar («la ciudad») en lugar de sus habitantes."] },
    { texto: "Juró [[0|lealtad a la corona]] ante los representantes del reino.", figuras: ["metonimia"], explicaciones: ["«La corona» representa simbólicamente al rey o a la monarquía."] },
    { texto: "Se comió [[0|tres platos]] sin apenas respirar.", figuras: ["metonimia"], explicaciones: ["El recipiente («platos») designa la comida que contiene."] },
    { texto: "Necesitamos [[0|nuevas cabezas]] para resolver este problema técnico.", figuras: ["metonimia"], explicaciones: ["Se toma la parte («cabezas») por la persona inteligente o pensadora."] },
    { texto: "Hay que [[0|respetar las canas]] de quienes han vivido más que nosotros.", figuras: ["metonimia"], explicaciones: ["«Las canas» designan por proximidad a la vejez o a las personas mayores."] },

    // --- ANTÍTESIS (10) ---
    { texto: "Es [[0|tan corto el amor, y es tan largo el olvido]].", figuras: ["antitesis"], explicaciones: ["Contrapone términos opuestos: «corto» frente a «largo» y «amor» frente a «olvido»."] },
    { texto: "Cuando quiero [[0|llorar]], no lloro; y a veces [[0|lloro sin querer]].", figuras: ["antitesis"], explicaciones: ["Opone el querer y el no querer, el llanto voluntario y el involuntario (Rubén Darío)."] },
    { texto: "[[0|Unos ríen]] en la plaza mientras [[0|otros lloran]] en silencio.", figuras: ["antitesis"], explicaciones: ["Contrapone acciones opuestas: reír y llorar."] },
    { texto: "La [[0|luz de la verdad]] disipó las [[0|sombras de la mentira]].", figuras: ["antitesis"], explicaciones: ["Enfrenta «luz/verdad» con «sombras/mentira»."] },
    { texto: "En aquella casa convivían la [[0|riqueza más ostentosa]] y la [[0|pobreza más extrema]].", figuras: ["antitesis"], explicaciones: ["Contrapone «riqueza» y «pobreza»."] },
    { texto: "[[0|Me esfuerzo por olvidarte]] y sin querer [[0|te recuerdo]] más.", figuras: ["antitesis"], explicaciones: ["Opone las ideas contrarias de olvidar y recordar."] },
    { texto: "Era [[0|grande en sus sueños]], pero [[0|pequeño en sus actos]].", figuras: ["antitesis"], explicaciones: ["Contrapone «grande» frente a «pequeño»."] },
    { texto: "[[0|Ayer naciste]] y [[0|morirás mañana]], breve flor del campo.", figuras: ["antitesis"], explicaciones: ["Opone «ayer/naciste» con «mañana/morirás» (Góngora)."] },
    { texto: "Prefiero una [[0|dura verdad]] antes que una [[0|dulce mentira]].", figuras: ["antitesis"], explicaciones: ["Contrapone «dura verdad» y «dulce mentira»."] },
    { texto: "[[0|Entraba el frío]] por la ventana mientras [[0|ardía el fuego]] en la chimenea.", figuras: ["antitesis"], explicaciones: ["Opone «frío» y «ardía el fuego»."] },

    // --- PERSONIFICACIÓN (10) ---
    { texto: "[[0|El viento susurraba]] secretos antiguos entre las hojas del bosque.", figuras: ["personificacion"], explicaciones: ["Atribuye al viento la acción humana de susurrar."] },
    { texto: "[[0|La luna nos miraba]] desde lo alto mientras caminábamos.", figuras: ["personificacion"], explicaciones: ["Concede a la luna la capacidad humana de mirar."] },
    { texto: "[[0|Las estrellas tiritaban]] de frío en la madrugada de enero.", figuras: ["personificacion"], explicaciones: ["Atribuye a las estrellas una reacción propia de seres vivos."] },
    { texto: "[[0|El reloj gritaba]] cada segundo que faltaba para el examen.", figuras: ["personificacion"], explicaciones: ["El reloj realiza una acción humana: gritar."] },
    { texto: "[[0|La ciudad despertó]] despacio bajo la lluvia de otoño.", figuras: ["personificacion"], explicaciones: ["Atribuye a la ciudad el acto humano de despertar."] },
    { texto: "[[0|Los árboles bailaban]] alegres al compás de la brisa.", figuras: ["personificacion"], explicaciones: ["Los árboles bailan y están alegres como personas."] },
    { texto: "[[0|El río cantaba]] una canción tranquila al bajar por la montaña.", figuras: ["personificacion"], explicaciones: ["Atribuye al río la acción humana de cantar."] },
    { texto: "[[0|La noche abrazó]] al pueblo con su manto oscuro.", figuras: ["personificacion"], explicaciones: ["La noche realiza el gesto humano de abrazar."] },
    { texto: "[[0|Las flores sonrieron]] en cuanto salieron los primeros rayos de sol.", figuras: ["personificacion"], explicaciones: ["Concede a las flores la capacidad de sonreír."] },
    { texto: "[[0|El silencio se sentó]] en la silla vacía del comedor.", figuras: ["personificacion"], explicaciones: ["Personifica una idea abstracta («el silencio») haciéndola sentarse."] },

    // --- HIPÉRBOLE (10) ---
    { texto: "[[0|Te he llamado un millón de veces]] esta tarde y no contestabas.", figuras: ["hiperbole"], explicaciones: ["Exagera de forma desmesurada el número de llamadas."] },
    { texto: "[[0|Lloré un río de lágrimas]] al ver el final de la película.", figuras: ["hiperbole"], explicaciones: ["Exagera la cantidad de lágrimas comparándola con un río."] },
    { texto: "Tengo tanta hambre que [[0|me comería un elefante entero]].", figuras: ["hiperbole"], explicaciones: ["Exageración evidente para expresar mucha hambre."] },
    { texto: "Aquel equipaje [[0|pesaba una tonelada]] al subir las escaleras.", figuras: ["hiperbole"], explicaciones: ["Exagera el peso real de la maleta."] },
    { texto: "[[0|Érase un hombre a una nariz pegado]], érase una nariz superlativa.", figuras: ["hiperbole"], explicaciones: ["Famosa exageración de Quevedo sobre el tamaño de una nariz."] },
    { texto: "Hace tanto calor que [[0|se podría freír un huevo en el asfalto]].", figuras: ["hiperbole"], explicaciones: ["Exagera la temperatura para enfatizar el calor."] },
    { texto: "[[0|No hay extensión más grande que mi herida]], lloro mi desventura.", figuras: ["hiperbole"], explicaciones: ["Exagera el dolor comparándolo con la mayor extensión posible (Miguel Hernández)."] },
    { texto: "Tardaste [[0|una eternidad]] en abrir la puerta.", figuras: ["hiperbole"], explicaciones: ["Exagera el tiempo de espera llamándolo «una eternidad»."] },
    { texto: "Su sonrisa [[0|iluminaba todo el planeta]] cuando recibió la noticia.", figuras: ["hiperbole"], explicaciones: ["Exageración desmedida del alcance de su alegría."] },
    { texto: "[[0|Me muero de risa]] cada vez que cuentas esa anécdota.", figuras: ["hiperbole"], explicaciones: ["Exagera el efecto de la risa de manera coloquial."] },

    // --- IRONÍA (10) ---
    { texto: "Llegas con cuarenta minutos de retraso: [[0|¡qué puntualidad tan admirable!]]", figuras: ["ironia"], explicaciones: ["Se dice exactamente lo contrario de lo que se piensa para criticar la tardanza."] },
    { texto: "Suspendió cinco asignaturas y exclamó: [[0|«¡Qué trimestre tan brillante he hecho!»]]", figuras: ["ironia"], explicaciones: ["Califica de «brillante» un resultado claramente malo."] },
    { texto: "Con este diluvio universal, [[0|hace un día estupendo para ir de pícnic]].", figuras: ["ironia"], explicaciones: ["Se afirma lo opuesto a la realidad evidente del mal tiempo."] },
    { texto: "No estudió ni una página; [[0|seguro que saca matrícula de honor]].", figuras: ["ironia"], explicaciones: ["Expresa en tono burlón lo contrario de lo esperado."] },
    { texto: "Me encanta que pongas la música a todo volumen a las tres de la mañana; [[0|eres el vecino ideal]].", figuras: ["ironia"], explicaciones: ["Se elogia irónicamente una conducta molesta."] },
    { texto: "Se tropezó tres veces seguidas en la entrada: [[0|«¡Menuda elegancia la mía!»]]", figuras: ["ironia"], explicaciones: ["Llama «elegancia» a una clara torpeza."] },
    { texto: "[[0|¡Qué barato sale]] cenar aquí! —dijo al ver una cuenta de doscientos euros.", figuras: ["ironia"], explicaciones: ["Se dice «barato» cuando en realidad es muy caro."] },
    { texto: "Había olvidado las llaves dentro de casa por tercera vez: [[0|«Hoy estoy sembrado»]].", figuras: ["ironia"], explicaciones: ["Usa una expresión positiva de forma irónica ante un descuido."] },
    { texto: "Trabajó diez minutos y se acostó en el sofá: [[0|«No te vayas a agotar»]].", figuras: ["ironia"], explicaciones: ["Da a entender lo contrario: que apenas ha trabajado."] },
    { texto: "Con esa letra tan clara, [[0|ni un farmacéutico lograría descifrarla... ¡qué caligrafía!]]", figuras: ["ironia"], explicaciones: ["Alaba irónicamente una letra ilegible."] },

    // --- ANÁFORA (10) ---
    { texto: "[[0|Temprano]] levantó la muerte el vuelo, / [[0|temprano]] madrugó la madrugada, / [[0|temprano]] estás rodando por el suelo.", figuras: ["anafora"], explicaciones: ["Repite la palabra «temprano» al inicio de cada verso."] },
    { texto: "[[0|Mientras]] las ondas de la luz al beso / palpiten encendidas; / [[0|mientras]] el sol las desgarradas nubes / de fuego y oro vista...", figuras: ["anafora"], explicaciones: ["Repite «mientras» al comienzo de los versos (Bécquer)."] },
    { texto: "[[0|Aquí]] todo se sabe, / [[0|aquí]] no hay secretos, / [[0|aquí]] cada paso deja huella.", figuras: ["anafora"], explicaciones: ["Reitera «aquí» al principio de cada enunciado."] },
    { texto: "[[0|Por ti]] el silencio de la selva umbrosa, / [[0|por ti]] la esquividad y apartamiento.", figuras: ["anafora"], explicaciones: ["Repite «por ti» al inicio de ambos versos (Garcilaso de la Vega)."] },
    { texto: "[[0|Dale]] al aspa, molino, / [[0|dale]] al agua, torrente, / [[0|dale]] al viento, campana.", figuras: ["anafora"], explicaciones: ["Comienza cada verso con la palabra «dale»."] },
    { texto: "[[0|No]] perdono a la muerte enamorada, / [[0|no]] perdono a la vida desatenta, / [[0|no]] perdono a la tierra ni a la nada.", figuras: ["anafora"], explicaciones: ["Repite «no perdono» al principio de los tres versos (Miguel Hernández)."] },
    { texto: "[[0|Quiero]] volver a ver el mar, / [[0|quiero]] sentir la brisa en la cara, / [[0|quiero]] olvidar las prisas.", figuras: ["anafora"], explicaciones: ["Repite «quiero» al comienzo de cada frase."] },
    { texto: "[[0|Verde]] que te quiero verde. / [[0|Verde]] viento. [[0|Verdes]] ramas.", figuras: ["anafora"], explicaciones: ["Reitera «verde/verdes» al inicio de las expresiones (Lorca)."] },
    { texto: "[[0|Con]] miedo en los ojos, / [[0|con]] frío en las manos, / [[0|con]] dudas en la voz.", figuras: ["anafora"], explicaciones: ["Repite la preposición «con» al inicio de cada verso."] },
    { texto: "[[0|Nunca]] te rindas ante el primer fallo, / [[0|nunca]] dejes de hacer preguntas.", figuras: ["anafora"], explicaciones: ["Repite «nunca» al principio de ambas oraciones."] },

    // --- PARALELISMO (10) ---
    { texto: "[[0|Tu frente serena y firme, / tu risa suave y callada]].", figuras: ["paralelismo"], explicaciones: ["Repite la misma estructura sintáctica: determinante + sustantivo + adjetivo + y + adjetivo."] },
    { texto: "[[0|Los suspiros son aire y van al aire. / Las lágrimas son agua y van al mar]].", figuras: ["paralelismo"], explicaciones: ["Reproduce exactamente la misma construcción gramatical en ambos versos (Bécquer)."] },
    { texto: "[[0|En el mar hay una torre, / en la torre una ventana, / en la ventana una niña]].", figuras: ["paralelismo"], explicaciones: ["Repite el esquema sintáctico de complemento de lugar + sujeto."] },
    { texto: "[[0|Que los gritos de angustia del hombre los ahogan con cuentos, / que el llanto del hombre lo taponan con cuentos]].", figuras: ["paralelismo"], explicaciones: ["Mantiene una estructura sintáctica paralela en los dos versos (León Felipe)."] },
    { texto: "[[0|A ella, como hija de reyes, la entierran en el altar; / a él, como hijo de condes, unos pasos más atrás]].", figuras: ["paralelismo"], explicaciones: ["Repite el mismo esquema sintáctico en las dos cláusulas."] },
    { texto: "[[0|Cuando el sol se oculta tras los montes, / cuando el viento calla entre los pinos]].", figuras: ["paralelismo"], explicaciones: ["Ambos versos siguen el patrón: cuando + sujeto + verbo + complemento de lugar."] },
    { texto: "[[0|Unos nacen con estrella, / otros nacen estrellados]].", figuras: ["paralelismo"], explicaciones: ["Repite la estructura: pronombre + verbo «nacen» + complemento."] },
    { texto: "[[0|La mañana trae luz nueva, / la tarde trae calma honda, / la noche trae sueño largo]].", figuras: ["paralelismo"], explicaciones: ["Tres oraciones con idéntico orden: sujeto + verbo «trae» + sustantivo + adjetivo."] },
    { texto: "[[0|Caminante, no hay camino; / viajero, no hay posada]].", figuras: ["paralelismo"], explicaciones: ["Repite la estructura: vocativo + «no hay» + sustantivo."] },
    { texto: "[[0|Subía la niebla por el valle, / bajaba la lluvia por la sierra]].", figuras: ["paralelismo"], explicaciones: ["Repite el esquema: verbo + sujeto + complemento de lugar."] },

    // --- ALITERACIÓN (10) ---
    { texto: "En el silencio [[0|solo se escuchaba / un susurro de abejas que sonaba]].", figuras: ["aliteracion"], explicaciones: ["La repetición del sonido /s/ imita el zumbido de las abejas (Garcilaso)."] },
    { texto: "[[0|El ruido con que rueda la ronca tempestad]].", figuras: ["aliteracion"], explicaciones: ["La repetición de la «r» fuerte evoca el estruendo del trueno (Zorrilla)."] },
    { texto: "[[0|Mi mamá me mima]] mucho cada mañana.", figuras: ["aliteracion"], explicaciones: ["Repetición marcada del sonido consonántico /m/."] },
    { texto: "[[0|Bajo el ala aleve del leve abanico]].", figuras: ["aliteracion"], explicaciones: ["Repetición de los sonidos /l/ y /b-v/ que produce suavidad (Rubén Darío)."] },
    { texto: "[[0|Tres tristes tigres tragaban trigo]] en un trigal.", figuras: ["aliteracion"], explicaciones: ["Repetición insistente del grupo consonántico «tr»."] },
    { texto: "[[0|Infame turba de nocturnas aves]].", figuras: ["aliteracion"], explicaciones: ["Abundancia de vocales oscuras (/u/, /o/) y consonantes oclusivas (Góngora)."] },
    { texto: "[[0|Clara y cristalina corre la corriente]] por el cauce.", figuras: ["aliteracion"], explicaciones: ["Repetición de los sonidos /k/ y /r/ que sugiere el fluir del agua."] },
    { texto: "[[0|Ya se oyen los claros clarines]] anunciando la marcha.", figuras: ["aliteracion"], explicaciones: ["Repite el grupo «cl» para imitar el sonido metálico del clarín (Rubén Darío)."] },
    { texto: "[[0|Suave silbo de seda]] sobre la arena seca.", figuras: ["aliteracion"], explicaciones: ["La reiteración de /s/ transmite suavidad y silencio."] },
    { texto: "[[0|Un no sé qué que quedan balbuciendo]].", figuras: ["aliteracion"], explicaciones: ["La repetición de /k/ y /b/ imita el balbuceo (San Juan de la Cruz)."] },

    // --- HIPÉRBATON (10) ---
    { texto: "[[0|Del salón en el ángulo oscuro]], de su dueño tal vez olvidada...", figuras: ["hiperbaton"], explicaciones: ["Altera el orden lógico («En el ángulo oscuro del salón») (Bécquer)."] },
    { texto: "[[0|Volverán las oscuras golondrinas]] en tu balcón sus nidos a colgar.", figuras: ["hiperbaton"], explicaciones: ["Invierte el orden habitual («Las oscuras golondrinas volverán a colgar sus nidos en tu balcón»)."] },
    { texto: "[[0|De verdes sauces hay una espesura]] junto al río.", figuras: ["hiperbaton"], explicaciones: ["Anteponiendo «de verdes sauces» rompe el orden normal («Hay una espesura de verdes sauces») (Garcilaso)."] },
    { texto: "[[0|A Dios rogando]] y con el mazo dando.", figuras: ["hiperbaton"], explicaciones: ["Coloca el complemento antes del gerundio («Rogando a Dios»)."] },
    { texto: "[[0|Miedo me da]] pensar en lo que puede ocurrir mañana.", figuras: ["hiperbaton"], explicaciones: ["Anteponiendo «miedo» altera el orden sujeto-verbo-complemento («Me da miedo»)."] },
    { texto: "[[0|Inés, tus bellos, ya me matan, ojos]].", figuras: ["hiperbaton"], explicaciones: ["Separa el adjetivo «bellos» del sustantivo «ojos» intercalando el verbo (Lope de Vega)."] },
    { texto: "[[0|Pasos de un peregrino son errante]] cuantos me dictó versos dulce Musa.", figuras: ["hiperbaton"], explicaciones: ["Desordena completamente los elementos de la oración (Góngora)."] },
    { texto: "[[0|En una de fregar cayó caldera]] el descuidado sirviente.", figuras: ["hiperbaton"], explicaciones: ["Separa el determinante «una» de su sustantivo «caldera» (Lope de Vega)."] },
    { texto: "[[0|De este, pues, formidable de la tierra bostezo]], el melancólico vacío...", figuras: ["hiperbaton"], explicaciones: ["Altera el orden natural de los complementos del nombre (Góngora)."] },
    { texto: "[[0|Cerca del Tajo, en soledad amena]], de verdes sauces hay una espesura.", figuras: ["hiperbaton"], explicaciones: ["Coloca los complementos circunstanciales y del nombre al principio del verso."] },

    // --- COMBINADOS: 20 TEXTOS CON DOS FIGURAS ---
    { texto: "[[0|El viento cantaba]] una [[1|dulce melodía]] entre los pinos.", figuras: ["personificacion", "sinestesia"], explicaciones: ["Personificación: «el viento cantaba» (acción humana).", "Sinestesia: «dulce melodía» (gusto + oído)."] },
    { texto: "[[0|Sus cabellos eran oro]] y brillaban [[1|como el sol de agosto]].", figuras: ["metafora", "comparacion"], explicaciones: ["Metáfora: «sus cabellos eran oro» (identificación directa).", "Comparación: «como el sol de agosto» (usa el nexo «como»)."] },
    { texto: "[[0|Te lo he dicho un millón de veces]], pero [[1|qué buena memoria tienes]] para olvidarlo todo.", figuras: ["hiperbole", "ironia"], explicaciones: ["Hipérbole: «un millón de veces» (exageración).", "Ironía: «qué buena memoria tienes» cuando lo olvida todo."] },
    { texto: "[[0|La luna lloraba]] en silencio [[1|ríos de plata interminables]].", figuras: ["personificacion", "hiperbole"], explicaciones: ["Personificación: «la luna lloraba».", "Hipérbole: «ríos de plata interminables» (exageración del llanto)."] },
    { texto: "[[0|En el silencio solo se escuchaba]] / [[1|un susurro]] que [[1|nos miraba]] desde la sombra.", figuras: ["aliteracion", "personificacion"], explicaciones: ["Aliteración: repetición del sonido /s/ en «silencio solo se escuchaba / susurro».", "Personificación: un susurro que «nos miraba»."] },
    { texto: "[[0|Del monte en la ladera]], [[1|la primavera de la vida]] florecía.", figuras: ["hiperbaton", "metafora"], explicaciones: ["Hipérbaton: «Del monte en la ladera» (en lugar de «En la ladera del monte»).", "Metáfora: «la primavera de la vida» (la juventud)."] },
    { texto: "[[0|Mientras]] dure la [[1|luz]], / [[0|mientras]] resista la [[1|sombra]].", figuras: ["anafora", "antitesis"], explicaciones: ["Anáfora: repetición de «mientras» al inicio de cada verso.", "Antítesis: contraposición entre «luz» y «sombra»."] },
    { texto: "[[0|Tu voz amarga]] sonaba [[1|como un trueno lejano]].", figuras: ["sinestesia", "comparacion"], explicaciones: ["Sinestesia: «voz amarga» (oído + gusto).", "Comparación: «como un trueno lejano» (nexo «como»)."] },
    { texto: "[[0|El cielo ríe con alegría]], mientras [[1|la tierra llora con tristeza]].", figuras: ["paralelismo", "antitesis"], explicaciones: ["Paralelismo: misma estructura sintáctica en ambas proposiciones.", "Antítesis: opone «ríe/alegría» frente a «llora/tristeza»."] },
    { texto: "Me bebí [[0|tres tazas]] de café [[1|más negras que la noche]].", figuras: ["metonimia", "comparacion"], explicaciones: ["Metonimia: «tres tazas» (el recipiente por el contenido).", "Comparación: «más negras que la noche»."] },
    { texto: "[[0|Leímos a Machado]] durante [[1|una eternidad]] en la biblioteca.", figuras: ["metonimia", "hiperbole"], explicaciones: ["Metonimia: «a Machado» (el autor por su obra).", "Hipérbole: «una eternidad» (exageración del tiempo)."] },
    { texto: "[[0|Con]] [[1|tus ojos de fuego]], / [[0|con]] [[1|tus manos de nieve]].", figuras: ["anafora", "antitesis"], explicaciones: ["Anáfora: repetición de «con» al inicio de ambos versos.", "Antítesis: contraste entre «fuego» y «nieve»."] },
    { texto: "[[0|El reloj bostezaba]] en la pared, [[1|¡qué prisa tenía el tiempo hoy!]]", figuras: ["personificacion", "ironia"], explicaciones: ["Personificación: «el reloj bostezaba».", "Ironía: exclamar que tiene prisa cuando bosteza de aburrimiento."] },
    { texto: "[[0|Rueda rápido el río]] [[1|como una serpiente plateada]].", figuras: ["aliteracion", "comparacion"], explicaciones: ["Aliteración: repetición de la «r» en «rueda rápido el río».", "Comparación: «como una serpiente plateada»."] },
    { texto: "[[0|Por la calle oscura]] camina [[1|un frío grito azul]].", figuras: ["hiperbaton", "sinestesia"], explicaciones: ["Hipérbaton: anteposición del complemento de lugar antes del verbo y sujeto.", "Sinestesia: «frío grito azul» (tacto + oído + vista)."] },
    { texto: "[[0|Tu risa es música suave; / tu mirada es fuego vivo]].", figuras: ["paralelismo", "metafora"], explicaciones: ["Paralelismo: idéntica estructura («tu + sustantivo + es + sustantivo + adjetivo»).", "Metáfora: identifica la risa con música y la mirada con fuego."] },
    { texto: "[[0|Toda la ciudad despertó]] y [[1|aplaudió]] el regreso del héroe.", figuras: ["metonimia", "personificacion"], explicaciones: ["Metonimia: «toda la ciudad» (el lugar por sus habitantes).", "Personificación: «la ciudad despertó y aplaudió»."] },
    { texto: "[[0|Tardó mil siglos]] en abrir [[1|las puertas del corazón]].", figuras: ["hiperbole", "metafora"], explicaciones: ["Hipérbole: «tardó mil siglos» (exageración temporal).", "Metáfora: «las puertas del corazón» (los sentimientos)."] },
    { texto: "[[0|Suave suena la seda]] bajo [[1|una luz tibia y callada]].", figuras: ["aliteracion", "sinestesia"], explicaciones: ["Aliteración: repetición del sonido /s/ en «suave suena la seda».", "Sinestesia: «luz tibia y callada» (vista + tacto + oído)."] },
    { texto: "[[0|De tu boca]] [[1|las perlas]] brillan en cuanto sonríes.", figuras: ["hiperbaton", "metafora"], explicaciones: ["Hipérbaton: «De tu boca las perlas» (en lugar de «Las perlas de tu boca»).", "Metáfora: «las perlas» por los dientes."] }
  ];

  // Estado del ejercicio
  var modo = "todos"; // "todos" | "simples" | "combinados"
  var cola = [];
  var actual = null;
  var seleccionadas = [];
  var respondido = false;
  var aciertos = 0;
  var intentos = 0;

  var elModeBtns = document.querySelectorAll(".quiz-mode-btn");
  var elScore = document.getElementById("quiz-score");
  var elPromptBadge = document.getElementById("quiz-prompt-badge");
  var elTextBox = document.getElementById("quiz-text-box");
  var elOptions = document.getElementById("quiz-options");
  var elCheckBtn = document.getElementById("quiz-check-btn");
  var elNextBtn = document.getElementById("quiz-next-btn");
  var elFeedback = document.getElementById("quiz-feedback");

  if (!elTextBox || !elOptions) return;

  function barajar(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function escaparHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function textoLimpio(raw) {
    return raw.replace(/\[\[\d+\|/g, "").replace(/\]\]/g, "");
  }

  function textoResaltado(raw) {
    var safe = escaparHtml(raw);
    safe = safe.replace(/\[\[(\d+)\|/g, function (_, idx) {
      return '<mark class="hl-' + idx + '">';
    });
    safe = safe.replace(/\]\]/g, "</mark>");
    return safe;
  }

  function reconstruirCola() {
    var filtrados = BANCO_EJERCICIOS.filter(function (item) {
      if (modo === "simples") return item.figuras.length === 1;
      if (modo === "combinados") return item.figuras.length === 2;
      return true;
    });
    cola = barajar(filtrados);
  }

  function actualizarMarcador() {
    if (elScore) {
      elScore.textContent = "Aciertos: " + aciertos + " / " + intentos;
    }
  }

  function renderOpciones() {
    elOptions.innerHTML = "";
    FIGURAS.forEach(function (fig) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = fig.nombre;
      btn.dataset.id = fig.id;

      if (seleccionadas.indexOf(fig.id) !== -1) {
        btn.classList.add("is-selected");
      }

      if (respondido) {
        btn.disabled = true;
        var esCorrecta = actual.figuras.indexOf(fig.id) !== -1;
        var fueElegida = seleccionadas.indexOf(fig.id) !== -1;
        if (esCorrecta) {
          btn.classList.add("is-correct");
        } else if (fueElegida) {
          btn.classList.add("is-wrong");
        }
      } else {
        btn.addEventListener("click", function () {
          var maxSel = actual.figuras.length;
          var pos = seleccionadas.indexOf(fig.id);
          if (pos !== -1) {
            seleccionadas.splice(pos, 1);
          } else {
            if (maxSel === 1) {
              seleccionadas = [fig.id];
            } else if (seleccionadas.length < maxSel) {
              seleccionadas.push(fig.id);
            } else {
              seleccionadas.shift();
              seleccionadas.push(fig.id);
            }
          }
          renderOpciones();
          elCheckBtn.disabled = seleccionadas.length !== maxSel;
        });
      }

      elOptions.appendChild(btn);
    });
  }

  function cargarSiguiente() {
    if (cola.length === 0) {
      reconstruirCola();
    }
    actual = cola.pop();
    seleccionadas = [];
    respondido = false;

    var n = actual.figuras.length;
    elPromptBadge.textContent =
      n === 1
        ? "Identifica 1 figura retórica en este texto:"
        : "Identifica 2 figuras retóricas combinadas en este texto:";
    elTextBox.textContent = textoLimpio(actual.texto);

    elFeedback.hidden = true;
    elFeedback.className = "quiz-feedback";
    elFeedback.innerHTML = "";
    elCheckBtn.disabled = true;
    elCheckBtn.hidden = false;
    elNextBtn.textContent = "Saltar texto →";

    renderOpciones();
  }

  function comprobarRespuesta() {
    if (respondido || !actual) return;
    respondido = true;
    intentos += 1;

    var correctas = actual.figuras.filter(function (f) {
      return seleccionadas.indexOf(f) !== -1;
    }).length;
    var total = actual.figuras.length;

    elTextBox.innerHTML = textoResaltado(actual.texto);

    var cls = "is-ko";
    var titulo = "Respuesta incorrecta";
    if (correctas === total) {
      aciertos += 1;
      cls = "is-ok";
      titulo = "¡Correcto!";
    } else if (correctas > 0) {
      cls = "is-partial";
      titulo = "Casi: has acertado 1 de 2 figuras";
    }

    var legendHtml = '<ul class="quiz-legend">';
    actual.figuras.forEach(function (fid, idx) {
      legendHtml +=
        '<li><mark class="hl-' +
        idx +
        '">' +
        escaparHtml(NOMBRE_POR_ID[fid] || fid) +
        "</mark>: " +
        escaparHtml(actual.explicaciones[idx] || "") +
        "</li>";
    });
    legendHtml += "</ul>";

    elFeedback.className = "quiz-feedback " + cls;
    elFeedback.innerHTML =
      '<p class="quiz-feedback-title">' + titulo + "</p>" + legendHtml;
    elFeedback.hidden = false;

    elCheckBtn.hidden = true;
    elNextBtn.textContent = "Siguiente texto →";

    actualizarMarcador();
    renderOpciones();
  }

  elModeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      elModeBtns.forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      modo = btn.dataset.mode || "todos";
      reconstruirCola();
      cargarSiguiente();
    });
  });

  elCheckBtn.addEventListener("click", comprobarRespuesta);
  elNextBtn.addEventListener("click", cargarSiguiente);

  reconstruirCola();
  actualizarMarcador();
  cargarSiguiente();
})();
