"use strict";

/* ============================================================
   KURO LABS - app.js
   Todo el JavaScript de la web esta en este unico archivo.
   Se encarga de las funciones principales (cada una tiene su seccion abajo):

     1. La cabecera cambia de aspecto al bajar por la pagina.
     2. El menu hamburguesa se abre y se cierra en el movil.
     3. Las tarjetas de producto enlazan a sus propias páginas.
     4. Las miniaturas de la galeria se marcan al hacer clic.
     5. El footer muestra siempre el año actual.
     6. Tema claro y oscuro con preferencia guardada.
     7. Carrito de ejemplo, cantidades y total.
     8. Filtros combinados del catálogo.
     9. Formulario con validación, sin envío real.
    10. Zoom de imágenes accesible.
    11. Aparición de tarjetas al hacer scroll.
    12. Cortina de carga (preloader) que desaparece al cargar.
    13. Favoritos con corazón, página propia y contador.
    14. Valoración con estrellas por figura (demo en localStorage).
    15. (la galería de la ficha es la sección 4).
    16. Cuenta atrás del próximo drop (fecha ficticia).
    Los idiomas se gestionan desde idiomas.js para separar sus textos.

   Las clases y los ids estan en castellano y coinciden con
   los del HTML y del CSS (por ejemplo ".cabecera" es la
   cabecera que tambien veras en style.css).
   ============================================================ */

/* "DOMContentLoaded" espera a que el HTML este cargado antes de
   ejecutar nada. Sin esto, el script podria buscar elementos que
   todavia no existen y fallar. */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Referencias a los elementos del HTML ----------
     querySelector busca UN elemento (como el buscador del CSS:
     ".clase" para clases, "#id" para ids).
     querySelectorAll busca TODOS los que coincidan y devuelve
     una lista. Guardamos todo al principio para no repetir
     las busquedas cada vez que hacemos algo. */
  const cabecera = document.querySelector(".cabecera");
  const botonMenu = document.querySelector(".boton-menu");
  const navPrincipal = document.querySelector(".nav-principal");
  const enlacesNav = document.querySelectorAll(".nav-principal a");
  const miniaturas = document.querySelectorAll(".miniatura");
  const anioActual = document.querySelector("#anio-actual");

  /* ---------- Datos de los productos ----------
     Los diseños tienen nombres descriptivos y precios ficticios.
     Tenerlos aqui en un objeto (y no escritos a mano en el JS
     del modal) permite rellenarlos despues sin tocar el HTML:
     basta cambiar el texto de "nombre" y "etiqueta" de cada numero. */
  // Datos de DEMOSTRACIÓN: no son precios ni colecciones oficiales.
  const productos = {
    1: { etiqueta: "ONI / 01", nombre: "Samurái", descripcion: "Diseño conceptual con dos espadas.", imagen: "1-samurai.webp", precio: 6500, coleccion: "Armadura", pagina: "samurai.html" },
    2: { etiqueta: "ONI / 02", nombre: "Oni con maza", descripcion: "Diseño conceptual con armadura pesada y maza.", imagen: "2-maza.webp", precio: 8500, coleccion: "Armadura", pagina: "oni-maza.html" },
    3: { etiqueta: "ONI / 03", nombre: "Ninja", descripcion: "Diseño conceptual con katana y capa.", imagen: "3-ninja.webp", precio: 4500, coleccion: "Sigilo", pagina: "ninja.html" },
    4: { etiqueta: "ONI / 04", nombre: "Señor de guerra", descripcion: "Diseño conceptual con arma de asta.", imagen: "4-senor-guerra.webp", precio: 9500, coleccion: "Armadura", pagina: "senor-guerra.html" },
    // Los ids nuevos no cambian los antiguos: así conservamos las cestas guardadas.
    5: { etiqueta: "ONI / 05", nombre: "Ronin del templo", descripcion: "Diseño conceptual con katana, capa blindada y articulaciones mecánicas.", imagen: "5-ronin-templo.webp", precio: 7500, coleccion: "Cibernética", pagina: "ronin-templo.html" },
    6: { etiqueta: "ONI / 06", nombre: "Oni salvaje", descripcion: "Diseño conceptual con garras, exoesqueleto y guanteletes mecánicos.", imagen: "6-oni-salvaje.webp", precio: 8000, coleccion: "Cibernética", pagina: "oni-salvaje.html" },
    7: { etiqueta: "ONI / 07", nombre: "Sombra del torii", descripcion: "Diseño conceptual con capucha y dos cuchillos cortos.", imagen: "7-sombra-torii.webp", precio: 5500, coleccion: "Sigilo", pagina: "sombra-torii.html" },
    8: { etiqueta: "ONI / 08", nombre: "Titán de hierro", descripcion: "Diseño conceptual con martillo, escudo y armadura mecánica pesada.", imagen: "8-titan-hierro.webp", precio: 10000, coleccion: "Cibernética", pagina: "titan-hierro.html" },
    // Figuras 9 a 18: ampliación del catálogo (demo, precios ficticios).
    9: { etiqueta: "ONI / 09", nombre: "Kitsune con katana", descripcion: "Diseño conceptual con katana y nueve colas.", imagen: "9-kitsune.webp", precio: 7000, coleccion: "Armadura", pagina: "kitsune.html" },
    10: { etiqueta: "ONI / 10", nombre: "Monje yokai", descripcion: "Diseño conceptual con bastón de anillos y sombrero de paja.", imagen: "10-monje-yokai.webp", precio: 5000, coleccion: "Sigilo", pagina: "monje-yokai.html" },
    11: { etiqueta: "ONI / 11", nombre: "Tengu arquero", descripcion: "Diseño conceptual con arco largo y alas de plumas.", imagen: "11-tengu-arquero.webp", precio: 8500, coleccion: "Armadura", pagina: "tengu-arquero.html" },
    12: { etiqueta: "ONI / 12", nombre: "Oni del tambor", descripcion: "Diseño conceptual con tambor taiko y dos mazos.", imagen: "12-oni-tambor.webp", precio: 9000, coleccion: "Armadura", pagina: "oni-tambor.html" },
    13: { etiqueta: "ONI / 13", nombre: "Geisha de acero", descripcion: "Diseño conceptual con abanicos de acero y kimono blindado.", imagen: "13-geisha-acero.webp", precio: 6500, coleccion: "Cibernética", pagina: "geisha-acero.html" },
    14: { etiqueta: "ONI / 14", nombre: "Guardián dragón", descripcion: "Diseño conceptual con lanza larga y dragón enroscado.", imagen: "14-guardian-dragon.webp", precio: 9500, coleccion: "Armadura", pagina: "guardian-dragon.html" },
    15: { etiqueta: "ONI / 15", nombre: "Kappa mecánico", descripcion: "Diseño conceptual con caparazón blindado y tridente.", imagen: "15-kappa-mecanico.webp", precio: 7500, coleccion: "Cibernética", pagina: "kappa-mecanico.html" },
    16: { etiqueta: "ONI / 16", nombre: "Cazador de kusarigama", descripcion: "Diseño conceptual con kusarigama y capa rasgada.", imagen: "16-cazador-kusarigama.webp", precio: 6000, coleccion: "Sigilo", pagina: "cazador-kusarigama.html" },
    17: { etiqueta: "ONI / 17", nombre: "Shinobi de humo", descripcion: "Diseño conceptual con dos hojas cortas y humo esculpido.", imagen: "17-shinobi-humo.webp", precio: 5500, coleccion: "Sigilo", pagina: "shinobi-humo.html" },
    18: { etiqueta: "ONI / 18", nombre: "Emperador oni", descripcion: "Diseño conceptual con espadón y capa imperial.", imagen: "18-emperador-oni.webp", precio: 10000, coleccion: "Armadura", pagina: "emperador-oni.html" },
    // Los nuevos conceptos no tienen precio ni venta.
    19: {"etiqueta": "ONI / 19", "nombre": "Guardián del kanabō", "descripcion": "Un oni de fuerza bruta con maza al hombro, cinturón de cuerda y peana de piedra tallada.", "imagen": "19-guardian-kanabo-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "guardian-kanabo.html"},
    20: {"etiqueta": "ONI / 20", "nombre": "Rōnin del santuario", "descripcion": "Un guerrero errante con kimono desgastado y katana sobre los escalones de un santuario.", "imagen": "20-ronin-santuario-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "ronin-santuario.html"},
    21: {"etiqueta": "ONI / 21", "nombre": "Monje del monte", "descripcion": "Un monje oni con túnica, cuentas de oración y bastón de anillos, en una pose serena.", "imagen": "21-monje-monte-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "monje-monte.html"},
    22: {"etiqueta": "ONI / 22", "nombre": "Oni del taiko", "descripcion": "Un oni festivo junto a un tambor de madera, con dos baquetas y adornos de cuerda en su peana.", "imagen": "22-oni-taiko-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "oni-taiko.html"},
    23: {"etiqueta": "ONI / 23", "nombre": "Arquero del bambú", "descripcion": "Un arquero oni con arco de madera, carcaj y ropas de tela sobre una peana con raíces de bambú.", "imagen": "23-arquero-bambu-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "arquero-bambu.html"},
    24: {"etiqueta": "ONI / 24", "nombre": "Guardiana del santuario", "descripcion": "Una guardiana oni con naginata, kimono de relieves florales y peana de escalones y hojas.", "imagen": "24-guardiana-santuario-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "guardiana-santuario.html"},
    25: {"etiqueta": "ONI / 25", "nombre": "Samurái del ocaso", "descripcion": "Un samurái oni con armadura de inspiración histórica, cordones esculpidos y katana al costado.", "imagen": "25-samurai-ocaso-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "samurai-ocaso.html"},
    26: {"etiqueta": "ONI / 26", "nombre": "Dama del abanico", "descripcion": "Una oni de porte elegante con abanico abierto, peinado ceremonial y kimono de motivos florales.", "imagen": "26-dama-abanico-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "dama-abanico.html"},
    27: {"etiqueta": "ONI / 27", "nombre": "Pescador del río", "descripcion": "Un pescador oni veterano con caña de bambú y cesta de peces sobre una orilla esculpida en piedra.", "imagen": "27-pescador-rio-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "pescador-rio.html"},
    28: {"etiqueta": "ONI / 28", "nombre": "Portador del farol", "descripcion": "Un oni viajero con túnica larga, farol de pliegues y abanico cerrado. No lleva luz ni mecanismos.", "imagen": "28-portador-farol-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "portador-farol.html"},
    29: {"etiqueta": "ONI / 29", "nombre": "Coloso del sumo", "descripcion": "Un oni corpulento en guardia de sumo, con cinturón de tela y peana de textura arenosa.", "imagen": "29-coloso-sumo-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "coloso-sumo.html"},
    30: {"etiqueta": "ONI / 30", "nombre": "Cazador de la cadena", "descripcion": "Un cazador oni con hoz de mango corto, cadena y peso, vestido con telas y vendas tradicionales.", "imagen": "30-cazador-cadena-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "cazador-cadena.html"},
    31: {"etiqueta": "ONI / 31", "nombre": "Músico del crepúsculo", "descripcion": "Un músico oni sentado con un instrumento inspirado en la biwa y una púa, entre pliegues de tela.", "imagen": "31-musico-crepusculo-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "musico-crepusculo.html"},
    32: {"etiqueta": "ONI / 32", "nombre": "Shinobi de las ruinas", "descripcion": "Un shinobi oni agachado, con capucha de tela y katana sostenida con ambas manos sobre ruinas de piedra.", "imagen": "32-shinobi-ruinas-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "shinobi-ruinas.html"},
    33: {"etiqueta": "ONI / 33", "nombre": "Maestro del sake", "descripcion": "Un oni de gesto alegre que abraza una tinaja, junto a un cuenco y un pequeño barril de madera.", "imagen": "33-maestro-sake-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "maestro-sake.html"},
    34: {"etiqueta": "ONI / 34", "nombre": "Guardián del lobo", "descripcion": "Un guardián oni con lanza y un lobo a su lado, sobre una peana de raíces y rocas del bosque.", "imagen": "34-guardian-lobo-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "guardian-lobo.html"},
    35: {"etiqueta": "ONI / 35", "nombre": "Sacerdotisa del bosque", "descripcion": "Una sacerdotisa oni con ropas de santuario y una vara de tiras de papel esculpidas, en actitud solemne.", "imagen": "35-sacerdotisa-bosque-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "sacerdotisa-bosque.html"},
    36: {"etiqueta": "ONI / 36", "nombre": "Rey de la montaña", "descripcion": "Un rey oni sentado en un trono de roca, con kimono de nubes, manto de piel y gran maza tradicional.", "imagen": "36-rey-montana-perspectiva.webp", "precio": null, "coleccion": "Oni tradicional", "pagina": "rey-montana.html"},
    37: {"etiqueta": "YOKAI / 37", "nombre": "Tengu", "descripcion": "El espíritu de la montaña, con nariz larga, abanico de plumas y bastón, sobre riscos esculpidos.", "imagen": "37-tengu.webp", "precio": null, "coleccion": "Yokai", "pagina": "tengu.html"},
    38: {"etiqueta": "YOKAI / 38", "nombre": "Kappa", "descripcion": "El diablillo de los ríos, con caparazón a la espalda, plato de agua en la cabeza y un pepino en la mano.", "imagen": "38-kappa.webp", "precio": null, "coleccion": "Yokai", "pagina": "kappa.html"},
    39: {"etiqueta": "YOKAI / 39", "nombre": "Tanuki", "descripcion": "El perro mapache más fiestero, con sombrero de paja, calabaza de sake y libro de cuentas.", "imagen": "39-tanuki.webp", "precio": null, "coleccion": "Yokai", "pagina": "tanuki.html"},
    40: {"etiqueta": "YOKAI / 40", "nombre": "Nue", "descripcion": "La quimera: cara de mono, patas de tigre y una serpiente viva por cola, sobre nubes de tormenta.", "imagen": "40-nue.webp", "precio": null, "coleccion": "Yokai", "pagina": "nue.html"},
    41: {"etiqueta": "YOKAI / 41", "nombre": "Yuki-onna", "descripcion": "La dama de la nieve, de kimono helado y abanico escarchado, sobre un ventisquero con cristales de hielo.", "imagen": "41-yuki-onna.webp", "precio": null, "coleccion": "Yokai", "pagina": "yuki-onna.html"},
    42: {"etiqueta": "YOKAI / 42", "nombre": "Rokurokubi", "descripcion": "La mujer del cuello imposible, que se alarga en espiral sobre la niebla de la noche, farolillo en mano.", "imagen": "42-rokurokubi.webp", "precio": null, "coleccion": "Yokai", "pagina": "rokurokubi.html"},
    43: {"etiqueta": "YOKAI / 43", "nombre": "Karakasa", "descripcion": "El paraguas que cobró vida, tuerto y de lengua larga, firme sobre su única pata en geta entre charcos.", "imagen": "43-karakasa.webp", "precio": null, "coleccion": "Yokai", "pagina": "karakasa.html"},
    44: {"etiqueta": "YOKAI / 44", "nombre": "Kitsune de nueve colas", "descripcion": "El zorro de nueve colas, con la joya sagrada en las fauces, guardián de un torii de piedra.", "imagen": "44-kitsune-nueve-colas.webp", "precio": null, "coleccion": "Yokai", "pagina": "kitsune-nueve-colas.html"},
    45: {"etiqueta": "YOKAI / 45", "nombre": "Nekomata", "descripcion": "El gato de dos colas que toca el shamisen como un músico callejero, sobre un suelo de tatami.", "imagen": "45-nekomata.webp", "precio": null, "coleccion": "Yokai", "pagina": "nekomata.html"},
    46: {"etiqueta": "YOKAI / 46", "nombre": "Gashadokuro", "descripcion": "El esqueleto gigante, con una katana rota en la mano, alzándose sobre un campo de calaveras.", "imagen": "46-gashadokuro.webp", "precio": null, "coleccion": "Yokai", "pagina": "gashadokuro.html"},
    47: {"etiqueta": "YOKAI / 47", "nombre": "Umibōzu", "descripcion": "El gigante del mar, de cabeza lisa y barril en mano, emergiendo entre olas esculpidas.", "imagen": "47-umibozu.webp", "precio": null, "coleccion": "Yokai", "pagina": "umibozu.html"},
    48: {"etiqueta": "YOKAI / 48", "nombre": "Jorōgumo", "descripcion": "La mujer araña, con un biwa entre las manos y cuerpo de araña gigante, entre telarañas y vigas rotas.", "imagen": "48-jorogumo.webp", "precio": null, "coleccion": "Yokai", "pagina": "jorogumo.html"},
    49: {"etiqueta": "YOKAI / 49", "nombre": "Kuchisake-onna", "descripcion": "La mujer de la boca cortada, con unas tijeras enormes en una mano y su mascarilla en la otra.", "imagen": "49-kuchisake-onna.webp", "precio": null, "coleccion": "Yokai", "pagina": "kuchisake-onna.html"},
    50: {"etiqueta": "YOKAI / 50", "nombre": "Kamaitachi", "descripcion": "La comadreja del viento, con la hoz en las zarpas y un remolino esculpido a sus pies.", "imagen": "50-kamaitachi.webp", "precio": null, "coleccion": "Yokai", "pagina": "kamaitachi.html"},
    51: {"etiqueta": "YOKAI / 51", "nombre": "Wanyūdō", "descripcion": "La rueda de carro en llamas, con un rostro en el eje, rodando sobre un camino roto.", "imagen": "51-wanyudo.webp", "precio": null, "coleccion": "Yokai", "pagina": "wanyudo.html"},
    52: {"etiqueta": "YOKAI / 52", "nombre": "Hitotsume-kozō", "descripcion": "El niño monje tuerto, con cuenco de limosna y bastón, sobre los escalones musgosos de un templo.", "imagen": "52-hitotsume-kozo.webp", "precio": null, "coleccion": "Yokai", "pagina": "hitotsume-kozo.html"},
    53: {"etiqueta": "YOKAI / 53", "nombre": "Nurarihyon", "descripcion": "El comandante de los yokai, de cabeza alargada, con pipa kiseru y copa de sake en su porche.", "imagen": "53-nurarihyon.webp", "precio": null, "coleccion": "Yokai", "pagina": "nurarihyon.html"},
    54: {"etiqueta": "YOKAI / 54", "nombre": "Biwa-bokuboku", "descripcion": "El laúd biwa que cobró vida, de cara gruñona y plectro en mano, entre pergaminos de música.", "imagen": "54-biwa-bokuboku.webp", "precio": null, "coleccion": "Yokai", "pagina": "biwa-bokuboku.html"},
    55: {"etiqueta": "KAMIS / 55", "nombre": "Amaterasu", "descripcion": "La diosa del sol, con halo de rayos, espejo sagrado y rama de sakaki, sobre un torii y un sol naciente.", "imagen": "55-amaterasu-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "amaterasu.html", "novedad": true},
    56: {"etiqueta": "KAMIS / 56", "nombre": "Tsukuyomi", "descripcion": "El dios de la luna, con dos lunas crecientes a la espalda, espada ceremonial y lotos sobre nubes.", "imagen": "56-tsukuyomi-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "tsukuyomi.html", "novedad": true},
    57: {"etiqueta": "KAMIS / 57", "nombre": "Susanoo", "descripcion": "El dios de la tormenta, de melena al viento y espada en alto, sobre la serpiente vencida entre olas.", "imagen": "57-susanoo-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "susanoo.html", "novedad": true},
    58: {"etiqueta": "KAMIS / 58", "nombre": "Raijin", "descripcion": "El dios del trueno, con su anillo de tambores taiko y el martillo en alto, sobre nubes de tormenta y relámpagos.", "imagen": "58-raijin-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "raijin.html", "novedad": true},
    59: {"etiqueta": "KAMIS / 59", "nombre": "Fujin", "descripcion": "El dios del viento, con la gran bolsa de los vientos al hombro y telas ondeando en espiral, sobre remolinos de aire.", "imagen": "59-fujin-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "fujin.html", "novedad": true},
    60: {"etiqueta": "KAMIS / 60", "nombre": "Inari", "descripcion": "La deidad de los arrozales y los zorros, con gavillas de arroz en la mano y dos kitsune a sus pies, junto a un pequeño torii.", "imagen": "60-inari-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "inari.html", "novedad": true},
    61: {"etiqueta": "KAMIS / 61", "nombre": "Hachiman", "descripcion": "El dios de la guerra y de los arqueros, con armadura de samurái, arco yumi y carcaj de flechas, entre estandartes de batalla.", "imagen": "61-hachiman-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "hachiman.html", "novedad": true},
    62: {"etiqueta": "KAMIS / 62", "nombre": "Ryujin", "descripcion": "El dios dragón del mar, enroscado sobre las olas con la perla de las mareas entre sus garras.", "imagen": "62-ryujin-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "ryujin.html", "novedad": true},
    63: {"etiqueta": "KAMIS / 63", "nombre": "Izanagi", "descripcion": "El dios creador, de túnica ceremonial y lanza Ame-no-Nuboko, de pie sobre olas primordiales y nubes.", "imagen": "63-izanagi-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "izanagi.html", "novedad": true},
    64: {"etiqueta": "KAMIS / 64", "nombre": "Izanami", "descripcion": "La diosa creadora y señora de Yomi, de túnica ceremonial y joyas magatama, entre nubes y olas primordiales.", "imagen": "64-izanami-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "izanami.html", "novedad": true},
    65: {"etiqueta": "KAMIS / 65", "nombre": "Ebisu", "descripcion": "El dios de la fortuna y los pescadores, sonriente, con caña de pescar y un gran pez tai, sobre las olas.", "imagen": "65-ebisu-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "ebisu.html", "novedad": true},
    66: {"etiqueta": "KAMIS / 66", "nombre": "Benzaiten", "descripcion": "La diosa de la música y las artes, con biwa al hombro y una serpiente blanca a sus pies, sobre las olas.", "imagen": "66-benzaiten-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "benzaiten.html", "novedad": true},
    67: {"etiqueta": "KAMIS / 67", "nombre": "Bishamonten", "descripcion": "El dios de la guerra y la fortuna, con armadura de samurái, lanza y pagoda en las manos, sobre dos demonios yaksha sometidos.", "imagen": "67-bishamonten-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "bishamonten.html", "novedad": true},
    68: {"etiqueta": "KAMIS / 68", "nombre": "Daikokuten", "descripcion": "El dios de la riqueza y la cosecha, sonriente, con el mazo mágico y un saco de arroz, de pie sobre dos fardos de arroz.", "imagen": "68-daikokuten-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "daikokuten.html", "novedad": true},
    69: {"etiqueta": "KAMIS / 69", "nombre": "Tenjin", "descripcion": "La deidad de los estudios y la caligrafía, con ropajes de la corte Heian y sombrero eboshi, rama de ciruelo en flor y su toro a los pies.", "imagen": "69-tenjin-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "tenjin.html", "novedad": true},
    70: {"etiqueta": "KAMIS / 70", "nombre": "Kagutsuchi", "descripcion": "El dios del fuego, un guerrero feroz envuelto en llamas esculpidas, con espada flamígera, sobre una base de rocas ígneas.", "imagen": "70-kagutsuchi-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "kagutsuchi.html", "novedad": true},
    71: {"etiqueta": "KAMIS / 71", "nombre": "Ukemochi", "descripcion": "La diosa de la comida y la abundancia, serena, con gavillas de arroz y un cuenco, sobre una base de cosecha.", "imagen": "71-ukemochi-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "ukemochi.html", "novedad": true},
    72: {"etiqueta": "KAMIS / 72", "nombre": "Ame-no-Uzume", "descripcion": "La diosa de la danza y la alegría, bailando sobre el cubo volcado, con campanillas suzu y una rama de sakaki.", "imagen": "72-ame-no-uzume-frente.webp", "precio": null, "coleccion": "Kamis", "pagina": "ame-no-uzume.html", "novedad": true}
  };

  // Los datos originales permiten cambiar de idioma sin perder los textos españoles.
  const productosOriginales = JSON.parse(JSON.stringify(productos));
  const traducir = (texto) => window.idiomasKuro.traducir(texto);
  const actualizarProductos = () => Object.keys(productos).forEach((id) => {
    productos[id].nombre = traducir(productosOriginales[id].nombre);
    productos[id].descripcion = traducir(productosOriginales[id].descripcion);
  });
  actualizarProductos();
  /* ---------- 1. Cabecera al hacer scroll ----------
     Al bajar mas de 20 píxeles añadimos la clase "con-scroll",
     y el CSS (busca ".cabecera.con-scroll" en style.css) le pone
     fondo oscuro y desenfoque. Asi el JS solo decide CUANDO y
     el CSS decide COMO se ve. Es la forma mas sencilla de
     trabajar: el JS cambia clases, no estilos. */
  const actualizarCabecera = () => {
    if (!cabecera) return; // si la pagina no tiene cabecera, no hacemos nada
    if (window.scrollY > 20) {
      cabecera.classList.add("con-scroll");
    } else {
      cabecera.classList.remove("con-scroll");
    }
  };

  actualizarCabecera(); // por si la pagina se carga ya bajada
  /* { passive: true } le dice al navegador que este listener no
     va a cancelar el scroll, y asi el scroll va mas fluido. */
  window.addEventListener("scroll", actualizarCabecera, { passive: true });

  /* ---------- 2. Menu hamburguesa del movil ----------
     El CSS esconde el menu en pantallas pequeñas y solo lo
     muestra cuando el nav tiene la clase "abierto". Aqui solo
     ponemos y quitamos esa clase.
     classList.toggle("abierto") la añade si no esta y la quita
     si esta, y devuelve true/false segun como haya quedado. */
  const cerrarMenu = () => {
    if (!navPrincipal || !botonMenu) return;
    navPrincipal.classList.remove("abierto");
    botonMenu.classList.remove("abierto");
    /* aria-expanded y aria-label informan a los lectores de
       pantalla (accesibilidad) de si el menu esta abierto. */
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", traducir("Abrir menú"));
  };

  if (botonMenu && navPrincipal) {
    // Al cambiar de tamaño no dejamos el menú compacto abierto.
    window.matchMedia("(max-width: 1200px)").addEventListener("change", cerrarMenu);
    botonMenu.addEventListener("click", () => {
      const estaAbierto = navPrincipal.classList.toggle("abierto");

      /* El boton tambien cambia de clase para que el CSS
         convierta las 3 rayas en una X. */
      botonMenu.classList.toggle("abierto", estaAbierto);
      botonMenu.setAttribute("aria-expanded", String(estaAbierto));
      botonMenu.setAttribute(
        "aria-label",
        estaAbierto ? traducir("Cerrar menú") : traducir("Abrir menú")
      );
    });
  }

  /* Al tocar un enlace del menu, cerramos el menu para que no
     tape la pagina a la que acabamos de ir. */
  enlacesNav.forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenu);
  });

  /* ---------- 3. Fichas de producto ----------
     Las tarjetas usan enlaces HTML a páginas reales: funcionan con teclado,
     permiten compartir cada figura y siguen navegando aunque JavaScript falle. */

  /* ---------- 4. Galería de vistas de la ficha ----------
     Cada miniatura cambia la foto principal y el botón de ampliar,
     así el zoom siempre abre la vista que estás viendo.
     "data-texto-vista" guarda el nombre de la vista para el alt. */
  const fotoPrincipal = document.querySelector("#foto-principal");
  const botonAmpliar = document.querySelector(".foto-ampliable");
  const galeriaFicha = document.querySelector(".miniaturas-galeria");
  /* Al cambiar de vista hay que actualizar foto, alt y zoom a la vez,
     y dejar marcada solo la miniatura elegida (clase "activa"). */
  const mostrarVista = (miniatura) => {
    if (!fotoPrincipal || !botonAmpliar || !galeriaFicha) return;
    fotoPrincipal.src = miniatura.dataset.vista;
    fotoPrincipal.alt = `${traducir(galeriaFicha.dataset.nombre)} ${traducir(miniatura.dataset.textoVista)}, ${traducir("en resina gris sin pintar")}`;
    botonAmpliar.dataset.ampliar = miniatura.dataset.vista;
    miniaturas.forEach((elemento) => {
      elemento.classList.toggle("activa", elemento === miniatura);
      elemento.setAttribute("aria-pressed", String(elemento === miniatura));
    });
  };
  miniaturas.forEach((miniatura) => {
    miniatura.addEventListener("click", () => mostrarVista(miniatura));
  });
  /* El traductor restaura el alt original al cambiar de idioma: lo
     recomponemos para la vista que esté activa en ese momento. */
  const refrescarAltGaleria = () => {
    const activa = document.querySelector(".miniatura.activa");
    if (activa && fotoPrincipal && galeriaFicha) {
      fotoPrincipal.alt = `${traducir(galeriaFicha.dataset.nombre)} ${traducir(activa.dataset.textoVista)}, ${traducir("en resina gris sin pintar")}`;
    }
  };
  refrescarAltGaleria();

  /* ---------- 5. Año del footer ----------
     Asi el copyright se actualiza solo cada año y no hay que
     acordarse de cambiarlo a mano. */
  if (anioActual) {
    anioActual.textContent = new Date().getFullYear();
  }

  /* ---------- 6. Tema claro y oscuro ----------
     Guardamos solo la preferencia. Si localStorage está bloqueado,
     el cambio sigue funcionando durante esta visita. */
  const botonTema = document.querySelector("#boton-tema");
  const leerGuardado = (clave) => {
    try { return localStorage.getItem(clave); } catch (error) { return null; }
  };
  const guardar = (clave, valor) => {
    try { localStorage.setItem(clave, valor); } catch (error) { /* Sin persistencia, pero la web funciona. */ }
  };
  const actualizarTema = () => {
    const esClaro = document.documentElement.dataset.tema === "claro";
    botonTema.textContent = traducir(esClaro ? "Oscuro ◑" : "Claro ◐");
    botonTema.setAttribute("aria-pressed", String(esClaro));
    botonTema.setAttribute("aria-label", traducir(esClaro ? "Activar modo oscuro" : "Activar modo claro"));
  };
  if (botonTema) {
    actualizarTema();
    botonTema.addEventListener("click", () => {
      const tema = document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro";
      document.documentElement.dataset.tema = tema;
      guardar("kurolabs-tema", tema);
      actualizarTema();
    });
  }

  /* ---------- 7. Carrito de ejemplo ----------
     El carrito solo guarda ids y cantidades. Nombres y precios
     salen de productos: no confiamos en precios del almacenamiento.
     Usamos céntimos enteros para evitar errores de decimales. */
  const ventanaCarrito = document.querySelector("#carrito");
  const lineasCarrito = document.querySelector("#lineas-carrito");
  const contadorCarrito = document.querySelector("#contador-carrito");
  const totalCarrito = document.querySelector("#total-carrito");
  const botonAbrirCarrito = document.querySelector("#abrir-carrito");
  const avisoCarrito = document.querySelector("#aviso-carrito");
  const botonVaciarCarrito = document.querySelector("#vaciar-carrito");
  const formatoEuros = (centimos) => (centimos / 100).toLocaleString({es: "es-ES", en: "en-IE", eu: "eu-ES"}[window.idiomasKuro.actual()], { style: "currency", currency: "EUR" });
  let cesta = {};
  let temporizadorAviso;
  const recuperarCesta = () => {
    cesta = {};
    try {
      const guardada = JSON.parse(leerGuardado("kurolabs-cesta") || "{}");
      if (!guardada || typeof guardada !== "object" || Array.isArray(guardada)) return;
      Object.entries(guardada).forEach(([id, cantidad]) => {
        if (productos[id] && productos[id].precio !== null && Number.isInteger(cantidad) && cantidad > 0) cesta[id] = Math.min(cantidad, 99);
      });
    } catch (error) { /* Un dato dañado no debe romper la página. */ }
  };
  const avisar = (texto) => {
    clearTimeout(temporizadorAviso);
    avisoCarrito.textContent = texto;
    temporizadorAviso = setTimeout(() => { avisoCarrito.textContent = ""; }, 3000);
  };
  const dibujarCesta = () => {
    let unidades = 0;
    let total = 0;
    lineasCarrito.replaceChildren();
    Object.entries(cesta).forEach(([id, cantidad]) => {
      const producto = productos[id];
      unidades += cantidad;
      total += producto.precio * cantidad;
      const linea = document.createElement("article");
      linea.className = "linea-carrito";
      /* Esta plantilla usa SOLO nuestro catálogo fijo, nunca datos
         escritos por un visitante. El formulario usa textContent. */
      linea.innerHTML = `<img src="${producto.imagen}" alt="${producto.nombre}"><div><h3>${producto.nombre}</h3><p class="datos-linea">${formatoEuros(producto.precio)} / ${traducir("ud.")} · ${formatoEuros(producto.precio * cantidad)}</p><div class="controles-cantidad"><button class="boton-secundario" type="button" data-cambiar="${id}" data-paso="-1" aria-label="${traducir("Restar una unidad")}: ${producto.nombre}">−</button><span aria-label="${traducir("Cantidad")}">${cantidad}</span><button class="boton-secundario" type="button" data-cambiar="${id}" data-paso="1" aria-label="${traducir("Añadir una unidad")}: ${producto.nombre}" ${cantidad >= 99 ? "disabled" : ""}>+</button><button class="boton-secundario" type="button" data-quitar="${id}" aria-label="${traducir("Quitar")}: ${producto.nombre}">${traducir("Quitar")}</button></div></div>`;
      lineasCarrito.append(linea);
    });
    if (!unidades) {
      const vacio = document.createElement("p");
      vacio.className = "nota-demo";
      vacio.textContent = traducir("Tu cesta está vacía. Añade un diseño desde el catálogo.");
      lineasCarrito.append(vacio);
    }
    contadorCarrito.textContent = unidades;
    botonAbrirCarrito.setAttribute("aria-label", `${botonAbrirCarrito.firstChild.textContent.trim()}: ${unidades} ${traducir("artículos")}`);
    totalCarrito.textContent = formatoEuros(total);
    botonVaciarCarrito.disabled = unidades === 0;
    window.idiomasKuro.aplicar(lineasCarrito);
  };
  const guardarCesta = () => {
    guardar("kurolabs-cesta", JSON.stringify(cesta));
    dibujarCesta();
  };
  const anadirProducto = (id) => {
    if (!productos[id] || productos[id].precio === null) return;
    if ((cesta[id] || 0) >= 99) { avisar(traducir("Máximo de 99 unidades por diseño.")); return; }
    cesta[id] = (cesta[id] || 0) + 1;
    guardarCesta();
    avisar(`${productos[id].nombre}: ${traducir("Añadido a tu cesta")}`);
  };
  if (ventanaCarrito) {
    recuperarCesta();
    dibujarCesta();
    document.querySelectorAll("[data-anadir]").forEach((boton) => {
      boton.addEventListener("click", () => anadirProducto(boton.dataset.anadir));
    });
    botonAbrirCarrito.addEventListener("click", () => {
      cerrarMenu();
      ventanaCarrito.showModal();
      document.body.classList.add("modal-abierto");
    });
    document.querySelector("#cerrar-carrito").addEventListener("click", () => ventanaCarrito.close());
    ventanaCarrito.addEventListener("close", () => {
      document.body.classList.remove("modal-abierto");
      botonAbrirCarrito.focus();
    });
    /* Al pulsar el fondo cerramos; dentro del recuadro no.
       Escape ya lo gestiona dialog de forma nativa. */
    ventanaCarrito.addEventListener("click", (evento) => {
      const limites = ventanaCarrito.getBoundingClientRect();
      if (evento.target === ventanaCarrito && (evento.clientX < limites.left || evento.clientX > limites.right || evento.clientY < limites.top || evento.clientY > limites.bottom)) ventanaCarrito.close();
    });
    lineasCarrito.addEventListener("click", (evento) => {
      const boton = evento.target.closest("button");
      if (!boton) return;
      const id = boton.dataset.cambiar || boton.dataset.quitar;
      if (!productos[id] || !cesta[id]) return;
      if (boton.dataset.quitar) delete cesta[id];
      else {
        cesta[id] = Math.min(99, cesta[id] + Number(boton.dataset.paso));
        if (cesta[id] <= 0) delete cesta[id];
      }
      guardarCesta();
      /* Rehacer la lista destruye el botón pulsado. Devolvemos el
         foco a su sustituto para no perder la posición con teclado. */
      const sustituto = lineasCarrito.querySelector(`[data-cambiar="${id}"][data-paso="${boton.dataset.paso}"]`);
      (sustituto || document.querySelector("#cerrar-carrito")).focus();
    });
    botonVaciarCarrito.addEventListener("click", () => {
      cesta = {};
      guardarCesta();
      document.querySelector("#cerrar-carrito").focus();
    });
    /* Si tienes dos pestañas abiertas, se actualizan entre ellas. */
    window.addEventListener("storage", (evento) => {
      if (evento.key === "kurolabs-cesta") { recuperarCesta(); dibujarCesta(); }
    });
  }

  /* ---------- 8. Filtros combinados y ordenación ----------
     Todos los filtros deben coincidir (&&). hidden conserva las tarjetas y
     sus botones, así no hay que reconstruirlas al cambiar filtros.
     El selector de orden recoloca las tarjetas sin recargar: se guarda
     el orden original al cargar para poder volver a él. */
  // La URL guarda el catálogo que estabas viendo. No hace falta una cuenta
  // ni usar el historial del navegador para volver desde una ficha.
  const clavesCatalogo = ["buscar", "coleccion", "precio", "novedades", "orden"];
  const parametrosPagina = new URLSearchParams(window.location.search);
  const enlaceVolverCatalogo = document.querySelector(".volver-catalogo");
  if (enlaceVolverCatalogo && parametrosPagina.get("desde") === "catalogo") {
    const enlace = new URL("catalogo.html", window.location.href);
    clavesCatalogo.forEach((clave) => {
      if (parametrosPagina.has(clave)) enlace.searchParams.set(clave, parametrosPagina.get(clave));
    });
    enlaceVolverCatalogo.href = enlace.href;
  }

  const filtroColeccion = document.querySelector("#filtro-coleccion");
  const filtroPrecio = document.querySelector("#filtro-precio");
  const filtroNovedades = document.querySelector("#filtro-novedades");
  const ordenCatalogo = document.querySelector("#orden-catalogo");
  const buscadorCatalogo = document.querySelector("#buscador-catalogo");
  const normalizar = (texto) => texto.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let filtrar = () => {};
  if (filtroColeccion && filtroPrecio) {
    const rejilla = document.querySelector(".rejilla-productos");
    const botonFiltros = document.querySelector("#abrir-filtros");
    const totalFiltros = document.querySelector("#total-filtros");
    const barraFiltros = botonFiltros?.closest(".filtros-catalogo");
    if (botonFiltros && barraFiltros) {
      barraFiltros.classList.add("con-filtros-plegables");
      botonFiltros.addEventListener("click", () => {
        const abiertos = barraFiltros.classList.toggle("filtros-abiertos");
        botonFiltros.setAttribute("aria-expanded", String(abiertos));
      });
    }
    const camposCatalogo = [buscadorCatalogo, filtroColeccion, filtroPrecio, filtroNovedades, ordenCatalogo];
    const leerFiltros = () => {
      const parametros = new URLSearchParams(window.location.search);
      camposCatalogo.forEach((campo, indice) => {
        if (!campo) return;
        const valor = parametros.get(clavesCatalogo[indice]);
        if (indice === 0) campo.value = valor || "";
        else campo.value = Array.from(campo.options).some((opcion) => opcion.value === valor)
          ? valor : campo.options[0].value;
      });
    };
    const parametrosFiltros = () => {
      const parametros = new URLSearchParams();
      camposCatalogo.forEach((campo, indice) => {
        if (!campo) return;
        const valor = indice === 0 ? campo.value.trim() : campo.value;
        if (valor && (indice === 0 || campo.selectedIndex !== 0)) parametros.set(clavesCatalogo[indice], valor);
      });
      return parametros;
    };
    const enlacesFichas = [...rejilla.querySelectorAll(".boton-tarjeta[href]")].map((enlace) => [enlace, enlace.href]);
    leerFiltros();
    // Orden de fábrica de las tarjetas, para el modo "Orden original".
    const ordenOriginal = [...rejilla.querySelectorAll("[data-ficha]")];
    const compararOriginal = (a, b) => ordenOriginal.indexOf(a) - ordenOriginal.indexOf(b);
    const comparadores = {
      "original": compararOriginal,
      "novedades": (a, b) =>
        (productos[b.dataset.ficha].novedad ? 1 : 0) - (productos[a.dataset.ficha].novedad ? 1 : 0)
        || compararOriginal(a, b),
      "precio-asc": (a, b) =>
        (productos[a.dataset.ficha].precio ?? Infinity) - (productos[b.dataset.ficha].precio ?? Infinity)
        || compararOriginal(a, b),
      "precio-desc": (a, b) =>
        (productos[b.dataset.ficha].precio ?? -Infinity) - (productos[a.dataset.ficha].precio ?? -Infinity)
        || compararOriginal(a, b),
      "nombre": (a, b) =>
        productos[a.dataset.ficha].nombre.localeCompare(productos[b.dataset.ficha].nombre, "es")
        || compararOriginal(a, b),
    };
    filtrar = () => {
      // La cifra cuenta las opciones avanzadas activas, no el texto de búsqueda.
      const activos = [filtroColeccion, filtroPrecio, filtroNovedades, ordenCatalogo]
        .filter((campo) => campo && campo.selectedIndex !== 0).length;
      if (totalFiltros) {
        totalFiltros.hidden = activos === 0;
        totalFiltros.textContent = activos ? `(${activos})` : "";
      }
      let visibles = 0;
      document.querySelectorAll("[data-ficha]").forEach((tarjeta) => {
        const producto = productos[tarjeta.dataset.ficha];
        const coincideColeccion = filtroColeccion.value === "todas" || producto.coleccion === filtroColeccion.value;
        const coincidePrecio = filtroPrecio.value === "todos" || (filtroPrecio.value === "sin-precio" ? producto.precio === null : producto.precio !== null && producto.precio <= Number(filtroPrecio.value) * 100);
        const coincideNovedad = !filtroNovedades || filtroNovedades.value === "todas" || Boolean(producto.novedad);
        const original = productosOriginales[tarjeta.dataset.ficha];
        const textoBusqueda = [original.nombre, producto.nombre, original.descripcion, traducir(original.descripcion), original.coleccion, traducir(original.coleccion)].join(" ");
        const coincideTexto = normalizar(textoBusqueda).includes(normalizar(buscadorCatalogo.value.trim()));
        tarjeta.hidden = !(coincideColeccion && coincidePrecio && coincideNovedad && coincideTexto);
        if (!tarjeta.hidden) visibles++;
      });
      /* Recolocar sin destruir las tarjetas: appendChild mueve el nodo
         que ya existe, así se conservan favoritos y valoraciones. */
      if (ordenCatalogo && rejilla) {
        const orden = comparadores[ordenCatalogo.value] || comparadores.original;
        [...rejilla.querySelectorAll("[data-ficha]")].sort(orden).forEach((tarjeta) => rejilla.appendChild(tarjeta));
      }
      // replaceState mantiene compartible la búsqueda sin crear una entrada por tecla.
      const parametros = parametrosFiltros();
      const urlCatalogo = new URL(window.location.href);
      clavesCatalogo.forEach((clave) => urlCatalogo.searchParams.delete(clave));
      parametros.forEach((valor, clave) => urlCatalogo.searchParams.set(clave, valor));
      if (urlCatalogo.href !== window.location.href) history.replaceState(history.state, "", urlCatalogo);
      // Cada ficha sabe si llegaste desde el catálogo y qué filtros llevabas.
      parametros.set("desde", "catalogo");
      enlacesFichas.forEach(([enlace, destino]) => {
        const urlFicha = new URL(destino);
        urlFicha.search = parametros;
        enlace.href = urlFicha.href;
      });
      document.querySelector("#resultado-filtros").textContent = `${visibles} / ${Object.keys(productos).length} ${traducir("diseños de ejemplo")}`;
      document.querySelector("#sin-resultados").hidden = visibles !== 0;
    };
    window.addEventListener("popstate", () => { leerFiltros(); filtrar(); });
    buscadorCatalogo.addEventListener("input", filtrar);
    filtroColeccion.addEventListener("change", filtrar);
    filtroPrecio.addEventListener("change", filtrar);
    if (filtroNovedades) filtroNovedades.addEventListener("change", filtrar);
    if (ordenCatalogo) ordenCatalogo.addEventListener("change", filtrar);
    document.querySelector("#restablecer-filtros").addEventListener("click", () => {
      buscadorCatalogo.value = "";
      filtroColeccion.value = "todas";
      filtroPrecio.value = "todos";
      if (filtroNovedades) filtroNovedades.value = "todas";
      if (ordenCatalogo) ordenCatalogo.value = "original";
      filtrar();
    });
    filtrar();
  }

  /* ---------- 9. Validación del formulario ----------
     preventDefault impide que la página se recargue. Esto NO
     envía correos: haría falta un servidor o servicio de formularios.
     No guardamos datos personales en localStorage. */
  const formularioContacto = document.querySelector("#formulario-contacto");
  if (formularioContacto) {
    const nombreContacto = document.querySelector("#nombre-contacto");
    const correoContacto = document.querySelector("#correo-contacto");
    const mensajeContacto = document.querySelector("#mensaje-contacto");
    const estadoFormulario = document.querySelector("#estado-formulario");
    const campos = [nombreContacto, correoContacto, mensajeContacto];
    const validarCampo = (campo) => {
      const valor = campo.value.trim();
      let error = "";
      if (!valor) error = traducir("Este campo es obligatorio.");
      else if (campo === nombreContacto && valor.length < 2) error = traducir("Escribe al menos 2 caracteres.");
      else if (campo === correoContacto && (!campo.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor))) error = traducir("Escribe un email válido, por ejemplo nombre@dominio.com.");
      else if (campo === mensajeContacto && valor.length < 10) error = traducir("Escribe un mensaje de al menos 10 caracteres.");
      campo.setAttribute("aria-invalid", String(Boolean(error)));
      document.querySelector(`#${campo.getAttribute("aria-describedby").split(" ")[0]}`).textContent = error;
      return !error;
    };
    campos.forEach((campo) => {
      campo.addEventListener("input", () => {
        estadoFormulario.textContent = "";
        if (campo.hasAttribute("aria-invalid")) validarCampo(campo);
      });
    });
    formularioContacto.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const resultados = campos.map(validarCampo);
      const primerError = resultados.indexOf(false);
      if (primerError !== -1) {
        estadoFormulario.textContent = traducir("Revisa los campos marcados antes de continuar.");
        campos[primerError].focus();
      } else {
        estadoFormulario.textContent = traducir("Campos correctos. Esta demo no envía el mensaje: falta conectar un servicio de envío.");
      }
    });
  }

  /* ---------- 10. Zoom accesible ----------
     Reutilizamos una sola ventana: no duplicamos imágenes ni cambiamos de pestaña.
     showModal deja el fondo inerte y el navegador gestiona Tab y Escape. */
  const visorImagen = document.querySelector("#visor-imagen");
  const imagenVisor = document.querySelector("#imagen-visor");
  let origenVisor;
  document.querySelectorAll("[data-ampliar]").forEach((control) => {
    control.addEventListener("click", (evento) => {
      evento.preventDefault();
      origenVisor = control;
      imagenVisor.src = control.dataset.ampliar;
      imagenVisor.alt = control.querySelector("img").alt;
      visorImagen.showModal();
      document.querySelector("#cerrar-visor").focus();
      document.body.classList.add("modal-abierto");
    });
  });
  document.querySelector("#cerrar-visor").addEventListener("click", () => visorImagen.close());
  visorImagen.addEventListener("click", (evento) => {
    const limites = visorImagen.getBoundingClientRect();
    if (evento.target === visorImagen && (evento.clientX < limites.left || evento.clientX > limites.right || evento.clientY < limites.top || evento.clientY > limites.bottom)) visorImagen.close();
  });
  // Solo hay un control en el visor. Tab permanece en él en ambos sentidos.
  visorImagen.addEventListener("keydown", (evento) => {
    if (evento.key === "Tab") {
      evento.preventDefault();
      document.querySelector("#cerrar-visor").focus();
    }
  });
  visorImagen.addEventListener("close", () => {
    document.body.classList.remove("modal-abierto");
    origenVisor?.focus();
  });

  /* ---------- 11. Aparición al entrar en pantalla ----------
     Sin JS las tarjetas siguen visibles. Solo activamos el efecto si el navegador
     lo permite y la persona no ha pedido reducir movimiento. */
  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!movimientoReducido.matches && "IntersectionObserver" in window) {
    const observadorTarjetas = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observadorTarjetas.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".tarjeta-producto, .tarjeta-oni, .tarjeta-relacionada").forEach((tarjeta) => {
      tarjeta.classList.add("aparece-scroll");
      observadorTarjetas.observe(tarjeta);
    });
  }

  /* ---------- 12. Cortina de carga (preloader) ----------
     La cortina tapa la página mientras carga. Cuando el navegador
     termina (evento "load") le ponemos la clase "oculta" y el CSS
     la desvanece. El temporizador de seguridad la quita aunque
     algo falle, para que la web nunca se quede bloqueada. */
  const cortinaCarga = document.querySelector("#cortina-carga");
  /* Solo la primera página de la sesión muestra la cortina: guardamos una
     marca en sessionStorage (se borra al cerrar la pestaña). */
  try { sessionStorage.setItem("kurolabs-cortina-vista", "1"); } catch (error) { /* Sin almacenamiento, no pasa nada. */ }
  if (cortinaCarga && document.documentElement.classList.contains("sin-cortina")) {
    cortinaCarga.remove(); // ya se vio en esta sesión: no la mostramos otra vez
  } else if (cortinaCarga) {
    let cortinaQuitada = false;
    const ocultarCortina = () => {
      if (cortinaQuitada) return; // evitamos ocultarla dos veces
      cortinaQuitada = true;
      /* Una pequeña pausa deja ver la animación; con "reducir
         movimiento" la quitamos al momento. */
      const espera = movimientoReducido.matches ? 0 : 900;
      setTimeout(() => {
        cortinaCarga.classList.add("oculta");
        /* Cuando acaba la transición la sacamos del HTML; el segundo
           temporizador es la red de seguridad si no salta el evento. */
        cortinaCarga.addEventListener("transitionend", () => cortinaCarga.remove(), { once: true });
        setTimeout(() => cortinaCarga.remove(), 900);
      }, espera);
    };
    /* No esperamos a "load" (que en el movil tarda mucho porque
       espera a TODAS las imagenes): basta con que el HTML este listo
       (DOMContentLoaded). La red de seguridad la quita a los 2,5 s. */
    if (document.readyState !== "loading") ocultarCortina();
    else {
      document.addEventListener("DOMContentLoaded", ocultarCortina);
      setTimeout(ocultarCortina, 2500); // red de seguridad
    }
  }

  /* ---------- 13. Favoritos ----------
     Guarda solo ids en localStorage (clave "kurolabs-favoritos").
     El corazón de cada tarjeta y de la ficha marca o desmarca, el
     contador de la cabecera se actualiza y la página favoritos.html
     se dibuja entera desde aquí con los datos de "productos". */
  const contadorFavoritos = document.querySelector("#contador-favoritos");
  const enlaceFavoritos = document.querySelector("#enlace-favoritos");
  const rejillaFavoritos = document.querySelector("#rejilla-favoritos");
  let favoritos = [];
  const recuperarFavoritos = () => {
    favoritos = [];
    try {
      const guardados = JSON.parse(leerGuardado("kurolabs-favoritos") || "[]");
      if (!Array.isArray(guardados)) return;
      guardados.forEach((id) => {
        /* Solo ids que existen en el catálogo y sin repetir. */
        if (productos[id] && !favoritos.includes(id)) favoritos.push(id);
      });
    } catch (error) { /* Un dato dañado no debe romper la página. */ }
  };
  /* Página favoritos.html: dibuja una tarjeta por cada id guardado,
     con el mismo aspecto que las del catálogo. */
  const dibujarPaginaFavoritos = () => {
    const vacio = document.querySelector("#favoritos-vacio");
    const total = document.querySelector("#total-favoritos");
    rejillaFavoritos.replaceChildren();
    favoritos.forEach((id) => {
      const producto = productos[id];
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta-producto";
      tarjeta.dataset.ficha = id;
      /* Esta plantilla usa SOLO nuestro catálogo fijo, nunca datos
         escritos por un visitante. */
      tarjeta.innerHTML = `<button class="boton-favorito" type="button" data-favorito="${id}" aria-pressed="false"><span aria-hidden="true">♥</span></button>
  <a class="boton-tarjeta" href="${producto.pagina}">
    <div class="imagen-producto imagen-conceptual"><img src="${producto.imagen}" width="1254" height="1254" loading="lazy" alt="${producto.nombre}"></div>
    <div class="info-producto"><div><span class="etiqueta-producto">${traducir(producto.coleccion).toUpperCase()} / DEMO</span><h2>${producto.nombre}</h2><span class="estrellas-tarjeta" data-estrellas="${id}" role="img"></span></div><span class="flecha-producto" aria-hidden="true">↗</span></div>
  </a>
  <div class="compra-producto"><span><strong>${producto.precio === null ? traducir("Sin precio") : formatoEuros(producto.precio)}</strong><small>${producto.precio === null ? traducir("Diseño conceptual / demo") : traducir("Precio ficticio")}</small></span>${producto.precio === null ? `<a class="enlace-concepto" href="${producto.pagina}">${traducir("Ver sus vistas ↗")}</a>` : `<button class="boton-anadir" type="button" data-anadir="${id}">${traducir("Añadir +")}</button>`}</div>`;
      rejillaFavoritos.append(tarjeta);
    });
    if (vacio) vacio.hidden = favoritos.length !== 0;
    if (total) total.textContent = `${favoritos.length} ${traducir("diseños guardados")}`;
    /* Las tarjetas son nuevas: hay que darles sus botones otra vez. */
    rejillaFavoritos.querySelectorAll("[data-favorito]").forEach((boton) => {
      boton.addEventListener("click", () => cambiarFavorito(boton.dataset.favorito));
    });
    rejillaFavoritos.querySelectorAll("[data-anadir]").forEach((boton) => {
      boton.addEventListener("click", () => anadirProducto(boton.dataset.anadir));
    });
  };
  /* Corazones y contador: la clase "marcado" pinta el corazón rojo
     (sección 18 de style.css). */
  const dibujarFavoritos = () => {
    if (rejillaFavoritos) dibujarPaginaFavoritos();
    document.querySelectorAll("[data-favorito]").forEach((boton) => {
      const marcado = favoritos.includes(boton.dataset.favorito);
      boton.classList.toggle("marcado", marcado);
      boton.setAttribute("aria-pressed", String(marcado));
      const nombre = productos[boton.dataset.favorito]?.nombre || "";
      const texto = marcado ? traducir("Quitar de favoritos") : traducir("Guardar en favoritos");
      boton.setAttribute("aria-label", `${texto}: ${nombre}`);
      const textoVisible = boton.querySelector(".texto-favorito");
      if (textoVisible) textoVisible.textContent = texto;
    });
    if (contadorFavoritos && enlaceFavoritos) {
      contadorFavoritos.textContent = favoritos.length;
      enlaceFavoritos.setAttribute("aria-label", `${traducir("Ver favoritos")}: ${favoritos.length}`);
    }
  };
  const cambiarFavorito = (id) => {
    if (!productos[id]) return;
    let marcado;
    if (favoritos.includes(id)) {
      favoritos = favoritos.filter((favorito) => favorito !== id);
      marcado = false;
    } else {
      favoritos.push(id);
      marcado = true;
    }
    guardar("kurolabs-favoritos", JSON.stringify(favoritos));
    dibujarFavoritos();
    if (avisoCarrito) avisar(`${productos[id].nombre}: ${traducir(marcado ? "Guardado en favoritos" : "Quitado de favoritos")}`);
  };
  /* Los corazones fijos del HTML (catálogo, portada y fichas). Los de
     favoritos.html se conectan al dibujar la página, arriba. */
  document.querySelectorAll("[data-favorito]").forEach((boton) => {
    boton.addEventListener("click", () => cambiarFavorito(boton.dataset.favorito));
  });
  /* Si tienes dos pestañas abiertas, se actualizan entre ellas. */
  window.addEventListener("storage", (evento) => {
    if (evento.key === "kurolabs-favoritos") { recuperarFavoritos(); dibujarFavoritos(); dibujarEstrellas(); }
    if (evento.key === "kurolabs-valoraciones") { recuperarValoraciones(); dibujarEstrellas(); }
  });

  /* ---------- 14. Valoración con estrellas ----------
     Demo sin servidor: solo guardas TU puntuación (de 1 a 5) en
     localStorage ("kurolabs-valoraciones"). Las tarjetas muestran tu
     nota con ★ llenas y ☆ vacías, y en cada ficha puntúas pulsando
     las estrellas. */
  let valoraciones = {};
  const recuperarValoraciones = () => {
    valoraciones = {};
    try {
      const guardadas = JSON.parse(leerGuardado("kurolabs-valoraciones") || "{}");
      if (!guardadas || typeof guardadas !== "object" || Array.isArray(guardadas)) return;
      Object.entries(guardadas).forEach(([id, nota]) => {
        if (productos[id] && Number.isInteger(nota) && nota >= 1 && nota <= 5) valoraciones[id] = nota;
      });
    } catch (error) { /* Un dato dañado no debe romper la página. */ }
  };
  /* Las frases cambian en singular y plural, así que las guardamos
     ya escritas en lugar de componerlas con el número. */
  const textosNota = ["1 estrella de 5", "2 estrellas de 5", "3 estrellas de 5", "4 estrellas de 5", "5 estrellas de 5"];
  const textoNota = (nota) => (nota ? `${traducir("Tu valoración")}: ${traducir(textosNota[nota - 1])}` : traducir("Sin valorar"));
  const dibujarEstrellas = () => {
    document.querySelectorAll(".estrellas-tarjeta").forEach((estrellas) => {
      const nota = valoraciones[estrellas.dataset.estrellas] || 0;
      estrellas.innerHTML = `<span class="estrellas-llenas">${"★".repeat(nota)}</span><span class="estrellas-vacias">${"☆".repeat(5 - nota)}</span>`;
      estrellas.setAttribute("aria-label", textoNota(nota));
    });
    /* En la ficha, las estrellas son botones de un grupo de radio. */
    const grupo = document.querySelector(".estrellas-interactivas");
    if (grupo) {
      const nota = valoraciones[grupo.closest(".valoracion-ficha").dataset.valoracionFicha] || 0;
      grupo.querySelectorAll("[data-estrella]").forEach((boton) => {
        const valor = Number(boton.dataset.estrella);
        boton.textContent = valor <= nota ? "★" : "☆";
        boton.classList.toggle("llena", valor <= nota);
        boton.setAttribute("aria-checked", String(valor === nota));
      });
      const estado = document.querySelector(".valoracion-estado");
      if (estado) estado.textContent = textoNota(nota);
    }
  };
  const grupoEstrellas = document.querySelector(".estrellas-interactivas");
  if (grupoEstrellas) {
    const idFicha = grupoEstrellas.closest(".valoracion-ficha").dataset.valoracionFicha;
    grupoEstrellas.querySelectorAll("[data-estrella]").forEach((boton) => {
      boton.addEventListener("click", () => {
        valoraciones[idFicha] = Number(boton.dataset.estrella);
        guardar("kurolabs-valoraciones", JSON.stringify(valoraciones));
        dibujarEstrellas();
      });
    });
  }
  /* Arranque de favoritos y valoraciones (se hace aquí para que
     todas las funciones de arriba existan ya). */
  recuperarFavoritos();
  recuperarValoraciones();
  dibujarFavoritos();
  dibujarEstrellas();

  /* ---------- 16. Cuenta atrás del próximo drop ----------
     FECHA FICTICIA de demostración: para probar otra, cambia la
     línea "fechaDrop". setInterval repite el cálculo cada 1000 ms
     (1 segundo) y escribe los números en el HTML. */
  const cuentaAtras = document.querySelector("#cuenta-atras");
  if (cuentaAtras) {
    const fechaDrop = new Date("2026-11-13T20:00:00+01:00").getTime(); // fecha ficticia
    const dropDias = document.querySelector("#drop-dias");
    const dropHoras = document.querySelector("#drop-horas");
    const dropMinutos = document.querySelector("#drop-minutos");
    const dropSegundos = document.querySelector("#drop-segundos");
    const dropEstado = document.querySelector("#drop-estado");
    let relojDrop; // se declara antes para poder pararlo desde la función
    /* padStart rellena con un cero a la izquierda: 7 queda "07". */
    const dosCifras = (numero) => String(numero).padStart(2, "0");
    const actualizarCuentaAtras = () => {
      const restante = fechaDrop - Date.now();
      if (restante <= 0) {
        /* Fecha pasada: ceros y mensaje, sin números negativos. */
        [dropDias, dropHoras, dropMinutos, dropSegundos].forEach((unidad) => { unidad.textContent = "00"; });
        if (dropEstado) dropEstado.hidden = false;
        clearInterval(relojDrop);
        return;
      }
      const segundosTotales = Math.floor(restante / 1000);
      dropDias.textContent = dosCifras(Math.floor(segundosTotales / 86400));
      dropHoras.textContent = dosCifras(Math.floor((segundosTotales % 86400) / 3600));
      dropMinutos.textContent = dosCifras(Math.floor((segundosTotales % 3600) / 60));
      dropSegundos.textContent = dosCifras(segundosTotales % 60);
    };
    actualizarCuentaAtras(); // primera pasada sin esperar al segundo 1
    relojDrop = setInterval(actualizarCuentaAtras, 1000);
  }

  // Cambiar idioma no borra la cesta ni los filtros; solo vuelve a dibujar sus textos.
  document.addEventListener("idioma-cambiado", () => {
    actualizarProductos();
    cerrarMenu();
    actualizarTema();
    dibujarCesta();
    filtrar();
    dibujarFavoritos();
    dibujarEstrellas();
    refrescarAltGaleria();
    avisoCarrito.textContent = "";
    if (formularioContacto) {
      document.querySelector("#estado-formulario").textContent = "";
      formularioContacto.querySelectorAll(".error-campo").forEach((campo) => { campo.textContent = ""; });
    }
  });
});
