// Speech sounds to a voice, with the open Kokoro model (Apache 2.0). 24,000 samples a second.
const VOCAB = {';':1,':':2,',':3,'.':4,'!':5,'?':6,'—':9,'…':10,'"':11,'(':12,')':13,' ':16,'A':24,'I':25,'O':31,'Q':33,'S':35,'T':36,'W':39,'Y':41,'ᵊ':42,'a':43,'b':44,'c':45,'d':46,'e':47,'f':48,'h':50,'i':51,'j':52,'k':53,'l':54,'m':55,'n':56,'o':57,'p':58,'q':59,'r':60,'s':61,'t':62,'u':63,'v':64,'w':65,'x':66,'y':67,'z':68,'ɑ':69,'ɐ':70,'ɒ':71,'æ':72,'β':75,'ɔ':76,'ɕ':77,'ç':78,'ɖ':80,'ð':81,'ʤ':82,'ə':83,'ɚ':85,'ɛ':86,'ɜ':87,'ɟ':90,'ɡ':92,'ɥ':99,'ɨ':101,'ɪ':102,'ʝ':103,'ɯ':110,'ɰ':111,'ŋ':112,'ɳ':113,'ɲ':114,'ɴ':115,'ø':116,'ɸ':118,'θ':119,'œ':120,'ɹ':123,'ɾ':125,'ɻ':126,'ʁ':128,'ɽ':129,'ʂ':130,'ʃ':131,'ʈ':132,'ʧ':133,'ʊ':135,'ʋ':136,'ʌ':138,'ɣ':139,'ɤ':140,'χ':142,'ʎ':143,'ʒ':147,'ʔ':148,'ˈ':156,'ˌ':157,'ː':158,'ʰ':162,'ʲ':164,'ᵻ':177};
export const SAMPLE_RATE = 24000;
export class Voice {
  constructor(ort, session, styles) { this.ort = ort; this.session = session; this.styles = styles; }
  async say(sounds, { voice, speed = 1 }) {
    const known = [...sounds].filter(c => VOCAB[c]).slice(0, 508), ids = known.map(c => VOCAB[c]);
    if (!ids.length) return { audio: new Float32Array(0), sounds: [] };
    const style = this.styles[voice].subarray(ids.length * 256, ids.length * 256 + 256);
    const T = this.ort.Tensor;
    const out = await this.session.run({
      input_ids: new T('int64', BigInt64Array.from([0, ...ids, 0].map(BigInt)), [1, ids.length + 2]),
      style: new T('float32', style, [1, 256]), speed: new T('float32', new Float32Array([speed]), [1]),
    });
    // The model also says how many 1/40 second steps it gave each sound, so we know when each one is spoken
    const steps = out['/encoder/Clip_output_0']?.data, timed = []; let t = steps ? steps[0] : 0, from = null;
    const late = .08;   // measured: the sound comes this much before the step the model names
    let w = 0, hit = 0; if (steps) known.forEach((c, i) => {   // hit: the voice stresses this sound. w: which word it is in
      const to = t + steps[i + 1]; if ('ˈˌ'.includes(c)) { from ??= t; hit = c === 'ˈ' ? 2 : 1; } else { if (c === ' ') { if (timed.length && timed.at(-1).w === w) w++; } else if (!';:,.!?—…"()'.includes(c)) { timed.push({ s: c, from: Math.max(0, (from ?? t) / 40 - late), to: Math.max(.02, to / 40 - late), w, hit: hit === 2 && 'AIOQWYaeiouæɑɒɐɔəɜɛɪʊʌᵻᵊ'.includes(c) }); if ('AIOQWYaeiouæɑɒɐɔəɜɛɪʊʌᵻᵊ'.includes(c)) hit = 0; } from = null; } t = to;
    });
    return { audio: out.waveform.data, sounds: timed };
  }
}
