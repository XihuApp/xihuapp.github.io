/* The playable phone on the home page: unit 1 of Xihu, small. No tracking, nothing stored: a reload
   starts again. Without JavaScript the page keeps its picture. Letter shapes and recordings are the
   app's own (src/core/glyphs.ts, assets/audio). Built 24 Dec 2026. */
(() => {
  const root = document.getElementById('demo');
  if (!root) return;
  const base = new URL('demo/', document.currentScript.src).href;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GLYPHS = {"a":{"o":"M53.9 46.3Q53.9 42 52.1 39.5Q50.2 37.1 47.4 37.1Q44.9 37.1 43.2 39Q41.5 40.9 41.5 43.8Q41.5 45.1 41.8 46.2Q42.1 47.2 42.5 48.1Q42 49 40.8 49.7Q39.6 50.3 38.2 50.3Q36.1 50.3 34.2 48.6Q32.4 46.9 32.4 42.6Q32.4 39.5 33.9 36.8Q35.4 34 38.4 32.3Q41.4 30.6 45.7 30.4L50 30.5Q53 30.7 56 32.6Q59 34.4 61 37.9Q63 41.4 63 46.6Q63 52.5 60.2 57.2Q57.5 62 52.4 64.7Q47.3 67.5 40.3 67.5Q34 67.5 28.9 65.2Q23.7 62.9 20 58.8Q16.4 54.6 14.5 49Q13.9 47.4 13.5 45.7Q13.2 44 13.2 42.4Q13.2 39.9 14.6 38.5Q15.9 37.2 18.1 37.2Q19.3 37.2 20.2 37.4Q21.1 37.6 21.5 37.8L21.8 40.2Q22.3 44.3 23.7 47.8Q25.1 51.4 27.4 54.1Q29.8 56.9 33 58.4Q36.2 59.9 40.3 59.9Q46.2 59.9 50 56.3Q53.9 52.6 53.9 46.3ZM88.8 23.4Q90.3 23.4 91.1 24.3Q92 25.2 92 27.1Q92 28 91.8 28.9Q91.5 29.8 91.3 30.6H11.2Q9.7 30.6 8.9 29.7Q8 28.8 8 26.9Q8 26 8.2 25.1Q8.5 24.2 8.7 23.4ZM80.8 28V75.1Q80.1 75.7 78.8 76.2Q77.5 76.6 75.8 76.6Q75.4 76.6 75.1 76.5Q74.8 76.5 74.5 76.4Q71.2 73.7 67.5 71Q63.8 68.4 60.1 66Q56.4 63.6 53.3 61.8L58.2 55.7Q59.7 56.5 61.6 57.8Q63.5 59 65.6 60.4Q67.7 61.8 69.5 63.2Q71.3 64.5 72.6 65.5Q72.4 64 72.2 61.8Q72.1 59.5 72 57.3Q71.9 55.1 71.9 53.8V28Z","s":[[39,48,38,45.5,37,43,37.5,40.5,38.5,38.5,40,36.5,42,35,44,34,46.5,33.5,49,34,51.5,34.5,53.5,35.5,55,37.5,56.5,39.5,57.5,42,58,44.5,58,47,58,49,57,51.5,55.5,53.5,54.5,56,53,57.5,51,59.5,49,61,47,62.5,44.5,63,42,63.5,39.5,63.5,37,63.5,34.5,63,32.5,62.5,30,61.5,28,60,26,58.5,24,57,22.5,55,21,53,20,50.5,19,48.5,18.5,46,18,43.5,17.5,41],[56,53,57,55,58.5,57.5,59.5,59.5,61,61.5,63,63,65,64.5,67,66.5,69,67.5,71.5,68.5,73.5,69.5,74.5,70],[75.5,31.5,76,34,76,36.5,76,39,76,41.5,76,44,76,46.5,76.5,49,76.5,51.5,76.5,54,76.5,56.5,76.5,59,76.5,61.5,76.5,64,76.5,66.5,76,69,76,70],[11,26.5,13.5,26.5,16,26.5,18.5,26.5,21,27,23.5,27,26,27,28.5,27,31,27,33.5,27,36,27,38.5,27,41,27,43.5,27,46,27,48.5,27,51,27,53.5,27,56,27,58.5,27,61,26.5,63.5,26.5,66,26.5,68.5,26,71,26,73.5,25.5,76,25.5,78.5,25.5,81,26,83.5,26,86,26.5,88.5,26.5]]},"aa":{"o":"M44.2 46.9Q44.2 43.5 42.7 41.6Q41.3 39.7 39 39.7Q37.1 39.7 35.8 41.2Q34.4 42.7 34.4 45Q34.4 46 34.6 46.8Q34.9 47.7 35.2 48.4Q34.8 49.1 33.9 49.6Q32.9 50.1 31.8 50.1Q30.1 50.1 28.7 48.8Q27.2 47.4 27.2 44.1Q27.2 41.6 28.4 39.4Q29.6 37.3 31.9 35.9Q34.3 34.5 37.7 34.4L41.1 34.5Q43.5 34.7 45.8 36.1Q48.2 37.6 49.7 40.3Q51.3 43.1 51.3 47.2Q51.3 51.8 49.2 55.6Q47 59.3 43 61.5Q39 63.6 33.4 63.6Q28.5 63.6 24.4 61.8Q20.4 60 17.5 56.8Q14.6 53.5 13.1 49.1Q12.6 47.8 12.4 46.5Q12.1 45.1 12.1 43.9Q12.1 41.9 13.2 40.8Q14.3 39.8 16 39.8Q16.9 39.8 17.6 39.9Q18.3 40.1 18.6 40.3L18.9 42.2Q19.3 45.4 20.4 48.2Q21.5 51 23.3 53.1Q25.2 55.3 27.7 56.5Q30.2 57.7 33.4 57.7Q38.1 57.7 41.1 54.8Q44.2 52 44.2 46.9ZM71.7 28.9Q72.8 28.9 73.5 29.6Q74.2 30.3 74.2 31.8Q74.2 32.5 74 33.2Q73.8 34 73.6 34.5H10.5Q9.4 34.5 8.7 33.9Q8 33.2 8 31.7Q8 31 8.2 30.2Q8.4 29.5 8.6 28.9ZM65.4 32.5V69.6Q64.8 70.2 63.8 70.5Q62.8 70.8 61.4 70.8Q61.2 70.8 60.9 70.8Q60.6 70.7 60.4 70.7Q57.8 68.5 54.9 66.4Q52 64.3 49.1 62.5Q46.2 60.6 43.7 59.2L47.6 54.4Q48.8 55 50.3 56Q51.8 57 53.4 58.1Q55 59.2 56.5 60.2Q57.9 61.3 58.9 62.1Q58.7 60.9 58.6 59.1Q58.5 57.4 58.4 55.6Q58.3 53.9 58.3 52.9V32.5ZM69.8 34.5Q68.6 34.5 67.9 33.9Q67.2 33.2 67.2 31.7Q67.2 31 67.4 30.2Q67.6 29.5 67.8 28.9H75Q77.1 28.9 78.6 29.7Q80.1 30.6 80.8 32.1Q81.4 30.4 82.6 29.7Q83.9 28.9 85.6 28.9H89.5Q90.6 28.9 91.3 29.6Q92 30.3 92 31.8Q92 32.5 91.8 33.2Q91.6 34 91.4 34.5H86.3Q84.8 34.5 84 35.3Q83.1 36 83.1 37.7V70.7Q82.7 70.7 82 70.9Q81.2 71.1 80.3 71.1Q78.4 71.1 77.3 70.4Q76.2 69.7 76.2 67.7V36.8Q76.2 35.7 75.6 35.1Q75 34.5 74.1 34.5Z","s":[[31.5,47.5,31.5,45,31.5,42.5,32.5,40,34,38.5,36,37,38.5,37,41,37,43,38.5,45,40,46.5,42,47,44,47.5,46.5,47,49,46,51.5,45,53.5,43.5,55.5,41.5,57.5,40,59,37.5,60,35,60.5,32.5,61,30,60,27.5,59.5,25.5,59,23.5,57.5,21.5,55.5,19.5,54,18,52,17,49.5,16.5,47.5,15.5,45,15,43.5],[46.5,51.5,47.5,54,49,56,50.5,58,51.5,60,53.5,62,55.5,63,58,64.5,60,65.5,61.5,66],[60.5,35.5,60.5,38,61.5,40.5,61.5,43,61.5,45.5,61.5,48,61.5,50.5,61.5,53,62,55.5,62,58,61.5,60.5,62,63,62,65.5],[10,31.5,12.5,31.5,15,31.5,17.5,31.5,20,31.5,22.5,31.5,25,31.5,27.5,31.5,30,31.5,32.5,31.5,35,31.5,37.5,31.5,40,31.5,42.5,31.5,45,31.5,47.5,31.5,50,31.5,52.5,31.5,55,31,57.5,31,60,30.5,62.5,30.5,65,30.5,66,30.5],[79,33,79,35.5,79.5,38,79.5,40.5,79.5,43,79.5,45.5,79.5,48,79.5,50.5,79.5,53,79.5,55.5,79.5,58,79.5,60.5,79.5,63,79.5,65.5,79.5,68],[75.5,32,78,32.5,80.5,32.5,83,33,85.5,32.5,87.5,32]]},"i":{"o":"M58.4 33.1Q58.8 32.5 59.1 31.7Q59.3 30.9 59.3 30Q59.3 27.8 57.8 26.6Q56.3 25.3 52.5 25.3Q50.6 25.3 49.2 25.4Q47.9 25.5 46.4 25.5Q44.9 25.5 42.4 25.5Q35.5 25.5 31.6 22.5Q27.7 19.5 27.7 14.6Q27.7 11.5 29.2 9.7Q30.7 8 33.1 8Q34.5 8 35.4 8.4Q36.4 8.8 37 9.3Q36.9 9.9 36.9 10.5Q36.8 11.2 36.8 12Q36.8 15.1 38.7 16.6Q40.6 18.2 44.4 18.2Q47.1 18.2 49.4 18.1Q51.8 18 54.6 18Q61.1 18 64.5 20.7Q67.9 23.5 67.9 28.4Q67.9 30.2 67.3 31.7Q66.6 33.3 65.9 34ZM27 40.1Q25.4 40.1 24.5 39.2Q23.6 38.3 23.6 36.4Q23.6 35.4 23.9 34.5Q24.1 33.6 24.4 32.8H73Q74.6 32.8 75.5 33.7Q76.4 34.6 76.4 36.5Q76.4 37.5 76.2 38.4Q75.9 39.4 75.6 40.1ZM30.8 74.5Q30.2 73.2 30.2 71.6Q30.2 70.3 30.7 69Q31.1 67.8 31.8 67.2Q33.9 67.5 36.4 67.7Q38.9 67.9 41.1 67.9Q49.1 67.9 53.5 64.6Q57.8 61.3 57.8 55.9Q57.8 51.5 55.5 49.2Q53.2 46.9 49.8 46.9Q46.6 46.9 44.5 48.9Q42.4 50.9 42.4 54.4Q42.4 55.5 42.6 56.5Q42.9 57.5 43.2 58.2Q42.5 59.2 41.4 59.8Q40.2 60.4 38.6 60.4Q36.4 60.4 34.6 58.6Q32.8 56.9 32.8 53.2Q32.8 49.7 34.5 46.9Q36.2 44.1 39.2 42.4Q42.2 40.6 45.9 40.1H52.9Q56.9 40.6 60.2 42.7Q63.4 44.7 65.3 48.1Q67.3 51.4 67.3 56Q67.3 61.8 64.4 65.6Q61.5 69.5 56.8 71.5Q52.1 73.5 46.5 73.8L41.4 73.7L39.8 70.6L45.6 73.4Q50 75 53.9 76.6Q57.9 78.2 61.1 79.6Q64.4 80.9 66.4 81.9Q68.4 82.7 69.4 83.9Q70.5 85 70.5 86.8Q70.5 88.6 69.5 90Q68.5 91.3 66.9 92Q61.5 89.2 57.2 86.9Q52.9 84.6 48.8 82.6Q44.8 80.7 40.5 78.7Q36.2 76.8 30.8 74.5Z","s":[[39,57.5,38.5,55,38,53,38,50.5,39.5,48,41,46.5,43,45,45.5,44,47.5,43,50,43,52.5,43.5,55,44,57,45.5,59,47.5,60.5,49,61.5,51.5,62,53.5,62,56,62,58.5,61.5,61,60,63.5,58.5,65,56.5,67,54.5,68.5,52,69,50,69.5,47.5,70,45,70,42.5,70,40,70.5,37.5,71,35,72,37,73,39,74.5,41,75.5,43.5,76.5,46,77.5,48,78.5,50.5,79.5,53,80.5,55,81.5,57.5,82.5,59.5,83.5,62,84.5,64,85.5,66.5,86.5],[32,12.5,32.5,15,33.5,17,35,19,37,20.5,39.5,21.5,42,22,44.5,22,47,21.5,49.5,21.5,51.5,21.5,54,21.5,56.5,22,59,22.5,61,24,62.5,26,63.5,28.5,63.5,31],[25,36,27.5,36,30,36,32.5,36,35,36,37.5,36,40,36,42.5,36,45,36,47.5,36.5,50,36.5,52.5,36.5,55,36.5,57.5,36.5,60,36.5,62.5,36.5,65,36.5,67.5,36.5,70,36.5,72.5,36.5,75,36]]},"ii":{"o":"M53.3 69.9Q48.6 73.4 43.8 75.7Q38.9 78 32.8 78Q29.4 78 27.7 76.7Q26 75.3 26 73Q26 71.8 26.4 70.7Q26.8 69.7 27.4 69.2Q28.6 69.4 29.8 69.4Q31.1 69.5 32.3 69.5Q36.3 69.5 39.6 68.2Q42.9 66.9 44.9 64.1Q47 61.2 47 56.4Q47 52.2 45.1 49.9Q43.1 47.7 40.1 47.7Q37.6 47.7 35.6 49.5Q33.7 51.3 33.7 54.9Q33.7 56 33.9 57.1Q34.2 58.2 34.6 59Q33.9 59.9 32.8 60.5Q31.6 61.1 29.9 61.1Q27.6 61.1 25.9 59.2Q24.1 57.4 24.1 53.6Q24.1 49.9 25.9 47Q27.7 44.1 30.8 42.4Q33.9 40.7 38 40.6L42.3 40.5Q46.4 40.8 49.4 42.8Q52.4 44.8 54.2 48Q55.9 51.1 55.9 54.9Q55.9 58.8 53.6 61.8Q51.3 64.8 46.8 66.5L46.3 65.9L49.3 63.8Q52.9 61.1 56.5 58.4Q60.1 55.6 63.6 53.3Q67.1 50.9 70.5 49.3Q72 49.8 73.6 51.3Q75.2 52.9 75.8 54.7Q74.6 57.2 73.4 60.3Q72.3 63.4 71.6 67.7Q70.9 72 70.9 78.5Q70.9 81.3 71.3 84.3Q71.8 87.3 72.5 89.9Q71.7 90.8 70.5 91.4Q69.3 92 67.8 92Q64.6 92 62.8 89.3Q61 86.5 61 80.4Q61 76.1 61.7 72.3Q62.3 68.4 63.4 65.4Q64.4 62.4 65.3 60.8ZM20.8 40.7Q19.2 40.7 18.3 39.8Q17.4 38.9 17.4 36.9Q17.4 35.9 17.6 35Q17.9 34 18.2 33.3H79.2Q80.8 33.3 81.7 34.2Q82.6 35.1 82.6 37.1Q82.6 38 82.4 39Q82.1 39.9 81.8 40.7ZM63.3 33.6Q63.8 32.9 64 32.1Q64.2 31.3 64.2 30.4Q64.2 28.3 62.7 27Q61.1 25.6 57.4 25.6Q55.4 25.6 53 25.7Q50.5 25.7 47.8 25.7Q45.1 25.7 42.5 25.8Q39.8 25.9 37.5 25.9Q30.5 25.9 26.5 22.8Q22.6 19.7 22.6 14.8Q22.6 11.6 24.1 9.8Q25.6 8 28 8Q29.4 8 30.4 8.4Q31.4 8.8 32 9.3Q32 9.9 31.9 10.6Q31.8 11.2 31.8 12.1Q31.8 15.2 33.7 16.8Q35.7 18.4 39.6 18.4Q40.9 18.4 43.6 18.4Q46.3 18.3 49.4 18.3Q52.5 18.2 55.3 18.2Q58.1 18.2 59.5 18.2Q66.1 18.2 69.6 21Q73 23.9 73 28.7Q73 30.6 72.3 32.2Q71.7 33.8 71 34.5Z","s":[[29.5,58,29.5,55.5,29,53,29.5,50.5,30.5,48.5,32,46.5,34.5,45.5,36.5,44.5,39,44,41.5,44,44,44.5,46,45.5,48,47.5,49.5,49,51,51.5,51,54,50.5,56.5,50,59,49,61,47.5,63,47,65.5,45,67.5,43.5,69.5,42,71,39.5,72.5,37,73,35,73.5,32.5,73.5,30,72.5,27.5,72],[55.5,60.5,58,60.5,60.5,59.5,62.5,58.5,65,57.5,67,56.5,68.5,58,68.5,60.5,68,63,67.5,65.5,67,68,66.5,70.5,66.5,73,66,75.5,66,78,66,80.5,66.5,83,67,85.5,67,88],[29,9.5,28,12,27.5,14.5,28,17,29,19,31,20.5,33.5,21,36,21.5,38.5,22,41,22,43.5,22,46,22,48.5,22,51,21.5,53.5,21.5,56,21.5,58.5,22,60.5,22,63,22.5,65.5,23,66.5,25.5,67,28,67.5,30.5,67,32],[18,36.5,20.5,36.5,23,36.5,25.5,36.5,28,36.5,30.5,37,33,37,35.5,37,38,37,40.5,37,43,37,45.5,37,48,37,50.5,37,53,37,55.5,37,58,37,60.5,37,63,37,65.5,37,68,37.5,70.5,37,73,37,75.5,37,78,37,80,37]]}};
  const LETTERS = [
    { id: 'a', ch: 'অ', says: 'o', x: 231, y: 240, word: 'অমিতা', latin: 'omita', en: 'papaya', img: 'papaya.webp' },
    { id: 'aa', ch: 'আ', says: 'aa', x: 274, y: 358, word: 'আম', latin: 'am', en: 'mango', emo: '🥭' },
    { id: 'i', ch: 'ই', says: 'i', x: 285, y: 476, word: 'ইটা', latin: 'ita', en: 'brick', emo: '🧱' },
    { id: 'ii', ch: 'ঈ', says: 'long i', x: 245, y: 594, word: 'ঈগল', latin: 'igol', en: 'eagle', emo: '🦅' },
  ];
  const PLACES = {
    bridge: ['Dhola-Sadiya Bridge', 'Sadiya, Tinsukia', 'This bridge crosses the Lohit, a big river that flows into the Brahmaputra. It is 9.15 km long, so long that walking across it would take about two hours!', 'It is named after Bhupen Hazarika, the great singer who was born right here in Sadiya.'],
    ghar: ['Chang ghar', 'Along the Brahmaputra', 'The Mising people build their houses on tall bamboo stilts, high above the ground. When the river floods, the water flows underneath and the family stays dry.', 'If the flood came very high one year, people build the next house even higher!'],
    gamosa: ['Gamosa', 'Every Assamese home', 'A white handwoven cloth with red borders. People in Assam give one to elders and guests to show respect, and Bihu dancers wear one too.', 'In 2022 the gamosa got a GI tag, a special label that says it truly belongs to Assam.'],
  };
  const EMAIL = root.dataset.join;
  let done = 0, readWord = false, tab = 'river', opener = null, frame = 0;
  const timers = new Set();
  const later = (ms, f) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
  const el = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'html') e.innerHTML = v;
      else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
    }
    e.append(...kids.filter(k => k != null && k !== false));
    return e;
  };

  // One sound at a time, loaded only when asked for.
  let audio = null;
  const hush = () => { if (audio) { audio.onended = null; audio.pause(); audio = null; } };
  const play = (names, then) => {
    hush();
    const [first, ...rest] = [].concat(names);
    const a = audio = new Audio(base + first + '.m4a');
    a.onended = () => { if (audio !== a) return; if (rest.length) play(rest, then); else { audio = null; then && then(); } };
    a.play().catch(() => {});
  };

  /* ---------- the river ---------- */
  const flower = '<g transform="translate(74 16)"><ellipse cx="-8" cy="3" rx="5" ry="11" fill="#F7A6C1" transform="rotate(-48 -8 3)"/><ellipse cx="8" cy="3" rx="5" ry="11" fill="#F7A6C1" transform="rotate(48 8 3)"/><ellipse rx="5.5" ry="13" fill="#F27BA4" cy="-2"/><circle cy="8" r="3.4" fill="#FFC531"/></g>';
  const pad = (l, i) => {
    const state = i < done ? 'done' : i === done ? 'now' : 'later';
    const [face, rim, vein] = state === 'later' ? ['#F4F8FB', '#B9CFE0', '#E1EAF2'] : ['#5FAF6B', '#3E8A4C', '#7DC089'];
    const leaf = 'M48 48 L88 34 A42 42 0 1 0 88 62 Z';
    return el('button', { class: `pad ${state}`, style: `left:${l.x - 48}px;top:${l.y - 48}px`, 'aria-disabled': state === 'later' && 'true',
      'aria-label': `${l.ch}, ${state === 'done' ? 'learnt, play again' : state === 'now' ? 'next letter' : 'locked'}`,
      onclick: e => { if (state === 'later') { say(`Finish ${LETTERS[done].ch} first.`); e.currentTarget.animate?.([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 220); } else openLetter(i, e.currentTarget); },
      html: `<svg viewBox="0 0 96 102" width="96" height="102" aria-hidden="true"><circle cx="48" cy="52" r="46" fill="#CDE8F7" opacity=".7"/><path d="${leaf}" fill="${rim}" transform="translate(0 5)"/><path d="${leaf}" fill="${face}"/><path d="M48 48 20 30M48 48 14 54M48 48 34 80M48 48 50 12M48 48 66 78" stroke="${vein}" stroke-width="2.4" stroke-linecap="round"/>${state === 'now' ? '<circle cx="48" cy="48" r="33" fill="#1E73BE" stroke="#fff" stroke-width="4"/>' : ''}${state === 'done' ? flower : ''}</svg><span class="as" lang="as">${l.ch}</span>` });
  };
  const river = el('div', { class: 'd-river', tabindex: '0', role: 'region', 'aria-label': 'The river. Scroll to see more.' });
  const map = el('div', { class: 'd-map' });
  river.append(map);
  const xihu = el('img', { class: 'd-xihu', src: base + 'xihu.webp', alt: '', width: 94, height: 85 });

  const spot = (key, x, y, w, h) => el('button', { class: 'spot', style: `left:${x}px;top:${y}px;width:${w}px;height:${h}px`, 'aria-label': `About: ${PLACES[key][0]}`, onclick: e => openPlace(key, e.currentTarget) });
  function drawMap() {
    const l = LETTERS[done];
    map.replaceChildren(
      spot('bridge', 295, 78, 90, 62), spot('ghar', 9, 164, 100, 106), spot('gamosa', 281, 1006, 100, 112),
      el('button', { class: 'd-sign', 'aria-label': `Unit 1, Vowels 1. ${done} of 4 letters learnt. About the Dhola-Sadiya Bridge`, onclick: e => openPlace('bridge', e.currentTarget),
        html: `<small>UNIT 1 · VOWELS 1</small><b class="as" lang="as">অ আ ই ঈ</b><span class="d-bar"><i><u style="width:${done * 25}%"></u></i>${done} of 4</span><em>Dhola-Sadiya Bridge · Sadiya <q>i</q></em>` }),
      ...LETTERS.map(pad),
      done === 0 ? el('span', { class: 'd-tap', style: `left:${l.x}px;top:${l.y - 78}px` }, 'Tap to start') : '',
      el('button', { class: `d-chest ${l ? '' : 'open'}`, 'aria-label': l ? 'Review island, locked' : 'Review island: open the chest', 'aria-disabled': l && 'true', onclick: e => (l ? say('The island opens after ঈ.') : openEnd(e.currentTarget)),
        html: '<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M4 9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2H4z" fill="currentColor" opacity=".75"/><path d="M4 12h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="currentColor"/><rect x="10.5" y="11" width="3" height="4.5" rx="1" fill="#fff"/></svg>' }),
      l ? '' : el('span', { class: 'd-tap', style: 'left:172px;top:674px' }, 'Open me!'),
      xihu,
    );
    const at = l || { x: 172, y: 742 };
    xihu.style.transform = `translate(${at.x - 138}px,${at.y - 34}px) scaleX(-1)`;
    lotus.textContent = done;
  }

  /* ---------- the sheet ---------- */
  const sheet = el('div', { class: 'd-sheet', role: 'dialog', 'aria-label': 'Lesson', tabindex: '-1' });
  const veil = el('div', { class: 'd-veil', hidden: true, onclick: e => { if (e.target === veil) close(); } }, sheet);
  const closeBtn = () => el('button', { class: 'd-x', 'aria-label': 'Close', onclick: () => close(), html: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>' });
  const show = (label, ...kids) => {
    cancelAnimationFrame(frame); toast.classList.remove('on');
    sheet.setAttribute('aria-label', label);
    sheet.replaceChildren(closeBtn(), ...kids.filter(Boolean));
    const fresh = veil.hidden;
    veil.hidden = false;
    for (const x of behind) x.inert = true;
    if (fresh) sheet.classList.add('in');
    sheet.focus({ preventScroll: true });
  };
  function close() {
    hush(); cancelAnimationFrame(frame); timers.forEach(clearTimeout); timers.clear();
    veil.hidden = true; sheet.classList.remove('in');
    for (const x of behind) x.inert = false;
    const to = opener && opener.isConnected ? opener : river;
    to.focus({ preventScroll: true });
  }
  const main = (text, go, kind = '') => el('button', { class: `d-btn ${kind}`, onclick: go }, text);
  const face = text => el('p', { class: 'd-says' }, el('span', { class: 'd-face' }, el('img', { src: base + 'xihu.webp', alt: '' })), el('span', { html: text }));
  const SPEAKER = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

  function openPlace(key, from) {
    opener = from;
    const [title, place, text, more] = PLACES[key];
    show(title, el('small', { class: 'd-cap' }, place.toUpperCase()), el('h3', {}, title), el('p', {}, text), el('p', { class: 'd-know', html: `<small>DID YOU KNOW?</small>${more}` }), main('Got it!', close, 'green'));
  }

  function openLetter(i, from) {
    opener = from;
    const l = LETTERS[i];
    show(`The letter ${l.ch}`,
      face(`This is <b class="as" lang="as">${l.ch}</b>. Listen!`),
      el('button', { class: 'd-big as', lang: 'as', 'aria-label': `Hear ${l.ch}`, onclick: () => play(`${l.id}-letter`), html: `${l.ch}<i>${SPEAKER}</i>` }),
      el('button', { class: 'd-word', 'aria-label': `Hear ${l.word}, ${l.en}`, onclick: () => play(`${l.id}-word`),
        html: `<span class="d-pic">${l.img ? `<img src="${base + l.img}" alt="">` : l.emo}</span><span><b class="as" lang="as">${l.word.replace(l.ch, `<em>${l.ch}</em>`)}</b><small>${l.latin} · ${l.en}</small></span><i>${SPEAKER}</i>` }),
      main('Now trace it', () => trace(i)));
    play(`${l.id}-letter`);
  }

  /* ---------- tracing: the app's rules, in the letter's 100 x 100 box ---------- */
  const NEAR = 11, AHEAD = 14;
  const resample = flat => {
    const pts = [];
    for (let k = 0; k < flat.length; k += 2) pts.push([flat[k], flat[k + 1]]);
    const out = [pts[0]];
    for (let k = 1; k < pts.length; k++) {
      const [a, b] = [pts[k - 1], pts[k]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1])));
      for (let j = 1; j <= n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
    return out;
  };
  const d = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  function trace(i) {
    hush();
    const l = LETTERS[i], g = GLYPHS[l.id], strokes = g.s.map(resample);
    let cur = 0, at = 0, down = false, last = null, finished = false;
    const id = 'clip-' + l.id;
    const board = el('div', { class: 'd-board', html: `<svg viewBox="0 0 100 100" role="img" aria-label="Trace ${l.ch} with your finger or mouse"><defs><clipPath id="${id}"><path d="${g.o}"/></clipPath></defs><path d="${g.o}" fill="#E3ECF3"/><g clip-path="url(#${id})" fill="none" stroke="#1E73BE" stroke-width="17" stroke-linecap="round" stroke-linejoin="round">${strokes.map(() => '<path/>').join('')}</g><path class="guide" fill="none" stroke="#7FA9CC" stroke-width="1.6" stroke-dasharray="1 4" stroke-linecap="round"/><circle class="dot" r="6" fill="#FFC531" stroke="#fff" stroke-width="2"/></svg>` });
    const svg = board.firstChild, ink = [...svg.querySelectorAll('g path')], guide = svg.querySelector('.guide'), dot = svg.querySelector('.dot');
    const hint = el('p', { class: 'd-hint', 'aria-live': 'polite' }, 'Start at the yellow dot and follow the line.');
    const next = main('Show me', () => demo(), 'soft');
    const paint = () => {
      strokes.forEach((s, k) => { const n = k < cur ? s.length : k === cur ? at + 1 : 0; ink[k].setAttribute('d', n > 1 ? d(s.slice(0, n)) : ''); });
      const s = strokes[cur];
      guide.setAttribute('d', s ? d(s.slice(at)) : '');
      dot.style.display = s ? '' : 'none';
      if (s) { dot.setAttribute('cx', s[at][0]); dot.setAttribute('cy', s[at][1]); }
    };
    const step = () => {
      const s = strokes[cur], end = s && s[s.length - 1];
      if (s && at > s.length - 16 && Math.hypot(s[at][0] - end[0], s[at][1] - end[1]) < 6) { cur++; at = 0; hint.textContent = cur < strokes.length ? 'Lovely! Next line.' : ''; }
      paint();
      if (cur >= strokes.length && !finished) { finished = true; later(450, () => finish(i)); }
    };
    const move = e => {
      if (!down || finished || !strokes[cur]) return;
      const r = svg.getBoundingClientRect(), s = strokes[cur];
      for (const ev of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
        const x = (ev.clientX - r.left) / r.width * 100, y = (ev.clientY - r.top) / r.height * 100;
        // A quick finger leaves gaps between events: walk the line between them.
        const from = last || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - from[0], y - from[1]) / 3));
        for (let j = 1; j <= n; j++) {
          const px = from[0] + (x - from[0]) * j / n, py = from[1] + (y - from[1]) * j / n;
          let best = -1, near = NEAR;
          for (let k = at; k < Math.min(s.length, at + AHEAD); k++) { const q = Math.hypot(s[k][0] - px, s[k][1] - py); if (q < near) { near = q; best = k; } }
          if (best > at) at = best;
        }
        last = [x, y];
      }
      const before = cur;
      step();
      if (cur !== before) down = false;
    };
    board.addEventListener('pointerdown', e => { cancelAnimationFrame(frame); down = true; last = null; board.setPointerCapture?.(e.pointerId); move(e); });
    board.addEventListener('pointermove', move);
    board.addEventListener('pointerup', e => { move(e); down = false; });
    board.addEventListener('pointercancel', () => { down = false; });
    // "Show me" writes the letter; it also finishes it, so nobody needs a pointer to go on.
    const demo = () => {
      next.disabled = true; hint.textContent = 'Watch…';
      if (calm) { cur = strokes.length; step(); return; }
      let was = 0;
      const tick = t => { if (t - was > 13) { was = t; at += 2; if (at >= strokes[cur].length) at = strokes[cur].length - 1; step(); } if (!finished) frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    };
    paint();
    show(`Trace ${l.ch}`, face(`Your turn. Write <b class="as" lang="as">${l.ch}</b>!`), board, hint, next);
  }

  const confetti = () => {
    if (calm) return '';
    const c = el('div', { class: 'd-conf', 'aria-hidden': 'true' });
    for (let k = 0; k < 22; k++) c.append(el('i', { style: `left:${4 + k * 4.3}%;background:${['#FFC531', '#F48FB1', '#1E73BE', '#5FAF6B'][k % 4]};animation-delay:${(k * 211) % 620}ms;--r:${(k % 5 - 2) * 90}deg` }));
    return c;
  };
  function finish(i) {
    const fresh = i === done;
    if (fresh) done++;
    drawMap();
    const l = LETTERS[i], first = l.id === 'i' && !readWord;
    show('Well done', confetti(), el('div', { class: 'd-big as done', lang: 'as' }, l.ch), el('h3', { class: 'mid', lang: 'as' }, 'বহুত ভাল!'), el('p', { class: 'mid' }, `You wrote ${l.ch}. Its lotus is blooming.`),
      main(first ? 'Now read a real word!' : 'Swim on', () => (first ? read() : swim()), 'green'));
    play('praise-1');
  }
  function swim() {
    opener = map.querySelector('.pad.now') || map.querySelector('.d-chest');
    close();
    const y = (LETTERS[done] || { y: 742 }).y;
    river.scrollTo({ top: Math.max(0, y - 300), behavior: calm ? 'auto' : 'smooth' });
  }

  function read() {
    const hint = face('You know both letters! What do they say?');
    const picks = [['👩', 'mother', 1], ['🧱', 'brick', 0], ['🥭', 'mango', 0]].map(([e, name, ok]) => el('button', { class: 'd-pick', 'aria-label': `Picture: ${name}`, onclick: ev => {
      if (!ok) { ev.currentTarget.disabled = true; hint.lastChild.textContent = 'Not that one. Tap each letter and listen.'; return; }
      readWord = true;
      show('You read it', confetti(), el('div', { class: 'd-emo' }, '👩'), el('div', { class: 'd-read ok as', lang: 'as' }, 'আই'), el('h3', { class: 'mid' }, 'You read a real word!'), el('p', { class: 'mid' }, 'ai · mother'), main('Swim on', swim, 'green'));
      play(['aa-letter', 'i-letter']);
    } }, e));
    show('Read a word', hint, el('div', { class: 'd-read as', lang: 'as' }, el('button', { 'aria-label': 'Hear আ', onclick: () => play('aa-letter') }, 'আ'), el('button', { 'aria-label': 'Hear ই', onclick: () => play('i-letter') }, 'ই')), el('div', { class: 'd-picks' }, ...picks));
  }
  function openEnd(from) {
    opener = from;
    show('Unit 1 done', confetti(), el('div', { class: 'd-emo' }, '🪷'), el('h3', { class: 'mid' }, 'Four letters and a word!'), el('p', { class: 'mid' }, 'That was unit 1, the short way. The app has the games, the reviews and the rest of the river.'),
      el('a', { class: 'd-btn', href: EMAIL }, 'Join the beta'), main('Play again', () => { done = 0; readWord = false; drawMap(); close(); river.scrollTo({ top: 0 }); }, 'soft'));
  }

  /* ---------- frame, tabs, size ---------- */
  const toast = el('div', { class: 'd-toast', role: 'status' });
  let toastT;
  const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 1600); };
  const lotus = el('b', {}, '0');
  const head = el('div', { class: 'd-head' }, el('span', { class: 'd-you' }, el('img', { src: base + 'xihu.webp', alt: '' })), el('b', {}, 'Try it'), el('span', { class: 'd-count', html: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4c4 5 4 11 0 16-4-5-4-11 0-16z" fill="#F27BA4"/><path d="M4 11c4 0 7 3 8 9-5 0-8-3-8-9zM20 11c-4 0-7 3-8 9 5 0 8-3 8-9z" fill="#F7A6C1"/></svg>' }, lotus));
  head.lastChild.append(' of 4');
  const pics = { stories: el('img', { class: 'd-pic-tab', src: root.dataset.stories, alt: 'Aita’s stories, by lamplight', hidden: true }), facts: el('img', { class: 'd-pic-tab', src: root.dataset.facts, alt: 'An Assam fact card', hidden: true }) };
  const tabs = el('div', { class: 'd-tabs' });
  const TABS = [['river', 'River', '<path d="M3 8c3-2 6 2 9 0s6-2 9 0M3 13c3-2 6 2 9 0s6-2 9 0M3 18c3-2 6 2 9 0s6-2 9 0"/>'], ['stories', 'Aita’s stories', '<path d="M12 3c2 3 2 5 0 6-2-1-2-3 0-6zM4 13h16l-3 6H7z"/>'], ['facts', 'Assam facts', '<circle cx="12" cy="10" r="6"/><path d="M9.5 19h5M10.5 22h3"/>']];
  const drawTabs = () => {
    tabs.className = `d-tabs ${tab === 'stories' ? 'night' : ''}`;
    tabs.replaceChildren(...TABS.map(([id, name, path]) => el('button', { 'aria-pressed': String(tab === id), onclick: () => { tab = id; drawTabs(); tabs.querySelector('[aria-pressed=true]').focus({ preventScroll: true }); }, html: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>${name}` })));
    head.hidden = river.hidden = tab !== 'river';
    for (const k in pics) pics[k].hidden = tab !== k;
  };
  const screen = el('div', { class: 'd-screen' }, head, river, pics.stories, pics.facts, tabs, veil, toast);
  const behind = [head, river, tabs];
  screen.addEventListener('keydown', e => { if (e.key === 'Escape' && !veil.hidden) close(); });
  drawMap(); drawTabs();
  root.replaceChildren(screen);
  root.classList.add('on');
  const fit = () => { screen.style.transform = `scale(${root.clientWidth / 390})`; };
  new ResizeObserver(fit).observe(root); fit();
  document.getElementById('demo-note')?.removeAttribute('hidden');
})();
