// Text to speech sounds. English goes through eSpeak rules; Swahili is spelled
// the way it sounds, so its letters are read directly.
let rules; const phonemize = async (...a) => (rules ??= await import('../vendor/phonemizer.js')).phonemize(...a);   // 1.3 MB, so only fetched for a typed English line

// ---------- numbers in Swahili ----------
const ONES = ['sifuri', 'moja', 'mbili', 'tatu', 'nne', 'tano', 'sita', 'saba', 'nane', 'tisa'];
const TENS = ['', 'kumi', 'ishirini', 'thelathini', 'arobaini', 'hamsini', 'sitini', 'sabini', 'themanini', 'tisini'];
export function swahiliNumber(n) {
  if (n < 10) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' na ' + ONES[n % 10] : '');
  for (const [size, word] of [[1e9, 'bilioni'], [1e6, 'milioni'], [1e3, 'elfu'], [100, 'mia']]) {
    if (n >= size) {
      const rest = n % size;
      return `${word} ${swahiliNumber(Math.floor(n / size))}` + (rest ? (rest < 100 || rest % 100 === 0 ? ' na ' : ' ') + swahiliNumber(rest) : '');
    }
  }
}
function swahiliText(text) {
  return text.toLowerCase().replace(/[‘’`]/g, "'").replace(/(\d),(?=\d{3})/g, '$1')
    .replace(/%/g, ' asilimia ').replace(/&/g, ' na ')
    .replace(/(\d+)\.(\d+)/g, (_, a, b) => `${swahiliNumber(+a)} nukta ${[...b].map(d => ONES[+d]).join(' ')}`)
    .replace(/\d+/g, d => d.length > 10 ? [...d].map(x => ONES[+x]).join(' ') : swahiliNumber(+d));
}

// ---------- Swahili letters to sounds ----------
const SW = [["ng'", 'ŋ'], ['ng', 'ŋɡ'], ['ny', 'ɲ'], ['ch', 'ʧ'], ['sh', 'ʃ'], ['th', 'θ'], ['dh', 'ð'], ['gh', 'ɣ'], ['kh', 'x'],
  ['a', 'a'], ['e', 'ɛ'], ['i', 'i'], ['o', 'ɔ'], ['u', 'u'], ['j', 'ʤ'], ['y', 'j'], ['r', 'ɾ'], ['g', 'ɡ'], ['c', 'k'], ['q', 'k'], ['x', 'ks']];
const VOWELS = 'aɛiɔu';
function swahiliWord(word) {
  const out = [];
  for (let i = 0; i < word.length;) {
    const hit = SW.find(([s]) => word.startsWith(s, i));
    if (hit) { out.push(hit[1]); i += hit[0].length; } else { if (/[a-z]/.test(word[i])) out.push(word[i]); i++; }
  }
  // Stress falls on the second syllable from the end. m or n before a consonant at the start (mtu) counts as one.
  const beats = out.map((p, i) => VOWELS.includes(p) ? i : -1).filter(i => i >= 0);
  if (beats.length > 1) out[beats[beats.length - 2]] = 'ˈ' + out[beats[beats.length - 2]];
  else if (beats.length === 1 && word.length > 3) out[beats[0]] = 'ˈ' + out[beats[0]];   // na, ya, ni and the like stay light
  return out.join('');
}
const swahiliSounds = text => swahiliText(text).replace(/[a-z']+/g, swahiliWord);

// ---------- English ----------
function englishText(t) {
  return t.replace(/[‘’]/g, "'").replace(/[“”«»]/g, '"').replace(/\bDr\.(?= [A-Z])/g, 'Doctor').replace(/\bMr\./g, 'Mister').replace(/\bMrs\./g, 'Missis')
    .replace(/\betc\./gi, 'etcetera').replace(/(\d),(?=\d{3})/g, '$1').replace(/\$(\d+(?:\.\d+)?)/g, '$1 dollars').replace(/%/g, ' percent').replace(/&/g, ' and ')
    .replace(/(\d+)\.(\d+)/g, (_, a, b) => `${a} point ${[...b].join(' ')}`)
    .replace(/\b(1[1-9]|20)(\d\d)\b/g, (m, a, b) => b === '00' ? m : +b < 10 ? (a === '20' ? m : `${a} oh ${+b}`) : `${a} ${b}`);
}
async function englishSounds(text) {
  let out = '';
  for (const part of englishText(text).split(/(\s*[;:,.!?—…"()]+\s*)/)) {
    if (!part) continue;
    out += /^[\s;:,.!?—…"()]+$/.test(part) ? part : (/^\s/.test(part) ? ' ' : '') + (await phonemize(part, 'en-us')).join(' ') + (/\s$/.test(part) ? ' ' : '');
  }
  return out.replace(/ʲ/g, 'j').replace(/r/g, 'ɹ').replace(/x/g, 'k').replace(/ɬ/g, 'l').replace(/(?<=nˈaɪn)ti(?!ː)/g, 'di')
    // eSpeak writes these as two marks; the voice model was trained on single ones
    .replace(/tʃ/g, 'ʧ').replace(/dʒ/g, 'ʤ').replace(/eɪ/g, 'A').replace(/aɪ/g, 'I').replace(/oʊ/g, 'O').replace(/ɔɪ/g, 'Y').replace(/aʊ/g, 'W')
    .replace(/ɚ/g, 'əɹ').replace(/ɜː/g, 'ɜ').replace(/ː/g, '');
}

// ---------- which language ----------
const SW_WORDS = new Set('na ya wa za la kwa ni si katika habari karibu asante sana jina langu yangu yako wewe mimi sisi leo kesho jana nzuri vizuri ndiyo hapana hii hiyo huu huyo watu mtu shule mwalimu kama lakini au pia tu bado sasa hapa pale kila moja mbili tatu ninaweza naweza kusema rafiki jambo mambo poa tanzania kiswahili kiingereza nchi kuhusu'.split(' '));
export function guessLanguage(text) {
  const words = text.toLowerCase().match(/[a-z']+/g) || [];
  if (!words.length) return 'en';
  const known = words.filter(w => SW_WORDS.has(w)).length;
  const shape = words.filter(w => w.length > 3 && /[aeiou]$/.test(w) && !/(th|ck|ght|ee|oo|ea|ou)/.test(w)).length;
  return (known * 2 + shape) / words.length > 0.75 ? 'sw' : 'en';
}

// ---------- cut long text into breaths ----------
export function splitText(text, max = 180) {
  const sentences = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?…]["')”]*)(?<!\b(?:Mr|Mrs|Ms|Dr|Prof|St|vs|e\.g|i\.e)\.)\s+/);
  const out = [];
  for (let s of sentences) {
    s = s.trim();
    while (s.length > max) {
      let cut = s.lastIndexOf(',', max); if (cut < 40) cut = s.lastIndexOf(' ', max); if (cut < 1) cut = max;
      out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim();
    }
    if (s && /[\p{L}\p{N}]/u.test(s)) out.push(s);
  }
  return out;
}
export const toSounds = async (text, language) => language === 'sw' ? swahiliSounds(text) : englishSounds(text);
