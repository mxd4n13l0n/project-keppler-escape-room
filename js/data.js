// ============================================================
// DATOS DEL ESCAPE ROOM
// ============================================================
// Aquí es donde hay que hardcodear las contraseñas reales,
// los pasajes de la historia y las pistas/fragmentos del cifrado.
//
// - password: la contraseña que el usuario descifra en el plano físico.
// - caseSensitive: si es false (recomendado), no importa mayúsculas/minúsculas
//   ni espacios extra al inicio/final.
// - passage: el texto que se revela sobre cómo se conocieron (parte N).
// - hint: fragmento de pista o de un cifrado mayor (para la clave maestra final).
// ============================================================

const STEPS = [
  {
    id: 1,
    password: "BOO",
    caseSensitive: false,
    passage: "Nuevo fragmento desbloqueado",
    hint: "El primer fragmento es el nombre del agente asignado a esta misión"
  },
  {
    id: 2,
    password: "GAID",
    caseSensitive: false,
    passage: "Nueva pista desbloqueada",
    hint: "El primer fragmento, al ser combinado, solo requiere las primeras cuatro letras"
  },
  {
    id: 3,
    password: "76",
    caseSensitive: false,
    passage: "El segundo fragmento está incompleto",
    hint: "Se deben unir estas dos piezas. La primera de ellas es: la primera letra del nombre de la hermana gemela de Zoé"
  },
  {
    id: 4,
    password: "GARAT",
    caseSensitive: false,
    passage: "El segundo fragmento está incompleto",
    hint: "Se deben unir estas dos piezas. La segunda de ellas es: la primera letra del nombre de la bebida favorita de la agente en The Coffee ザ・コーヒー"
  },
  {
    id: 5,
    password: "LUCCAYRITTA",
    caseSensitive: false,
    passage: "El tercer fragmento está fragmentado",
    hint: "La última sílaba es BLE"
  },
  {
    id: 6,
    password: "MMP",
    caseSensitive: false,
    passage: "El tercer fragmento está fragmentado",
    hint: "La primera sílaba es IN"
  },
  {
    id: 7,
    password: "BACHATA",
    caseSensitive: false,
    passage: "El tercer fragmento está fragmentado",
    hint: "La segunda sílaba es CRE"
  },
  {
    id: 8,
    password: "SPLITFICTION",
    caseSensitive: false,
    passage: "Nuevo recuerdo desbloqueado",
    hint: "Mensaje del creador: Recuerdas cómo latían nuestros corazones en nuestro primer beso?"
  },
  {
    id: 9,
    password: "ENVIAFLORES",
    caseSensitive: false,
    passage: "Nueva pista desbloqueada",
    hint: "Debes unir los 3 fragmentos en el orden que se indica, en MAYÚSCULAS"
  },
  {
    id: 10,
    password: "PAPAYA",
    caseSensitive: false,
    passage: "Nuevo caracter desbloqueado",
    hint: "Al decodificar el mensaje, el dinero no lo es todo, pero marca una pausa"
  },
  {
    id: 11,
    password: "MONI",
    caseSensitive: false,
    passage: "Agente catabólico correcto",
    hint: "https://www.cs.du.edu/~snarayan/crypt/vigenere.html"
  },
  {
    id: 12,
    password: "CARACOLES",
    caseSensitive: false,
    passage: "El tercer fragmento está fragmentado",
    hint: "La sexta letra es I"
  }
];

// Clave maestra que desbloquea el módulo de descifrado Vigenère.
const FINAL_KEY = {
  password: "MONIESINCREIBLE",
  caseSensitive: false
};

// Texto que aparece por defecto en el campo "Texto cifrado" del módulo
// final (editable). Placeholder: un agradecimiento por haber jugado.
// Daniel reemplazará esto en persona por el mensaje real ya cifrado.
const VIGENERE_CIPHER_DEFAULT_TEXT = "ycaq:$ijmf$kegzftfxs.$tzeuqnu$gsz$ilfqf$wckslb$a$lrqsei$m$ava$enmavlvit.$sek$ia$uifanlv$muqzvfoabi$icr$fvfmsád$iedrzej$xbt$uiadtjdoe.$mwhéznnf$iv$fw$qaarvxg$yhg$di$lfdturn$li$eqf$30u.";
