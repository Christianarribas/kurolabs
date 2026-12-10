"use strict";
/* Diccionario común para toda la web. El texto español es la clave para que
   puedas localizar una frase sin aprender códigos ni tocar su presentación.
   WeakMap conserva los originales sin añadir datos personales al almacenamiento. */
window.idiomasKuro = (() => {
  const traducciones = {
  "Diario": {"es":"Diario","en":"Journal","eu":"Egunkaria"},
  "Cuenta atrás": {"es":"Cuenta atrás","en":"Countdown","eu":"Atzerako kontaketa"},
  "Diario del proyecto": {"es": "Diario del proyecto", "en": "Project journal", "eu": "Proiektuaren egunkaria"},
  "Demo de cuenta atrás": {"es": "Demo de cuenta atrás", "en": "Countdown demo", "eu": "Atzerako kontaketa demo"},
  "Kuro Labs | Diario del proyecto": {"es": "Kuro Labs | Diario del proyecto", "en": "Kuro Labs | Project journal", "eu": "Kuro Labs | Proiektuaren egunkaria"},
  "Kuro Labs | Demo de cuenta atrás": {"es": "Kuro Labs | Demo de cuenta atrás", "en": "Kuro Labs | Countdown demo", "eu": "Kuro Labs | Atzerako kontaketa demo"},
  "De los oni futuristas a los kamis": {"es": "De los oni futuristas a los kamis", "en": "From futuristic oni to kami", "eu": "Oni futuristetatik kamietara"},
  "El catálogo reúne 72 diseños conceptuales en cuatro colecciones: oni futuristas, oni tradicionales, yokai y kamis.": {"es": "El catálogo reúne 72 diseños conceptuales en cuatro colecciones: oni futuristas, oni tradicionales, yokai y kamis.", "en": "The catalogue brings together 72 concept designs in four collections: futuristic oni, traditional oni, yokai and kami.", "eu": "Katalogoak 72 diseinu kontzeptual biltzen ditu lau bildumatan: oni futuristak, oni tradizionalak, yokaiak eta kamiak."},
  "Las figuras son imágenes conceptuales generadas con IA. En las fichas puedes cambiar de vista y ampliar la imagen; no son modelos 3D ni archivos para imprimir.": {"es": "Las figuras son imágenes conceptuales generadas con IA. En las fichas puedes cambiar de vista y ampliar la imagen; no son modelos 3D ni archivos para imprimir.", "en": "The figures are AI-generated concept images. On each design page, you can switch views and enlarge the image. These are not 3D models or printable files.", "eu": "Figurak adimen artifizialak sortutako irudi kontzeptualak dira. Fitxetan ikuspegia aldatu eta irudia handitu dezakezu; ez dira 3D ereduak, ezta inprimatzeko fitxategiak ere."},
  "Kurolabs es un proyecto de práctica hecho con HTML, CSS y JavaScript. El catálogo permite buscar, filtrar y probar una cesta sin compra ni pago.": {"es": "Kurolabs es un proyecto de práctica hecho con HTML, CSS y JavaScript. El catálogo permite buscar, filtrar y probar una cesta sin compra ni pago.", "en": "Kurolabs is a practice project built with HTML, CSS and JavaScript. In the catalogue, you can search, filter and try a basket without buying or paying.", "eu": "Kurolabs HTML, CSS eta JavaScriptekin egindako praktika-proiektua da. Katalogoan bilatu, iragazi eta saskia probatu dezakezu, erosi edo ordaindu gabe."},
  "Kurolabs es una maqueta de tienda de figuras de inspiración japonesa. El proyecto explora dos estilos: armaduras futuristas y diseños de folclore japonés.": {"es": "Kurolabs es una maqueta de tienda de figuras de inspiración japonesa. El proyecto explora dos estilos: armaduras futuristas y diseños de folclore japonés.", "en": "Kurolabs is a mock shop for Japanese-inspired figures. The project explores two styles: futuristic armour and designs inspired by Japanese folklore.", "eu": "Kurolabs Japoniako inspirazioa duten figuren denda baten maketa da. Proiektuak bi estilo aztertzen ditu: armadura futuristak eta Japoniako folkloreko diseinuak."},
  "Puedes recorrer las colecciones por separado o explorar todos los diseños en el catálogo.": {"es": "Puedes recorrer las colecciones por separado o explorar todos los diseños en el catálogo.", "en": "You can browse the collections separately or explore all the designs in the catalogue.", "eu": "Bildumak banaka arakatu ditzakezu edo diseinu guztiak katalogoan ikusi."},
  "Pulsa el botón para probar una cuenta atrás de 30 segundos hecha con JavaScript. No anuncia un lanzamiento ni una venta.": {"es": "Pulsa el botón para probar una cuenta atrás de 30 segundos hecha con JavaScript. No anuncia un lanzamiento ni una venta.", "en": "Press the button to try a 30-second countdown built with JavaScript. It does not announce a launch or sale.", "eu": "Sakatu botoia JavaScriptekin egindako 30 segundoko atzerako kontaketa probatzeko. Ez du kaleratzerik edo salmentarik iragartzen."},
  "Iniciar demo": {"es": "Iniciar demo", "en": "Start demo", "eu": "Hasi demo"},
  "Demostración terminada. Puedes volver a iniciarla.": {"es": "Demostración terminada. Puedes volver a iniciarla.", "en": "Demo finished. You can start it again.", "eu": "Demostrazioa amaitu da. Berriro has dezakezu."},
  "Cómo se hizo Kurolabs": {"es": "Cómo se hizo Kurolabs", "en": "How Kurolabs was made", "eu": "Nola egin zen Kurolabs"},
  "Ver las colecciones": {"es": "Ver las colecciones", "en": "Browse collections", "eu": "Ikusi bildumak"},

"ARMADURA / CIBERNÉTICA / SIGILO / TRADICIONAL": {"es":"ARMADURA / CIBERNÉTICA / SIGILO / TRADICIONAL","en":"ARMOR / CYBERNETICS / STEALTH / TRADITIONAL","eu":"ARMADURA / ZIBERNETIKA / ISILPEA / TRADIZIONALA"},
  // Colección tradicional.
"ONI TRADICIONAL / 01 · DEMO": {"es": "ONI TRADICIONAL / 01 · DEMO", "en": "TRADITIONAL ONI / 01 · DEMO", "eu": "ONI TRADIZIONALA / 01 · DEMO"},
"ONI TRADICIONAL / 02 · DEMO": {"es": "ONI TRADICIONAL / 02 · DEMO", "en": "TRADITIONAL ONI / 02 · DEMO", "eu": "ONI TRADIZIONALA / 02 · DEMO"},
"ONI TRADICIONAL / 03 · DEMO": {"es": "ONI TRADICIONAL / 03 · DEMO", "en": "TRADITIONAL ONI / 03 · DEMO", "eu": "ONI TRADIZIONALA / 03 · DEMO"},
"ONI TRADICIONAL / 04 · DEMO": {"es": "ONI TRADICIONAL / 04 · DEMO", "en": "TRADITIONAL ONI / 04 · DEMO", "eu": "ONI TRADIZIONALA / 04 · DEMO"},
"ONI TRADICIONAL / 05 · DEMO": {"es": "ONI TRADICIONAL / 05 · DEMO", "en": "TRADITIONAL ONI / 05 · DEMO", "eu": "ONI TRADIZIONALA / 05 · DEMO"},
"ONI TRADICIONAL / 06 · DEMO": {"es": "ONI TRADICIONAL / 06 · DEMO", "en": "TRADITIONAL ONI / 06 · DEMO", "eu": "ONI TRADIZIONALA / 06 · DEMO"},
"ONI TRADICIONAL / 07 · DEMO": {"es": "ONI TRADICIONAL / 07 · DEMO", "en": "TRADITIONAL ONI / 07 · DEMO", "eu": "ONI TRADIZIONALA / 07 · DEMO"},
"ONI TRADICIONAL / 08 · DEMO": {"es": "ONI TRADICIONAL / 08 · DEMO", "en": "TRADITIONAL ONI / 08 · DEMO", "eu": "ONI TRADIZIONALA / 08 · DEMO"},
"ONI TRADICIONAL / 09 · DEMO": {"es": "ONI TRADICIONAL / 09 · DEMO", "en": "TRADITIONAL ONI / 09 · DEMO", "eu": "ONI TRADIZIONALA / 09 · DEMO"},
"ONI TRADICIONAL / 10 · DEMO": {"es": "ONI TRADICIONAL / 10 · DEMO", "en": "TRADITIONAL ONI / 10 · DEMO", "eu": "ONI TRADIZIONALA / 10 · DEMO"},
"ONI TRADICIONAL / 11 · DEMO": {"es": "ONI TRADICIONAL / 11 · DEMO", "en": "TRADITIONAL ONI / 11 · DEMO", "eu": "ONI TRADIZIONALA / 11 · DEMO"},
"ONI TRADICIONAL / 12 · DEMO": {"es": "ONI TRADICIONAL / 12 · DEMO", "en": "TRADITIONAL ONI / 12 · DEMO", "eu": "ONI TRADIZIONALA / 12 · DEMO"},
"ONI TRADICIONAL / 13 · DEMO": {"es": "ONI TRADICIONAL / 13 · DEMO", "en": "TRADITIONAL ONI / 13 · DEMO", "eu": "ONI TRADIZIONALA / 13 · DEMO"},
"ONI TRADICIONAL / 14 · DEMO": {"es": "ONI TRADICIONAL / 14 · DEMO", "en": "TRADITIONAL ONI / 14 · DEMO", "eu": "ONI TRADIZIONALA / 14 · DEMO"},
"ONI TRADICIONAL / 15 · DEMO": {"es": "ONI TRADICIONAL / 15 · DEMO", "en": "TRADITIONAL ONI / 15 · DEMO", "eu": "ONI TRADIZIONALA / 15 · DEMO"},
"ONI TRADICIONAL / 16 · DEMO": {"es": "ONI TRADICIONAL / 16 · DEMO", "en": "TRADITIONAL ONI / 16 · DEMO", "eu": "ONI TRADIZIONALA / 16 · DEMO"},
"ONI TRADICIONAL / 17 · DEMO": {"es": "ONI TRADICIONAL / 17 · DEMO", "en": "TRADITIONAL ONI / 17 · DEMO", "eu": "ONI TRADIZIONALA / 17 · DEMO"},
"ONI TRADICIONAL / 18 · DEMO": {"es": "ONI TRADICIONAL / 18 · DEMO", "en": "TRADITIONAL ONI / 18 · DEMO", "eu": "ONI TRADIZIONALA / 18 · DEMO"},
"Guardián del kanabō": {"es": "Guardián del kanabō", "en": "Kanabo Guardian", "eu": "Kanaboaren zaindaria"},
"Maza y faldón de piel": {"es": "Maza y faldón de piel", "en": "Club and fur loincloth", "eu": "Maza eta larruzko gona"},
"Un oni de fuerza bruta con maza al hombro, cinturón de cuerda y peana de piedra tallada.": {"es": "Un oni de fuerza bruta con maza al hombro, cinturón de cuerda y peana de piedra tallada.", "en": "A powerful oni with a club over his shoulder, a rope belt and a carved stone base.", "eu": "Oni indartsua, maza sorbaldan, soka-gerrikoa eta landutako harrizko oinarria dituena."},
"Kuro Labs - Guardián del kanabō": {"es": "Kuro Labs - Guardián del kanabō", "en": "Kuro Labs - Kanabo Guardian", "eu": "Kuro Labs - Kanaboaren zaindaria"},
"Guardar en favoritos: Guardián del kanabō": {"es": "Guardar en favoritos: Guardián del kanabō", "en": "Save to favorites: Kanabo Guardian", "eu": "Gorde gogokoetan: Kanaboaren zaindaria"},
"Ver ficha de Guardián del kanabō": {"es": "Ver ficha de Guardián del kanabō", "en": "View design: Kanabo Guardian", "eu": "Ikusi diseinua: Kanaboaren zaindaria"},
"Ampliar vistas de Guardián del kanabō": {"es": "Ampliar vistas de Guardián del kanabō", "en": "Enlarge views of Kanabo Guardian", "eu": "Handitu ikuspegiak: Kanaboaren zaindaria"},
"Guardián del kanabō ↗": {"es": "Guardián del kanabō ↗", "en": "Kanabo Guardian ↗", "eu": "Kanaboaren zaindaria ↗"},
"Rōnin del santuario": {"es": "Rōnin del santuario", "en": "Shrine Ronin", "eu": "Santutegiko ronina"},
"Katana y kimono": {"es": "Katana y kimono", "en": "Katana and kimono", "eu": "Katana eta kimonoa"},
"Un guerrero errante con kimono desgastado y katana sobre los escalones de un santuario.": {"es": "Un guerrero errante con kimono desgastado y katana sobre los escalones de un santuario.", "en": "A wandering warrior in a weathered kimono with a katana, standing on shrine steps.", "eu": "Gerlari ibiltaria, kimono higatuarekin eta katanarekin, santutegiko eskaileretan."},
"Kuro Labs - Rōnin del santuario": {"es": "Kuro Labs - Rōnin del santuario", "en": "Kuro Labs - Shrine Ronin", "eu": "Kuro Labs - Santutegiko ronina"},
"Guardar en favoritos: Rōnin del santuario": {"es": "Guardar en favoritos: Rōnin del santuario", "en": "Save to favorites: Shrine Ronin", "eu": "Gorde gogokoetan: Santutegiko ronina"},
"Ver ficha de Rōnin del santuario": {"es": "Ver ficha de Rōnin del santuario", "en": "View design: Shrine Ronin", "eu": "Ikusi diseinua: Santutegiko ronina"},
"Ampliar vistas de Rōnin del santuario": {"es": "Ampliar vistas de Rōnin del santuario", "en": "Enlarge views of Shrine Ronin", "eu": "Handitu ikuspegiak: Santutegiko ronina"},
"Rōnin del santuario ↗": {"es": "Rōnin del santuario ↗", "en": "Shrine Ronin ↗", "eu": "Santutegiko ronina ↗"},
"Monje del monte": {"es": "Monje del monte", "en": "Mountain Monk", "eu": "Mendiko monjea"},
"Bastón ceremonial y cuentas": {"es": "Bastón ceremonial y cuentas", "en": "Ceremonial staff and beads", "eu": "Makila zeremoniala eta aleak"},
"Un monje oni con túnica, cuentas de oración y bastón de anillos, en una pose serena.": {"es": "Un monje oni con túnica, cuentas de oración y bastón de anillos, en una pose serena.", "en": "An oni monk in robes with prayer beads and a ringed staff, in a calm pose.", "eu": "Oni monjea, tunikarekin, otoitz-aleekin eta eraztundun makilarekin, jarrera lasaian."},
"Kuro Labs - Monje del monte": {"es": "Kuro Labs - Monje del monte", "en": "Kuro Labs - Mountain Monk", "eu": "Kuro Labs - Mendiko monjea"},
"Guardar en favoritos: Monje del monte": {"es": "Guardar en favoritos: Monje del monte", "en": "Save to favorites: Mountain Monk", "eu": "Gorde gogokoetan: Mendiko monjea"},
"Ver ficha de Monje del monte": {"es": "Ver ficha de Monje del monte", "en": "View design: Mountain Monk", "eu": "Ikusi diseinua: Mendiko monjea"},
"Ampliar vistas de Monje del monte": {"es": "Ampliar vistas de Monje del monte", "en": "Enlarge views of Mountain Monk", "eu": "Handitu ikuspegiak: Mendiko monjea"},
"Monje del monte ↗": {"es": "Monje del monte ↗", "en": "Mountain Monk ↗", "eu": "Mendiko monjea ↗"},
"Oni del taiko": {"es": "Oni del taiko", "en": "Taiko Oni", "eu": "Taikoko onia"},
"Tambor y baquetas": {"es": "Tambor y baquetas", "en": "Drum and drumsticks", "eu": "Danborra eta makilak"},
"Un oni festivo junto a un tambor de madera, con dos baquetas y adornos de cuerda en su peana.": {"es": "Un oni festivo junto a un tambor de madera, con dos baquetas y adornos de cuerda en su peana.", "en": "A festive oni beside a wooden drum, with two drumsticks and rope ornaments on the base.", "eu": "Oni alaia egurrezko danbor baten ondoan, bi makilarekin eta oinarrian soka-apaingarriekin."},
"Kuro Labs - Oni del taiko": {"es": "Kuro Labs - Oni del taiko", "en": "Kuro Labs - Taiko Oni", "eu": "Kuro Labs - Taikoko onia"},
"Guardar en favoritos: Oni del taiko": {"es": "Guardar en favoritos: Oni del taiko", "en": "Save to favorites: Taiko Oni", "eu": "Gorde gogokoetan: Taikoko onia"},
"Ver ficha de Oni del taiko": {"es": "Ver ficha de Oni del taiko", "en": "View design: Taiko Oni", "eu": "Ikusi diseinua: Taikoko onia"},
"Ampliar vistas de Oni del taiko": {"es": "Ampliar vistas de Oni del taiko", "en": "Enlarge views of Taiko Oni", "eu": "Handitu ikuspegiak: Taikoko onia"},
"Oni del taiko ↗": {"es": "Oni del taiko ↗", "en": "Taiko Oni ↗", "eu": "Taikoko onia ↗"},
"Arquero del bambú": {"es": "Arquero del bambú", "en": "Bamboo Archer", "eu": "Banbuko arkularia"},
"Arco y carcaj": {"es": "Arco y carcaj", "en": "Bow and quiver", "eu": "Arkua eta gezitokia"},
"Un arquero oni con arco de madera, carcaj y ropas de tela sobre una peana con raíces de bambú.": {"es": "Un arquero oni con arco de madera, carcaj y ropas de tela sobre una peana con raíces de bambú.", "en": "An oni archer with a wooden bow, quiver and cloth robes on a bamboo-root base.", "eu": "Oni arkularia, egurrezko arkuarekin, gezitokiarekin eta oihalezko jantziekin, banbu-sustraidun oinarrian."},
"Kuro Labs - Arquero del bambú": {"es": "Kuro Labs - Arquero del bambú", "en": "Kuro Labs - Bamboo Archer", "eu": "Kuro Labs - Banbuko arkularia"},
"Guardar en favoritos: Arquero del bambú": {"es": "Guardar en favoritos: Arquero del bambú", "en": "Save to favorites: Bamboo Archer", "eu": "Gorde gogokoetan: Banbuko arkularia"},
"Ver ficha de Arquero del bambú": {"es": "Ver ficha de Arquero del bambú", "en": "View design: Bamboo Archer", "eu": "Ikusi diseinua: Banbuko arkularia"},
"Ampliar vistas de Arquero del bambú": {"es": "Ampliar vistas de Arquero del bambú", "en": "Enlarge views of Bamboo Archer", "eu": "Handitu ikuspegiak: Banbuko arkularia"},
"Arquero del bambú ↗": {"es": "Arquero del bambú ↗", "en": "Bamboo Archer ↗", "eu": "Banbuko arkularia ↗"},
"Guardiana del santuario": {"es": "Guardiana del santuario", "en": "Shrine Guardian", "eu": "Santutegiko zaindaria"},
"Naginata y kimono bordado": {"es": "Naginata y kimono bordado", "en": "Naginata and patterned kimono", "eu": "Naginata eta kimono apaindua"},
"Una guardiana oni con naginata, kimono de relieves florales y peana de escalones y hojas.": {"es": "Una guardiana oni con naginata, kimono de relieves florales y peana de escalones y hojas.", "en": "An oni guardian with a naginata, a kimono with floral reliefs and a base of steps and leaves.", "eu": "Oni zaindaria, naginatarekin, lore-erliebedun kimonoarekin eta eskailera eta hostodun oinarriarekin."},
"Kuro Labs - Guardiana del santuario": {"es": "Kuro Labs - Guardiana del santuario", "en": "Kuro Labs - Shrine Guardian", "eu": "Kuro Labs - Santutegiko zaindaria"},
"Guardar en favoritos: Guardiana del santuario": {"es": "Guardar en favoritos: Guardiana del santuario", "en": "Save to favorites: Shrine Guardian", "eu": "Gorde gogokoetan: Santutegiko zaindaria"},
"Ver ficha de Guardiana del santuario": {"es": "Ver ficha de Guardiana del santuario", "en": "View design: Shrine Guardian", "eu": "Ikusi diseinua: Santutegiko zaindaria"},
"Ampliar vistas de Guardiana del santuario": {"es": "Ampliar vistas de Guardiana del santuario", "en": "Enlarge views of Shrine Guardian", "eu": "Handitu ikuspegiak: Santutegiko zaindaria"},
"Guardiana del santuario ↗": {"es": "Guardiana del santuario ↗", "en": "Shrine Guardian ↗", "eu": "Santutegiko zaindaria ↗"},
"Samurái del ocaso": {"es": "Samurái del ocaso", "en": "Dusk Samurai", "eu": "Ilunabarreko samuraia"},
"Katana y armadura tradicional": {"es": "Katana y armadura tradicional", "en": "Katana and traditional armor", "eu": "Katana eta armadura tradizionala"},
"Un samurái oni con armadura de inspiración histórica, cordones esculpidos y katana al costado.": {"es": "Un samurái oni con armadura de inspiración histórica, cordones esculpidos y katana al costado.", "en": "An oni samurai in historically inspired armor, with sculpted lacing and a katana at his side.", "eu": "Oni samuraia, historian inspiratutako armadurarekin, landutako lokarriekin eta katana alboan."},
"Kuro Labs - Samurái del ocaso": {"es": "Kuro Labs - Samurái del ocaso", "en": "Kuro Labs - Dusk Samurai", "eu": "Kuro Labs - Ilunabarreko samuraia"},
"Guardar en favoritos: Samurái del ocaso": {"es": "Guardar en favoritos: Samurái del ocaso", "en": "Save to favorites: Dusk Samurai", "eu": "Gorde gogokoetan: Ilunabarreko samuraia"},
"Ver ficha de Samurái del ocaso": {"es": "Ver ficha de Samurái del ocaso", "en": "View design: Dusk Samurai", "eu": "Ikusi diseinua: Ilunabarreko samuraia"},
"Ampliar vistas de Samurái del ocaso": {"es": "Ampliar vistas de Samurái del ocaso", "en": "Enlarge views of Dusk Samurai", "eu": "Handitu ikuspegiak: Ilunabarreko samuraia"},
"Samurái del ocaso ↗": {"es": "Samurái del ocaso ↗", "en": "Dusk Samurai ↗", "eu": "Ilunabarreko samuraia ↗"},
"Dama del abanico": {"es": "Dama del abanico", "en": "Lady of the Fan", "eu": "Haizemailearen dama"},
"Abanico y kimono floral": {"es": "Abanico y kimono floral", "en": "Fan and floral kimono", "eu": "Haizemailea eta lore-kimonoa"},
"Una oni de porte elegante con abanico abierto, peinado ceremonial y kimono de motivos florales.": {"es": "Una oni de porte elegante con abanico abierto, peinado ceremonial y kimono de motivos florales.", "en": "An elegant oni with an open fan, ceremonial hairstyle and a floral kimono.", "eu": "Oni dotorea, haizemaile irekiarekin, orrazkera zeremonialarekin eta lore-kimonoarekin."},
"Kuro Labs - Dama del abanico": {"es": "Kuro Labs - Dama del abanico", "en": "Kuro Labs - Lady of the Fan", "eu": "Kuro Labs - Haizemailearen dama"},
"Guardar en favoritos: Dama del abanico": {"es": "Guardar en favoritos: Dama del abanico", "en": "Save to favorites: Lady of the Fan", "eu": "Gorde gogokoetan: Haizemailearen dama"},
"Ver ficha de Dama del abanico": {"es": "Ver ficha de Dama del abanico", "en": "View design: Lady of the Fan", "eu": "Ikusi diseinua: Haizemailearen dama"},
"Ampliar vistas de Dama del abanico": {"es": "Ampliar vistas de Dama del abanico", "en": "Enlarge views of Lady of the Fan", "eu": "Handitu ikuspegiak: Haizemailearen dama"},
"Dama del abanico ↗": {"es": "Dama del abanico ↗", "en": "Lady of the Fan ↗", "eu": "Haizemailearen dama ↗"},
"Pescador del río": {"es": "Pescador del río", "en": "River Fisherman", "eu": "Ibaiko arrantzalea"},
"Caña de bambú y cesta": {"es": "Caña de bambú y cesta", "en": "Bamboo rod and basket", "eu": "Banbu-kanabera eta saskia"},
"Un pescador oni veterano con caña de bambú y cesta de peces sobre una orilla esculpida en piedra.": {"es": "Un pescador oni veterano con caña de bambú y cesta de peces sobre una orilla esculpida en piedra.", "en": "An elderly oni fisherman with a bamboo rod and a basket of fish on a sculpted stone riverbank.", "eu": "Oni arrantzale zaharra, banbu-kanaberarekin eta arrain-saskiarekin, harriz landutako ibaiertzean."},
"Kuro Labs - Pescador del río": {"es": "Kuro Labs - Pescador del río", "en": "Kuro Labs - River Fisherman", "eu": "Kuro Labs - Ibaiko arrantzalea"},
"Guardar en favoritos: Pescador del río": {"es": "Guardar en favoritos: Pescador del río", "en": "Save to favorites: River Fisherman", "eu": "Gorde gogokoetan: Ibaiko arrantzalea"},
"Ver ficha de Pescador del río": {"es": "Ver ficha de Pescador del río", "en": "View design: River Fisherman", "eu": "Ikusi diseinua: Ibaiko arrantzalea"},
"Ampliar vistas de Pescador del río": {"es": "Ampliar vistas de Pescador del río", "en": "Enlarge views of River Fisherman", "eu": "Handitu ikuspegiak: Ibaiko arrantzalea"},
"Pescador del río ↗": {"es": "Pescador del río ↗", "en": "River Fisherman ↗", "eu": "Ibaiko arrantzalea ↗"},
"Portador del farol": {"es": "Portador del farol", "en": "Lantern Keeper", "eu": "Farolaren eramailea"},
"Farol y túnica": {"es": "Farol y túnica", "en": "Lantern and robes", "eu": "Farola eta tunika"},
"Un oni viajero con túnica larga, farol de pliegues y abanico cerrado. No lleva luz ni mecanismos.": {"es": "Un oni viajero con túnica larga, farol de pliegues y abanico cerrado. No lleva luz ni mecanismos.", "en": "A traveling oni in long robes, carrying a folded lantern and a closed fan. No light or mechanisms.", "eu": "Oni bidaiaria tunika luzearekin, farol tolestua eta haizemaile itxia eskuetan. Argirik edo mekanismorik gabe."},
"Kuro Labs - Portador del farol": {"es": "Kuro Labs - Portador del farol", "en": "Kuro Labs - Lantern Keeper", "eu": "Kuro Labs - Farolaren eramailea"},
"Guardar en favoritos: Portador del farol": {"es": "Guardar en favoritos: Portador del farol", "en": "Save to favorites: Lantern Keeper", "eu": "Gorde gogokoetan: Farolaren eramailea"},
"Ver ficha de Portador del farol": {"es": "Ver ficha de Portador del farol", "en": "View design: Lantern Keeper", "eu": "Ikusi diseinua: Farolaren eramailea"},
"Ampliar vistas de Portador del farol": {"es": "Ampliar vistas de Portador del farol", "en": "Enlarge views of Lantern Keeper", "eu": "Handitu ikuspegiak: Farolaren eramailea"},
"Portador del farol ↗": {"es": "Portador del farol ↗", "en": "Lantern Keeper ↗", "eu": "Farolaren eramailea ↗"},
"Coloso del sumo": {"es": "Coloso del sumo", "en": "Sumo Colossus", "eu": "Sumoko erraldoia"},
"Pose de sumo y cinturón": {"es": "Pose de sumo y cinturón", "en": "Sumo stance and belt", "eu": "Sumo-jarrera eta gerrikoa"},
"Un oni corpulento en guardia de sumo, con cinturón de tela y peana de textura arenosa.": {"es": "Un oni corpulento en guardia de sumo, con cinturón de tela y peana de textura arenosa.", "en": "A massive oni in a sumo stance, with a cloth belt and a sand-textured base.", "eu": "Oni handia sumo-jarreran, oihalezko gerrikoarekin eta harea-testurako oinarriarekin."},
"Kuro Labs - Coloso del sumo": {"es": "Kuro Labs - Coloso del sumo", "en": "Kuro Labs - Sumo Colossus", "eu": "Kuro Labs - Sumoko erraldoia"},
"Guardar en favoritos: Coloso del sumo": {"es": "Guardar en favoritos: Coloso del sumo", "en": "Save to favorites: Sumo Colossus", "eu": "Gorde gogokoetan: Sumoko erraldoia"},
"Ver ficha de Coloso del sumo": {"es": "Ver ficha de Coloso del sumo", "en": "View design: Sumo Colossus", "eu": "Ikusi diseinua: Sumoko erraldoia"},
"Ampliar vistas de Coloso del sumo": {"es": "Ampliar vistas de Coloso del sumo", "en": "Enlarge views of Sumo Colossus", "eu": "Handitu ikuspegiak: Sumoko erraldoia"},
"Coloso del sumo ↗": {"es": "Coloso del sumo ↗", "en": "Sumo Colossus ↗", "eu": "Sumoko erraldoia ↗"},
"Cazador de la cadena": {"es": "Cazador de la cadena", "en": "Chain Hunter", "eu": "Katearen ehiztaria"},
"Hoz, cadena y peso": {"es": "Hoz, cadena y peso", "en": "Sickle, chain and weight", "eu": "Igitaia, katea eta pisua"},
"Un cazador oni con hoz de mango corto, cadena y peso, vestido con telas y vendas tradicionales.": {"es": "Un cazador oni con hoz de mango corto, cadena y peso, vestido con telas y vendas tradicionales.", "en": "An oni hunter with a short-handled sickle, chain and weight, wearing traditional cloth and wraps.", "eu": "Oni ehiztaria, kirten laburreko igitaiarekin, katearekin eta pisuarekin, oihal eta benda tradizionalak soinean."},
"Kuro Labs - Cazador de la cadena": {"es": "Kuro Labs - Cazador de la cadena", "en": "Kuro Labs - Chain Hunter", "eu": "Kuro Labs - Katearen ehiztaria"},
"Guardar en favoritos: Cazador de la cadena": {"es": "Guardar en favoritos: Cazador de la cadena", "en": "Save to favorites: Chain Hunter", "eu": "Gorde gogokoetan: Katearen ehiztaria"},
"Ver ficha de Cazador de la cadena": {"es": "Ver ficha de Cazador de la cadena", "en": "View design: Chain Hunter", "eu": "Ikusi diseinua: Katearen ehiztaria"},
"Ampliar vistas de Cazador de la cadena": {"es": "Ampliar vistas de Cazador de la cadena", "en": "Enlarge views of Chain Hunter", "eu": "Handitu ikuspegiak: Katearen ehiztaria"},
"Cazador de la cadena ↗": {"es": "Cazador de la cadena ↗", "en": "Chain Hunter ↗", "eu": "Katearen ehiztaria ↗"},
"Músico del crepúsculo": {"es": "Músico del crepúsculo", "en": "Twilight Musician", "eu": "Ilunabarreko musikaria"},
"Instrumento de cuerda y púa": {"es": "Instrumento de cuerda y púa", "en": "String instrument and plectrum", "eu": "Harizko tresna eta plektroa"},
"Un músico oni sentado con un instrumento inspirado en la biwa y una púa, entre pliegues de tela.": {"es": "Un músico oni sentado con un instrumento inspirado en la biwa y una púa, entre pliegues de tela.", "en": "A seated oni musician with a biwa-inspired instrument and a plectrum, surrounded by folded robes.", "eu": "Oni musikari eserita, biwan inspiratutako tresnarekin eta plektroarekin, tunika tolestuen artean."},
"Kuro Labs - Músico del crepúsculo": {"es": "Kuro Labs - Músico del crepúsculo", "en": "Kuro Labs - Twilight Musician", "eu": "Kuro Labs - Ilunabarreko musikaria"},
"Guardar en favoritos: Músico del crepúsculo": {"es": "Guardar en favoritos: Músico del crepúsculo", "en": "Save to favorites: Twilight Musician", "eu": "Gorde gogokoetan: Ilunabarreko musikaria"},
"Ver ficha de Músico del crepúsculo": {"es": "Ver ficha de Músico del crepúsculo", "en": "View design: Twilight Musician", "eu": "Ikusi diseinua: Ilunabarreko musikaria"},
"Ampliar vistas de Músico del crepúsculo": {"es": "Ampliar vistas de Músico del crepúsculo", "en": "Enlarge views of Twilight Musician", "eu": "Handitu ikuspegiak: Ilunabarreko musikaria"},
"Músico del crepúsculo ↗": {"es": "Músico del crepúsculo ↗", "en": "Twilight Musician ↗", "eu": "Ilunabarreko musikaria ↗"},
"Shinobi de las ruinas": {"es": "Shinobi de las ruinas", "en": "Ruins Shinobi", "eu": "Hondakinetako shinobia"},
"Katana y capucha": {"es": "Katana y capucha", "en": "Katana and hood", "eu": "Katana eta txanoa"},
"Un shinobi oni agachado, con capucha de tela y katana sostenida con ambas manos sobre ruinas de piedra.": {"es": "Un shinobi oni agachado, con capucha de tela y katana sostenida con ambas manos sobre ruinas de piedra.", "en": "A crouching oni shinobi in a cloth hood, holding a katana with both hands on stone ruins.", "eu": "Oni shinobi makurtua, oihalezko txanoarekin eta katana bi eskuekin helduta, harrizko hondakinen gainean."},
"Kuro Labs - Shinobi de las ruinas": {"es": "Kuro Labs - Shinobi de las ruinas", "en": "Kuro Labs - Ruins Shinobi", "eu": "Kuro Labs - Hondakinetako shinobia"},
"Guardar en favoritos: Shinobi de las ruinas": {"es": "Guardar en favoritos: Shinobi de las ruinas", "en": "Save to favorites: Ruins Shinobi", "eu": "Gorde gogokoetan: Hondakinetako shinobia"},
"Ver ficha de Shinobi de las ruinas": {"es": "Ver ficha de Shinobi de las ruinas", "en": "View design: Ruins Shinobi", "eu": "Ikusi diseinua: Hondakinetako shinobia"},
"Ampliar vistas de Shinobi de las ruinas": {"es": "Ampliar vistas de Shinobi de las ruinas", "en": "Enlarge views of Ruins Shinobi", "eu": "Handitu ikuspegiak: Hondakinetako shinobia"},
"Shinobi de las ruinas ↗": {"es": "Shinobi de las ruinas ↗", "en": "Ruins Shinobi ↗", "eu": "Hondakinetako shinobia ↗"},
"Maestro del sake": {"es": "Maestro del sake", "en": "Sake Master", "eu": "Sakearen maisua"},
"Tinaja y cuenco": {"es": "Tinaja y cuenco", "en": "Jar and bowl", "eu": "Ontzia eta katilua"},
"Un oni de gesto alegre que abraza una tinaja, junto a un cuenco y un pequeño barril de madera.": {"es": "Un oni de gesto alegre que abraza una tinaja, junto a un cuenco y un pequeño barril de madera.", "en": "A cheerful oni cradling a large jar beside a bowl and a small wooden barrel.", "eu": "Oni alaia ontzi handi bati helduta, katilu baten eta egurrezko upel txiki baten ondoan."},
"Kuro Labs - Maestro del sake": {"es": "Kuro Labs - Maestro del sake", "en": "Kuro Labs - Sake Master", "eu": "Kuro Labs - Sakearen maisua"},
"Guardar en favoritos: Maestro del sake": {"es": "Guardar en favoritos: Maestro del sake", "en": "Save to favorites: Sake Master", "eu": "Gorde gogokoetan: Sakearen maisua"},
"Ver ficha de Maestro del sake": {"es": "Ver ficha de Maestro del sake", "en": "View design: Sake Master", "eu": "Ikusi diseinua: Sakearen maisua"},
"Ampliar vistas de Maestro del sake": {"es": "Ampliar vistas de Maestro del sake", "en": "Enlarge views of Sake Master", "eu": "Handitu ikuspegiak: Sakearen maisua"},
"Maestro del sake ↗": {"es": "Maestro del sake ↗", "en": "Sake Master ↗", "eu": "Sakearen maisua ↗"},
"Guardián del lobo": {"es": "Guardián del lobo", "en": "Wolf Guardian", "eu": "Otsoaren zaindaria"},
"Lanza y compañero lobo": {"es": "Lanza y compañero lobo", "en": "Spear and wolf companion", "eu": "Lantza eta otso laguna"},
"Un guardián oni con lanza y un lobo a su lado, sobre una peana de raíces y rocas del bosque.": {"es": "Un guardián oni con lanza y un lobo a su lado, sobre una peana de raíces y rocas del bosque.", "en": "An oni guardian with a spear and a wolf at his side, on a base of forest roots and rocks.", "eu": "Oni zaindaria lantzarekin eta otsoa alboan, basoko sustrai eta harrizko oinarrian."},
"Kuro Labs - Guardián del lobo": {"es": "Kuro Labs - Guardián del lobo", "en": "Kuro Labs - Wolf Guardian", "eu": "Kuro Labs - Otsoaren zaindaria"},
"Guardar en favoritos: Guardián del lobo": {"es": "Guardar en favoritos: Guardián del lobo", "en": "Save to favorites: Wolf Guardian", "eu": "Gorde gogokoetan: Otsoaren zaindaria"},
"Ver ficha de Guardián del lobo": {"es": "Ver ficha de Guardián del lobo", "en": "View design: Wolf Guardian", "eu": "Ikusi diseinua: Otsoaren zaindaria"},
"Ampliar vistas de Guardián del lobo": {"es": "Ampliar vistas de Guardián del lobo", "en": "Enlarge views of Wolf Guardian", "eu": "Handitu ikuspegiak: Otsoaren zaindaria"},
"Guardián del lobo ↗": {"es": "Guardián del lobo ↗", "en": "Wolf Guardian ↗", "eu": "Otsoaren zaindaria ↗"},
"Sacerdotisa del bosque": {"es": "Sacerdotisa del bosque", "en": "Forest Priestess", "eu": "Basoko apaiz emakumea"},
"Vara ceremonial y hakama": {"es": "Vara ceremonial y hakama", "en": "Ritual wand and hakama", "eu": "Makila zeremoniala eta hakama"},
"Una sacerdotisa oni con ropas de santuario y una vara de tiras de papel esculpidas, en actitud solemne.": {"es": "Una sacerdotisa oni con ropas de santuario y una vara de tiras de papel esculpidas, en actitud solemne.", "en": "An oni priestess in shrine robes with a wand of sculpted paper strips, in a solemn pose.", "eu": "Oni apaiz emakumea, santutegiko jantziekin eta landutako paper-zerrenden makilarekin, jarrera solemnean."},
"Kuro Labs - Sacerdotisa del bosque": {"es": "Kuro Labs - Sacerdotisa del bosque", "en": "Kuro Labs - Forest Priestess", "eu": "Kuro Labs - Basoko apaiz emakumea"},
"Guardar en favoritos: Sacerdotisa del bosque": {"es": "Guardar en favoritos: Sacerdotisa del bosque", "en": "Save to favorites: Forest Priestess", "eu": "Gorde gogokoetan: Basoko apaiz emakumea"},
"Ver ficha de Sacerdotisa del bosque": {"es": "Ver ficha de Sacerdotisa del bosque", "en": "View design: Forest Priestess", "eu": "Ikusi diseinua: Basoko apaiz emakumea"},
"Ampliar vistas de Sacerdotisa del bosque": {"es": "Ampliar vistas de Sacerdotisa del bosque", "en": "Enlarge views of Forest Priestess", "eu": "Handitu ikuspegiak: Basoko apaiz emakumea"},
"Sacerdotisa del bosque ↗": {"es": "Sacerdotisa del bosque ↗", "en": "Forest Priestess ↗", "eu": "Basoko apaiz emakumea ↗"},
"Rey de la montaña": {"es": "Rey de la montaña", "en": "Mountain King", "eu": "Mendiko erregea"},
"Trono de piedra y maza": {"es": "Trono de piedra y maza", "en": "Stone throne and club", "eu": "Harrizko tronua eta maza"},
"Un rey oni sentado en un trono de roca, con kimono de nubes, manto de piel y gran maza tradicional.": {"es": "Un rey oni sentado en un trono de roca, con kimono de nubes, manto de piel y gran maza tradicional.", "en": "An oni king on a rock throne, wearing a cloud-patterned kimono and fur mantle, with a large traditional club.", "eu": "Oni erregea harrizko tronuan, hodei-kimonoarekin, larruzko mantuarekin eta maza tradizional handiarekin."},
"Kuro Labs - Rey de la montaña": {"es": "Kuro Labs - Rey de la montaña", "en": "Kuro Labs - Mountain King", "eu": "Kuro Labs - Mendiko erregea"},
"Guardar en favoritos: Rey de la montaña": {"es": "Guardar en favoritos: Rey de la montaña", "en": "Save to favorites: Mountain King", "eu": "Gorde gogokoetan: Mendiko erregea"},
"Ver ficha de Rey de la montaña": {"es": "Ver ficha de Rey de la montaña", "en": "View design: Mountain King", "eu": "Ikusi diseinua: Mendiko erregea"},
"Ampliar vistas de Rey de la montaña": {"es": "Ampliar vistas de Rey de la montaña", "en": "Enlarge views of Mountain King", "eu": "Handitu ikuspegiak: Mendiko erregea"},
"Rey de la montaña ↗": {"es": "Rey de la montaña ↗", "en": "Mountain King ↗", "eu": "Mendiko erregea ↗"},
"Oni tradicional": {"es": "Oni tradicional", "en": "Traditional Oni", "eu": "Oni tradizionala"},
"ONI TRADICIONAL": {"es": "ONI TRADICIONAL", "en": "TRADITIONAL ONI", "eu": "ONI TRADIZIONALA"},
"ONI TRADICIONAL / 18": {"es": "ONI TRADICIONAL / 18", "en": "TRADITIONAL ONI / 18", "eu": "ONI TRADIZIONALA / 18"},
"Kuro Labs - Oni tradicional": {"es": "Kuro Labs - Oni tradicional", "en": "Kuro Labs - Traditional Oni", "eu": "Kuro Labs - Oni tradizionala"},
"Sin tecnología.": {"es": "Sin tecnología.", "en": "No technology.", "eu": "Teknologiarik gabe."},
"Solo leyenda.": {"es": "Solo leyenda.", "en": "Just legend.", "eu": "Kondaira hutsa."},
"Una colección de 18 oni con telas, madera, cuerda y piedra. Fantasía de inspiración japonesa, sin piezas mecánicas.": {"es": "Una colección de 18 oni con telas, madera, cuerda y piedra. Fantasía de inspiración japonesa, sin piezas mecánicas.", "en": "A collection of 18 oni in cloth, wood, rope and stone. Japanese-inspired fantasy with no mechanical parts.", "eu": "18 oniko bilduma, oihala, egurra, soka eta harria ardatz dituena. Japonian inspiratutako fantasia, pieza mekanikorik gabe."},
"Sin precio · diseño conceptual": {"es": "Sin precio · diseño conceptual", "en": "No price · concept design", "eu": "Preziorik gabe · diseinu kontzeptuala"},
"Sin precio": {"es": "Sin precio", "en": "No price", "eu": "Preziorik gabe"},
"Sin venta ni reserva": {"es": "Sin venta ni reserva", "en": "No sales or reservations", "eu": "Ez dago salmentarik edo erreserbarik"},
"Solo diseños sin precio": {"es": "Solo diseños sin precio", "en": "Unpriced designs only", "eu": "Prezio gabeko diseinuak bakarrik"},
"Ver sus vistas ↗": {"es": "Ver sus vistas ↗", "en": "See its views ↗", "eu": "Ikusi ikuspegiak ↗"},
"Ver la colección ↗": {"es": "Ver la colección ↗", "en": "View the collection ↗", "eu": "Ikusi bilduma ↗"},
"← Colecciones": {"es": "← Colecciones", "en": "← Collections", "eu": "← Bildumak"},
"Inspiración japonesa": {"es": "Inspiración japonesa", "en": "Japanese inspiration", "eu": "Japoniako inspirazioa"},
"Más oni tradicionales": {"es": "Más oni tradicionales", "en": "More traditional oni", "eu": "Oni tradizional gehiago"},
"Vista principal aprobada. Los otros ángulos son variaciones conceptuales y pueden mostrar pequeñas diferencias. No son planos ni archivos STL.": {"es": "Vista principal aprobada. Los otros ángulos son variaciones conceptuales y pueden mostrar pequeñas diferencias. No son planos ni archivos STL.", "en": "Approved main view. Other angles are conceptual variations and may show small differences. They are not plans or STL files.", "eu": "Onartutako ikuspegi nagusia. Beste angeluak aldaera kontzeptualak dira eta alde txikiak izan ditzakete. Ez dira planoak edo STL fitxategiak."},
"54 DISEÑOS": {"es": "54 DISEÑOS", "en": "54 DESIGNS", "eu": "54 DISEINU"},
"36 DISEÑOS / SIN COLOR": {"es": "36 DISEÑOS / SIN COLOR", "en": "36 DESIGNS / UNPAINTED", "eu": "36 DISEINU / MARGOTU GABE"},
"36 figuras.": {"es": "36 figuras.", "en": "36 figures.", "eu": "36 irudi."},
"04 / 54 DISEÑOS": {"es": "04 / 54 DISEÑOS", "en": "04 / 54 DESIGNS", "eu": "04 / 54 DISEINU"},
"CIBERNÉTICA": {"es": "CIBERNÉTICA", "en": "CYBERNETICS", "eu": "ZIBERNETIKA"}, "ARMADURA": {"es": "ARMADURA", "en": "ARMOR", "eu": "ARMADURA"}, "SIGILO": {"es": "SIGILO", "en": "STEALTH", "eu": "ISILPEA"},
  /* Inicio y colecciones: textos de los dos diseños nuevos. */

  "KURO LABS / ONI FUTURISTA": {
    "es": "KURO LABS / ONI FUTURISTA",
    "en": "KURO LABS / FUTURISTIC ONI",
    "eu": "KURO LABS / ONI FUTURISTA"
  },
  "LEYENDA.": {
    "es": "LEYENDA.",
    "en": "LEGEND.",
    "eu": "KONDAIRA."
  },
  "ACERO.": {
    "es": "ACERO.",
    "en": "STEEL.",
    "eu": "ALTZAIRUA."
  },
  "FUTURO.": {
    "es": "FUTURO.",
    "en": "FUTURE.",
    "eu": "ETORKIZUNA."
  },
  "El espíritu de los oni.": {
    "es": "El espíritu de los oni.",
    "en": "The spirit of the oni.",
    "eu": "Onien espiritua."
  },
  "La forma del mañana.": {
    "es": "La forma del mañana.",
    "en": "The shape of tomorrow.",
    "eu": "Biharko forma."
  },
  "Explorar figuras ↗": {
    "es": "Explorar figuras ↗",
    "en": "Explore figures ↗",
    "eu": "Arakatu figurak ↗"
  },
  "Ver las vistas": {
    "es": "Ver las vistas",
    "en": "Explore the views",
    "eu": "Ikusi bistak"
  },
  "Diseños conceptuales de figuras de resina.": {
    "es": "Diseños conceptuales de figuras de resina.",
    "en": "Concept designs for resin figures.",
    "eu": "Erretxinazko figuren diseinu kontzeptualak."
  },
  "Portfolio de demostración, sin venta real.": {
    "es": "Portfolio de demostración, sin venta real.",
    "en": "Demo portfolio. No real sales.",
    "eu": "Erakustaldiko portfolioa. Ez dago benetako salmentarik."
  },
  "DISEÑO / 005": {
    "es": "DISEÑO / 005",
    "en": "DESIGN / 005",
    "eu": "DISEINUA / 005"
  },
  "IMAGEN CONCEPTUAL / IA": {
    "es": "IMAGEN CONCEPTUAL / IA",
    "en": "CONCEPT IMAGE / AI",
    "eu": "IRUDI KONTZEPTUALA / AA"
  },
  "01 / EXPLORA": {
    "es": "01 / EXPLORA",
    "en": "01 / EXPLORE",
    "eu": "01 / ARAKATU"
  },
  "18 figuras.": {
    "es": "18 figuras.",
    "en": "18 figures.",
    "eu": "18 figura."
  },
  "Un universo.": {
    "es": "Un universo.",
    "en": "One universe.",
    "eu": "Unibertso bat."
  },
  "Ver catálogo ↗": {
    "es": "Ver catálogo ↗",
    "en": "View catalogue ↗",
    "eu": "Ikusi katalogoa ↗"
  },
  "02 / DESCUBRE": {
    "es": "02 / DESCUBRE",
    "en": "02 / DISCOVER",
    "eu": "02 / EZAGUTU"
  },
  "Cada detalle": {
    "es": "Cada detalle",
    "en": "Every detail",
    "eu": "Xehetasun bakoitzak"
  },
  "cuenta.": {
    "es": "cuenta.",
    "en": "matters.",
    "eu": "garrantzia du."
  },
  "Ver galería ↗": {
    "es": "Ver galería ↗",
    "en": "View gallery ↗",
    "eu": "Ikusi galeria ↗"
  },
  "03 / LA MARCA": {
    "es": "03 / LA MARCA",
    "en": "03 / THE BRAND",
    "eu": "03 / MARKA"
  },
  "Entre la leyenda": {
    "es": "Entre la leyenda",
    "en": "Between legend",
    "eu": "Kondairaren"
  },
  "y el futuro.": {
    "es": "y el futuro.",
    "en": "and the future.",
    "eu": "eta etorkizunaren artean."
  },
  "Entrar en el lab ↗": {
    "es": "Entrar en el lab ↗",
    "en": "Enter the lab ↗",
    "eu": "Sartu laborategian ↗"
  },
  "COLECCIONES / KURO LABS": {
    "es": "COLECCIONES / KURO LABS",
    "en": "COLLECTIONS / KURO LABS",
    "eu": "BILDUMAK / KURO LABS"
  },
  "NO SON": {
    "es": "NO SON",
    "en": "THEY ARE",
    "eu": "EZ DIRA"
  },
  "SOLO": {
    "es": "SOLO",
    "en": "MORE THAN",
    "eu": "SOILIK"
  },
  "MITOS.": {
    "es": "MITOS.",
    "en": "MYTHS.",
    "eu": "MITOAK."
  },
  "Oni, resina y tecnología.": {
    "es": "Oni, resina y tecnología.",
    "en": "Oni, resin and technology.",
    "eu": "Oniak, erretxina eta teknologia."
  },
  "Explora nuestra visión del": {
    "es": "Explora nuestra visión del",
    "en": "Explore our vision of",
    "eu": "Ezagutu etorkizuneko"
  },
  "folclore japonés del futuro.": {
    "es": "folclore japonés del futuro.",
    "en": "Japanese folklore of the future.",
    "eu": "Japoniako folkloreari buruzko gure ikuspegia."
  },
  "Entrar al catálogo ↗": {
    "es": "Entrar al catálogo ↗",
    "en": "Enter the catalogue ↗",
    "eu": "Sartu katalogoan ↗"
  },
  "ARMADURA / CIBERNÉTICA / SIGILO": {
    "es": "ARMADURA / CIBERNÉTICA / SIGILO",
    "en": "ARMOR / CYBERNETICS / STEALTH",
    "eu": "ARMADURA / ZIBERNETIKA / ISILPEA"
  },
  "03 / 18 DISEÑOS": {
    "es": "03 / 18 DISEÑOS",
    "en": "03 / 18 DESIGNS",
    "eu": "03 / 18 DISEINU"
  },
  "Diseños conceptuales generados con IA. Portfolio de demostración, sin venta real.": {
    "es": "Diseños conceptuales generados con IA. Portfolio de demostración, sin venta real.",
    "en": "AI-generated concept designs. Demo portfolio. No real sales.",
    "eu": "AA bidez sortutako diseinu kontzeptualak. Erakustaldiko portfolioa. Ez dago benetako salmentarik."
  },
  "Explorar todas las vistas ↗": {
    "es": "Explorar todas las vistas ↗",
    "en": "Explore all views ↗",
    "eu": "Arakatu bista guztiak ↗"
  },
  "EL PASADO INSPIRA.": {
    "es": "EL PASADO INSPIRA.",
    "en": "THE PAST INSPIRES.",
    "eu": "IRAGANAK INSPIRATZEN DU."
  },
  "EL FUTURO TOMA FORMA.": {
    "es": "EL FUTURO TOMA FORMA.",
    "en": "THE FUTURE TAKES SHAPE.",
    "eu": "ETORKIZUNAK FORMA HARTZEN DU."
  },
  "Conoce Kuro Labs ↗": {
    "es": "Conoce Kuro Labs ↗",
    "en": "Discover Kuro Labs ↗",
    "eu": "Ezagutu Kuro Labs ↗"
  },
  "Ver Ronin del templo": {
    "es": "Ver Ronin del templo",
    "en": "View Temple ronin",
    "eu": "Ikusi tenpluko ronina"
  },
  "Ronin del templo: figura gris con armadura y katana": {
    "es": "Ronin del templo: figura gris con armadura y katana",
    "en": "Temple ronin: grey figure with armor and katana",
    "eu": "Tenpluko ronina: figura grisa, armadurarekin eta katanarekin"
  }
,
  /* Figuras 9 a 18: textos nuevos en castellano, inglés y euskera. */
  "Kitsune con katana": {
    "es": "Kitsune con katana",
    "en": "Kitsune with katana",
    "eu": "Katana duen kitsunea"
  },
  "Kitsune con katana ↗": {
    "es": "Kitsune con katana ↗",
    "en": "Kitsune with katana ↗",
    "eu": "Katana duen kitsunea ↗"
  },
  "Kuro Labs - Kitsune con katana": {
    "es": "Kuro Labs - Kitsune con katana",
    "en": "Kuro Labs - Kitsune with katana",
    "eu": "Kuro Labs - Katana duen kitsunea"
  },
  "Un espíritu zorro de pie, con armadura ligera, katana y nueve colas esculpidas en abanico. La máscara de zorro y la peana de piedra completan una silueta ceremonial.": {
    "es": "Un espíritu zorro de pie, con armadura ligera, katana y nueve colas esculpidas en abanico. La máscara de zorro y la peana de piedra completan una silueta ceremonial.",
    "en": "A standing fox spirit in light armor with a katana and nine tails sculpted in a fan. The fox mask and stone base complete a ceremonial silhouette.",
    "eu": "Zutik dagoen azeri-espiritua, armadura arinarekin, katanarekin eta haizemaile moduan landutako bederatzi buztanekin. Azeri-maskarak eta harrizko oinarriak erritu-itxurako silueta osatzen dute."
  },
  "Diseño conceptual con katana y nueve colas.": {
    "es": "Diseño conceptual con katana y nueve colas.",
    "en": "Concept design with a katana and nine tails.",
    "eu": "Katana eta bederatzi buztan dituen diseinu kontzeptuala."
  },
  "Katana y nueve colas": {
    "es": "Katana y nueve colas",
    "en": "Katana and nine tails",
    "eu": "Katana eta bederatzi buztan"
  },
  "Zorro espiritual": {
    "es": "Zorro espiritual",
    "en": "Spirit fox",
    "eu": "Espiritu-azeria"
  },
  "Ver ficha de Kitsune con katana": {
    "es": "Ver ficha de Kitsune con katana",
    "en": "View Kitsune with katana details",
    "eu": "Katana duen kitsunea: ikusi fitxa"
  },
  "Añadir Kitsune con katana al carrito": {
    "es": "Añadir Kitsune con katana al carrito",
    "en": "Add Kitsune with katana to basket",
    "eu": "Katana duen kitsunea: gehitu saskira"
  },
  "Ampliar vistas de Kitsune con katana": {
    "es": "Ampliar vistas de Kitsune con katana",
    "en": "Enlarge Kitsune with katana views",
    "eu": "Katana duen kitsunea: handitu bistak"
  },
  "Diseño conceptual de Kitsune con katana en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Kitsune con katana en resina gris, visto desde cuatro ángulos",
    "en": "Kitsune with katana: grey-resin concept design, seen from four angles",
    "eu": "Katana duen kitsunea: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Kitsune con katana: vistas conceptuales en resina gris": {
    "es": "Kitsune con katana: vistas conceptuales en resina gris",
    "en": "Kitsune with katana: grey-resin concept views",
    "eu": "Katana duen kitsunea: erretxina griseko bista kontzeptualak"
  },
  "Kitsune con katana: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Kitsune con katana: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Kitsune with katana: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Katana duen kitsunea: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Monje yokai": {
    "es": "Monje yokai",
    "en": "Yokai monk",
    "eu": "Yokai monjea"
  },
  "Monje yokai ↗": {
    "es": "Monje yokai ↗",
    "en": "Yokai monk ↗",
    "eu": "Yokai monjea ↗"
  },
  "Kuro Labs - Monje yokai": {
    "es": "Kuro Labs - Monje yokai",
    "en": "Kuro Labs - Yokai monk",
    "eu": "Kuro Labs - Yokai monjea"
  },
  "Un monje errante con sombrero de paja, hábito desgarrado y un bastón de anillos. Debajo del sombrero asoma un rostro de yokai.": {
    "es": "Un monje errante con sombrero de paja, hábito desgarrado y un bastón de anillos. Debajo del sombrero asoma un rostro de yokai.",
    "en": "A wandering monk with a straw hat, a tattered habit and a ringed staff. A yokai face peeks out from under the hat.",
    "eu": "Lastozko kapela, jantzi urratua eta eraztunekin makila dituen monje ibiltaria. Kapelaren azpitik yokai baten aurpegia agertzen da."
  },
  "Diseño conceptual con bastón de anillos y sombrero de paja.": {
    "es": "Diseño conceptual con bastón de anillos y sombrero de paja.",
    "en": "Concept design with a ringed staff and a straw hat.",
    "eu": "Eraztunekin makila eta lastozko kapela dituen diseinu kontzeptuala."
  },
  "Bastón y sombrero de paja": {
    "es": "Bastón y sombrero de paja",
    "en": "Staff and straw hat",
    "eu": "Makila eta lastozko kapela"
  },
  "Monje espectral": {
    "es": "Monje espectral",
    "en": "Spectral monk",
    "eu": "Monje mamu"
  },
  "Ver ficha de Monje yokai": {
    "es": "Ver ficha de Monje yokai",
    "en": "View Yokai monk details",
    "eu": "Yokai monjea: ikusi fitxa"
  },
  "Añadir Monje yokai al carrito": {
    "es": "Añadir Monje yokai al carrito",
    "en": "Add Yokai monk to basket",
    "eu": "Yokai monjea: gehitu saskira"
  },
  "Ampliar vistas de Monje yokai": {
    "es": "Ampliar vistas de Monje yokai",
    "en": "Enlarge Yokai monk views",
    "eu": "Yokai monjea: handitu bistak"
  },
  "Diseño conceptual de Monje yokai en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Monje yokai en resina gris, visto desde cuatro ángulos",
    "en": "Yokai monk: grey-resin concept design, seen from four angles",
    "eu": "Yokai monjea: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Monje yokai: vistas conceptuales en resina gris": {
    "es": "Monje yokai: vistas conceptuales en resina gris",
    "en": "Yokai monk: grey-resin concept views",
    "eu": "Yokai monjea: erretxina griseko bista kontzeptualak"
  },
  "Monje yokai: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Monje yokai: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Yokai monk: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Yokai monjea: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Tengu arquero": {
    "es": "Tengu arquero",
    "en": "Tengu archer",
    "eu": "Tengu arkularia"
  },
  "Tengu arquero ↗": {
    "es": "Tengu arquero ↗",
    "en": "Tengu archer ↗",
    "eu": "Tengu arkularia ↗"
  },
  "Kuro Labs - Tengu arquero": {
    "es": "Kuro Labs - Tengu arquero",
    "en": "Kuro Labs - Tengu archer",
    "eu": "Kuro Labs - Tengu arkularia"
  },
  "Un guerrero tengu con alas de plumas esculpidas y un arco largo tensado. La armadura lleva plumas y placas, y el carcaj cuelga a la espalda.": {
    "es": "Un guerrero tengu con alas de plumas esculpidas y un arco largo tensado. La armadura lleva plumas y placas, y el carcaj cuelga a la espalda.",
    "en": "A tengu warrior with sculpted feathered wings and a drawn longbow. The armor mixes feathers and plates, and the quiver hangs on the back.",
    "eu": "Lumazko hegoak eta arku luze tenkatua dituen tengu gerlaria. Armadurak lumak eta plakak ditu, eta ziborioa bizkarrean zintzilik dago."
  },
  "Diseño conceptual con arco largo y alas de plumas.": {
    "es": "Diseño conceptual con arco largo y alas de plumas.",
    "en": "Concept design with a longbow and feathered wings.",
    "eu": "Arku luzea eta lumazko hegoak dituen diseinu kontzeptuala."
  },
  "Arco largo y alas": {
    "es": "Arco largo y alas",
    "en": "Longbow and wings",
    "eu": "Arku luzea eta hegoak"
  },
  "Guerrero alado": {
    "es": "Guerrero alado",
    "en": "Winged warrior",
    "eu": "Gerlari hegodun"
  },
  "Ver ficha de Tengu arquero": {
    "es": "Ver ficha de Tengu arquero",
    "en": "View Tengu archer details",
    "eu": "Tengu arkularia: ikusi fitxa"
  },
  "Añadir Tengu arquero al carrito": {
    "es": "Añadir Tengu arquero al carrito",
    "en": "Add Tengu archer to basket",
    "eu": "Tengu arkularia: gehitu saskira"
  },
  "Ampliar vistas de Tengu arquero": {
    "es": "Ampliar vistas de Tengu arquero",
    "en": "Enlarge Tengu archer views",
    "eu": "Tengu arkularia: handitu bistak"
  },
  "Diseño conceptual de Tengu arquero en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Tengu arquero en resina gris, visto desde cuatro ángulos",
    "en": "Tengu archer: grey-resin concept design, seen from four angles",
    "eu": "Tengu arkularia: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Tengu arquero: vistas conceptuales en resina gris": {
    "es": "Tengu arquero: vistas conceptuales en resina gris",
    "en": "Tengu archer: grey-resin concept views",
    "eu": "Tengu arkularia: erretxina griseko bista kontzeptualak"
  },
  "Tengu arquero: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Tengu arquero: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Tengu archer: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Tengu arkularia: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Oni del tambor": {
    "es": "Oni del tambor",
    "en": "Drummer oni",
    "eu": "Danbor-onia"
  },
  "Oni del tambor ↗": {
    "es": "Oni del tambor ↗",
    "en": "Drummer oni ↗",
    "eu": "Danbor-onia ↗"
  },
  "Kuro Labs - Oni del tambor": {
    "es": "Kuro Labs - Oni del tambor",
    "en": "Kuro Labs - Drummer oni",
    "eu": "Kuro Labs - Danbor-onia"
  },
  "Un oni corpulento con cuernos, dos mazos enormes y un gran tambor taiko atado a la espalda. La armadura en capas refuerza su aire de guerrero ceremonial.": {
    "es": "Un oni corpulento con cuernos, dos mazos enormes y un gran tambor taiko atado a la espalda. La armadura en capas refuerza su aire de guerrero ceremonial.",
    "en": "A burly horned oni with two huge mallets and a large taiko drum strapped to its back. The layered armor adds to its ceremonial warrior look.",
    "eu": "Adarrak dituen oni sendoa, bi mailu erraldoirekin eta bizkarrean lotutako taiko danbor handi batekin. Geruzazko armadurak erritu-gerlariaren itxura indartzen du."
  },
  "Diseño conceptual con tambor taiko y dos mazos.": {
    "es": "Diseño conceptual con tambor taiko y dos mazos.",
    "en": "Concept design with a taiko drum and two mallets.",
    "eu": "Taiko danborra eta bi mailu dituen diseinu kontzeptuala."
  },
  "Taiko y dos mazos": {
    "es": "Taiko y dos mazos",
    "en": "Taiko and two mallets",
    "eu": "Taiko eta bi mailu"
  },
  "Oni musical": {
    "es": "Oni musical",
    "en": "Musical oni",
    "eu": "Oni musikala"
  },
  "Ver ficha de Oni del tambor": {
    "es": "Ver ficha de Oni del tambor",
    "en": "View Drummer oni details",
    "eu": "Danbor-onia: ikusi fitxa"
  },
  "Añadir Oni del tambor al carrito": {
    "es": "Añadir Oni del tambor al carrito",
    "en": "Add Drummer oni to basket",
    "eu": "Danbor-onia: gehitu saskira"
  },
  "Ampliar vistas de Oni del tambor": {
    "es": "Ampliar vistas de Oni del tambor",
    "en": "Enlarge Drummer oni views",
    "eu": "Danbor-onia: handitu bistak"
  },
  "Diseño conceptual de Oni del tambor en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Oni del tambor en resina gris, visto desde cuatro ángulos",
    "en": "Drummer oni: grey-resin concept design, seen from four angles",
    "eu": "Danbor-onia: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Oni del tambor: vistas conceptuales en resina gris": {
    "es": "Oni del tambor: vistas conceptuales en resina gris",
    "en": "Drummer oni: grey-resin concept views",
    "eu": "Danbor-onia: erretxina griseko bista kontzeptualak"
  },
  "Oni del tambor: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Oni del tambor: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Drummer oni: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Danbor-onia: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Geisha de acero": {
    "es": "Geisha de acero",
    "en": "Steel geisha",
    "eu": "Altzairuzko geisha"
  },
  "Geisha de acero ↗": {
    "es": "Geisha de acero ↗",
    "en": "Steel geisha ↗",
    "eu": "Altzairuzko geisha ↗"
  },
  "Kuro Labs - Geisha de acero": {
    "es": "Kuro Labs - Geisha de acero",
    "en": "Kuro Labs - Steel geisha",
    "eu": "Kuro Labs - Altzairuzko geisha"
  },
  "Una figura elegante de kimono blindado, con dos abanicos de acero y adornos colgantes en el peinado. Las articulaciones mecánicas asoman bajo la tela.": {
    "es": "Una figura elegante de kimono blindado, con dos abanicos de acero y adornos colgantes en el peinado. Las articulaciones mecánicas asoman bajo la tela.",
    "en": "An elegant figure in an armored kimono, with two steel fans and hanging ornaments in the hairstyle. Mechanical joints show beneath the fabric.",
    "eu": "Kimono blindatuko figura dotorea, altzairuzko bi haizemaile eta orrazkian zintzilik dauden apaingarriekin. Giltza mekanikoak ehunaren azpian ikusten dira."
  },
  "Diseño conceptual con abanicos de acero y kimono blindado.": {
    "es": "Diseño conceptual con abanicos de acero y kimono blindado.",
    "en": "Concept design with steel fans and an armored kimono.",
    "eu": "Altzairuzko haizemaileak eta kimono blindatua dituen diseinu kontzeptuala."
  },
  "Dos abanicos de acero": {
    "es": "Dos abanicos de acero",
    "en": "Two steel fans",
    "eu": "Altzairuzko bi haizemaile"
  },
  "Oni elegante": {
    "es": "Oni elegante",
    "en": "Elegant oni",
    "eu": "Oni dotorea"
  },
  "Ver ficha de Geisha de acero": {
    "es": "Ver ficha de Geisha de acero",
    "en": "View Steel geisha details",
    "eu": "Altzairuzko geisha: ikusi fitxa"
  },
  "Añadir Geisha de acero al carrito": {
    "es": "Añadir Geisha de acero al carrito",
    "en": "Add Steel geisha to basket",
    "eu": "Altzairuzko geisha: gehitu saskira"
  },
  "Ampliar vistas de Geisha de acero": {
    "es": "Ampliar vistas de Geisha de acero",
    "en": "Enlarge Steel geisha views",
    "eu": "Altzairuzko geisha: handitu bistak"
  },
  "Diseño conceptual de Geisha de acero en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Geisha de acero en resina gris, visto desde cuatro ángulos",
    "en": "Steel geisha: grey-resin concept design, seen from four angles",
    "eu": "Altzairuzko geisha: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Geisha de acero: vistas conceptuales en resina gris": {
    "es": "Geisha de acero: vistas conceptuales en resina gris",
    "en": "Steel geisha: grey-resin concept views",
    "eu": "Altzairuzko geisha: erretxina griseko bista kontzeptualak"
  },
  "Geisha de acero: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Geisha de acero: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Steel geisha: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Altzairuzko geisha: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Guardián dragón": {
    "es": "Guardián dragón",
    "en": "Dragon guardian",
    "eu": "Herensuge zaindaria"
  },
  "Guardián dragón ↗": {
    "es": "Guardián dragón ↗",
    "en": "Dragon guardian ↗",
    "eu": "Herensuge zaindaria ↗"
  },
  "Kuro Labs - Guardián dragón": {
    "es": "Kuro Labs - Guardián dragón",
    "en": "Kuro Labs - Dragon guardian",
    "eu": "Kuro Labs - Herensuge zaindaria"
  },
  "Un guardián con armadura de escamas y casco con cuernos, que sostiene una lanza larga mientras un dragón serpentino se enrosca en su brazo.": {
    "es": "Un guardián con armadura de escamas y casco con cuernos, que sostiene una lanza larga mientras un dragón serpentino se enrosca en su brazo.",
    "en": "A guardian in scale armor and a horned helmet, holding a long spear while a serpentine dragon coils around his arm.",
    "eu": "Ezkatazko armadura eta adarrekin kaskoa dituen zaindaria, lantza luzea eskuan duela, herensuge sugetsu bat besoan kiribilduta duelarik."
  },
  "Diseño conceptual con lanza larga y dragón enroscado.": {
    "es": "Diseño conceptual con lanza larga y dragón enroscado.",
    "en": "Concept design with a long spear and a coiled dragon.",
    "eu": "Lantza luzea eta kiribildutako herensugea dituen diseinu kontzeptuala."
  },
  "Lanza y dragón enroscado": {
    "es": "Lanza y dragón enroscado",
    "en": "Spear and coiled dragon",
    "eu": "Lantza eta kiribildutako herensugea"
  },
  "Guardián legendario": {
    "es": "Guardián legendario",
    "en": "Legendary guardian",
    "eu": "Zaindari legendarioa"
  },
  "Ver ficha de Guardián dragón": {
    "es": "Ver ficha de Guardián dragón",
    "en": "View Dragon guardian details",
    "eu": "Herensuge zaindaria: ikusi fitxa"
  },
  "Añadir Guardián dragón al carrito": {
    "es": "Añadir Guardián dragón al carrito",
    "en": "Add Dragon guardian to basket",
    "eu": "Herensuge zaindaria: gehitu saskira"
  },
  "Ampliar vistas de Guardián dragón": {
    "es": "Ampliar vistas de Guardián dragón",
    "en": "Enlarge Dragon guardian views",
    "eu": "Herensuge zaindaria: handitu bistak"
  },
  "Diseño conceptual de Guardián dragón en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Guardián dragón en resina gris, visto desde cuatro ángulos",
    "en": "Dragon guardian: grey-resin concept design, seen from four angles",
    "eu": "Herensuge zaindaria: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Guardián dragón: vistas conceptuales en resina gris": {
    "es": "Guardián dragón: vistas conceptuales en resina gris",
    "en": "Dragon guardian: grey-resin concept views",
    "eu": "Herensuge zaindaria: erretxina griseko bista kontzeptualak"
  },
  "Guardián dragón: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Guardián dragón: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Dragon guardian: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Herensuge zaindaria: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Kappa mecánico": {
    "es": "Kappa mecánico",
    "en": "Mechanical kappa",
    "eu": "Kappa mekanikoa"
  },
  "Kappa mecánico ↗": {
    "es": "Kappa mecánico ↗",
    "en": "Mechanical kappa ↗",
    "eu": "Kappa mekanikoa ↗"
  },
  "Kuro Labs - Kappa mecánico": {
    "es": "Kuro Labs - Kappa mecánico",
    "en": "Kuro Labs - Mechanical kappa",
    "eu": "Kuro Labs - Kappa mekanikoa"
  },
  "Una criatura de río con caparazón blindado, plato en la cabeza y un tridente. Las placas y los pistones la convierten en una máquina anfibia.": {
    "es": "Una criatura de río con caparazón blindado, plato en la cabeza y un tridente. Las placas y los pistones la convierten en una máquina anfibia.",
    "en": "A river creature with an armored shell, a dish on its head and a trident. Plates and pistons make it an amphibious machine.",
    "eu": "Maskor blindatua, buruan plater bat eta hiruhortza dituen ibaiko izakia. Plakek eta pistoiek makina anfibio bihurtzen dute."
  },
  "Diseño conceptual con caparazón blindado y tridente.": {
    "es": "Diseño conceptual con caparazón blindado y tridente.",
    "en": "Concept design with an armored shell and a trident.",
    "eu": "Maskor blindatua eta hiruhortza dituen diseinu kontzeptuala."
  },
  "Caparazón y tridente": {
    "es": "Caparazón y tridente",
    "en": "Shell and trident",
    "eu": "Maskor eta hiruhortza"
  },
  "Criatura de río mecánica": {
    "es": "Criatura de río mecánica",
    "en": "Mechanical river creature",
    "eu": "Ibaiko izaki mekanikoa"
  },
  "Ver ficha de Kappa mecánico": {
    "es": "Ver ficha de Kappa mecánico",
    "en": "View Mechanical kappa details",
    "eu": "Kappa mekanikoa: ikusi fitxa"
  },
  "Añadir Kappa mecánico al carrito": {
    "es": "Añadir Kappa mecánico al carrito",
    "en": "Add Mechanical kappa to basket",
    "eu": "Kappa mekanikoa: gehitu saskira"
  },
  "Ampliar vistas de Kappa mecánico": {
    "es": "Ampliar vistas de Kappa mecánico",
    "en": "Enlarge Mechanical kappa views",
    "eu": "Kappa mekanikoa: handitu bistak"
  },
  "Diseño conceptual de Kappa mecánico en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Kappa mecánico en resina gris, visto desde cuatro ángulos",
    "en": "Mechanical kappa: grey-resin concept design, seen from four angles",
    "eu": "Kappa mekanikoa: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Kappa mecánico: vistas conceptuales en resina gris": {
    "es": "Kappa mecánico: vistas conceptuales en resina gris",
    "en": "Mechanical kappa: grey-resin concept views",
    "eu": "Kappa mekanikoa: erretxina griseko bista kontzeptualak"
  },
  "Kappa mecánico: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Kappa mecánico: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Mechanical kappa: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Kappa mekanikoa: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Cazador de kusarigama": {
    "es": "Cazador de kusarigama",
    "en": "Kusarigama hunter",
    "eu": "Kusarigama ehiztaria"
  },
  "Cazador de kusarigama ↗": {
    "es": "Cazador de kusarigama ↗",
    "en": "Kusarigama hunter ↗",
    "eu": "Kusarigama ehiztaria ↗"
  },
  "Kuro Labs - Cazador de kusarigama": {
    "es": "Kuro Labs - Cazador de kusarigama",
    "en": "Kuro Labs - Kusarigama hunter",
    "eu": "Kuro Labs - Kusarigama ehiztaria"
  },
  "Un cazador encapuchado con una hoz de cadena y un peso de hierro. La capa rasgada y el equipo ligero le dan una silueta rápida y silenciosa.": {
    "es": "Un cazador encapuchado con una hoz de cadena y un peso de hierro. La capa rasgada y el equipo ligero le dan una silueta rápida y silenciosa.",
    "en": "A hooded hunter with a chain sickle and an iron weight. The torn cloak and light gear give it a fast, silent silhouette.",
    "eu": "Kapuxa, kate-igitaia eta burdinazko pisua dituen ehiztaria. Kapa urratuak eta ekipo arinak silueta azkar eta isila ematen diote."
  },
  "Diseño conceptual con kusarigama y capa rasgada.": {
    "es": "Diseño conceptual con kusarigama y capa rasgada.",
    "en": "Concept design with a kusarigama and a torn cloak.",
    "eu": "Kusarigama eta kapa urratua dituen diseinu kontzeptuala."
  },
  "Hoz con cadena y peso": {
    "es": "Hoz con cadena y peso",
    "en": "Sickle with chain and weight",
    "eu": "Kate eta pisua duen igitaia"
  },
  "Cazador encapuchado": {
    "es": "Cazador encapuchado",
    "en": "Hooded hunter",
    "eu": "Kapuxadun ehiztaria"
  },
  "Ver ficha de Cazador de kusarigama": {
    "es": "Ver ficha de Cazador de kusarigama",
    "en": "View Kusarigama hunter details",
    "eu": "Kusarigama ehiztaria: ikusi fitxa"
  },
  "Añadir Cazador de kusarigama al carrito": {
    "es": "Añadir Cazador de kusarigama al carrito",
    "en": "Add Kusarigama hunter to basket",
    "eu": "Kusarigama ehiztaria: gehitu saskira"
  },
  "Ampliar vistas de Cazador de kusarigama": {
    "es": "Ampliar vistas de Cazador de kusarigama",
    "en": "Enlarge Kusarigama hunter views",
    "eu": "Kusarigama ehiztaria: handitu bistak"
  },
  "Diseño conceptual de Cazador de kusarigama en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Cazador de kusarigama en resina gris, visto desde cuatro ángulos",
    "en": "Kusarigama hunter: grey-resin concept design, seen from four angles",
    "eu": "Kusarigama ehiztaria: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Cazador de kusarigama: vistas conceptuales en resina gris": {
    "es": "Cazador de kusarigama: vistas conceptuales en resina gris",
    "en": "Kusarigama hunter: grey-resin concept views",
    "eu": "Kusarigama ehiztaria: erretxina griseko bista kontzeptualak"
  },
  "Cazador de kusarigama: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Cazador de kusarigama: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Kusarigama hunter: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Kusarigama ehiztaria: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Shinobi de humo": {
    "es": "Shinobi de humo",
    "en": "Smoke shinobi",
    "eu": "Keazko shinobia"
  },
  "Shinobi de humo ↗": {
    "es": "Shinobi de humo ↗",
    "en": "Smoke shinobi ↗",
    "eu": "Keazko shinobia ↗"
  },
  "Kuro Labs - Shinobi de humo": {
    "es": "Kuro Labs - Shinobi de humo",
    "en": "Kuro Labs - Smoke shinobi",
    "eu": "Kuro Labs - Keazko shinobia"
  },
  "Un shinobi agachado, con bufanda al viento, dos hojas cortas y estelas de humo esculpidas alrededor de las piernas. Lleva una máscara oni en la cadera.": {
    "es": "Un shinobi agachado, con bufanda al viento, dos hojas cortas y estelas de humo esculpidas alrededor de las piernas. Lleva una máscara oni en la cadera.",
    "en": "A crouching shinobi with a flowing scarf, two short blades and sculpted smoke trails around the legs. An oni mask hangs at the hip.",
    "eu": "Makurtuta dagoen shinobia, mahuka haizean, bi xafla labur eta hanketan inguruan landutako kea dituela. Oni maskara bat gerrian zintzilik dauka."
  },
  "Diseño conceptual con dos hojas cortas y humo esculpido.": {
    "es": "Diseño conceptual con dos hojas cortas y humo esculpido.",
    "en": "Concept design with two short blades and sculpted smoke.",
    "eu": "Bi xafla labur eta landutako kea dituen diseinu kontzeptuala."
  },
  "Dos hojas y humo esculpido": {
    "es": "Dos hojas y humo esculpido",
    "en": "Two blades and sculpted smoke",
    "eu": "Bi xafla eta landutako kea"
  },
  "Ninja ágil": {
    "es": "Ninja ágil",
    "en": "Agile ninja",
    "eu": "Ninja arina"
  },
  "Ver ficha de Shinobi de humo": {
    "es": "Ver ficha de Shinobi de humo",
    "en": "View Smoke shinobi details",
    "eu": "Keazko shinobia: ikusi fitxa"
  },
  "Añadir Shinobi de humo al carrito": {
    "es": "Añadir Shinobi de humo al carrito",
    "en": "Add Smoke shinobi to basket",
    "eu": "Keazko shinobia: gehitu saskira"
  },
  "Ampliar vistas de Shinobi de humo": {
    "es": "Ampliar vistas de Shinobi de humo",
    "en": "Enlarge Smoke shinobi views",
    "eu": "Keazko shinobia: handitu bistak"
  },
  "Diseño conceptual de Shinobi de humo en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Shinobi de humo en resina gris, visto desde cuatro ángulos",
    "en": "Smoke shinobi: grey-resin concept design, seen from four angles",
    "eu": "Keazko shinobia: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Shinobi de humo: vistas conceptuales en resina gris": {
    "es": "Shinobi de humo: vistas conceptuales en resina gris",
    "en": "Smoke shinobi: grey-resin concept views",
    "eu": "Keazko shinobia: erretxina griseko bista kontzeptualak"
  },
  "Shinobi de humo: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Shinobi de humo: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Smoke shinobi: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Keazko shinobia: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Emperador oni": {
    "es": "Emperador oni",
    "en": "Oni emperor",
    "eu": "Oni enperadorea"
  },
  "Emperador oni ↗": {
    "es": "Emperador oni ↗",
    "en": "Oni emperor ↗",
    "eu": "Oni enperadorea ↗"
  },
  "Kuro Labs - Emperador oni": {
    "es": "Kuro Labs - Emperador oni",
    "en": "Kuro Labs - Oni emperor",
    "eu": "Kuro Labs - Oni enperadorea"
  },
  "Un oni de rango imperial con corona de cuernos, armadura de placas y una gran capa. Apoya las manos sobre un espadón clavado en la peana.": {
    "es": "Un oni de rango imperial con corona de cuernos, armadura de placas y una gran capa. Apoya las manos sobre un espadón clavado en la peana.",
    "en": "An imperial-rank oni with a crown of horns, plate armor and a great cloak. Both hands rest on a greatsword planted in the base.",
    "eu": "Maila inperialeko onia, adar-koroa, plakazko armadura eta kapa handi batekin. Eskuak oinarrian sartutako ezpata handi baten gainean ditu."
  },
  "Diseño conceptual con espadón y capa imperial.": {
    "es": "Diseño conceptual con espadón y capa imperial.",
    "en": "Concept design with a greatsword and an imperial cloak.",
    "eu": "Ezpata handia eta kapa inperiala dituen diseinu kontzeptuala."
  },
  "Espadón y capa imperial": {
    "es": "Espadón y capa imperial",
    "en": "Greatsword and imperial cloak",
    "eu": "Ezpata handia eta kapa inperiala"
  },
  "Oni imperial": {
    "es": "Oni imperial",
    "en": "Imperial oni",
    "eu": "Oni inperiala"
  },
  "Ver ficha de Emperador oni": {
    "es": "Ver ficha de Emperador oni",
    "en": "View Oni emperor details",
    "eu": "Oni enperadorea: ikusi fitxa"
  },
  "Añadir Emperador oni al carrito": {
    "es": "Añadir Emperador oni al carrito",
    "en": "Add Oni emperor to basket",
    "eu": "Oni enperadorea: gehitu saskira"
  },
  "Ampliar vistas de Emperador oni": {
    "es": "Ampliar vistas de Emperador oni",
    "en": "Enlarge Oni emperor views",
    "eu": "Oni enperadorea: handitu bistak"
  },
  "Diseño conceptual de Emperador oni en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Emperador oni en resina gris, visto desde cuatro ángulos",
    "en": "Oni emperor: grey-resin concept design, seen from four angles",
    "eu": "Oni enperadorea: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Emperador oni: vistas conceptuales en resina gris": {
    "es": "Emperador oni: vistas conceptuales en resina gris",
    "en": "Oni emperor: grey-resin concept views",
    "eu": "Oni enperadorea: erretxina griseko bista kontzeptualak"
  },
  "Emperador oni: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Emperador oni: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Oni emperor: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Oni enperadorea: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "18 DISEÑOS": {
    "es": "18 DISEÑOS",
    "en": "18 DESIGNS",
    "eu": "18 DISEINU"
  },
  "18 DISEÑOS / SIN COLOR": {
    "es": "18 DISEÑOS / SIN COLOR",
    "en": "18 DESIGNS / UNPAINTED",
    "eu": "18 DISEINU / MARGOTU GABE"
  },
  "18 diseños de ejemplo": {
    "es": "18 diseños de ejemplo",
    "en": "18 example designs",
    "eu": "18 adibideko diseinu"
  },
  "Inicio": {
    "es": "Inicio",
    "en": "Home",
    "eu": "Hasiera"
  },
  "Catálogo": {
    "es": "Catálogo",
    "en": "Catalogue",
    "eu": "Katalogoa"
  },
  "Colecciones": {
    "es": "Colecciones",
    "en": "Collections",
    "eu": "Bildumak"
  },
  /* Páginas separadas: Galería y Próximo drop. */
  "Galería": {
    "es": "Galería",
    "en": "Gallery",
    "eu": "Galeria"
  },
  "Próximo drop": {
    "es": "Próximo drop",
    "en": "Next drop",
    "eu": "Hurrengo dropa"
  },
  "Kuro Labs — Galería oni": {
    "es": "Kuro Labs — Galería oni",
    "en": "Kuro Labs - Oni gallery",
    "eu": "Kuro Labs - Oni galeria"
  },
  "Kuro Labs — Próximo drop": {
    "es": "Kuro Labs — Próximo drop",
    "en": "Kuro Labs - Next drop",
    "eu": "Kuro Labs - Hurrengo dropa"
  },
  "Noticias": {
    "es": "Noticias",
    "en": "News",
    "eu": "Berriak"
  },
  "Contacto": {
    "es": "Contacto",
    "en": "Contact",
    "eu": "Kontaktua"
  },
  "Idioma": {
    "es": "Idioma",
    "en": "Language",
    "eu": "Hizkuntza"
  },
  "Abrir menú": {
    "es": "Abrir menú",
    "en": "Open menu",
    "eu": "Ireki menua"
  },
  "Cerrar menú": {
    "es": "Cerrar menú",
    "en": "Close menu",
    "eu": "Itxi menua"
  },
  "Navegación principal": {
    "es": "Navegación principal",
    "en": "Main navigation",
    "eu": "Nabigazio nagusia"
  },
  "Kuro Labs, inicio": {
    "es": "Kuro Labs, inicio",
    "en": "Kuro Labs, home",
    "eu": "Kuro Labs, hasiera"
  },
  "Activar modo claro": {
    "es": "Activar modo claro",
    "en": "Switch to light mode",
    "eu": "Aktibatu modu argia"
  },
  "Activar modo oscuro": {
    "es": "Activar modo oscuro",
    "en": "Switch to dark mode",
    "eu": "Aktibatu modu iluna"
  },
  "Claro ◐": {
    "es": "Claro ◐",
    "en": "Light ◐",
    "eu": "Argia ◐"
  },
  "Oscuro ◑": {
    "es": "Oscuro ◑",
    "en": "Dark ◑",
    "eu": "Iluna ◑"
  },
  "Cesta": {
    "es": "Cesta",
    "en": "Basket",
    "eu": "Saskia"
  },
  "Abrir carrito": {
    "es": "Abrir carrito",
    "en": "Open basket",
    "eu": "Ireki saskia"
  },
  "Cerrar carrito": {
    "es": "Cerrar carrito",
    "en": "Close basket",
    "eu": "Itxi saskia"
  },
  "Cerrar": {
    "es": "Cerrar",
    "en": "Close",
    "eu": "Itxi"
  },
  "Tu carrito": {
    "es": "Tu carrito",
    "en": "Your basket",
    "eu": "Zure saskia"
  },
  "CESTA / DEMO": {
    "es": "CESTA / DEMO",
    "en": "BASKET / DEMO",
    "eu": "SASKIA / DEMO"
  },
  "Simulación de portfolio. Precios ficticios, sin venta ni pago.": {
    "es": "Simulación de portfolio. Precios ficticios, sin venta ni pago.",
    "en": "Portfolio demo. Fictional prices, no sales or payments.",
    "eu": "Portfolioaren demoa. Fikziozko prezioak, salmentarik eta ordainketarik gabe."
  },
  "Total de ejemplo": {
    "es": "Total de ejemplo",
    "en": "Example total",
    "eu": "Adibideko guztizkoa"
  },
  "Vaciar carrito": {
    "es": "Vaciar carrito",
    "en": "Empty basket",
    "eu": "Hustu saskia"
  },
  "Añadir +": {
    "es": "Añadir +",
    "en": "Add +",
    "eu": "Gehitu +"
  },
  "Añadir a la cesta +": {
    "es": "Añadir a la cesta +",
    "en": "Add to basket +",
    "eu": "Gehitu saskira +"
  },
  "Añadido a tu cesta": {
    "es": "Añadido a tu cesta",
    "en": "Added to your basket",
    "eu": "Zure saskira gehituta"
  },
  "artículos": {
    "es": "artículos",
    "en": "items",
    "eu": "artikulu"
  },
  "ud.": {
    "es": "ud.",
    "en": "unit",
    "eu": "unitatea"
  },
  "Restar una unidad": {
    "es": "Restar una unidad",
    "en": "Remove one unit",
    "eu": "Kendu unitate bat"
  },
  "Añadir una unidad": {
    "es": "Añadir una unidad",
    "en": "Add one unit",
    "eu": "Gehitu unitate bat"
  },
  "Cantidad": {
    "es": "Cantidad",
    "en": "Quantity",
    "eu": "Kopurua"
  },
  "Quitar": {
    "es": "Quitar",
    "en": "Remove",
    "eu": "Kendu"
  },
  "Tu cesta está vacía. Añade un diseño desde el catálogo.": {
    "es": "Tu cesta está vacía. Añade un diseño desde el catálogo.",
    "en": "Your basket is empty. Add a design from the catalogue.",
    "eu": "Zure saskia hutsik dago. Gehitu diseinu bat katalogotik."
  },
  "Máximo de 99 unidades por diseño.": {
    "es": "Máximo de 99 unidades por diseño.",
    "en": "Maximum of 99 units per design.",
    "eu": "Gehienez 99 unitate diseinu bakoitzeko."
  },
  "Precio ficticio": {
    "es": "Precio ficticio",
    "en": "Fictional price",
    "eu": "Fikziozko prezioa"
  },
  "Colección de ejemplo": {
    "es": "Colección de ejemplo",
    "en": "Example collection",
    "eu": "Adibideko bilduma"
  },
  "Todas": {
    "es": "Todas",
    "en": "All",
    "eu": "Guztiak"
  },
  "Armadura": {
    "es": "Armadura",
    "en": "Armour",
    "eu": "Armadura"
  },
  "Sigilo": {
    "es": "Sigilo",
    "en": "Stealth",
    "eu": "Isiltasuna"
  },
  "Todos los precios": {
    "es": "Todos los precios",
    "en": "All prices",
    "eu": "Prezio guztiak"
  },
  "Hasta 50 €": {
    "es": "Hasta 50 €",
    "en": "Up to €50",
    "eu": "50 € arte"
  },
  "Hasta 80 €": {
    "es": "Hasta 80 €",
    "en": "Up to €80",
    "eu": "80 € arte"
  },
  "Hasta 100 €": {
    "es": "Hasta 100 €",
    "en": "Up to €100",
    "eu": "100 € arte"
  },
  "Novedades": {
    "es": "Novedades",
    "en": "New arrivals",
    "eu": "Berriak"
  },
  "Solo novedades": {
    "es": "Solo novedades",
    "en": "Only new arrivals",
    "eu": "Berriak soilik"
  },
  "Ordenar": {
    "es": "Ordenar",
    "en": "Sort",
    "eu": "Ordenatu"
  },
  "Orden original": {
    "es": "Orden original",
    "en": "Original order",
    "eu": "Jatorrizko ordena"
  },
  "Novedades primero": {
    "es": "Novedades primero",
    "en": "Newest first",
    "eu": "Berriak lehenengo"
  },
  "Precio: de menor a mayor": {
    "es": "Precio: de menor a mayor",
    "en": "Price: low to high",
    "eu": "Prezioa: txikitik handira"
  },
  "Precio: de mayor a menor": {
    "es": "Precio: de mayor a menor",
    "en": "Price: high to low",
    "eu": "Prezioa: handitik txikira"
  },
  "Nombre A-Z": {
    "es": "Nombre A-Z",
    "en": "Name A-Z",
    "eu": "Izena A-Z"
  },
  "Nuevo": {
    "es": "Nuevo",
    "en": "New",
    "eu": "Berria"
  },
  "Restablecer": {
    "es": "Restablecer",
    "en": "Reset",
    "eu": "Berrezarri"
  },
  "Filtros": {"es": "Filtros", "en": "Filters", "eu": "Iragazkiak"},
  "Buscar diseño": {
    "es": "Buscar diseño",
    "en": "Search designs",
    "eu": "Bilatu diseinua"
  },
  "Nombre, arma o colección…": {
    "es": "Nombre, arma o colección…",
    "en": "Name, weapon or collection…",
    "eu": "Izena, arma edo bilduma…"
  },
  "diseños de ejemplo": {
    "es": "diseños de ejemplo",
    "en": "example designs",
    "eu": "adibideko diseinu"
  },
  "4 diseños de ejemplo": {
    "es": "4 diseños de ejemplo",
    "en": "4 example designs",
    "eu": "4 adibideko diseinu"
  },
  "No hay diseños con estos filtros. Prueba otra combinación.": {
    "es": "No hay diseños con estos filtros. Prueba otra combinación.",
    "en": "No designs match these filters. Try another combination.",
    "eu": "Ez dago iragazki hauekin bat datorren diseinurik. Saiatu beste konbinazio batekin."
  },
  "CATÁLOGO": {
    "es": "CATÁLOGO",
    "en": "CATALOGUE",
    "eu": "KATALOGOA"
  },
  "CATÁLOGO / DEMOSTRACIÓN": {
    "es": "CATÁLOGO / DEMOSTRACIÓN",
    "en": "CATALOGUE / DEMO",
    "eu": "KATALOGOA / DEMOA"
  },
  "COLECCIONES": {
    "es": "COLECCIONES",
    "en": "COLLECTIONS",
    "eu": "BILDUMAK"
  },
  "COLLECTION": {
    "es": "COLLECTION",
    "en": "COLLECTION",
    "eu": "BILDUMA"
  },
  "COLLECTIONS": {
    "es": "COLLECTIONS",
    "en": "COLLECTIONS",
    "eu": "BILDUMAK"
  },
  "NOTICIAS": {
    "es": "NOTICIAS",
    "en": "NEWS",
    "eu": "BERRIAK"
  },
  "UPDATES": {
    "es": "UPDATES",
    "en": "UPDATES",
    "eu": "BERRIAK"
  },
  "04 DISEÑOS": {
    "es": "04 DISEÑOS",
    "en": "04 DESIGNS",
    "eu": "04 DISEINU"
  },
  "04 DISEÑOS / SIN COLOR": {
    "es": "04 DISEÑOS / SIN COLOR",
    "en": "04 DESIGNS / UNPAINTED",
    "eu": "04 DISEINU / MARGOTU GABE"
  },
  "ARMADURA / DEMO": {
    "es": "ARMADURA / DEMO",
    "en": "ARMOUR / DEMO",
    "eu": "ARMADURA / DEMO"
  },
  "SIGILO / DEMO": {
    "es": "SIGILO / DEMO",
    "en": "STEALTH / DEMO",
    "eu": "ISILTASUNA / DEMO"
  },
  "Samurái": {
    "es": "Samurái",
    "en": "Samurai",
    "eu": "Samuraia"
  },
  "Oni con maza": {
    "es": "Oni con maza",
    "en": "Oni with mace",
    "eu": "Mazodun onia"
  },
  "Ninja": {
    "es": "Ninja",
    "en": "Ninja",
    "eu": "Ninja"
  },
  "Señor de guerra": {
    "es": "Señor de guerra",
    "en": "Warlord",
    "eu": "Gerra-jauna"
  },
  "Dos espadas": {
    "es": "Dos espadas",
    "en": "Two swords",
    "eu": "Bi ezpata"
  },
  "Armadura pesada": {
    "es": "Armadura pesada",
    "en": "Heavy armour",
    "eu": "Armadura astuna"
  },
  "Katana y capa": {
    "es": "Katana y capa",
    "en": "Katana and cloak",
    "eu": "Katana eta kapa"
  },
  "Arma de asta": {
    "es": "Arma de asta",
    "en": "Polearm",
    "eu": "Arma luzea"
  },
  "Diseño conceptual con dos espadas.": {
    "es": "Diseño conceptual con dos espadas.",
    "en": "Concept design with two swords.",
    "eu": "Bi ezpata dituen diseinu kontzeptuala."
  },
  "Diseño conceptual con armadura pesada y maza.": {
    "es": "Diseño conceptual con armadura pesada y maza.",
    "en": "Concept design with heavy armour and a mace.",
    "eu": "Armadura astuna eta mazoa dituen diseinu kontzeptuala."
  },
  "Diseño conceptual con katana y capa.": {
    "es": "Diseño conceptual con katana y capa.",
    "en": "Concept design with a katana and cloak.",
    "eu": "Katana eta kapa dituen diseinu kontzeptuala."
  },
  "Diseño conceptual con arma de asta.": {
    "es": "Diseño conceptual con arma de asta.",
    "en": "Concept design with a polearm.",
    "eu": "Arma luzea duen diseinu kontzeptuala."
  },
  "Explora los diseños oni. Prueba los filtros y crea tu cesta de ejemplo.": {
    "es": "Explora los diseños oni. Prueba los filtros y crea tu cesta de ejemplo.",
    "en": "Explore the oni designs. Try the filters and build your example basket.",
    "eu": "Arakatu oni diseinuak. Probatu iragazkiak eta sortu zure adibideko saskia."
  },
  "Dieciocho diseños oni para probar tu cesta. Una tienda de ejemplo, sin compras reales.": {
    "es": "Dieciocho diseños oni para probar tu cesta. Una tienda de ejemplo, sin compras reales.",
    "en": "Eighteen oni designs to try your basket. A demo shop, no real purchases.",
    "eu": "Hemezortzi oni diseinu zure saskia probatzeko. Adibideko denda, benetako erosketarik gabe."
  },
  "Diseños conceptuales generados con IA. Precios y colecciones de ejemplo, sin disponibilidad comercial.": {
    "es": "Diseños conceptuales generados con IA. Precios y colecciones de ejemplo, sin disponibilidad comercial.",
    "en": "AI-generated concept designs. Example prices and collections, not commercially available.",
    "eu": "AA bidez sortutako diseinu kontzeptualak. Adibideko prezioak eta bildumak, merkaturatu gabe."
  },
  "Diseño conceptual. Precio ficticio, sin venta real.": {
    "es": "Diseño conceptual. Precio ficticio, sin venta real.",
    "en": "Concept design. Fictional price, no real sales.",
    "eu": "Diseinu kontzeptuala. Fikziozko prezioa, benetako salmentarik gabe."
  },
  "DISEÑO CONCEPTUAL / DEMO": {
    "es": "DISEÑO CONCEPTUAL / DEMO",
    "en": "CONCEPT DESIGN / DEMO",
    "eu": "DISEINU KONTZEPTUALA / DEMO"
  },
  "Diseño conceptual / demo": {
    "es": "Diseño conceptual / demo",
    "en": "Concept design / demo",
    "eu": "Diseinu kontzeptuala / demo"
  },
  "Nombre pendiente": {
    "es": "Nombre pendiente",
    "en": "Name pending",
    "eu": "Izena zehaztu gabe"
  },
  "Noticia pendiente": {
    "es": "Noticia pendiente",
    "en": "News pending",
    "eu": "Berria zehaztu gabe"
  },
  "IMAGEN PENDIENTE": {
    "es": "IMAGEN PENDIENTE",
    "en": "IMAGE PENDING",
    "eu": "IRUDIA ZEHAZTU GABE"
  },
  "Este espacio queda preparado para presentar las futuras colecciones de Kuro Labs.": {
    "es": "Este espacio queda preparado para presentar las futuras colecciones de Kuro Labs.",
    "en": "This space is ready for future Kuro Labs collections.",
    "eu": "Gune hau Kuro Labs-en etorkizuneko bildumak aurkezteko prestatuta dago."
  },
  "Espacio preparado para futuras noticias y novedades de Kuro Labs.": {
    "es": "Espacio preparado para futuras noticias y novedades de Kuro Labs.",
    "en": "Space ready for future Kuro Labs news and updates.",
    "eu": "Kuro Labs-en etorkizuneko berri eta nobedadeetarako prestatutako gunea."
  },
  "FUTURE": {
    "es": "FUTURE",
    "en": "FUTURE",
    "eu": "ETORKIZUNEKO"
  },
  "DEMONS": {
    "es": "DEMONS",
    "en": "DEMONS",
    "eu": "DEABRUAK"
  },
  "Figuras 3D inspiradas en la estética oni japonesa, reinterpretada desde una visión futurista y tecnológica.": {
    "es": "Figuras 3D inspiradas en la estética oni japonesa, reinterpretada desde una visión futurista y tecnológica.",
    "en": "3D figures inspired by Japanese oni aesthetics, reimagined through a futuristic, technological vision.",
    "eu": "Japoniako oni estetikan inspiratutako 3D figurak, ikuspegi futurista eta teknologikotik berrinterpretatuak."
  },
  "Ver catálogo": {
    "es": "Ver catálogo",
    "en": "View catalogue",
    "eu": "Ikusi katalogoa"
  },
  "Ver catálogo ↗": {
    "es": "Ver catálogo ↗",
    "en": "View catalogue ↗",
    "eu": "Ikusi katalogoa ↗"
  },
  "VER CATÁLOGO ↗": {
    "es": "VER CATÁLOGO ↗",
    "en": "VIEW CATALOGUE ↗",
    "eu": "IKUSI KATALOGOA ↗"
  },
  "Ver galería oni": {
    "es": "Ver galería oni",
    "en": "View oni gallery",
    "eu": "Ikusi oni galeria"
  },
  "Espacio reservado para imagen principal": {
    "es": "Espacio reservado para imagen principal",
    "en": "Space reserved for the main image",
    "eu": "Irudi nagusirako gordetako gunea"
  },
  "IMAGEN PRINCIPAL": {
    "es": "IMAGEN PRINCIPAL",
    "en": "MAIN IMAGE",
    "eu": "IRUDI NAGUSIA"
  },
  "ESPACIO RESERVADO": {
    "es": "ESPACIO RESERVADO",
    "en": "RESERVED SPACE",
    "eu": "GORDETAKO GUNEA"
  },
  "UNDEFINED": {
    "es": "UNDEFINED",
    "en": "UNDEFINED",
    "eu": "ZEHAZTU GABE"
  },
  "SCROLL": {
    "es": "SCROLL",
    "en": "SCROLL",
    "eu": "JARRAITU BEHERA"
  },
  "CONCEPT SERIES / 001": {
    "es": "CONCEPT SERIES / 001",
    "en": "CONCEPT SERIES / 001",
    "eu": "SERIE KONTZEPTUALA / 001"
  },
  "ONI / RESINA": {
    "es": "ONI / RESINA",
    "en": "ONI / RESIN",
    "eu": "ONI / ERRETXINA"
  },
  "Setenta y dos diseños. Setenta y dos miradas. Una misma esencia oni.": {
    "es": "Setenta y dos diseños. Setenta y dos miradas. Una misma esencia oni.",
    "en": "Seventy-two designs. Seventy-two perspectives. One oni spirit.",
    "eu": "Hirurogeita hamabi diseinu. Hirurogeita hamabi begirada. Oni esentzia bera."
  },
  "GALERÍA CONCEPTUAL": {
    "es": "GALERÍA CONCEPTUAL",
    "en": "CONCEPT GALLERY",
    "eu": "GALERIA KONTZEPTUALA"
  },
  "Imágenes conceptuales generadas con IA. No son modelos 3D ni archivos STL imprimibles; las vistas son orientativas, no planos ortográficos. Sin precio ni disponibilidad comercial.": {
    "es": "Imágenes conceptuales generadas con IA. No son modelos 3D ni archivos STL imprimibles; las vistas son orientativas, no planos ortográficos. Sin precio ni disponibilidad comercial.",
    "en": "AI-generated concept images. Not 3D models or printable STL files; views are illustrative, not orthographic plans. No commercial pricing or availability.",
    "eu": "AA bidez sortutako irudi kontzeptualak. Ez dira 3D ereduak, ezta inprimatzeko STL fitxategiak ere; bistak orientagarriak dira, ez plano ortografikoak. Prezio eta eskuragarritasun komertzialik gabe."
  },
  "THE LAB": {
    "es": "THE LAB",
    "en": "THE LAB",
    "eu": "LABORATEGIA"
  },
  "ENTRE LA": {
    "es": "ENTRE LA",
    "en": "BETWEEN",
    "eu": "ARTEAN:"
  },
  "LEYENDA": {
    "es": "LEYENDA",
    "en": "LEGEND",
    "eu": "KONDAIRA"
  },
  "Y EL FUTURO.": {
    "es": "Y EL FUTURO.",
    "en": "AND THE FUTURE.",
    "eu": "ETA ETORKIZUNA."
  },
  "Kuro Labs nace como un espacio visual preparado para explorar la figura, la tecnología y la estética oni desde una perspectiva contemporánea.": {
    "es": "Kuro Labs nace como un espacio visual preparado para explorar la figura, la tecnología y la estética oni desde una perspectiva contemporánea.",
    "en": "Kuro Labs is a visual space for exploring figures, technology and oni aesthetics from a contemporary perspective.",
    "eu": "Kuro Labs figurak, teknologia eta oni estetika ikuspegi garaikidetik aztertzeko gune bisuala da."
  },
  "Este espacio queda preparado para incorporar posteriormente la historia y el manifiesto oficial de la marca.": {
    "es": "Este espacio queda preparado para incorporar posteriormente la historia y el manifiesto oficial de la marca.",
    "en": "This space is ready for the brand's future official story and manifesto.",
    "eu": "Gune hau markaren historia eta manifestu ofiziala aurrerago gehitzeko prestatuta dago."
  },
  "Descubrir Kuro Labs": {
    "es": "Descubrir Kuro Labs",
    "en": "Discover Kuro Labs",
    "eu": "Ezagutu Kuro Labs"
  },
  "OBJECT DATA": {
    "es": "OBJECT DATA",
    "en": "OBJECT DATA",
    "eu": "OBJEKTUAREN DATUAK"
  },
  "CONCEPTO": {
    "es": "CONCEPTO",
    "en": "CONCEPT",
    "eu": "KONTZEPTUA"
  },
  "HISTORIA / FILOSOFÍA": {
    "es": "HISTORIA / FILOSOFÍA",
    "en": "STORY / PHILOSOPHY",
    "eu": "HISTORIA / FILOSOFIA"
  },
  "Espacio reservado para incorporar la información oficial sobre Kuro Labs, su concepto, proceso y filosofía.": {
    "es": "Espacio reservado para incorporar la información oficial sobre Kuro Labs, su concepto, proceso y filosofía.",
    "en": "Space reserved for official information about Kuro Labs, its concept, process and philosophy.",
    "eu": "Kuro Labs-en informazio ofiziala, kontzeptua, prozesua eta filosofia gehitzeko gordetako gunea."
  },
  "HABLEMOS / CONTACTO": {
    "es": "HABLEMOS / CONTACTO",
    "en": "LET'S TALK / CONTACT",
    "eu": "HITZ EGIN DEZAGUN / KONTAKTUA"
  },
  "ENTRA EN": {
    "es": "ENTRA EN",
    "en": "ENTER",
    "eu": "SARTU"
  },
  "EL LAB.": {
    "es": "EL LAB.",
    "en": "THE LAB.",
    "eu": "LABORATEGIAN."
  },
  "Formulario de demostración. Comprueba los campos, pero no envía ni guarda tus datos.": {
    "es": "Formulario de demostración. Comprueba los campos, pero no envía ni guarda tus datos.",
    "en": "Demo form. Checks the fields but does not send or save your data.",
    "eu": "Demo inprimakia. Eremuak egiaztatzen ditu, baina ez ditu zure datuak bidaltzen edo gordetzen."
  },
  "Todos los campos son obligatorios.": {
    "es": "Todos los campos son obligatorios.",
    "en": "All fields are required.",
    "eu": "Eremu guztiak nahitaezkoak dira."
  },
  "Nombre": {
    "es": "Nombre",
    "en": "Name",
    "eu": "Izena"
  },
  "Email": {
    "es": "Email",
    "en": "Email",
    "eu": "Posta elektronikoa"
  },
  "Mensaje": {
    "es": "Mensaje",
    "en": "Message",
    "eu": "Mezua"
  },
  "Entre 10 y 2000 caracteres.": {
    "es": "Entre 10 y 2000 caracteres.",
    "en": "Between 10 and 2000 characters.",
    "eu": "10 eta 2000 karaktere artean."
  },
  "Validar mensaje ↗": {
    "es": "Validar mensaje ↗",
    "en": "Validate message ↗",
    "eu": "Egiaztatu mezua ↗"
  },
  "Este campo es obligatorio.": {
    "es": "Este campo es obligatorio.",
    "en": "This field is required.",
    "eu": "Eremu hau nahitaezkoa da."
  },
  "Escribe al menos 2 caracteres.": {
    "es": "Escribe al menos 2 caracteres.",
    "en": "Enter at least 2 characters.",
    "eu": "Idatzi gutxienez 2 karaktere."
  },
  "Escribe un email válido, por ejemplo nombre@dominio.com.": {
    "es": "Escribe un email válido, por ejemplo nombre@dominio.com.",
    "en": "Enter a valid email, for example name@domain.com.",
    "eu": "Idatzi baliozko posta elektroniko bat, adibidez izena@domeinua.com."
  },
  "Escribe un mensaje de al menos 10 caracteres.": {
    "es": "Escribe un mensaje de al menos 10 caracteres.",
    "en": "Enter a message of at least 10 characters.",
    "eu": "Idatzi gutxienez 10 karaktereko mezua."
  },
  "Revisa los campos marcados antes de continuar.": {
    "es": "Revisa los campos marcados antes de continuar.",
    "en": "Check the marked fields before continuing.",
    "eu": "Egiaztatu markatutako eremuak jarraitu aurretik."
  },
  "Campos correctos. Esta demo no envía el mensaje: falta conectar un servicio de envío.": {
    "es": "Campos correctos. Esta demo no envía el mensaje: falta conectar un servicio de envío.",
    "en": "Fields are valid. This demo does not send the message: a sending service is not connected.",
    "eu": "Eremuak zuzenak dira. Demo honek ez du mezua bidaltzen: bidalketa-zerbitzua konektatu behar da."
  },
  "FUTURE OBJECTS / ONI AESTHETICS": {
    "es": "FUTURE OBJECTS / ONI AESTHETICS",
    "en": "FUTURE OBJECTS / ONI AESTHETICS",
    "eu": "ETORKIZUNEKO OBJEKTUAK / ONI ESTETIKA"
  },
  "ALL RIGHTS RESERVED": {
    "es": "ALL RIGHTS RESERVED",
    "en": "ALL RIGHTS RESERVED",
    "eu": "ESKUBIDE GUZTIAK ERRESERBATUTA"
  },
  "← Volver al catálogo": {
    "es": "← Volver al catálogo",
    "en": "← Back to catalogue",
    "eu": "← Itzuli katalogora"
  },
  "Ampliar imagen": {
    "es": "Ampliar imagen",
    "en": "Enlarge image",
    "eu": "Handitu irudia"
  },
  "Pulsa la imagen para ampliar las cuatro vistas.": {
    "es": "Pulsa la imagen para ampliar las cuatro vistas.",
    "en": "Click the image to enlarge the four views.",
    "eu": "Sakatu irudia lau bistak handitzeko."
  },
  "Concepto": {
    "es": "Concepto",
    "en": "Concept",
    "eu": "Kontzeptua"
  },
  "Oni futurista": {
    "es": "Oni futurista",
    "en": "Futuristic oni",
    "eu": "Oni futurista"
  },
  "Acabado visual": {
    "es": "Acabado visual",
    "en": "Visual finish",
    "eu": "Ikusizko akabera"
  },
  "Resina gris sin pintar": {
    "es": "Resina gris sin pintar",
    "en": "Unpainted grey resin",
    "eu": "Margotu gabeko erretxina grisa"
  },
  "Rasgo principal": {
    "es": "Rasgo principal",
    "en": "Main feature",
    "eu": "Ezaugarri nagusia"
  },
  "Estado": {
    "es": "Estado",
    "en": "Status",
    "eu": "Egoera"
  },
  "Más diseños oni": {
    "es": "Más diseños oni",
    "en": "More oni designs",
    "eu": "Oni diseinu gehiago"
  },
  "Una reinterpretación futurista del samurái oni. Sus dos espadas y su armadura definen una silueta preparada para una colección conceptual.": {
    "es": "Una reinterpretación futurista del samurái oni. Sus dos espadas y su armadura definen una silueta preparada para una colección conceptual.",
    "en": "A futuristic take on the oni samurai. Two swords and armour define a silhouette for a concept collection.",
    "eu": "Oni samuraiaren berrinterpretazio futurista. Bi ezpatek eta armadurak bilduma kontzeptual baterako silueta definitzen dute."
  },
  "Un oni de armadura pesada y maza. El volumen de la armadura y la fuerza de su postura exploran el lado más contundente de esta serie conceptual.": {
    "es": "Un oni de armadura pesada y maza. El volumen de la armadura y la fuerza de su postura exploran el lado más contundente de esta serie conceptual.",
    "en": "An oni with heavy armour and a mace. The armour's volume and strong stance explore the powerful side of this concept series.",
    "eu": "Armadura astuna eta mazoa dituen onia. Armaduraren bolumenak eta jarrera sendoak serie kontzeptual honen alderdi indartsua aztertzen dute."
  },
  "Un ninja oni con katana y capa. Una postura baja y una silueta contenida exploran el sigilo dentro de esta serie conceptual.": {
    "es": "Un ninja oni con katana y capa. Una postura baja y una silueta contenida exploran el sigilo dentro de esta serie conceptual.",
    "en": "An oni ninja with a katana and cloak. A low stance and compact silhouette explore stealth in this concept series.",
    "eu": "Katana eta kapa dituen oni ninja. Jarrera baxuak eta silueta trinkoak isiltasuna aztertzen dute serie kontzeptual honetan."
  },
  "Un señor de guerra oni con arma de asta. Su presencia y su armadura exploran una figura de mando dentro de esta serie conceptual.": {
    "es": "Un señor de guerra oni con arma de asta. Su presencia y su armadura exploran una figura de mando dentro de esta serie conceptual.",
    "en": "An oni warlord with a polearm. Its presence and armour explore a commanding figure in this concept series.",
    "eu": "Arma luzea duen oni gerra-jauna. Haren presentziak eta armadurak aginte-figura bat aztertzen dute serie kontzeptual honetan."
  },
  "Te has salido del lab.": {
    "es": "Te has salido del lab.",
    "en": "You've left the lab.",
    "eu": "Laborategitik atera zara."
  },
  "Esta página no existe o ha cambiado de lugar. Los onis siguen en el catálogo.": {
    "es": "Esta página no existe o ha cambiado de lugar. Los onis siguen en el catálogo.",
    "en": "This page does not exist or has moved. The onis are still in the catalogue.",
    "eu": "Orri hau ez dago edo lekuz aldatu da. Oniek katalogoan jarraitzen dute."
  },
  "Volver al inicio": {
    "es": "Volver al inicio",
    "en": "Back to home",
    "eu": "Itzuli hasierara"
  },
  "Portfolio de demostración. Sin venta real.": {
    "es": "Portfolio de demostración. Sin venta real.",
    "en": "Demo portfolio. No real sales.",
    "eu": "Demo portfolioa. Benetako salmentarik gabe."
  },
  "Vista ampliada": {
    "es": "Vista ampliada",
    "en": "Enlarged view",
    "eu": "Bista handitua"
  },
  "Cerrar imagen": {
    "es": "Cerrar imagen",
    "en": "Close image",
    "eu": "Itxi irudia"
  },
  "Imagen conceptual generada con IA. Vistas orientativas, no planos para impresión 3D.": {
    "es": "Imagen conceptual generada con IA. Vistas orientativas, no planos para impresión 3D.",
    "en": "AI-generated concept image. Illustrative views, not plans for 3D printing.",
    "eu": "AA bidez sortutako irudi kontzeptuala. Bista orientagarriak, ez 3D inprimaketarako planoak."
  },
  "COLLECTION / 01": {
    "es": "COLLECTION / 01",
    "en": "COLLECTION / 01",
    "eu": "BILDUMA / 01"
  },
  "NEWS / 01": {
    "es": "NEWS / 01",
    "en": "NEWS / 01",
    "eu": "BERRIA / 01"
  },
  "COLLECTION / 02": {
    "es": "COLLECTION / 02",
    "en": "COLLECTION / 02",
    "eu": "BILDUMA / 02"
  },
  "NEWS / 02": {
    "es": "NEWS / 02",
    "en": "NEWS / 02",
    "eu": "BERRIA / 02"
  },
  "COLLECTION / 03": {
    "es": "COLLECTION / 03",
    "en": "COLLECTION / 03",
    "eu": "BILDUMA / 03"
  },
  "NEWS / 03": {
    "es": "NEWS / 03",
    "en": "NEWS / 03",
    "eu": "BERRIA / 03"
  },
  "Ver ficha de Samurái": {
    "es": "Ver ficha de Samurái",
    "en": "View Samurai details",
    "eu": "Samuraia: ikusi fitxa"
  },
  "Añadir Samurái al carrito": {
    "es": "Añadir Samurái al carrito",
    "en": "Add Samurai to basket",
    "eu": "Samuraia: gehitu saskira"
  },
  "Ampliar vistas de Samurái": {
    "es": "Ampliar vistas de Samurái",
    "en": "Enlarge Samurai views",
    "eu": "Samuraia: handitu bistak"
  },
  "Diseño conceptual de Samurái en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Samurái en resina gris, visto desde cuatro ángulos",
    "en": "Samurai: grey-resin concept design, seen from four angles",
    "eu": "Samuraia: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Samurái: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Samurái: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Samurai: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Samuraia: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Samurái: vistas conceptuales en resina gris": {
    "es": "Samurái: vistas conceptuales en resina gris",
    "en": "Samurai: grey-resin concept views",
    "eu": "Samuraia: erretxina griseko bista kontzeptualak"
  },
  "Samurái ↗": {
    "es": "Samurái ↗",
    "en": "Samurai ↗",
    "eu": "Samuraia ↗"
  },
  "Ver ficha de Oni con maza": {
    "es": "Ver ficha de Oni con maza",
    "en": "View Oni with mace details",
    "eu": "Mazodun onia: ikusi fitxa"
  },
  "Añadir Oni con maza al carrito": {
    "es": "Añadir Oni con maza al carrito",
    "en": "Add Oni with mace to basket",
    "eu": "Mazodun onia: gehitu saskira"
  },
  "Ampliar vistas de Oni con maza": {
    "es": "Ampliar vistas de Oni con maza",
    "en": "Enlarge Oni with mace views",
    "eu": "Mazodun onia: handitu bistak"
  },
  "Diseño conceptual de Oni con maza en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Oni con maza en resina gris, visto desde cuatro ángulos",
    "en": "Oni with mace: grey-resin concept design, seen from four angles",
    "eu": "Mazodun onia: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Oni con maza: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Oni con maza: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Oni with mace: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Mazodun onia: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Oni con maza: vistas conceptuales en resina gris": {
    "es": "Oni con maza: vistas conceptuales en resina gris",
    "en": "Oni with mace: grey-resin concept views",
    "eu": "Mazodun onia: erretxina griseko bista kontzeptualak"
  },
  "Oni con maza ↗": {
    "es": "Oni con maza ↗",
    "en": "Oni with mace ↗",
    "eu": "Mazodun onia ↗"
  },
  "Ver ficha de Ninja": {
    "es": "Ver ficha de Ninja",
    "en": "View Ninja details",
    "eu": "Ninja: ikusi fitxa"
  },
  "Añadir Ninja al carrito": {
    "es": "Añadir Ninja al carrito",
    "en": "Add Ninja to basket",
    "eu": "Ninja: gehitu saskira"
  },
  "Ampliar vistas de Ninja": {
    "es": "Ampliar vistas de Ninja",
    "en": "Enlarge Ninja views",
    "eu": "Ninja: handitu bistak"
  },
  "Diseño conceptual de Ninja en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Ninja en resina gris, visto desde cuatro ángulos",
    "en": "Ninja: grey-resin concept design, seen from four angles",
    "eu": "Ninja: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Ninja: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Ninja: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Ninja: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Ninja: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Ninja: vistas conceptuales en resina gris": {
    "es": "Ninja: vistas conceptuales en resina gris",
    "en": "Ninja: grey-resin concept views",
    "eu": "Ninja: erretxina griseko bista kontzeptualak"
  },
  "Ninja ↗": {
    "es": "Ninja ↗",
    "en": "Ninja ↗",
    "eu": "Ninja ↗"
  },
  "Ver ficha de Señor de guerra": {
    "es": "Ver ficha de Señor de guerra",
    "en": "View Warlord details",
    "eu": "Gerra-jauna: ikusi fitxa"
  },
  "Añadir Señor de guerra al carrito": {
    "es": "Añadir Señor de guerra al carrito",
    "en": "Add Warlord to basket",
    "eu": "Gerra-jauna: gehitu saskira"
  },
  "Ampliar vistas de Señor de guerra": {
    "es": "Ampliar vistas de Señor de guerra",
    "en": "Enlarge Warlord views",
    "eu": "Gerra-jauna: handitu bistak"
  },
  "Diseño conceptual de Señor de guerra en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Señor de guerra en resina gris, visto desde cuatro ángulos",
    "en": "Warlord: grey-resin concept design, seen from four angles",
    "eu": "Gerra-jauna: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Señor de guerra: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Señor de guerra: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Warlord: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Gerra-jauna: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Señor de guerra: vistas conceptuales en resina gris": {
    "es": "Señor de guerra: vistas conceptuales en resina gris",
    "en": "Warlord: grey-resin concept views",
    "eu": "Gerra-jauna: erretxina griseko bista kontzeptualak"
  },
  "Señor de guerra ↗": {
    "es": "Señor de guerra ↗",
    "en": "Warlord ↗",
    "eu": "Gerra-jauna ↗"
  },
  "Kuro Labs — Catálogo": {
    "es": "Kuro Labs — Catálogo",
    "en": "Kuro Labs - Catalogue",
    "eu": "Kuro Labs - Katalogoa"
  },
  "Kuro Labs — Colecciones": {
    "es": "Kuro Labs — Colecciones",
    "en": "Kuro Labs - Collections",
    "eu": "Kuro Labs - Bildumak"
  },
  "Kuro Labs — La marca": {
    "es": "Kuro Labs — La marca",
    "en": "Kuro Labs - The brand",
    "eu": "Kuro Labs - Marka"
  },
  "Kuro Labs — Noticias": {
    "es": "Kuro Labs — Noticias",
    "en": "Kuro Labs - News",
    "eu": "Kuro Labs - Berriak"
  },
  "Kuro Labs — Oni Future Objects": {
    "es": "Kuro Labs — Oni Future Objects",
    "en": "Kuro Labs - Oni Future Objects",
    "eu": "Kuro Labs - Oni etorkizuneko objektuak"
  },
  "Kuro Labs - Samurái": {
    "es": "Kuro Labs - Samurái",
    "en": "Kuro Labs - Samurai",
    "eu": "Kuro Labs - Samuraia"
  },
  "Kuro Labs - Oni con maza": {
    "es": "Kuro Labs - Oni con maza",
    "en": "Kuro Labs - Oni with mace",
    "eu": "Kuro Labs - Mazodun onia"
  },
  "Kuro Labs - Ninja": {
    "es": "Kuro Labs - Ninja",
    "en": "Kuro Labs - Ninja",
    "eu": "Kuro Labs - Ninja"
  },
  "Kuro Labs - Señor de guerra": {
    "es": "Kuro Labs - Señor de guerra",
    "en": "Kuro Labs - Warlord",
    "eu": "Kuro Labs - Gerra-jauna"
  },
  "Abrir carrito, 0 artículos": {
    "es": "Abrir carrito, 0 artículos",
    "en": "Open basket, 0 items",
    "eu": "Ireki saskia, 0 artikulu"
  },
  "Kuro Labs — Figuras 3D de estética oni futurista.": {
    "es": "Kuro Labs - Figuras 3D de estética oni futurista.",
    "en": "Kuro Labs - 3D figures with futuristic oni aesthetics.",
    "eu": "Kuro Labs - Oni estetika futuristako 3D figurak."
  },
  "Cibernética": {
    "es": "Cibernética",
    "en": "Cybernetics",
    "eu": "Zibernetika"
  },
  "CIBERNÉTICA / DEMO": {
    "es": "CIBERNÉTICA / DEMO",
    "en": "CYBERNETICS / DEMO",
    "eu": "ZIBERNETIKA / DEMO"
  },
  "06 DISEÑOS": {
    "es": "06 DISEÑOS",
    "en": "06 DESIGNS",
    "eu": "06 DISEINU"
  },
  "06 DISEÑOS / SIN COLOR": {
    "es": "06 DISEÑOS / SIN COLOR",
    "en": "06 DESIGNS / UNPAINTED",
    "eu": "06 DISEINU / MARGOTU GABE"
  },
  "6 diseños de ejemplo": {
    "es": "6 diseños de ejemplo",
    "en": "6 example designs",
    "eu": "6 adibideko diseinu"
  },
  "Ronin del templo": {
    "es": "Ronin del templo",
    "en": "Temple ronin",
    "eu": "Tenpluko ronina"
  },
  "Ronin del templo ↗": {
    "es": "Ronin del templo ↗",
    "en": "Temple ronin ↗",
    "eu": "Tenpluko ronina ↗"
  },
  "Kuro Labs - Ronin del templo": {
    "es": "Kuro Labs - Ronin del templo",
    "en": "Kuro Labs - Temple ronin",
    "eu": "Kuro Labs - Tenpluko ronina"
  },
  "Un ronin oni con katana, capa de paneles blindados y articulaciones mecánicas. El módulo del pecho y los cables de la espalda refuerzan su estética futurista.": {
    "es": "Un ronin oni con katana, capa de paneles blindados y articulaciones mecánicas. El módulo del pecho y los cables de la espalda refuerzan su estética futurista.",
    "en": "An oni ronin with a katana, an armored panel cape and mechanical joints. The chest module and back cables give it a futuristic look.",
    "eu": "Katana, panel blindatuzko kapa eta artikulazio mekanikoak dituen oni ronina. Bularreko moduluak eta bizkarreko kableek itxura futurista ematen diote."
  },
  "Diseño conceptual con katana, capa blindada y articulaciones mecánicas.": {
    "es": "Diseño conceptual con katana, capa blindada y articulaciones mecánicas.",
    "en": "Concept design with a katana, armored cape and mechanical joints.",
    "eu": "Katana, kapa blindatua eta artikulazio mekanikoak dituen diseinu kontzeptuala."
  },
  "Katana y capa blindada": {
    "es": "Katana y capa blindada",
    "en": "Katana and armored cape",
    "eu": "Katana eta kapa blindatua"
  },
  "Ver ficha de Ronin del templo": {
    "es": "Ver ficha de Ronin del templo",
    "en": "View Temple ronin details",
    "eu": "Tenpluko ronina: ikusi fitxa"
  },
  "Añadir Ronin del templo al carrito": {
    "es": "Añadir Ronin del templo al carrito",
    "en": "Add Temple ronin to basket",
    "eu": "Tenpluko ronina: gehitu saskira"
  },
  "Ampliar vistas de Ronin del templo": {
    "es": "Ampliar vistas de Ronin del templo",
    "en": "Enlarge Temple ronin views",
    "eu": "Tenpluko ronina: handitu bistak"
  },
  "Diseño conceptual de Ronin del templo en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Ronin del templo en resina gris, visto desde cuatro ángulos",
    "en": "Temple ronin: grey-resin concept design, seen from four angles",
    "eu": "Tenpluko ronina: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Ronin del templo: vistas conceptuales en resina gris": {
    "es": "Ronin del templo: vistas conceptuales en resina gris",
    "en": "Temple ronin: grey-resin concept views",
    "eu": "Tenpluko ronina: erretxina griseko bista kontzeptualak"
  },
  "Ronin del templo: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Ronin del templo: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Temple ronin: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Tenpluko ronina: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Oni salvaje": {
    "es": "Oni salvaje",
    "en": "Savage oni",
    "eu": "Oni basatia"
  },
  "Oni salvaje ↗": {
    "es": "Oni salvaje ↗",
    "en": "Savage oni ↗",
    "eu": "Oni basatia ↗"
  },
  "Kuro Labs - Oni salvaje": {
    "es": "Kuro Labs - Oni salvaje",
    "en": "Kuro Labs - Savage oni",
    "eu": "Kuro Labs - Oni basatia"
  },
  "Un oni bestial sin arma, con melena, garras y torso musculoso. Su exoesqueleto dorsal, los guanteletes mecánicos y los paneles de las piernas combinan fuerza orgánica y tecnología.": {
    "es": "Un oni bestial sin arma, con melena, garras y torso musculoso. Su exoesqueleto dorsal, los guanteletes mecánicos y los paneles de las piernas combinan fuerza orgánica y tecnología.",
    "en": "A weaponless bestial oni with a mane, claws and a muscular torso. Its back exoskeleton, mechanical gauntlets and leg panels combine organic strength with technology.",
    "eu": "Armarik gabeko oni basatia, ile luzea, atzaparrak eta enbor gihartsua dituena. Bizkarreko exoeskeletoak, eskularru mekanikoek eta hanken panelek indar organikoa eta teknologia uztartzen dituzte."
  },
  "Diseño conceptual con garras, exoesqueleto y guanteletes mecánicos.": {
    "es": "Diseño conceptual con garras, exoesqueleto y guanteletes mecánicos.",
    "en": "Concept design with claws, an exoskeleton and mechanical gauntlets.",
    "eu": "Atzaparrak, exoeskeletoa eta eskularru mekanikoak dituen diseinu kontzeptuala."
  },
  "Garras y exoesqueleto": {
    "es": "Garras y exoesqueleto",
    "en": "Claws and exoskeleton",
    "eu": "Atzaparrak eta exoeskeletoa"
  },
  "Ver ficha de Oni salvaje": {
    "es": "Ver ficha de Oni salvaje",
    "en": "View Savage oni details",
    "eu": "Oni basatia: ikusi fitxa"
  },
  "Añadir Oni salvaje al carrito": {
    "es": "Añadir Oni salvaje al carrito",
    "en": "Add Savage oni to basket",
    "eu": "Oni basatia: gehitu saskira"
  },
  "Ampliar vistas de Oni salvaje": {
    "es": "Ampliar vistas de Oni salvaje",
    "en": "Enlarge Savage oni views",
    "eu": "Oni basatia: handitu bistak"
  },
  "Diseño conceptual de Oni salvaje en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Oni salvaje en resina gris, visto desde cuatro ángulos",
    "en": "Savage oni: grey-resin concept design, seen from four angles",
    "eu": "Oni basatia: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Oni salvaje: vistas conceptuales en resina gris": {
    "es": "Oni salvaje: vistas conceptuales en resina gris",
    "en": "Savage oni: grey-resin concept views",
    "eu": "Oni basatia: erretxina griseko bista kontzeptualak"
  },
  "Oni salvaje: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Oni salvaje: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Savage oni: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Oni basatia: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "Sombra del torii": {
    "es": "Sombra del torii",
    "en": "Torii shadow",
    "eu": "Toriiaren itzala"
  },
  "Sombra del torii ↗": {
    "es": "Sombra del torii ↗",
    "en": "Torii shadow ↗",
    "eu": "Toriiaren itzala ↗"
  },
  "Kuro Labs - Sombra del torii": {
    "es": "Kuro Labs - Sombra del torii",
    "en": "Kuro Labs - Torii shadow",
    "eu": "Kuro Labs - Toriiaren itzala"
  },
  "Un oni sigiloso de pie, con capucha, capa y dos cuchillos cortos. Las placas ligeras y la base de ruinas completan su silueta conceptual.": {
    "es": "Un oni sigiloso de pie, con capucha, capa y dos cuchillos cortos. Las placas ligeras y la base de ruinas completan su silueta conceptual.",
    "en": "A standing stealth oni with a hood, cape and two short blades. Light armor plates and a ruined stone base complete its concept silhouette.",
    "eu": "Zutik dagoen oni isila, kaputxa, kapa eta bi aizto labur dituena. Armadura arineko plakek eta hondakinezko oinarriak haren silueta kontzeptuala osatzen dute."
  },
  "Diseño conceptual con capucha y dos cuchillos cortos.": {
    "es": "Diseño conceptual con capucha y dos cuchillos cortos.",
    "en": "Concept design with a hood and two short blades.",
    "eu": "Kaputxa eta bi aizto labur dituen diseinu kontzeptuala."
  },
  "Capucha y dos cuchillos": {
    "es": "Capucha y dos cuchillos",
    "en": "Hood and two blades",
    "eu": "Kaputxa eta bi aizto"
  },
  "Ver ficha de Sombra del torii": {
    "es": "Ver ficha de Sombra del torii",
    "en": "View Torii shadow details",
    "eu": "Toriiaren itzala: ikusi fitxa"
  },
  "Añadir Sombra del torii al carrito": {
    "es": "Añadir Sombra del torii al carrito",
    "en": "Add Torii shadow to basket",
    "eu": "Toriiaren itzala: gehitu saskira"
  },
  "Ampliar vistas de Sombra del torii": {
    "es": "Ampliar vistas de Sombra del torii",
    "en": "Enlarge Torii shadow views",
    "eu": "Toriiaren itzala: handitu bistak"
  },
  "Diseño conceptual de Sombra del torii en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Sombra del torii en resina gris, visto desde cuatro ángulos",
    "en": "Torii shadow: grey-resin concept design, seen from four angles",
    "eu": "Toriiaren itzala: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Sombra del torii: vistas conceptuales en resina gris": {
    "es": "Sombra del torii: vistas conceptuales en resina gris",
    "en": "Torii shadow: grey-resin concept views",
    "eu": "Toriiaren itzala: erretxina griseko bista kontzeptualak"
  },
  "Sombra del torii: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Sombra del torii: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Torii shadow: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Toriiaren itzala: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "07 DISEÑOS": {
    "es": "07 DISEÑOS",
    "en": "07 DESIGNS",
    "eu": "07 DISEINU"
  },
  "07 DISEÑOS / SIN COLOR": {
    "es": "07 DISEÑOS / SIN COLOR",
    "en": "07 DESIGNS / UNPAINTED",
    "eu": "07 DISEINU / MARGOTU GABE"
  },
  "7 diseños de ejemplo": {
    "es": "7 diseños de ejemplo",
    "en": "7 example designs",
    "eu": "7 adibideko diseinu"
  },
  "Titán de hierro": {
    "es": "Titán de hierro",
    "en": "Iron titan",
    "eu": "Burdinazko titana"
  },
  "Titán de hierro ↗": {
    "es": "Titán de hierro ↗",
    "en": "Iron titan ↗",
    "eu": "Burdinazko titana ↗"
  },
  "Kuro Labs - Titán de hierro": {
    "es": "Kuro Labs - Titán de hierro",
    "en": "Kuro Labs - Iron titan",
    "eu": "Kuro Labs - Burdinazko titana"
  },
  "Un oni de armadura mecánica pesada, con martillo y escudo. Los pistones y las placas blindadas definen una silueta de máquina de guerra sobre una peana de piedra.": {
    "es": "Un oni de armadura mecánica pesada, con martillo y escudo. Los pistones y las placas blindadas definen una silueta de máquina de guerra sobre una peana de piedra.",
    "en": "A heavily armored mechanical oni with a hammer and shield. Pistons and armored plates define its war-machine silhouette on a stone base.",
    "eu": "Armadura mekaniko astuna duen onia, mailu eta ezkutuarekin. Pistoiek eta plaka blindatuek gerra-makinaren silueta osatzen dute harrizko oinarri baten gainean."
  },
  "Diseño conceptual con martillo, escudo y armadura mecánica pesada.": {
    "es": "Diseño conceptual con martillo, escudo y armadura mecánica pesada.",
    "en": "Concept design with a hammer, shield and heavy mechanical armor.",
    "eu": "Mailua, ezkutua eta armadura mekaniko astuna dituen diseinu kontzeptuala."
  },
  "Martillo y escudo": {
    "es": "Martillo y escudo",
    "en": "Hammer and shield",
    "eu": "Mailua eta ezkutua"
  },
  "Ver ficha de Titán de hierro": {
    "es": "Ver ficha de Titán de hierro",
    "en": "View Iron titan details",
    "eu": "Burdinazko titana: ikusi fitxa"
  },
  "Añadir Titán de hierro al carrito": {
    "es": "Añadir Titán de hierro al carrito",
    "en": "Add Iron titan to basket",
    "eu": "Burdinazko titana: gehitu saskira"
  },
  "Ampliar vistas de Titán de hierro": {
    "es": "Ampliar vistas de Titán de hierro",
    "en": "Enlarge Iron titan views",
    "eu": "Burdinazko titana: handitu bistak"
  },
  "Diseño conceptual de Titán de hierro en resina gris, visto desde cuatro ángulos": {
    "es": "Diseño conceptual de Titán de hierro en resina gris, visto desde cuatro ángulos",
    "en": "Iron titan: grey-resin concept design, seen from four angles",
    "eu": "Burdinazko titana: erretxina griseko diseinu kontzeptuala, lau angelutatik ikusita"
  },
  "Titán de hierro: vistas conceptuales en resina gris": {
    "es": "Titán de hierro: vistas conceptuales en resina gris",
    "en": "Iron titan: grey-resin concept views",
    "eu": "Burdinazko titana: erretxina griseko bista kontzeptualak"
  },
  "Titán de hierro: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos": {
    "es": "Titán de hierro: diseño oni en resina gris sin pintar, mostrado desde cuatro ángulos",
    "en": "Iron titan: unpainted grey-resin oni concept, shown from four angles",
    "eu": "Burdinazko titana: margotu gabeko erretxina griseko oni diseinua, lau angelutatik ikusita"
  },
  "08 DISEÑOS": {
    "es": "08 DISEÑOS",
    "en": "08 DESIGNS",
    "eu": "08 DISEINU"
  },
  "08 DISEÑOS / SIN COLOR": {
    "es": "08 DISEÑOS / SIN COLOR",
    "en": "08 DESIGNS / UNPAINTED",
    "eu": "08 DISEINU / MARGOTU GABE"
  },
  "8 diseños de ejemplo": {
    "es": "8 diseños de ejemplo",
    "en": "8 example designs",
    "eu": "8 adibideko diseinu"
  },
  /* Favoritos, valoraciones, galería de la ficha, cortina y próximo drop. */
  "Favoritos": {
    "es": "Favoritos",
    "en": "Favourites",
    "eu": "Gogokoak"
  },
  "Ver favoritos": {
    "es": "Ver favoritos",
    "en": "View favourites",
    "eu": "Ikusi gogokoak"
  },
  "Ver favoritos: 0": {
    "es": "Ver favoritos: 0",
    "en": "View favourites: 0",
    "eu": "Ikusi gogokoak: 0"
  },
  "Guardar en favoritos": {
    "es": "Guardar en favoritos",
    "en": "Save to favourites",
    "eu": "Gorde gogokoetan"
  },
  "Quitar de favoritos": {
    "es": "Quitar de favoritos",
    "en": "Remove from favourites",
    "eu": "Kendu gogokoetatik"
  },
  "Guardado en favoritos": {
    "es": "Guardado en favoritos",
    "en": "Saved to favourites",
    "eu": "Gogokoetan gorde da"
  },
  "Quitado de favoritos": {
    "es": "Quitado de favoritos",
    "en": "Removed from favourites",
    "eu": "Gogokoetatik kendu da"
  },
  "Kuro Labs — Mis favoritos": {
    "es": "Kuro Labs — Mis favoritos",
    "en": "Kuro Labs — My favourites",
    "eu": "Kuro Labs — Nire gogokoak"
  },
  "MIS FAVORITOS": {
    "es": "MIS FAVORITOS",
    "en": "MY FAVOURITES",
    "eu": "NIRE GOGOKOAK"
  },
  "FAVORITOS / DEMO": {
    "es": "FAVORITOS / DEMO",
    "en": "FAVOURITES / DEMO",
    "eu": "GOGOKOAK / DEMO"
  },
  "FAVORITOS / DEMOSTRACIÓN": {
    "es": "FAVORITOS / DEMOSTRACIÓN",
    "en": "FAVOURITES / DEMO",
    "eu": "GOGOKOAK / DEMOA"
  },
  "Tus diseños oni guardados con el corazón. Solo se guardan en este navegador.": {
    "es": "Tus diseños oni guardados con el corazón. Solo se guardan en este navegador.",
    "en": "Your oni designs saved with the heart. They are only stored in this browser.",
    "eu": "Bihotzarekin gordetako zure oni diseinuak. Nabigatzaile honetan bakarrik gordetzen dira."
  },
  "diseños guardados": {
    "es": "diseños guardados",
    "en": "saved designs",
    "eu": "diseinu gordeta"
  },
  "0 diseños guardados": {
    "es": "0 diseños guardados",
    "en": "0 saved designs",
    "eu": "0 diseinu gordeta"
  },
  "Aún no has guardado ningún diseño.": {
    "es": "Aún no has guardado ningún diseño.",
    "en": "You have not saved any designs yet.",
    "eu": "Oraindik ez duzu diseinurik gorde."
  },
  "Marca el corazón de cualquier figura del catálogo y aparecerá aquí.": {
    "es": "Marca el corazón de cualquier figura del catálogo y aparecerá aquí.",
    "en": "Tap the heart on any figure in the catalogue and it will appear here.",
    "eu": "Markatu katalogoko edozein figuratako bihotza eta hemen agertuko da."
  },
  "Explorar catálogo": {
    "es": "Explorar catálogo",
    "en": "Browse the catalogue",
    "eu": "Arakatu katalogoa"
  },
  "Los favoritos son una demo: se guardan en tu navegador con localStorage, sin cuenta ni servidor.": {
    "es": "Los favoritos son una demo: se guardan en tu navegador con localStorage, sin cuenta ni servidor.",
    "en": "Favourites are a demo: they are stored in your browser with localStorage, no account or server.",
    "eu": "Gogokoak demo bat dira: zure nabigatzailean gordetzen dira localStorage erabiliz, konturik eta zerbitzaririk gabe."
  },
  "Tu valoración": {
    "es": "Tu valoración",
    "en": "Your rating",
    "eu": "Zure balorazioa"
  },
  "Sin valorar": {
    "es": "Sin valorar",
    "en": "Not rated yet",
    "eu": "Baloratu gabe"
  },
  "1 estrella de 5": {
    "es": "1 estrella de 5",
    "en": "1 star out of 5",
    "eu": "5etik 1 izar"
  },
  "2 estrellas de 5": {
    "es": "2 estrellas de 5",
    "en": "2 stars out of 5",
    "eu": "5etik 2 izar"
  },
  "3 estrellas de 5": {
    "es": "3 estrellas de 5",
    "en": "3 stars out of 5",
    "eu": "5etik 3 izar"
  },
  "4 estrellas de 5": {
    "es": "4 estrellas de 5",
    "en": "4 stars out of 5",
    "eu": "5etik 4 izar"
  },
  "5 estrellas de 5": {
    "es": "5 estrellas de 5",
    "en": "5 stars out of 5",
    "eu": "5etik 5 izar"
  },
  "Demo: tu puntuación solo se guarda en este navegador.": {
    "es": "Demo: tu puntuación solo se guarda en este navegador.",
    "en": "Demo: your rating is only stored in this browser.",
    "eu": "Demo: zure puntuazioa nabigatzaile honetan bakarrik gordetzen da."
  },
  "Ampliar la vista actual": {
    "es": "Ampliar la vista actual",
    "en": "Enlarge the current view",
    "eu": "Handitu uneko ikuspegia"
  },
  "Vistas de la figura": {
    "es": "Vistas de la figura",
    "en": "Views of the figure",
    "eu": "Figuraren ikuspegiak"
  },
  "Ver de frente": {
    "es": "Ver de frente",
    "en": "Front view",
    "eu": "Aurrealdea ikusi"
  },
  "Ver de perfil": {
    "es": "Ver de perfil",
    "en": "Side view",
    "eu": "Profila ikusi"
  },
  "Ver de espaldas": {
    "es": "Ver de espaldas",
    "en": "Back view",
    "eu": "Bizkarraldea ikusi"
  },
  "Ver en perspectiva": {
    "es": "Ver en perspectiva",
    "en": "Three-quarter view",
    "eu": "Perspektiban ikusi"
  },
  "Ver las cuatro vistas juntas": {
    "es": "Ver las cuatro vistas juntas",
    "en": "See all four views together",
    "eu": "Ikusi lau ikuspegiak batera"
  },
  "Elige una vista y pulsa la foto para ampliarla.": {
    "es": "Elige una vista y pulsa la foto para ampliarla.",
    "en": "Choose a view and tap the photo to enlarge it.",
    "eu": "Aukeratu ikuspegi bat eta sakatu argazkia handitzeko."
  },
  "de frente": {
    "es": "de frente",
    "en": "from the front",
    "eu": "aurrealdetik"
  },
  "de perfil": {
    "es": "de perfil",
    "en": "from the side",
    "eu": "profildetik"
  },
  "de espaldas": {
    "es": "de espaldas",
    "en": "from the back",
    "eu": "bizkarraldetik"
  },
  "en perspectiva": {
    "es": "en perspectiva",
    "en": "in three-quarter view",
    "eu": "perspektiban"
  },
  "en sus cuatro ángulos": {
    "es": "en sus cuatro ángulos",
    "en": "in its four angles",
    "eu": "bere lau angeluetan"
  },
  "en resina gris sin pintar": {
    "es": "en resina gris sin pintar",
    "en": "in unpainted grey resin",
    "eu": "erretxina grisez, pintatu gabe"
  },
  "PRÓXIMO DROP": {
    "es": "PRÓXIMO DROP",
    "en": "NEXT DROP",
    "eu": "HURRENGO DROPA"
  },
  "La siguiente figura oni está en camino. Esta cuenta atrás es una demostración en JavaScript.": {
    "es": "La siguiente figura oni está en camino. Esta cuenta atrás es una demostración en JavaScript.",
    "en": "The next oni figure is on its way. This countdown is a JavaScript demo.",
    "eu": "Hurrengo oni figura bidean dago. Atzerako kontaketa hau JavaScript demostrazio bat da."
  },
  "días": {
    "es": "días",
    "en": "days",
    "eu": "egun"
  },
  "horas": {
    "es": "horas",
    "en": "hours",
    "eu": "ordu"
  },
  "minutos": {
    "es": "minutos",
    "en": "minutes",
    "eu": "minutu"
  },
  "segundos": {
    "es": "segundos",
    "en": "seconds",
    "eu": "segundo"
  },
  "Cuenta atrás hasta el próximo drop": {
    "es": "Cuenta atrás hasta el próximo drop",
    "en": "Countdown to the next drop",
    "eu": "Hurrengo droparako atzerako kontaketa"
  },
  "Fecha ficticia de demostración. Sin lanzamiento comercial real.": {
    "es": "Fecha ficticia de demostración. Sin lanzamiento comercial real.",
    "en": "Fictional demo date. No real commercial launch.",
    "eu": "Fikziozko demostrazio-data. Ez dago benetako kaleratze komertzialik."
  },
  "¡El drop ya está aquí!": {
    "es": "¡El drop ya está aquí!",
    "en": "The drop is here!",
    "eu": "Dropa hemen da!"
  },

// Colección yokai (figuras 37-54).
"Monstruos y espíritus.": {"es": "Monstruos y espíritus.", "en": "Monsters and spirits.", "eu": "Mamuak eta espirituak."},
"El Japón invisible.": {"es": "El Japón invisible.", "en": "The unseen Japan.", "eu": "Japon ikusezina."},
"Una colección de 18 yokai clásicos: tengu, kappa, kitsune y muchos más. El bestiario japonés en resina gris, sin piezas mecánicas.": {"es": "Una colección de 18 yokai clásicos: tengu, kappa, kitsune y muchos más. El bestiario japonés en resina gris, sin piezas mecánicas.", "en": "A collection of 18 classic yokai: tengu, kappa, kitsune and many more. The Japanese bestiary in gray resin, with no mechanical parts.", "eu": "18 yokai klasikozko bilduma: tengu, kappa, kitsune eta beste asko. Japoniako bestiarioa erretxina grisean, pieza mekanikorik gabe."},
"YOKAI": {"es": "YOKAI", "en": "YOKAI", "eu": "YOKAI"},
"Yokai": {"es": "Yokai", "en": "Yokai", "eu": "Yokai"},
"Más yokai": {"es": "Más yokai", "en": "More yokai", "eu": "Yokai gehiago"},
"Pulsa la foto para ampliarla.": {"es": "Pulsa la foto para ampliarla.", "en": "Tap the photo to enlarge it.", "eu": "Sakatu argazkia handitzeko."},
"Vista principal aprobada. Es una imagen conceptual, no un plano ni un archivo STL.": {"es": "Vista principal aprobada. Es una imagen conceptual, no un plano ni un archivo STL.", "en": "Approved main view. This is a concept image, not a plan or an STL file.", "eu": "Onartutako ikuspegi nagusia. Irudi kontzeptuala da, ez planoa ez STL fitxategia."},
"54 figuras.": {"es": "54 figuras.", "en": "54 figures.", "eu": "54 irudi."},
"54 DISEÑOS / SIN COLOR": {"es": "54 DISEÑOS / SIN COLOR", "en": "54 DESIGNS / UNPAINTED", "eu": "54 DISEINU / MARGOTU GABE"},
"54 diseños de ejemplo": {"es": "54 diseños de ejemplo", "en": "54 example designs", "eu": "54 adibide-diseinu"},
"Bestiario japonés": {"es": "Bestiario japonés", "en": "Japanese bestiary", "eu": "Japoniako bestiarioa"},
"YOKAI / 01 · DEMO": {"es": "YOKAI / 01 · DEMO", "en": "YOKAI / 01 · DEMO", "eu": "YOKAI / 01 · DEMO"},
"Tengu": {"es": "Tengu", "en": "Tengu", "eu": "Tengua"},
"El espíritu de la montaña, con nariz larga, abanico de plumas y bastón, sobre riscos esculpidos.": {"es": "El espíritu de la montaña, con nariz larga, abanico de plumas y bastón, sobre riscos esculpidos.", "en": "The mountain spirit, with a long nose, feather fan and staff, over sculpted crags.", "eu": "Mendiko espiritua, sudur luzea, luma-haizailua eta makila dituena, landutako haitzuloen gainean."},
"Abanico de plumas y bastón": {"es": "Abanico de plumas y bastón", "en": "Feather fan and staff", "eu": "Luma-haizailua eta makila"},
"Kuro Labs - Tengu": {"es": "Kuro Labs - Tengu", "en": "Kuro Labs - Tengu", "eu": "Kuro Labs - Tengua"},
"Guardar en favoritos: Tengu": {"es": "Guardar en favoritos: Tengu", "en": "Save to favorites: Tengu", "eu": "Gorde gogokoetan: Tengua"},
"Ver ficha de Tengu": {"es": "Ver ficha de Tengu", "en": "View design: Tengu", "eu": "Ikusi diseinua: Tengua"},
"Ampliar vistas de Tengu": {"es": "Ampliar vistas de Tengu", "en": "Enlarge views of Tengu", "eu": "Handitu ikuspegiak: Tengua"},
"Tengu ↗": {"es": "Tengu ↗", "en": "Tengu ↗", "eu": "Tengua ↗"},
"Tengu en su vista principal aprobada": {"es": "Tengu en su vista principal aprobada", "en": "Tengu in its approved main view", "eu": "Tengua onartutako ikuspegi nagusian"},
"YOKAI / 02 · DEMO": {"es": "YOKAI / 02 · DEMO", "en": "YOKAI / 02 · DEMO", "eu": "YOKAI / 02 · DEMO"},
"Kappa": {"es": "Kappa", "en": "Kappa", "eu": "Kappa"},
"El diablillo de los ríos, con caparazón a la espalda, plato de agua en la cabeza y un pepino en la mano.": {"es": "El diablillo de los ríos, con caparazón a la espalda, plato de agua en la cabeza y un pepino en la mano.", "en": "The river imp, with a shell on its back, a water dish on its head and a cucumber in hand.", "eu": "Ibaiko mamutxoa, bizkarrean oskola, buruan ur-ontzia eta eskuan pepino bat dituena."},
"Caparazón y pepino": {"es": "Caparazón y pepino", "en": "Shell and cucumber", "eu": "Oskola eta pepinoa"},
"Kuro Labs - Kappa": {"es": "Kuro Labs - Kappa", "en": "Kuro Labs - Kappa", "eu": "Kuro Labs - Kappa"},
"Guardar en favoritos: Kappa": {"es": "Guardar en favoritos: Kappa", "en": "Save to favorites: Kappa", "eu": "Gorde gogokoetan: Kappa"},
"Ver ficha de Kappa": {"es": "Ver ficha de Kappa", "en": "View design: Kappa", "eu": "Ikusi diseinua: Kappa"},
"Ampliar vistas de Kappa": {"es": "Ampliar vistas de Kappa", "en": "Enlarge views of Kappa", "eu": "Handitu ikuspegiak: Kappa"},
"Kappa ↗": {"es": "Kappa ↗", "en": "Kappa ↗", "eu": "Kappa ↗"},
"Kappa en su vista principal aprobada": {"es": "Kappa en su vista principal aprobada", "en": "Kappa in its approved main view", "eu": "Kappa onartutako ikuspegi nagusian"},
"YOKAI / 03 · DEMO": {"es": "YOKAI / 03 · DEMO", "en": "YOKAI / 03 · DEMO", "eu": "YOKAI / 03 · DEMO"},
"Tanuki": {"es": "Tanuki", "en": "Tanuki", "eu": "Tanukia"},
"El perro mapache más fiestero, con sombrero de paja, calabaza de sake y libro de cuentas.": {"es": "El perro mapache más fiestero, con sombrero de paja, calabaza de sake y libro de cuentas.", "en": "The merriest raccoon dog, with a straw hat, a sake gourd and an account book.", "eu": "Mapache-txakur jolasgariena, lasto-kapelua, sake-kalabaza eta kontu-liburua dituena."},
"Calabaza de sake y cuentas": {"es": "Calabaza de sake y cuentas", "en": "Sake gourd and ledger", "eu": "Sake-kalabaza eta kontuak"},
"Kuro Labs - Tanuki": {"es": "Kuro Labs - Tanuki", "en": "Kuro Labs - Tanuki", "eu": "Kuro Labs - Tanukia"},
"Guardar en favoritos: Tanuki": {"es": "Guardar en favoritos: Tanuki", "en": "Save to favorites: Tanuki", "eu": "Gorde gogokoetan: Tanukia"},
"Ver ficha de Tanuki": {"es": "Ver ficha de Tanuki", "en": "View design: Tanuki", "eu": "Ikusi diseinua: Tanukia"},
"Ampliar vistas de Tanuki": {"es": "Ampliar vistas de Tanuki", "en": "Enlarge views of Tanuki", "eu": "Handitu ikuspegiak: Tanukia"},
"Tanuki ↗": {"es": "Tanuki ↗", "en": "Tanuki ↗", "eu": "Tanukia ↗"},
"Tanuki en su vista principal aprobada": {"es": "Tanuki en su vista principal aprobada", "en": "Tanuki in its approved main view", "eu": "Tanukia onartutako ikuspegi nagusian"},
"YOKAI / 04 · DEMO": {"es": "YOKAI / 04 · DEMO", "en": "YOKAI / 04 · DEMO", "eu": "YOKAI / 04 · DEMO"},
"Nue": {"es": "Nue", "en": "Nue", "eu": "Nue"},
"La quimera: cara de mono, patas de tigre y una serpiente viva por cola, sobre nubes de tormenta.": {"es": "La quimera: cara de mono, patas de tigre y una serpiente viva por cola, sobre nubes de tormenta.", "en": "The chimera: monkey face, tiger legs and a living snake for a tail, over storm clouds.", "eu": "Kimera: tximu-aurpegia, tigre-hankak eta suge bizi bat isats gisa, ekaitz-hodeien gainean."},
"Cola de serpiente viva": {"es": "Cola de serpiente viva", "en": "Living snake tail", "eu": "Suge bizi bat isats gisa"},
"Kuro Labs - Nue": {"es": "Kuro Labs - Nue", "en": "Kuro Labs - Nue", "eu": "Kuro Labs - Nue"},
"Guardar en favoritos: Nue": {"es": "Guardar en favoritos: Nue", "en": "Save to favorites: Nue", "eu": "Gorde gogokoetan: Nue"},
"Ver ficha de Nue": {"es": "Ver ficha de Nue", "en": "View design: Nue", "eu": "Ikusi diseinua: Nue"},
"Ampliar vistas de Nue": {"es": "Ampliar vistas de Nue", "en": "Enlarge views of Nue", "eu": "Handitu ikuspegiak: Nue"},
"Nue ↗": {"es": "Nue ↗", "en": "Nue ↗", "eu": "Nue ↗"},
"Nue en su vista principal aprobada": {"es": "Nue en su vista principal aprobada", "en": "Nue in its approved main view", "eu": "Nue onartutako ikuspegi nagusian"},
"YOKAI / 05 · DEMO": {"es": "YOKAI / 05 · DEMO", "en": "YOKAI / 05 · DEMO", "eu": "YOKAI / 05 · DEMO"},
"Yuki-onna": {"es": "Yuki-onna", "en": "Yuki-onna", "eu": "Yuki-onna"},
"La dama de la nieve, de kimono helado y abanico escarchado, sobre un ventisquero con cristales de hielo.": {"es": "La dama de la nieve, de kimono helado y abanico escarchado, sobre un ventisquero con cristales de hielo.", "en": "The snow woman, in a frosty kimono with an ice-patterned fan, over a snowdrift with ice crystals.", "eu": "Elur-emakumea, kimono izoztua eta izotz-ereduko haizailua dituena, elur-metaketa eta izotz-kristalen gainean."},
"Abanico escarchado": {"es": "Abanico escarchado", "en": "Frosted fan", "eu": "Haizailu izoztua"},
"Kuro Labs - Yuki-onna": {"es": "Kuro Labs - Yuki-onna", "en": "Kuro Labs - Yuki-onna", "eu": "Kuro Labs - Yuki-onna"},
"Guardar en favoritos: Yuki-onna": {"es": "Guardar en favoritos: Yuki-onna", "en": "Save to favorites: Yuki-onna", "eu": "Gorde gogokoetan: Yuki-onna"},
"Ver ficha de Yuki-onna": {"es": "Ver ficha de Yuki-onna", "en": "View design: Yuki-onna", "eu": "Ikusi diseinua: Yuki-onna"},
"Ampliar vistas de Yuki-onna": {"es": "Ampliar vistas de Yuki-onna", "en": "Enlarge views of Yuki-onna", "eu": "Handitu ikuspegiak: Yuki-onna"},
"Yuki-onna ↗": {"es": "Yuki-onna ↗", "en": "Yuki-onna ↗", "eu": "Yuki-onna ↗"},
"Yuki-onna en su vista principal aprobada": {"es": "Yuki-onna en su vista principal aprobada", "en": "Yuki-onna in its approved main view", "eu": "Yuki-onna onartutako ikuspegi nagusian"},
"YOKAI / 06 · DEMO": {"es": "YOKAI / 06 · DEMO", "en": "YOKAI / 06 · DEMO", "eu": "YOKAI / 06 · DEMO"},
"Rokurokubi": {"es": "Rokurokubi", "en": "Rokurokubi", "eu": "Rokurokubi"},
"La mujer del cuello imposible, que se alarga en espiral sobre la niebla de la noche, farolillo en mano.": {"es": "La mujer del cuello imposible, que se alarga en espiral sobre la niebla de la noche, farolillo en mano.", "en": "The woman of the impossible neck, stretching in a spiral above the night mist, lantern in hand.", "eu": "Lepo ezinezkoko emakumea, gaueko lainoaren gainean espidiala luzatzen, eskuan faroltxoa."},
"Cuello extensible y farolillo": {"es": "Cuello extensible y farolillo", "en": "Stretching neck and lantern", "eu": "Lepo luzagarria eta faroltxoa"},
"Kuro Labs - Rokurokubi": {"es": "Kuro Labs - Rokurokubi", "en": "Kuro Labs - Rokurokubi", "eu": "Kuro Labs - Rokurokubi"},
"Guardar en favoritos: Rokurokubi": {"es": "Guardar en favoritos: Rokurokubi", "en": "Save to favorites: Rokurokubi", "eu": "Gorde gogokoetan: Rokurokubi"},
"Ver ficha de Rokurokubi": {"es": "Ver ficha de Rokurokubi", "en": "View design: Rokurokubi", "eu": "Ikusi diseinua: Rokurokubi"},
"Ampliar vistas de Rokurokubi": {"es": "Ampliar vistas de Rokurokubi", "en": "Enlarge views of Rokurokubi", "eu": "Handitu ikuspegiak: Rokurokubi"},
"Rokurokubi ↗": {"es": "Rokurokubi ↗", "en": "Rokurokubi ↗", "eu": "Rokurokubi ↗"},
"Rokurokubi en su vista principal aprobada": {"es": "Rokurokubi en su vista principal aprobada", "en": "Rokurokubi in its approved main view", "eu": "Rokurokubi onartutako ikuspegi nagusian"},
"YOKAI / 07 · DEMO": {"es": "YOKAI / 07 · DEMO", "en": "YOKAI / 07 · DEMO", "eu": "YOKAI / 07 · DEMO"},
"Karakasa": {"es": "Karakasa", "en": "Karakasa", "eu": "Karakasa"},
"El paraguas que cobró vida, tuerto y de lengua larga, firme sobre su única pata en geta entre charcos.": {"es": "El paraguas que cobró vida, tuerto y de lengua larga, firme sobre su única pata en geta entre charcos.", "en": "The umbrella that came to life, one-eyed and long-tongued, standing firm on its single geta leg among puddles.", "eu": "Bizitza hartu zuen aterkia, begi bakarrekoa eta mihi luzea, geta hanka bakarraren gainean putzuen artean."},
"Una pata con geta": {"es": "Una pata con geta", "en": "A single geta leg", "eu": "Geta hanka bakarra"},
"Kuro Labs - Karakasa": {"es": "Kuro Labs - Karakasa", "en": "Kuro Labs - Karakasa", "eu": "Kuro Labs - Karakasa"},
"Guardar en favoritos: Karakasa": {"es": "Guardar en favoritos: Karakasa", "en": "Save to favorites: Karakasa", "eu": "Gorde gogokoetan: Karakasa"},
"Ver ficha de Karakasa": {"es": "Ver ficha de Karakasa", "en": "View design: Karakasa", "eu": "Ikusi diseinua: Karakasa"},
"Ampliar vistas de Karakasa": {"es": "Ampliar vistas de Karakasa", "en": "Enlarge views of Karakasa", "eu": "Handitu ikuspegiak: Karakasa"},
"Karakasa ↗": {"es": "Karakasa ↗", "en": "Karakasa ↗", "eu": "Karakasa ↗"},
"Karakasa en su vista principal aprobada": {"es": "Karakasa en su vista principal aprobada", "en": "Karakasa in its approved main view", "eu": "Karakasa onartutako ikuspegi nagusian"},
"YOKAI / 08 · DEMO": {"es": "YOKAI / 08 · DEMO", "en": "YOKAI / 08 · DEMO", "eu": "YOKAI / 08 · DEMO"},
"Kitsune de nueve colas": {"es": "Kitsune de nueve colas", "en": "Nine-tailed kitsune", "eu": "Bederatzi isatseko kitsunea"},
"El zorro de nueve colas, con la joya sagrada en las fauces, guardián de un torii de piedra.": {"es": "El zorro de nueve colas, con la joya sagrada en las fauces, guardián de un torii de piedra.", "en": "The nine-tailed fox, sacred jewel in its jaws, guardian of a stone torii.", "eu": "Bederatzi isatseko azertia, harri sakratua haginen artean, harrizko torii baten zaindaria."},
"Nueve colas y joya": {"es": "Nueve colas y joya", "en": "Nine tails and jewel", "eu": "Bederatzi isats eta harria"},
"Kuro Labs - Kitsune de nueve colas": {"es": "Kuro Labs - Kitsune de nueve colas", "en": "Kuro Labs - Nine-tailed kitsune", "eu": "Kuro Labs - Bederatzi isatseko kitsunea"},
"Guardar en favoritos: Kitsune de nueve colas": {"es": "Guardar en favoritos: Kitsune de nueve colas", "en": "Save to favorites: Nine-tailed kitsune", "eu": "Gorde gogokoetan: Bederatzi isatseko kitsunea"},
"Ver ficha de Kitsune de nueve colas": {"es": "Ver ficha de Kitsune de nueve colas", "en": "View design: Nine-tailed kitsune", "eu": "Ikusi diseinua: Bederatzi isatseko kitsunea"},
"Ampliar vistas de Kitsune de nueve colas": {"es": "Ampliar vistas de Kitsune de nueve colas", "en": "Enlarge views of Nine-tailed kitsune", "eu": "Handitu ikuspegiak: Bederatzi isatseko kitsunea"},
"Kitsune de nueve colas ↗": {"es": "Kitsune de nueve colas ↗", "en": "Nine-tailed kitsune ↗", "eu": "Bederatzi isatseko kitsunea ↗"},
"Kitsune de nueve colas en su vista principal aprobada": {"es": "Kitsune de nueve colas en su vista principal aprobada", "en": "Nine-tailed kitsune in its approved main view", "eu": "Bederatzi isatseko kitsunea onartutako ikuspegi nagusian"},
"YOKAI / 09 · DEMO": {"es": "YOKAI / 09 · DEMO", "en": "YOKAI / 09 · DEMO", "eu": "YOKAI / 09 · DEMO"},
"Nekomata": {"es": "Nekomata", "en": "Nekomata", "eu": "Nekomata"},
"El gato de dos colas que toca el shamisen como un músico callejero, sobre un suelo de tatami.": {"es": "El gato de dos colas que toca el shamisen como un músico callejero, sobre un suelo de tatami.", "en": "The two-tailed cat playing the shamisen like a street musician, on tatami flooring.", "eu": "Bi isatseko katua, shamisena jotzen kale-musikaria bezala, tatami zoruaren gainean."},
"Shamisen y dos colas": {"es": "Shamisen y dos colas", "en": "Shamisen and two tails", "eu": "Shamisen eta bi isats"},
"Kuro Labs - Nekomata": {"es": "Kuro Labs - Nekomata", "en": "Kuro Labs - Nekomata", "eu": "Kuro Labs - Nekomata"},
"Guardar en favoritos: Nekomata": {"es": "Guardar en favoritos: Nekomata", "en": "Save to favorites: Nekomata", "eu": "Gorde gogokoetan: Nekomata"},
"Ver ficha de Nekomata": {"es": "Ver ficha de Nekomata", "en": "View design: Nekomata", "eu": "Ikusi diseinua: Nekomata"},
"Ampliar vistas de Nekomata": {"es": "Ampliar vistas de Nekomata", "en": "Enlarge views of Nekomata", "eu": "Handitu ikuspegiak: Nekomata"},
"Nekomata ↗": {"es": "Nekomata ↗", "en": "Nekomata ↗", "eu": "Nekomata ↗"},
"Nekomata en su vista principal aprobada": {"es": "Nekomata en su vista principal aprobada", "en": "Nekomata in its approved main view", "eu": "Nekomata onartutako ikuspegi nagusian"},
"YOKAI / 10 · DEMO": {"es": "YOKAI / 10 · DEMO", "en": "YOKAI / 10 · DEMO", "eu": "YOKAI / 10 · DEMO"},
"Gashadokuro": {"es": "Gashadokuro", "en": "Gashadokuro", "eu": "Gashadokuro"},
"El esqueleto gigante, con una katana rota en la mano, alzándose sobre un campo de calaveras.": {"es": "El esqueleto gigante, con una katana rota en la mano, alzándose sobre un campo de calaveras.", "en": "The giant skeleton, broken katana in hand, rising over a field of skulls.", "eu": "Erraldoi-hezurdura, eskuan katana hautsia, burezur-zelai baten gainean altxatzen."},
"Katana rota y calaveras": {"es": "Katana rota y calaveras", "en": "Broken katana and skulls", "eu": "Katana hautsia eta burezurrak"},
"Kuro Labs - Gashadokuro": {"es": "Kuro Labs - Gashadokuro", "en": "Kuro Labs - Gashadokuro", "eu": "Kuro Labs - Gashadokuro"},
"Guardar en favoritos: Gashadokuro": {"es": "Guardar en favoritos: Gashadokuro", "en": "Save to favorites: Gashadokuro", "eu": "Gorde gogokoetan: Gashadokuro"},
"Ver ficha de Gashadokuro": {"es": "Ver ficha de Gashadokuro", "en": "View design: Gashadokuro", "eu": "Ikusi diseinua: Gashadokuro"},
"Ampliar vistas de Gashadokuro": {"es": "Ampliar vistas de Gashadokuro", "en": "Enlarge views of Gashadokuro", "eu": "Handitu ikuspegiak: Gashadokuro"},
"Gashadokuro ↗": {"es": "Gashadokuro ↗", "en": "Gashadokuro ↗", "eu": "Gashadokuro ↗"},
"Gashadokuro en su vista principal aprobada": {"es": "Gashadokuro en su vista principal aprobada", "en": "Gashadokuro in its approved main view", "eu": "Gashadokuro onartutako ikuspegi nagusian"},
"YOKAI / 11 · DEMO": {"es": "YOKAI / 11 · DEMO", "en": "YOKAI / 11 · DEMO", "eu": "YOKAI / 11 · DEMO"},
"Umibōzu": {"es": "Umibōzu", "en": "Umibozu", "eu": "Umibozu"},
"El gigante del mar, de cabeza lisa y barril en mano, emergiendo entre olas esculpidas.": {"es": "El gigante del mar, de cabeza lisa y barril en mano, emergiendo entre olas esculpidas.", "en": "The sea giant, smooth-headed with a barrel in hand, rising among sculpted waves.", "eu": "Itsasoko erraldoia, buru leuna eta eskuan upela, landutako olatuen artean azaltzen."},
"Barril y oleaje": {"es": "Barril y oleaje", "en": "Barrel and waves", "eu": "Upela eta olatuak"},
"Kuro Labs - Umibōzu": {"es": "Kuro Labs - Umibōzu", "en": "Kuro Labs - Umibozu", "eu": "Kuro Labs - Umibozu"},
"Guardar en favoritos: Umibōzu": {"es": "Guardar en favoritos: Umibōzu", "en": "Save to favorites: Umibozu", "eu": "Gorde gogokoetan: Umibozu"},
"Ver ficha de Umibōzu": {"es": "Ver ficha de Umibōzu", "en": "View design: Umibozu", "eu": "Ikusi diseinua: Umibozu"},
"Ampliar vistas de Umibōzu": {"es": "Ampliar vistas de Umibōzu", "en": "Enlarge views of Umibozu", "eu": "Handitu ikuspegiak: Umibozu"},
"Umibōzu ↗": {"es": "Umibōzu ↗", "en": "Umibozu ↗", "eu": "Umibozu ↗"},
"Umibōzu en su vista principal aprobada": {"es": "Umibōzu en su vista principal aprobada", "en": "Umibozu in its approved main view", "eu": "Umibozu onartutako ikuspegi nagusian"},
"YOKAI / 12 · DEMO": {"es": "YOKAI / 12 · DEMO", "en": "YOKAI / 12 · DEMO", "eu": "YOKAI / 12 · DEMO"},
"Jorōgumo": {"es": "Jorōgumo", "en": "Jorogumo", "eu": "Jorogumo"},
"La mujer araña, con un biwa entre las manos y cuerpo de araña gigante, entre telarañas y vigas rotas.": {"es": "La mujer araña, con un biwa entre las manos y cuerpo de araña gigante, entre telarañas y vigas rotas.", "en": "The spider woman, a biwa in her hands and a giant spider body, among webs and broken beams.", "eu": "Armiarma-emakumea, eskuetan biwa eta armiarma erraldoiaren gorputza, sareen eta habe hautsien artean."},
"Biwa y telarañas": {"es": "Biwa y telarañas", "en": "Biwa and spider webs", "eu": "Biwa eta armiarma-sareak"},
"Kuro Labs - Jorōgumo": {"es": "Kuro Labs - Jorōgumo", "en": "Kuro Labs - Jorogumo", "eu": "Kuro Labs - Jorogumo"},
"Guardar en favoritos: Jorōgumo": {"es": "Guardar en favoritos: Jorōgumo", "en": "Save to favorites: Jorogumo", "eu": "Gorde gogokoetan: Jorogumo"},
"Ver ficha de Jorōgumo": {"es": "Ver ficha de Jorōgumo", "en": "View design: Jorogumo", "eu": "Ikusi diseinua: Jorogumo"},
"Ampliar vistas de Jorōgumo": {"es": "Ampliar vistas de Jorōgumo", "en": "Enlarge views of Jorogumo", "eu": "Handitu ikuspegiak: Jorogumo"},
"Jorōgumo ↗": {"es": "Jorōgumo ↗", "en": "Jorogumo ↗", "eu": "Jorogumo ↗"},
"Jorōgumo en su vista principal aprobada": {"es": "Jorōgumo en su vista principal aprobada", "en": "Jorogumo in its approved main view", "eu": "Jorogumo onartutako ikuspegi nagusian"},
"YOKAI / 13 · DEMO": {"es": "YOKAI / 13 · DEMO", "en": "YOKAI / 13 · DEMO", "eu": "YOKAI / 13 · DEMO"},
"Kuchisake-onna": {"es": "Kuchisake-onna", "en": "Kuchisake-onna", "eu": "Kuchisake-onna"},
"La mujer de la boca cortada, con unas tijeras enormes en una mano y su mascarilla en la otra.": {"es": "La mujer de la boca cortada, con unas tijeras enormes en una mano y su mascarilla en la otra.", "en": "The slit-mouthed woman, huge scissors in one hand and her mask in the other.", "eu": "Aho ebakitako emakumea, esku batean guraize erraldoiak eta bestean bere maskara."},
"Tijeras y mascarilla": {"es": "Tijeras y mascarilla", "en": "Scissors and mask", "eu": "Guraizeak eta maskara"},
"Kuro Labs - Kuchisake-onna": {"es": "Kuro Labs - Kuchisake-onna", "en": "Kuro Labs - Kuchisake-onna", "eu": "Kuro Labs - Kuchisake-onna"},
"Guardar en favoritos: Kuchisake-onna": {"es": "Guardar en favoritos: Kuchisake-onna", "en": "Save to favorites: Kuchisake-onna", "eu": "Gorde gogokoetan: Kuchisake-onna"},
"Ver ficha de Kuchisake-onna": {"es": "Ver ficha de Kuchisake-onna", "en": "View design: Kuchisake-onna", "eu": "Ikusi diseinua: Kuchisake-onna"},
"Ampliar vistas de Kuchisake-onna": {"es": "Ampliar vistas de Kuchisake-onna", "en": "Enlarge views of Kuchisake-onna", "eu": "Handitu ikuspegiak: Kuchisake-onna"},
"Kuchisake-onna ↗": {"es": "Kuchisake-onna ↗", "en": "Kuchisake-onna ↗", "eu": "Kuchisake-onna ↗"},
"Kuchisake-onna en su vista principal aprobada": {"es": "Kuchisake-onna en su vista principal aprobada", "en": "Kuchisake-onna in its approved main view", "eu": "Kuchisake-onna onartutako ikuspegi nagusian"},
"YOKAI / 14 · DEMO": {"es": "YOKAI / 14 · DEMO", "en": "YOKAI / 14 · DEMO", "eu": "YOKAI / 14 · DEMO"},
"Kamaitachi": {"es": "Kamaitachi", "en": "Kamaitachi", "eu": "Kamaitachi"},
"La comadreja del viento, con la hoz en las zarpas y un remolino esculpido a sus pies.": {"es": "La comadreja del viento, con la hoz en las zarpas y un remolino esculpido a sus pies.", "en": "The wind weasel, sickle in its paws and a sculpted whirlwind at its feet.", "eu": "Haize-harabina, hatzeetan igitaia eta oinetan landutako zurriño bat."},
"Hoz y remolino": {"es": "Hoz y remolino", "en": "Sickle and whirlwind", "eu": "Igitaia eta zurriñoa"},
"Kuro Labs - Kamaitachi": {"es": "Kuro Labs - Kamaitachi", "en": "Kuro Labs - Kamaitachi", "eu": "Kuro Labs - Kamaitachi"},
"Guardar en favoritos: Kamaitachi": {"es": "Guardar en favoritos: Kamaitachi", "en": "Save to favorites: Kamaitachi", "eu": "Gorde gogokoetan: Kamaitachi"},
"Ver ficha de Kamaitachi": {"es": "Ver ficha de Kamaitachi", "en": "View design: Kamaitachi", "eu": "Ikusi diseinua: Kamaitachi"},
"Ampliar vistas de Kamaitachi": {"es": "Ampliar vistas de Kamaitachi", "en": "Enlarge views of Kamaitachi", "eu": "Handitu ikuspegiak: Kamaitachi"},
"Kamaitachi ↗": {"es": "Kamaitachi ↗", "en": "Kamaitachi ↗", "eu": "Kamaitachi ↗"},
"Kamaitachi en su vista principal aprobada": {"es": "Kamaitachi en su vista principal aprobada", "en": "Kamaitachi in its approved main view", "eu": "Kamaitachi onartutako ikuspegi nagusian"},
"YOKAI / 15 · DEMO": {"es": "YOKAI / 15 · DEMO", "en": "YOKAI / 15 · DEMO", "eu": "YOKAI / 15 · DEMO"},
"Wanyūdō": {"es": "Wanyūdō", "en": "Wanyudo", "eu": "Wanyudo"},
"La rueda de carro en llamas, con un rostro en el eje, rodando sobre un camino roto.": {"es": "La rueda de carro en llamas, con un rostro en el eje, rodando sobre un camino roto.", "en": "The flaming cart wheel, a face at its hub, rolling over a broken road.", "eu": "Suzko gurdi-gurpila, ardatzean aurpegi bat, bide hautsi baten gainean errodatzen."},
"Rueda en llamas": {"es": "Rueda en llamas", "en": "Flaming wheel", "eu": "Suzko gurpila"},
"Kuro Labs - Wanyūdō": {"es": "Kuro Labs - Wanyūdō", "en": "Kuro Labs - Wanyudo", "eu": "Kuro Labs - Wanyudo"},
"Guardar en favoritos: Wanyūdō": {"es": "Guardar en favoritos: Wanyūdō", "en": "Save to favorites: Wanyudo", "eu": "Gorde gogokoetan: Wanyudo"},
"Ver ficha de Wanyūdō": {"es": "Ver ficha de Wanyūdō", "en": "View design: Wanyudo", "eu": "Ikusi diseinua: Wanyudo"},
"Ampliar vistas de Wanyūdō": {"es": "Ampliar vistas de Wanyūdō", "en": "Enlarge views of Wanyudo", "eu": "Handitu ikuspegiak: Wanyudo"},
"Wanyūdō ↗": {"es": "Wanyūdō ↗", "en": "Wanyudo ↗", "eu": "Wanyudo ↗"},
"Wanyūdō en su vista principal aprobada": {"es": "Wanyūdō en su vista principal aprobada", "en": "Wanyudo in its approved main view", "eu": "Wanyudo onartutako ikuspegi nagusian"},
"YOKAI / 16 · DEMO": {"es": "YOKAI / 16 · DEMO", "en": "YOKAI / 16 · DEMO", "eu": "YOKAI / 16 · DEMO"},
"Hitotsume-kozō": {"es": "Hitotsume-kozō", "en": "Hitotsume-kozo", "eu": "Hitotsume-kozo"},
"El niño monje tuerto, con cuenco de limosna y bastón, sobre los escalones musgosos de un templo.": {"es": "El niño monje tuerto, con cuenco de limosna y bastón, sobre los escalones musgosos de un templo.", "en": "The one-eyed monk boy, with alms bowl and staff, on the mossy steps of a temple.", "eu": "Begi bakarreko moji-umea, eskura-ontzia eta makila eskuetan, tenplu baten izkintzazko eskaileretan."},
"Cuenco y bastón": {"es": "Cuenco y bastón", "en": "Bowl and staff", "eu": "Ontzia eta makila"},
"Kuro Labs - Hitotsume-kozō": {"es": "Kuro Labs - Hitotsume-kozō", "en": "Kuro Labs - Hitotsume-kozo", "eu": "Kuro Labs - Hitotsume-kozo"},
"Guardar en favoritos: Hitotsume-kozō": {"es": "Guardar en favoritos: Hitotsume-kozō", "en": "Save to favorites: Hitotsume-kozo", "eu": "Gorde gogokoetan: Hitotsume-kozo"},
"Ver ficha de Hitotsume-kozō": {"es": "Ver ficha de Hitotsume-kozō", "en": "View design: Hitotsume-kozo", "eu": "Ikusi diseinua: Hitotsume-kozo"},
"Ampliar vistas de Hitotsume-kozō": {"es": "Ampliar vistas de Hitotsume-kozō", "en": "Enlarge views of Hitotsume-kozo", "eu": "Handitu ikuspegiak: Hitotsume-kozo"},
"Hitotsume-kozō ↗": {"es": "Hitotsume-kozō ↗", "en": "Hitotsume-kozo ↗", "eu": "Hitotsume-kozo ↗"},
"Hitotsume-kozō en su vista principal aprobada": {"es": "Hitotsume-kozō en su vista principal aprobada", "en": "Hitotsume-kozo in its approved main view", "eu": "Hitotsume-kozo onartutako ikuspegi nagusian"},
"YOKAI / 17 · DEMO": {"es": "YOKAI / 17 · DEMO", "en": "YOKAI / 17 · DEMO", "eu": "YOKAI / 17 · DEMO"},
"Nurarihyon": {"es": "Nurarihyon", "en": "Nurarihyon", "eu": "Nurarihyon"},
"El comandante de los yokai, de cabeza alargada, con pipa kiseru y copa de sake en su porche.": {"es": "El comandante de los yokai, de cabeza alargada, con pipa kiseru y copa de sake en su porche.", "en": "The commander of the yokai, long-headed, with kiseru pipe and sake cup on his porch.", "eu": "Yokaien komandantea, buru luzekoa, kiseru pitoia eta sake-kopa eskuetan, bere porchean."},
"Pipa kiseru y sake": {"es": "Pipa kiseru y sake", "en": "Kiseru pipe and sake", "eu": "Kiseru pitoia eta sakea"},
"Kuro Labs - Nurarihyon": {"es": "Kuro Labs - Nurarihyon", "en": "Kuro Labs - Nurarihyon", "eu": "Kuro Labs - Nurarihyon"},
"Guardar en favoritos: Nurarihyon": {"es": "Guardar en favoritos: Nurarihyon", "en": "Save to favorites: Nurarihyon", "eu": "Gorde gogokoetan: Nurarihyon"},
"Ver ficha de Nurarihyon": {"es": "Ver ficha de Nurarihyon", "en": "View design: Nurarihyon", "eu": "Ikusi diseinua: Nurarihyon"},
"Ampliar vistas de Nurarihyon": {"es": "Ampliar vistas de Nurarihyon", "en": "Enlarge views of Nurarihyon", "eu": "Handitu ikuspegiak: Nurarihyon"},
"Nurarihyon ↗": {"es": "Nurarihyon ↗", "en": "Nurarihyon ↗", "eu": "Nurarihyon ↗"},
"Nurarihyon en su vista principal aprobada": {"es": "Nurarihyon en su vista principal aprobada", "en": "Nurarihyon in its approved main view", "eu": "Nurarihyon onartutako ikuspegi nagusian"},
"YOKAI / 18 · DEMO": {"es": "YOKAI / 18 · DEMO", "en": "YOKAI / 18 · DEMO", "eu": "YOKAI / 18 · DEMO"},
"Biwa-bokuboku": {"es": "Biwa-bokuboku", "en": "Biwa-bokuboku", "eu": "Biwa-bokuboku"},
"El laúd biwa que cobró vida, de cara gruñona y plectro en mano, entre pergaminos de música.": {"es": "El laúd biwa que cobró vida, de cara gruñona y plectro en mano, entre pergaminos de música.", "en": "The biwa lute that came to life, grumpy-faced with plectrum in hand, among music scrolls.", "eu": "Bizitza hartu zuen biwa musika-tresna, aurpegi zakarrarekin eta pultroa eskuan, musika-igiltzeen artean."},
"Plectro y pergaminos": {"es": "Plectro y pergaminos", "en": "Plectrum and scrolls", "eu": "Pultroa eta igiltzeak"},
"Kuro Labs - Biwa-bokuboku": {"es": "Kuro Labs - Biwa-bokuboku", "en": "Kuro Labs - Biwa-bokuboku", "eu": "Kuro Labs - Biwa-bokuboku"},
"Guardar en favoritos: Biwa-bokuboku": {"es": "Guardar en favoritos: Biwa-bokuboku", "en": "Save to favorites: Biwa-bokuboku", "eu": "Gorde gogokoetan: Biwa-bokuboku"},
"Ver ficha de Biwa-bokuboku": {"es": "Ver ficha de Biwa-bokuboku", "en": "View design: Biwa-bokuboku", "eu": "Ikusi diseinua: Biwa-bokuboku"},
"Ampliar vistas de Biwa-bokuboku": {"es": "Ampliar vistas de Biwa-bokuboku", "en": "Enlarge views of Biwa-bokuboku", "eu": "Handitu ikuspegiak: Biwa-bokuboku"},
"Biwa-bokuboku ↗": {"es": "Biwa-bokuboku ↗", "en": "Biwa-bokuboku ↗", "eu": "Biwa-bokuboku ↗"},
"Biwa-bokuboku en su vista principal aprobada": {"es": "Biwa-bokuboku en su vista principal aprobada", "en": "Biwa-bokuboku in its approved main view", "eu": "Biwa-bokuboku onartutako ikuspegi nagusian"},


// Colección Kamis (figuras 55-57).
"Dioses del trueno y del viento.": {"es": "Dioses del trueno y del viento.", "en": "Gods of thunder and wind.", "eu": "Trumoiaren eta haizearen jainkoak."},
"El Japón sagrado.": {"es": "El Japón sagrado.", "en": "Sacred Japan.", "eu": "Japonia sakratua."},
"Una colección de 18 kamis del sintoísmo: Amaterasu, Susanoo, Raijin, Fujin y muchos más. Los dioses de Japón en resina gris, sin piezas mecánicas. Se publican poco a poco: ya hay 18.": {"es": "Una colección de 18 kamis del sintoísmo: Amaterasu, Susanoo, Raijin, Fujin y muchos más. Los dioses de Japón en resina gris, sin piezas mecánicas. Se publican poco a poco: ya hay 18.", "en": "A collection of 18 Shinto kamis: Amaterasu, Susanoo, Raijin, Fujin and many more. The gods of Japan in grey resin, with no mechanical parts. They are released little by little: 18 are ready.", "eu": "Sintoismoko 18 kamiren bilduma: Amaterasu, Susanoo, Raijin, Fujin eta beste asko. Japoniako jainkoak erretxina grisean, pieza mekanikorik gabe. Pixkanaka argitaratzen dira: dagoeneko 18 daude."},
"Una colección de 18 kamis del sintoísmo, en resina gris, sin piezas mecánicas. Llegan poco a poco: ya hay 18.": {"es": "Una colección de 18 kamis del sintoísmo, en resina gris, sin piezas mecánicas. Llegan poco a poco: ya hay 18.", "en": "A collection of 18 Shinto kamis in grey resin, with no mechanical parts. They arrive little by little: 18 are ready.", "eu": "Sintoismoko 18 kamiren bilduma, erretxina grisean, pieza mekanikorik gabe. Pixkanaka iristen dira: dagoeneko 18 daude."},
"KAMIS": {"es": "KAMIS", "en": "KAMIS", "eu": "KAMIAK"},
"KAMIS / 18": {"es": "KAMIS / 18", "en": "KAMIS / 18", "eu": "KAMIAK / 18"},
"18 DE 18 DISEÑOS": {"es": "18 DE 18 DISEÑOS", "en": "18 OF 18 DESIGNS", "eu": "18 DISEINUTIK 18"},
"Más kamis": {"es": "Más kamis", "en": "More kamis", "eu": "Kami gehiago"},
"Kuro Labs - Kamis": {"es": "Kuro Labs - Kamis", "en": "Kuro Labs - Kamis", "eu": "Kuro Labs - Kamiak"},
"Dioses del sintoísmo (kamis)": {"es": "Dioses del sintoísmo (kamis)", "en": "Shinto gods (kamis)", "eu": "Sintoismoko jainkoak (kamiak)"},
"KAMIS / 01 · DEMO": {"es": "KAMIS / 01 · DEMO", "en": "KAMIS / 01 · DEMO", "eu": "KAMIAK / 01 · DEMO"},
"La diosa del sol, con halo de rayos, espejo sagrado y rama de sakaki, sobre un torii y un sol naciente.": {"es": "La diosa del sol, con halo de rayos, espejo sagrado y rama de sakaki, sobre un torii y un sol naciente.", "en": "The sun goddess, with a halo of rays, a sacred mirror and a sakaki branch, on a torii gate and a rising sun.", "eu": "Eguzki-jainkosa, printzen halo batekin, ispilu sakratu batekin eta sakaki-adar batekin, torii eta eguzki aterri baten gainean."},
"Halo solar y espejo sagrado": {"es": "Halo solar y espejo sagrado", "en": "Solar halo and sacred mirror", "eu": "Eguzki-halo eta ispilu sakratua"},
"Kuro Labs - Amaterasu": {"es": "Kuro Labs - Amaterasu", "en": "Kuro Labs - Amaterasu", "eu": "Kuro Labs - Amaterasu"},
"Ver ficha de Amaterasu": {"es": "Ver ficha de Amaterasu", "en": "View details of Amaterasu", "eu": "Amaterasu: ikusi fitxa"},
"Guardar en favoritos: Amaterasu": {"es": "Guardar en favoritos: Amaterasu", "en": "Save to favourites: Amaterasu", "eu": "Amaterasu: gorde gogokoetan"},
"KAMIS / 02 · DEMO": {"es": "KAMIS / 02 · DEMO", "en": "KAMIS / 02 · DEMO", "eu": "KAMIAK / 02 · DEMO"},
"El dios de la luna, con dos lunas crecientes a la espalda, espada ceremonial y lotos sobre nubes.": {"es": "El dios de la luna, con dos lunas crecientes a la espalda, espada ceremonial y lotos sobre nubes.", "en": "The moon god, with two crescent moons behind him, a ceremonial sword and lotus flowers on clouds.", "eu": "Ilargi-jainkoa, bizkarrean bi ilargi ertz dituela, ezpata zeremoniala eta lotoak hodeien gainean."},
"Lunas crecientes y espada": {"es": "Lunas crecientes y espada", "en": "Crescent moons and sword", "eu": "Ilargi ertzak eta ezpata"},
"Kuro Labs - Tsukuyomi": {"es": "Kuro Labs - Tsukuyomi", "en": "Kuro Labs - Tsukuyomi", "eu": "Kuro Labs - Tsukuyomi"},
"Ver ficha de Tsukuyomi": {"es": "Ver ficha de Tsukuyomi", "en": "View details of Tsukuyomi", "eu": "Tsukuyomi: ikusi fitxa"},
"Guardar en favoritos: Tsukuyomi": {"es": "Guardar en favoritos: Tsukuyomi", "en": "Save to favourites: Tsukuyomi", "eu": "Tsukuyomi: gorde gogokoetan"},
"KAMIS / 03 · DEMO": {"es": "KAMIS / 03 · DEMO", "en": "KAMIS / 03 · DEMO", "eu": "KAMIAK / 03 · DEMO"},
"El dios de la tormenta, de melena al viento y espada en alto, sobre la serpiente vencida entre olas.": {"es": "El dios de la tormenta, de melena al viento y espada en alto, sobre la serpiente vencida entre olas.", "en": "The storm god, with wind-blown hair and a raised sword, standing on the slain serpent among waves.", "eu": "Ekaitz-jainkoa, ilea haizean eta ezpata altxatuta, uhinen artean sugegaitzaren gainean."},
"Espada Kusanagi y serpiente": {"es": "Espada Kusanagi y serpiente", "en": "Kusanagi sword and serpent", "eu": "Kusanagi ezpata eta sugea"},
"Kuro Labs - Susanoo": {"es": "Kuro Labs - Susanoo", "en": "Kuro Labs - Susanoo", "eu": "Kuro Labs - Susanoo"},
"Ver ficha de Susanoo": {"es": "Ver ficha de Susanoo", "en": "View details of Susanoo", "eu": "Susanoo: ikusi fitxa"},
"Guardar en favoritos: Susanoo": {"es": "Guardar en favoritos: Susanoo", "en": "Save to favourites: Susanoo", "eu": "Susanoo: gorde gogokoetan"},
"Diseño de un kami, dios del sintoísmo, en resina gris.": {"es": "Diseño de un kami, dios del sintoísmo, en resina gris.", "en": "Design of a kami, a Shinto god, in grey resin.", "eu": "Kami baten diseinua, sintoismoko jainkoa, erretxina grisean."},

// Contadores y kamis en catálogo/galería.
"72 DISEÑOS": {"es": "72 DISEÑOS", "en": "72 DESIGNS", "eu": "72 DISEINU"},
"04 / 72 DISEÑOS": {"es": "04 / 72 DISEÑOS", "en": "04 / 72 DESIGNS", "eu": "04 / 72 DISEINU"},
"72 figuras.": {"es": "72 figuras.", "en": "72 figures.", "eu": "72 irudi."},
"72 DISEÑOS / SIN COLOR": {"es": "72 DISEÑOS / SIN COLOR", "en": "72 DESIGNS / UNPAINTED", "eu": "72 DISEINU / MARGOTU GABE"},
"72 diseños de ejemplo": {"es": "72 diseños de ejemplo", "en": "72 example designs", "eu": "72 adibide-diseinu"},
"Kamis": {"es": "Kamis", "en": "Kamis", "eu": "Kamiak"},
"Halo solar y espejo": {"es": "Halo solar y espejo", "en": "Solar halo and mirror", "eu": "Eguzki-halo eta ispilua"},
"Ampliar vistas de Amaterasu": {"es": "Ampliar vistas de Amaterasu", "en": "Enlarge views of Amaterasu", "eu": "Amaterasu: handitu bistak"},
"55 / KAMIS ↗": {"es": "55 / KAMIS ↗", "en": "55 / KAMIS ↗", "eu": "55 / KAMIAK ↗"},
"Lunas y espada": {"es": "Lunas y espada", "en": "Moons and sword", "eu": "Ilargiak eta ezpata"},
"Ampliar vistas de Tsukuyomi": {"es": "Ampliar vistas de Tsukuyomi", "en": "Enlarge views of Tsukuyomi", "eu": "Tsukuyomi: handitu bistak"},
"56 / KAMIS ↗": {"es": "56 / KAMIS ↗", "en": "56 / KAMIS ↗", "eu": "56 / KAMIAK ↗"},
"Espada y serpiente": {"es": "Espada y serpiente", "en": "Sword and serpent", "eu": "Ezpata eta sugea"},
"Ampliar vistas de Susanoo": {"es": "Ampliar vistas de Susanoo", "en": "Enlarge views of Susanoo", "eu": "Susanoo: handitu bistak"},
"57 / KAMIS ↗": {"es": "57 / KAMIS ↗", "en": "57 / KAMIS ↗", "eu": "57 / KAMIAK ↗"},
// Kamis, tanda 2 (figuras 58-60).
"KAMIS / 04 · DEMO": {"es": "KAMIS / 04 · DEMO", "en": "KAMIS / 04 · DEMO", "eu": "KAMIAK / 04 · DEMO"},
"El dios del trueno, con su anillo de tambores taiko y el martillo en alto, sobre nubes de tormenta y relámpagos.": {"es": "El dios del trueno, con su anillo de tambores taiko y el martillo en alto, sobre nubes de tormenta y relámpagos.", "en": "The god of thunder, with his ring of taiko drums and his raised hammer, above storm clouds and lightning.", "eu": "Trumoi-jainkoa, taiko danborren eraztunarekin eta mailua goraka, ekaitz-hodeien eta tximisten gainean."},
"Anillo de tambores y martillo": {"es": "Anillo de tambores y martillo", "en": "Ring of drums and hammer", "eu": "Danbor-eraztuna eta mailua"},
"Kuro Labs - Raijin": {"es": "Kuro Labs - Raijin", "en": "Kuro Labs - Raijin", "eu": "Kuro Labs - Raijin"},
"Ver ficha de Raijin": {"es": "Ver ficha de Raijin", "en": "View details of Raijin", "eu": "Raijin: ikusi fitxa"},
"Guardar en favoritos: Raijin": {"es": "Guardar en favoritos: Raijin", "en": "Save to favourites: Raijin", "eu": "Raijin: gorde gogokoetan"},
"Tambores y martillo": {"es": "Tambores y martillo", "en": "Drums and hammer", "eu": "Danborrak eta mailua"},
"Ampliar vistas de Raijin": {"es": "Ampliar vistas de Raijin", "en": "Enlarge views of Raijin", "eu": "Raijin: handitu bistak"},
"58 / KAMIS ↗": {"es": "58 / KAMIS ↗", "en": "58 / KAMIS ↗", "eu": "58 / KAMIAK ↗"},
"KAMIS / 05 · DEMO": {"es": "KAMIS / 05 · DEMO", "en": "KAMIS / 05 · DEMO", "eu": "KAMIAK / 05 · DEMO"},
"El dios del viento, con la gran bolsa de los vientos al hombro y telas ondeando en espiral, sobre remolinos de aire.": {"es": "El dios del viento, con la gran bolsa de los vientos al hombro y telas ondeando en espiral, sobre remolinos de aire.", "en": "The god of wind, with the great bag of winds on his shoulder and cloths swirling in spirals, above whirls of air.", "eu": "Haize-jainkoa, sorbaldan haize-zaku handia eta ehunak kiribilean dabiltzala, aire-zibiloen gainean."},
"Bolsa de los vientos": {"es": "Bolsa de los vientos", "en": "Bag of winds", "eu": "Haize-zakua"},
"Kuro Labs - Fujin": {"es": "Kuro Labs - Fujin", "en": "Kuro Labs - Fujin", "eu": "Kuro Labs - Fujin"},
"Ver ficha de Fujin": {"es": "Ver ficha de Fujin", "en": "View details of Fujin", "eu": "Fujin: ikusi fitxa"},
"Guardar en favoritos: Fujin": {"es": "Guardar en favoritos: Fujin", "en": "Save to favourites: Fujin", "eu": "Fujin: gorde gogokoetan"},
"Bolsa y remolinos": {"es": "Bolsa y remolinos", "en": "Bag and whirls", "eu": "Zakua eta zibilak"},
"Ampliar vistas de Fujin": {"es": "Ampliar vistas de Fujin", "en": "Enlarge views of Fujin", "eu": "Fujin: handitu bistak"},
"59 / KAMIS ↗": {"es": "59 / KAMIS ↗", "en": "59 / KAMIS ↗", "eu": "59 / KAMIAK ↗"},
"KAMIS / 06 · DEMO": {"es": "KAMIS / 06 · DEMO", "en": "KAMIS / 06 · DEMO", "eu": "KAMIAK / 06 · DEMO"},
"La deidad de los arrozales y los zorros, con gavillas de arroz en la mano y dos kitsune a sus pies, junto a un pequeño torii.": {"es": "La deidad de los arrozales y los zorros, con gavillas de arroz en la mano y dos kitsune a sus pies, junto a un pequeño torii.", "en": "The deity of rice fields and foxes, with sheaves of rice in her hand and two kitsune at her feet, beside a small torii.", "eu": "Arroz-soreen eta azarien jainkosa, eskuan arroz-garmaileak eta oinetan bi kitsune dituela, torii txiki baten ondoan."},
"Gavillas de arroz y kitsune": {"es": "Gavillas de arroz y kitsune", "en": "Rice sheaves and kitsune", "eu": "Arroz-garmaileak eta kitsuneak"},
"Kuro Labs - Inari": {"es": "Kuro Labs - Inari", "en": "Kuro Labs - Inari", "eu": "Kuro Labs - Inari"},
"Ver ficha de Inari": {"es": "Ver ficha de Inari", "en": "View details of Inari", "eu": "Inari: ikusi fitxa"},
"Guardar en favoritos: Inari": {"es": "Guardar en favoritos: Inari", "en": "Save to favourites: Inari", "eu": "Inari: gorde gogokoetan"},
"Kitsune y arroz": {"es": "Kitsune y arroz", "en": "Kitsune and rice", "eu": "Kitsunea eta arroza"},
"Ampliar vistas de Inari": {"es": "Ampliar vistas de Inari", "en": "Enlarge views of Inari", "eu": "Inari: handitu bistak"},
"60 / KAMIS ↗": {"es": "60 / KAMIS ↗", "en": "60 / KAMIS ↗", "eu": "60 / KAMIAK ↗"},
// Kamis, tanda 3 (figuras 61-63).
"KAMIS / 07 · DEMO": {"es": "KAMIS / 07 · DEMO", "en": "KAMIS / 07 · DEMO", "eu": "KAMIAK / 07 · DEMO"},
"El dios de la guerra y de los arqueros, con armadura de samurái, arco yumi y carcaj de flechas, entre estandartes de batalla.": {"es": "El dios de la guerra y de los arqueros, con armadura de samurái, arco yumi y carcaj de flechas, entre estandartes de batalla.", "en": "The god of war and archers, in samurai armor with a yumi bow and a quiver of arrows, among battle banners.", "eu": "Gerraren eta arkularien jainkoa, samurai-armadurarekin, yumi arkuarekin eta gezi-zorroarekin, guda-estandarte artean."},
"Arco yumi y estandartes": {"es": "Arco yumi y estandartes", "en": "Yumi bow and banners", "eu": "Yumi arkua eta estandarteak"},
"Kuro Labs - Hachiman": {"es": "Kuro Labs - Hachiman", "en": "Kuro Labs - Hachiman", "eu": "Kuro Labs - Hachiman"},
"Ver ficha de Hachiman": {"es": "Ver ficha de Hachiman", "en": "View details of Hachiman", "eu": "Hachiman: ikusi fitxa"},
"Guardar en favoritos: Hachiman": {"es": "Guardar en favoritos: Hachiman", "en": "Save to favourites: Hachiman", "eu": "Hachiman: gorde gogokoetan"},
"Arco y estandartes": {"es": "Arco y estandartes", "en": "Bow and banners", "eu": "Arkua eta estandarteak"},
"Ampliar vistas de Hachiman": {"es": "Ampliar vistas de Hachiman", "en": "Enlarge views of Hachiman", "eu": "Hachiman: handitu bistak"},
"61 / KAMIS ↗": {"es": "61 / KAMIS ↗", "en": "61 / KAMIS ↗", "eu": "61 / KAMIAK ↗"},
"KAMIS / 08 · DEMO": {"es": "KAMIS / 08 · DEMO", "en": "KAMIS / 08 · DEMO", "eu": "KAMIAK / 08 · DEMO"},
"El dios dragón del mar, enroscado sobre las olas con la perla de las mareas entre sus garras.": {"es": "El dios dragón del mar, enroscado sobre las olas con la perla de las mareas entre sus garras.", "en": "The dragon god of the sea, coiled above the waves with the tide pearl in his claws.", "eu": "Itsasoko dragoi-jainkoa, uhinen gainean kiribilduta, mareen perla atzaparretan."},
"Perla de las mareas": {"es": "Perla de las mareas", "en": "Pearl of the tides", "eu": "Mareen perla"},
"Kuro Labs - Ryujin": {"es": "Kuro Labs - Ryujin", "en": "Kuro Labs - Ryujin", "eu": "Kuro Labs - Ryujin"},
"Ver ficha de Ryujin": {"es": "Ver ficha de Ryujin", "en": "View details of Ryujin", "eu": "Ryujin: ikusi fitxa"},
"Guardar en favoritos: Ryujin": {"es": "Guardar en favoritos: Ryujin", "en": "Save to favourites: Ryujin", "eu": "Ryujin: gorde gogokoetan"},
"Perla y olas": {"es": "Perla y olas", "en": "Pearl and waves", "eu": "Perla eta uhinak"},
"Ampliar vistas de Ryujin": {"es": "Ampliar vistas de Ryujin", "en": "Enlarge views of Ryujin", "eu": "Ryujin: handitu bistak"},
"62 / KAMIS ↗": {"es": "62 / KAMIS ↗", "en": "62 / KAMIS ↗", "eu": "62 / KAMIAK ↗"},
"KAMIS / 09 · DEMO": {"es": "KAMIS / 09 · DEMO", "en": "KAMIS / 09 · DEMO", "eu": "KAMIAK / 09 · DEMO"},
"El dios creador, de túnica ceremonial y lanza Ame-no-Nuboko, de pie sobre olas primordiales y nubes.": {"es": "El dios creador, de túnica ceremonial y lanza Ame-no-Nuboko, de pie sobre olas primordiales y nubes.", "en": "The creator god, in ceremonial robes with the Ame-no-Nuboko spear, standing above primordial waves and clouds.", "eu": "Sortzaile-jainkoa, jantzi zeremonialarekin eta Ame-no-Nuboko lantzarekin, lehen uhin eta hodeien gainean zutik."},
"Lanza Ame-no-Nuboko": {"es": "Lanza Ame-no-Nuboko", "en": "Ame-no-Nuboko spear", "eu": "Ame-no-Nuboko lantza"},
"Kuro Labs - Izanagi": {"es": "Kuro Labs - Izanagi", "en": "Kuro Labs - Izanagi", "eu": "Kuro Labs - Izanagi"},
"Ver ficha de Izanagi": {"es": "Ver ficha de Izanagi", "en": "View details of Izanagi", "eu": "Izanagi: ikusi fitxa"},
"Guardar en favoritos: Izanagi": {"es": "Guardar en favoritos: Izanagi", "en": "Save to favourites: Izanagi", "eu": "Izanagi: gorde gogokoetan"},
"Lanza y olas": {"es": "Lanza y olas", "en": "Spear and waves", "eu": "Lantza eta uhinak"},
"Ampliar vistas de Izanagi": {"es": "Ampliar vistas de Izanagi", "en": "Enlarge views of Izanagi", "eu": "Izanagi: handitu bistak"},
"63 / KAMIS ↗": {"es": "63 / KAMIS ↗", "en": "63 / KAMIS ↗", "eu": "63 / KAMIAK ↗"},
// Kamis, tanda 4 (figuras 64-66).
"KAMIS / 10 · DEMO": {"es": "KAMIS / 10 · DEMO", "en": "KAMIS / 10 · DEMO", "eu": "KAMIAK / 10 · DEMO"},
"La diosa creadora y señora de Yomi, de túnica ceremonial y joyas magatama, entre nubes y olas primordiales.": {"es": "La diosa creadora y señora de Yomi, de túnica ceremonial y joyas magatama, entre nubes y olas primordiales.", "en": "The creator goddess and lady of Yomi, in ceremonial robes with magatama jewels, among primordial clouds and waves.", "eu": "Sortzaile-jainkosa eta Yomiko andrea, jantzi zeremonialarekin eta magatama bitxiekin, lehen hodei eta uhinen artean."},
"Joyas magatama": {"es": "Joyas magatama", "en": "Magatama jewels", "eu": "Magatama bitxiak"},
"Kuro Labs - Izanami": {"es": "Kuro Labs - Izanami", "en": "Kuro Labs - Izanami", "eu": "Kuro Labs - Izanami"},
"Ver ficha de Izanami": {"es": "Ver ficha de Izanami", "en": "View details of Izanami", "eu": "Izanami: ikusi fitxa"},
"Guardar en favoritos: Izanami": {"es": "Guardar en favoritos: Izanami", "en": "Save to favourites: Izanami", "eu": "Izanami: gorde gogokoetan"},
"Magatama y nubes": {"es": "Magatama y nubes", "en": "Magatama and clouds", "eu": "Magatama eta hodeiak"},
"Ampliar vistas de Izanami": {"es": "Ampliar vistas de Izanami", "en": "Enlarge views of Izanami", "eu": "Izanami: handitu bistak"},
"64 / KAMIS ↗": {"es": "64 / KAMIS ↗", "en": "64 / KAMIS ↗", "eu": "64 / KAMIAK ↗"},
"KAMIS / 11 · DEMO": {"es": "KAMIS / 11 · DEMO", "en": "KAMIS / 11 · DEMO", "eu": "KAMIAK / 11 · DEMO"},
"El dios de la fortuna y los pescadores, sonriente, con caña de pescar y un gran pez tai, sobre las olas.": {"es": "El dios de la fortuna y los pescadores, sonriente, con caña de pescar y un gran pez tai, sobre las olas.", "en": "The god of fortune and fishermen, smiling, with a fishing rod and a large tai sea bream, above the waves.", "eu": "Zortearen eta arrantzaleen jainkoa, irribarretsu, arrantza-kanabera eta tai arrain handi batekin, uhinen gainean."},
"Caña de pescar y pez tai": {"es": "Caña de pescar y pez tai", "en": "Fishing rod and tai fish", "eu": "Arrantza-kanabera eta tai arraina"},
"Kuro Labs - Ebisu": {"es": "Kuro Labs - Ebisu", "en": "Kuro Labs - Ebisu", "eu": "Kuro Labs - Ebisu"},
"Ver ficha de Ebisu": {"es": "Ver ficha de Ebisu", "en": "View details of Ebisu", "eu": "Ebisu: ikusi fitxa"},
"Guardar en favoritos: Ebisu": {"es": "Guardar en favoritos: Ebisu", "en": "Save to favourites: Ebisu", "eu": "Ebisu: gorde gogokoetan"},
"Caña y pez tai": {"es": "Caña y pez tai", "en": "Rod and tai fish", "eu": "Kanabera eta tai arraina"},
"Ampliar vistas de Ebisu": {"es": "Ampliar vistas de Ebisu", "en": "Enlarge views of Ebisu", "eu": "Ebisu: handitu bistak"},
"65 / KAMIS ↗": {"es": "65 / KAMIS ↗", "en": "65 / KAMIS ↗", "eu": "65 / KAMIAK ↗"},
"KAMIS / 12 · DEMO": {"es": "KAMIS / 12 · DEMO", "en": "KAMIS / 12 · DEMO", "eu": "KAMIAK / 12 · DEMO"},
"La diosa de la música y las artes, con biwa al hombro y una serpiente blanca a sus pies, sobre las olas.": {"es": "La diosa de la música y las artes, con biwa al hombro y una serpiente blanca a sus pies, sobre las olas.", "en": "The goddess of music and the arts, with a biwa on her shoulder and a white snake at her feet, above the waves.", "eu": "Musikaren eta arteen jainkosa, biwa besoan eta suge zuri bat oinetan, uhinen gainean."},
"Biwa y serpiente blanca": {"es": "Biwa y serpiente blanca", "en": "Biwa and white snake", "eu": "Biwa eta suge zuria"},
"Kuro Labs - Benzaiten": {"es": "Kuro Labs - Benzaiten", "en": "Kuro Labs - Benzaiten", "eu": "Kuro Labs - Benzaiten"},
"Ver ficha de Benzaiten": {"es": "Ver ficha de Benzaiten", "en": "View details of Benzaiten", "eu": "Benzaiten: ikusi fitxa"},
"Guardar en favoritos: Benzaiten": {"es": "Guardar en favoritos: Benzaiten", "en": "Save to favourites: Benzaiten", "eu": "Benzaiten: gorde gogokoetan"},
"Biwa y serpiente": {"es": "Biwa y serpiente", "en": "Biwa and snake", "eu": "Biwa eta sugea"},
"Ampliar vistas de Benzaiten": {"es": "Ampliar vistas de Benzaiten", "en": "Enlarge views of Benzaiten", "eu": "Benzaiten: handitu bistak"},
"66 / KAMIS ↗": {"es": "66 / KAMIS ↗", "en": "66 / KAMIS ↗", "eu": "66 / KAMIAK ↗"},
// Kamis, tanda 5 (figuras 67-69).
"KAMIS / 13 · DEMO": {"es": "KAMIS / 13 · DEMO", "en": "KAMIS / 13 · DEMO", "eu": "KAMIAK / 13 · DEMO"},
"El dios de la guerra y la fortuna, con armadura de samurái, lanza y pagoda en las manos, sobre dos demonios yaksha sometidos.": {"es": "El dios de la guerra y la fortuna, con armadura de samurái, lanza y pagoda en las manos, sobre dos demonios yaksha sometidos.", "en": "The god of war and fortune, in samurai armour with a spear and a pagoda in his hands, standing over two subdued yaksha demons.", "eu": "Gerraren eta fortunaren jainkoa, samurai-armaduraz, lantza eta pagoda eskuetan, bi yaksha deabru zapalduen gainean."},
"Lanza, pagoda y yaksha": {"es": "Lanza, pagoda y yaksha", "en": "Spear, pagoda and yaksha", "eu": "Lantza, pagoda eta yakshak"},
"Kuro Labs - Bishamonten": {"es": "Kuro Labs - Bishamonten", "en": "Kuro Labs - Bishamonten", "eu": "Kuro Labs - Bishamonten"},
"Ver ficha de Bishamonten": {"es": "Ver ficha de Bishamonten", "en": "View details of Bishamonten", "eu": "Bishamonten: ikusi fitxa"},
"Guardar en favoritos: Bishamonten": {"es": "Guardar en favoritos: Bishamonten", "en": "Save to favourites: Bishamonten", "eu": "Bishamonten: gorde gogokoetan"},
"Lanza y pagoda": {"es": "Lanza y pagoda", "en": "Spear and pagoda", "eu": "Lantza eta pagoda"},
"Ampliar vistas de Bishamonten": {"es": "Ampliar vistas de Bishamonten", "en": "Enlarge views of Bishamonten", "eu": "Bishamonten: handitu bistak"},
"67 / KAMIS ↗": {"es": "67 / KAMIS ↗", "en": "67 / KAMIS ↗", "eu": "67 / KAMIAK ↗"},
"KAMIS / 14 · DEMO": {"es": "KAMIS / 14 · DEMO", "en": "KAMIS / 14 · DEMO", "eu": "KAMIAK / 14 · DEMO"},
"El dios de la riqueza y la cosecha, sonriente, con el mazo mágico y un saco de arroz, de pie sobre dos fardos de arroz.": {"es": "El dios de la riqueza y la cosecha, sonriente, con el mazo mágico y un saco de arroz, de pie sobre dos fardos de arroz.", "en": "The god of wealth and the harvest, smiling, with the magic mallet and a sack of rice, standing on two rice bales.", "eu": "Aberastasunaren eta uzaren jainkoa, irribarretsu, mazailu magikoarekin eta arroz-zaku batekin, bi arroz-paketeen gainean."},
"Mazo mágico y saco de arroz": {"es": "Mazo mágico y saco de arroz", "en": "Magic mallet and rice sack", "eu": "Mazailu magikoa eta arroz-zakua"},
"Kuro Labs - Daikokuten": {"es": "Kuro Labs - Daikokuten", "en": "Kuro Labs - Daikokuten", "eu": "Kuro Labs - Daikokuten"},
"Ver ficha de Daikokuten": {"es": "Ver ficha de Daikokuten", "en": "View details of Daikokuten", "eu": "Daikokuten: ikusi fitxa"},
"Guardar en favoritos: Daikokuten": {"es": "Guardar en favoritos: Daikokuten", "en": "Save to favourites: Daikokuten", "eu": "Daikokuten: gorde gogokoetan"},
"Mazo y fardos de arroz": {"es": "Mazo y fardos de arroz", "en": "Mallet and rice bales", "eu": "Mazailua eta arroz-paketeak"},
"Ampliar vistas de Daikokuten": {"es": "Ampliar vistas de Daikokuten", "en": "Enlarge views of Daikokuten", "eu": "Daikokuten: handitu bistak"},
"68 / KAMIS ↗": {"es": "68 / KAMIS ↗", "en": "68 / KAMIS ↗", "eu": "68 / KAMIAK ↗"},
"KAMIS / 15 · DEMO": {"es": "KAMIS / 15 · DEMO", "en": "KAMIS / 15 · DEMO", "eu": "KAMIAK / 15 · DEMO"},
"La deidad de los estudios y la caligrafía, con ropajes de la corte Heian y sombrero eboshi, rama de ciruelo en flor y su toro a los pies.": {"es": "La deidad de los estudios y la caligrafía, con ropajes de la corte Heian y sombrero eboshi, rama de ciruelo en flor y su toro a los pies.", "en": "The deity of scholarship and calligraphy, in Heian court robes and eboshi hat, with a flowering plum branch and his ox at his feet.", "eu": "Ikasketen eta kaligrafiaren jainkotasuna, Heian gorteko jantziz eta eboshi kapeluarekin, lorez betetako aran-adarra eta zezena oinetan."},
"Ciruelo en flor y toro": {"es": "Ciruelo en flor y toro", "en": "Plum blossom and ox", "eu": "Aran-lorea eta zezena"},
"Kuro Labs - Tenjin": {"es": "Kuro Labs - Tenjin", "en": "Kuro Labs - Tenjin", "eu": "Kuro Labs - Tenjin"},
"Ver ficha de Tenjin": {"es": "Ver ficha de Tenjin", "en": "View details of Tenjin", "eu": "Tenjin: ikusi fitxa"},
"Guardar en favoritos: Tenjin": {"es": "Guardar en favoritos: Tenjin", "en": "Save to favourites: Tenjin", "eu": "Tenjin: gorde gogokoetan"},
"Ciruelo y toro": {"es": "Ciruelo y toro", "en": "Plum branch and ox", "eu": "Aran-adarra eta zezena"},
"Ampliar vistas de Tenjin": {"es": "Ampliar vistas de Tenjin", "en": "Enlarge views of Tenjin", "eu": "Tenjin: handitu bistak"},
"69 / KAMIS ↗": {"es": "69 / KAMIS ↗", "en": "69 / KAMIS ↗", "eu": "69 / KAMIAK ↗"},
// Kamis, tanda 6 (figuras 70-72). Colección completa.
"KAMIS / 16 · DEMO": {"es": "KAMIS / 16 · DEMO", "en": "KAMIS / 16 · DEMO", "eu": "KAMIAK / 16 · DEMO"},
"El dios del fuego, un guerrero feroz envuelto en llamas esculpidas, con espada flamígera, sobre una base de rocas ígneas.": {"es": "El dios del fuego, un guerrero feroz envuelto en llamas esculpidas, con espada flamígera, sobre una base de rocas ígneas.", "en": "The god of fire, a fierce warrior wreathed in sculpted flames with a flaming sword, on a base of igneous rocks.", "eu": "Suaren jainkoa, tailatutako garrez inguratutako gudari bortitza, ezpata suzkoarekin, arroka igneozko oinarri baten gainean."},
"Llamas y espada flamígera": {"es": "Llamas y espada flamígera", "en": "Flames and flaming sword", "eu": "Garak eta ezpata suzkoa"},
"Kuro Labs - Kagutsuchi": {"es": "Kuro Labs - Kagutsuchi", "en": "Kuro Labs - Kagutsuchi", "eu": "Kuro Labs - Kagutsuchi"},
"Ver ficha de Kagutsuchi": {"es": "Ver ficha de Kagutsuchi", "en": "View details of Kagutsuchi", "eu": "Kagutsuchi: ikusi fitxa"},
"Guardar en favoritos: Kagutsuchi": {"es": "Guardar en favoritos: Kagutsuchi", "en": "Save to favourites: Kagutsuchi", "eu": "Kagutsuchi: gorde gogokoetan"},
"Llamas y espada": {"es": "Llamas y espada", "en": "Flames and sword", "eu": "Garak eta ezpata"},
"Ampliar vistas de Kagutsuchi": {"es": "Ampliar vistas de Kagutsuchi", "en": "Enlarge views of Kagutsuchi", "eu": "Kagutsuchi: handitu bistak"},
"70 / KAMIS ↗": {"es": "70 / KAMIS ↗", "en": "70 / KAMIS ↗", "eu": "70 / KAMIAK ↗"},
"KAMIS / 17 · DEMO": {"es": "KAMIS / 17 · DEMO", "en": "KAMIS / 17 · DEMO", "eu": "KAMIAK / 17 · DEMO"},
"La diosa de la comida y la abundancia, serena, con gavillas de arroz y un cuenco, sobre una base de cosecha.": {"es": "La diosa de la comida y la abundancia, serena, con gavillas de arroz y un cuenco, sobre una base de cosecha.", "en": "The goddess of food and abundance, serene, with rice sheaves and a bowl, on a harvest base.", "eu": "Janariaren eta ugaltasunaren jainkosa, lasai, arroz-gurpilekin eta katilu batekin, uztazko oinarri baten gainean."},
"Gavillas de arroz y cuenco": {"es": "Gavillas de arroz y cuenco", "en": "Rice sheaves and bowl", "eu": "Arroz-gurpilak eta katilua"},
"Kuro Labs - Ukemochi": {"es": "Kuro Labs - Ukemochi", "en": "Kuro Labs - Ukemochi", "eu": "Kuro Labs - Ukemochi"},
"Ver ficha de Ukemochi": {"es": "Ver ficha de Ukemochi", "en": "View details of Ukemochi", "eu": "Ukemochi: ikusi fitxa"},
"Guardar en favoritos: Ukemochi": {"es": "Guardar en favoritos: Ukemochi", "en": "Save to favourites: Ukemochi", "eu": "Ukemochi: gorde gogokoetan"},
"Arroz y cuenco": {"es": "Arroz y cuenco", "en": "Rice and bowl", "eu": "Arroza eta katilua"},
"Ampliar vistas de Ukemochi": {"es": "Ampliar vistas de Ukemochi", "en": "Enlarge views of Ukemochi", "eu": "Ukemochi: handitu bistak"},
"71 / KAMIS ↗": {"es": "71 / KAMIS ↗", "en": "71 / KAMIS ↗", "eu": "71 / KAMIAK ↗"},
"KAMIS / 18 · DEMO": {"es": "KAMIS / 18 · DEMO", "en": "KAMIS / 18 · DEMO", "eu": "KAMIAK / 18 · DEMO"},
"La diosa de la danza y la alegría, bailando sobre el cubo volcado, con campanillas suzu y una rama de sakaki.": {"es": "La diosa de la danza y la alegría, bailando sobre el cubo volcado, con campanillas suzu y una rama de sakaki.", "en": "The goddess of dance and merriment, dancing on the overturned tub, with suzu bells and a sakaki branch.", "eu": "Dantzaren eta alaitasunaren jainkosa, iraulitako kuboaren gainean dantzatzen, suzu txirrinkekin eta sakaki-adarrarekin."},
"Campanillas suzu y sakaki": {"es": "Campanillas suzu y sakaki", "en": "Suzu bells and sakaki", "eu": "Suzu txirrinkak eta sakakia"},
"Kuro Labs - Ame-no-Uzume": {"es": "Kuro Labs - Ame-no-Uzume", "en": "Kuro Labs - Ame-no-Uzume", "eu": "Kuro Labs - Ame-no-Uzume"},
"Ver ficha de Ame-no-Uzume": {"es": "Ver ficha de Ame-no-Uzume", "en": "View details of Ame-no-Uzume", "eu": "Ame-no-Uzume: ikusi fitxa"},
"Guardar en favoritos: Ame-no-Uzume": {"es": "Guardar en favoritos: Ame-no-Uzume", "en": "Save to favourites: Ame-no-Uzume", "eu": "Ame-no-Uzume: gorde gogokoetan"},
"Danza sobre el cubo": {"es": "Danza sobre el cubo", "en": "Dance on the tub", "eu": "Dantza kuboaren gainean"},
"Ampliar vistas de Ame-no-Uzume": {"es": "Ampliar vistas de Ame-no-Uzume", "en": "Enlarge views of Ame-no-Uzume", "eu": "Ame-no-Uzume: handitu bistak"},
"72 / KAMIS ↗": {"es": "72 / KAMIS ↗", "en": "72 / KAMIS ↗", "eu": "72 / KAMIAK ↗"},

};
  const textosOriginales = new WeakMap();
  const atributosOriginales = new WeakMap();
  let idioma = "es";
  try { const guardado = localStorage.getItem("kurolabs-idioma"); if (["es", "en", "eu"].includes(guardado)) idioma = guardado; } catch (error) { /* La selección funciona aun sin almacenamiento. */ }
  const traducir = (texto) => traducciones[texto]?.[idioma] || texto;
  const aplicar = (raiz = document.body) => {
    const recorrido = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    let nodo;
    while ((nodo = recorrido.nextNode())) {
      if (nodo.parentElement.closest("script, style, [data-no-traducir]")) continue;
      if (!textosOriginales.has(nodo)) textosOriginales.set(nodo, nodo.textContent);
      const original = textosOriginales.get(nodo);
      const clave = original.trim().replace(/\s+/g, " ");
      if (traducciones[clave]) nodo.textContent = original.replace(original.trim(), traducir(clave));
    }
    [raiz, ...raiz.querySelectorAll("*")].forEach((elemento) => {
      if (!elemento.getAttribute) return;
      if (!atributosOriginales.has(elemento)) {
        const atributos = {};
        ["aria-label", "alt", "placeholder"].forEach((atributo) => {
          if (elemento.hasAttribute(atributo)) atributos[atributo] = elemento.getAttribute(atributo);
        });
        atributosOriginales.set(elemento, atributos);
      }
      Object.entries(atributosOriginales.get(elemento)).forEach(([atributo, texto]) => elemento.setAttribute(atributo, traducir(texto)));
    });
  };
  const tituloOriginal = document.title;
  const descripcion = document.querySelector('meta[name="description"]');
  const descripcionOriginal = descripcion?.content;
  const cambiar = (seleccion) => {
    idioma = seleccion;
    document.documentElement.lang = idioma;
    document.title = traducir(tituloOriginal);
    if (descripcion) descripcion.content = traducir(descripcionOriginal);
    aplicar();
    document.querySelector("#selector-idioma").value = idioma;
    try { localStorage.setItem("kurolabs-idioma", idioma); } catch (error) { /* No bloqueamos la interfaz. */ }
  };
  document.addEventListener("DOMContentLoaded", () => {
    cambiar(idioma);
    document.querySelector("#selector-idioma").addEventListener("change", (evento) => {
      cambiar(evento.target.value);
      document.dispatchEvent(new Event("idioma-cambiado"));
    });
    window.addEventListener("storage", (evento) => {
      if (evento.key === "kurolabs-idioma" && ["es", "en", "eu"].includes(evento.newValue)) {
        cambiar(evento.newValue);
        document.dispatchEvent(new Event("idioma-cambiado"));
      }
    });
  });
  return { traducir, aplicar, actual: () => idioma };
})();
