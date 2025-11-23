import { PROFANITY_LIST, CAVEMAN_GRUNTS } from "./constants.js";

// ============================================================================
// Woo-Language Utility Functions
// ============================================================================

/**
 * Count the number of vowels in a word
 * @param {string} word - The word to count vowels in
 * @returns {number} Number of vowels found
 */
export const countVowels = (word) => (word.match(/[aeiou]/gi) || []).length;

/**
 * Determine the base word for woo conversion
 * Short words (<6 letters) use "woo", long words use "waa"
 * @param {string} word - The word to check
 * @returns {string} Either "woo" or "waa"
 */
export const getWooBase = (word) => (word.length >= 6 ? "waa" : "woo");

/**
 * Convert a single word to woo-language
 * @param {string} word - The word to convert
 * @returns {string} Converted woo word
 */
export const wooConvertWord = (word) => {
  const vowelCount = countVowels(word);
  const base = getWooBase(word);
  const repetitions = vowelCount > 0 ? vowelCount : 1;
  return base.repeat(repetitions);
};

/**
 * Get a random caveman grunt
 * @returns {string} Random grunt sound
 */
export const getRandomGrunt = () =>
  CAVEMAN_GRUNTS[Math.floor(Math.random() * CAVEMAN_GRUNTS.length)];

/**
 * Mask profanity in text with asterisks
 * @param {string} text - The text to mask
 * @returns {string} Text with profanity masked
 */
export const maskProfanity = (text) => {
  const pattern = new RegExp(`\\b(${PROFANITY_LIST.join("|")})\\b`, "gi");
  return text.replace(pattern, "***");
};

/**
 * Convert a sentence to woo-language with a caveman grunt
 * @param {string} sentence - The sentence to convert
 * @returns {string} Woo-converted sentence with grunt
 */
export const wooSentence = (sentence) => {
  const words = sentence.split(/\s+/).filter(Boolean);
  const converted = words.map(wooConvertWord).join(" ");
  const grunt = getRandomGrunt();
  return `${converted} ${grunt}`;
};

/**
 * Final rewrite: mask profanity and convert to woo-language
 * @param {string} original - Original message text
 * @returns {string} Processed message
 */
export const finalRewrite = (original) => {
  const clean = maskProfanity(original);
  return wooSentence(clean);
};
