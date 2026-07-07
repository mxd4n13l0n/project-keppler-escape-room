// ============================================================
// CIFRADO DE VIGENÈRE
// ============================================================
// Soporta mayúsculas/minúsculas y preserva caracteres no alfabéticos
// (espacios, números, puntuación) sin contarlos para el desplazamiento
// de la clave.
// ============================================================

const ALPHABET_SIZE = 26;
const A_UPPER = "A".charCodeAt(0);
const A_LOWER = "a".charCodeAt(0);

function vigenereShift(text, key, direction) {
  const cleanKey = (key || "").replace(/[^a-zA-Z]/g, "");
  if (!cleanKey) return text;

  let keyIndex = 0;
  let result = "";

  for (const char of text) {
    const isUpper = char >= "A" && char <= "Z";
    const isLower = char >= "a" && char <= "z";

    if (!isUpper && !isLower) {
      result += char;
      continue;
    }

    const base = isUpper ? A_UPPER : A_LOWER;
    const charCode = char.charCodeAt(0) - base;

    const keyChar = cleanKey[keyIndex % cleanKey.length];
    const keyIsUpper = keyChar >= "A" && keyChar <= "Z";
    const keyBase = keyIsUpper ? A_UPPER : A_LOWER;
    const keyShift = keyChar.charCodeAt(0) - keyBase;

    const shifted =
      (charCode + direction * keyShift + ALPHABET_SIZE) % ALPHABET_SIZE;

    result += String.fromCharCode(shifted + base);
    keyIndex++;
  }

  return result;
}

function vigenereEncode(plaintext, key) {
  return vigenereShift(plaintext, key, 1);
}

function vigenereDecode(ciphertext, key) {
  // El "$" se usa como marcador de espacio en los textos cifrados
  // (para no romper la alineación de la clave con espacios reales).
  return vigenereShift(ciphertext, key, -1).replace(/\$/g, " ");
}
