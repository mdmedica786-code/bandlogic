import { useEffect, useRef, useState } from 'react';
import { speechLevel } from './examSpeech';

/**
 * The exam room as the candidate sees it: Frau Weber and Herr Brandt behind
 * the table, the partner on the right, a clock on the wall. Purely visual;
 * what happens is announced in text by ExamRoom.
 */
const CSS = `
.gx-blink{transform:scaleY(0);animation:gx-blink 5.2s infinite;transform-box:fill-box;transform-origin:center top}
.gx-breathe{animation:gx-breathe 4.4s ease-in-out infinite}
.gx-mouth{transform-box:fill-box;transform-origin:center;transform:scaleY(0)}
.gx-talk .gx-head{animation:gx-nod 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}
.gx-listen .gx-head{animation:gx-listen 6.5s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}
.gx-write{animation:gx-write 1.5s ease-in-out infinite}
.gx-iris,.gx-turn{transition:transform .5s ease}
@keyframes gx-blink{0%,95.5%,100%{transform:scaleY(0)}97.5%{transform:scaleY(1)}}
@keyframes gx-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(1.6px)}}
@keyframes gx-nod{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-1.4deg) translateY(1px)}65%{transform:rotate(1.2deg) translateY(2px)}}
@keyframes gx-listen{0%,70%,100%{transform:translateY(0)}78%{transform:translateY(3px)}86%{transform:translateY(0)}92%{transform:translateY(2.5px)}}
@keyframes gx-write{0%{transform:translate(0,0)}25%{transform:translate(9px,-2px)}50%{transform:translate(17px,1px)}75%{transform:translate(26px,-2px)}100%{transform:translate(0,0)}}
@media (prefers-reduced-motion:reduce){.gx-blink,.gx-breathe,.gx-write,.gx-talk .gx-head,.gx-listen .gx-head{animation:none}}
`;

function WallClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const m = now.getMinutes() + now.getSeconds() / 60;
  const hand = (angle, length, width, color) => (
    <line x1="0" y1={length * 0.18} x2="0" y2={-length} stroke={color} strokeWidth={width} strokeLinecap="round" transform={`rotate(${angle})`} />
  );
  return (
    <g transform="translate(505 92)">
      <circle r="47" cx="3" cy="6" fill="#000" opacity=".13" />
      <circle r="46" fill="#3a3f46" />
      <circle r="41" fill="#fdfdfb" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} y1="-37" y2={i % 3 ? -33 : -29} stroke="#24272b" strokeWidth={i % 3 ? 1.6 : 3} transform={`rotate(${i * 30})`} />
      ))}
      {hand((now.getHours() % 12) * 30 + m / 2, 21, 4, '#24272b')}
      {hand(m * 6, 31, 3, '#24272b')}
      {hand(now.getSeconds() * 6, 33, 1.2, '#c0392b')}
      <circle r="2.8" fill="#c0392b" />
    </g>
  );
}

const HAIR = {
  // Frau Weber: greying bob
  bob: {
    back: 'M-56 34 C-70 -30 -52 -78 0 -80 C52 -78 70 -30 56 34 C54 52 40 54 36 44 L-36 44 C-40 54 -54 52 -56 34Z',
    front: 'M-49 6 C-52 -44 -28 -64 2 -64 C34 -64 52 -42 49 6 C44 -14 36 -28 22 -36 C2 -26 -26 -26 -38 -18 C-44 -12 -47 -4 -49 6Z',
  },
  // Herr Brandt: short, receding
  short: {
    back: 'M-48 -6 C-54 -52 -30 -70 2 -70 C34 -70 54 -50 48 -6Z',
    front: 'M-48 2 C-52 -34 -40 -58 -6 -62 C28 -66 52 -42 48 2 C44 -10 43 -22 38 -30 C20 -42 -14 -44 -36 -32 C-42 -22 -44 -10 -48 2Z',
  },
  // Florian: dark, full
  full: {
    back: 'M-50 0 C-60 -58 -32 -78 2 -78 C38 -78 58 -54 50 0Z',
    front: 'M-49 4 C-56 -38 -40 -70 0 -72 C40 -72 56 -40 49 4 C46 -10 44 -20 38 -28 C22 -22 -6 -26 -20 -38 C-26 -26 -40 -22 -44 -12Z',
  },
  // Sarah: long, brown
  long: {
    back: 'M-54 118 C-74 40 -72 -40 -44 -66 C-20 -86 26 -86 48 -64 C74 -38 74 40 56 118 C46 132 30 126 30 110 L-30 110 C-30 126 -46 132 -54 118Z',
    front: 'M-49 14 C-56 -38 -36 -68 4 -70 C40 -70 56 -38 49 14 C46 -10 36 -30 10 -46 C-4 -26 -36 -20 -49 14Z',
  },
};

/** Half figure; origin = middle of the face. look: -1 left … 1 right. */
function Person({ id, transform, skin, shade, hair, hairDark, style, top, topDark, shirt, collar, glasses, beard, lips = '#b5665f', talking, listening, look = 0 }) {
  const h = HAIR[style];
  return (
    <g transform={transform} className={talking ? 'gx-talk' : listening ? 'gx-listen' : ''}>
      <defs>
        <radialGradient id={`${id}-face`} cx="40%" cy="38%" r="75%">
          <stop offset="0" stopColor={skin} />
          <stop offset=".65" stopColor={skin} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
        <linearGradient id={`${id}-top`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={topDark} />
        </linearGradient>
        <linearGradient id={`${id}-hair`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={hair} />
          <stop offset="1" stopColor={hairDark} />
        </linearGradient>
      </defs>
      <g className="gx-breathe">
        {style === 'long' && <path d={h.back} fill={`url(#${id}-hair)`} />}
        {/* torso */}
        <path d="M-24 78 C-60 92 -108 100 -122 138 C-138 186 -142 250 -142 320 L142 320 C142 250 138 186 122 138 C108 100 60 92 24 78Z" fill={`url(#${id}-top)`} />
        <path d="M-96 170 C-92 220 -94 270 -98 320 M96 170 C92 220 94 270 98 320" stroke={topDark} strokeWidth="3" fill="none" opacity=".6" />
        <path d="M-26 82 L0 142 L26 82Z" fill={shirt} />
        {/* neck, with the shadow of the chin */}
        <path d="M-21 36 L-23 84 C-14 104 14 104 23 84 L21 36Z" fill={shade} />
        <path d="M-22 46 C-12 74 12 74 22 46 L21 40 L-21 40Z" fill="#5b2f1c" opacity=".22" />
        {collar === 'blazer' && (
          <g fill={topDark}>
            <path d="M-26 78 L-46 92 L-34 118 L-42 124 L0 190 L-2 140Z" />
            <path d="M26 78 L46 92 L34 118 L42 124 L0 190 L2 140Z" />
          </g>
        )}
        {collar === 'shirt' && (
          <g fill={shirt} stroke="#00000022">
            <path d="M-23 76 L-34 92 L-14 116 L0 98Z" />
            <path d="M23 76 L34 92 L14 116 L0 98Z" />
          </g>
        )}
        {collar === 'round' && <path d="M-30 80 C-22 116 22 116 30 80 C20 106 -20 106 -30 80Z" fill={topDark} />}
        <g className="gx-turn" style={{ transform: `translateX(${look * 4}px)` }}>
          <g className="gx-head">
            {style !== 'long' && <path d={h.back} fill={`url(#${id}-hair)`} />}
            <ellipse cx="-47" cy="4" rx="7" ry="13" fill={shade} />
            <ellipse cx="47" cy="4" rx="7" ry="13" fill={shade} />
            <path d="M-46 -14 C-48 -54 -28 -64 0 -64 C28 -64 48 -54 46 -14 C46 22 34 46 16 57 C6 62 -6 62 -16 57 C-34 46 -46 22 -46 -14Z" fill={`url(#${id}-face)`} />
            {beard && <path d="M-45 4 C-44 34 -30 52 -15 58 C-5 62 5 62 15 58 C30 52 44 34 45 4 C40 22 30 28 20 25 C10 20 -10 20 -20 25 C-30 28 -40 22 -45 4Z" fill={hairDark} opacity=".42" />}
            {/* cheeks and eye sockets */}
            <ellipse cx="-27" cy="18" rx="10" ry="6" fill="#d9695a" opacity=".07" />
            <ellipse cx="27" cy="18" rx="10" ry="6" fill="#d9695a" opacity=".07" />
            {[-18, 18].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="-6" rx="13" ry="9" fill={shade} opacity=".35" />
                <path d={`M${x - 10} -4 C${x - 6} -11 ${x + 6} -11 ${x + 10} -4 C${x + 5} 1 ${x - 5} 1 ${x - 10} -4Z`} fill="#fbfaf7" />
                <g className="gx-iris" style={{ transform: `translateX(${look * 3.4}px)` }}>
                  <circle cx={x} cy="-5" r="4.6" fill={glasses ? '#53708a' : '#4d3626'} />
                  <circle cx={x} cy="-5" r="2.2" fill="#15110e" />
                  <circle cx={x + 1.5} cy="-6.6" r="1" fill="#fff" />
                </g>
                <path d={`M${x - 11} -4 C${x - 6} -12 ${x + 6} -12 ${x + 11} -4 C${x + 6} 1.5 ${x - 6} 1.5 ${x - 11} -4Z`} fill={skin} className="gx-blink" />
                <path d={`M${x - 10.5} -4 C${x - 6} -12 ${x + 6} -12 ${x + 10.5} -4`} stroke="#3b2a22" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                <path d={`M${x - 12} -17 C${x - 5} -22.5 ${x + 5} -22.5 ${x + 12} -17.5`} stroke={hairDark} strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
            ))}
            <path d="M-2 -4 C-3 8 -8 15 -7 19 C-4 23 5 23 7 19" stroke={shade} strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path className="gx-lips" d="M-15 34 C-8 33.5 -3 34.4 0 35.2 C3 34.4 8 33.5 15 34 C9 42 -9 42 -15 34Z" fill={lips} />
            <g className="gx-mouth">
              <ellipse cx="0" cy="37" rx="12.5" ry="8.5" fill={lips} />
              <ellipse cx="0" cy="37" rx="9.6" ry="5.8" fill="#4a1d1c" />
              <path d="M-7.5 33.8 C-3 32 3 32 7.5 33.8 L6.5 35.6 L-6.5 35.6Z" fill="#f7f3ec" />
            </g>
            <path d={h.front} fill={`url(#${id}-hair)`} />
            <path d="M-30 -52 C-14 -62 10 -63 28 -53" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".1" />
            {glasses && (
              <g fill="#ffffff18" stroke="#2f3338" strokeWidth="2.2">
                <rect x="-32" y="-15" width="27" height="20" rx="7" />
                <rect x="5" y="-15" width="27" height="20" rx="7" />
                <path d="M-5 -7 C-2 -9 2 -9 5 -7 M-32 -8 L-46 -4 M32 -8 L46 -4" fill="none" />
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

const PARTNER_LOOK = {
  Florian: { style: 'full', hair: '#3b2a20', hairDark: '#241811', skin: '#e9bd98', shade: '#c79671', top: '#5d7a63', topDark: '#43594a', shirt: '#e9ecea', collar: 'shirt', beard: true },
  Sarah: { style: 'long', hair: '#7a4a2b', hairDark: '#4f2d19', skin: '#f3cfb3', shade: '#d6a482', top: '#a8434f', topDark: '#7e2f3a', shirt: '#f3cfb3', collar: 'round', lips: '#b8505a' },
};

function NamePlate({ x, y, name, role, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-62 40 L62 40 L70 46 L-54 46Z" fill="#000" opacity=".16" />
      <path d="M-58 0 L58 0 L64 40 L-64 40Z" fill="#fdfdfa" stroke="#d9d6cc" />
      <text textAnchor="middle" y="19" fontSize="16" fontWeight="700" fill="#22262b" fontFamily="Arial, sans-serif">
        {name}
      </text>
      <text textAnchor="middle" y="33" fontSize="10.5" fill="#666" fontFamily="Arial, sans-serif">
        {role}
      </text>
    </g>
  );
}

const Glass = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="4" cy="44" rx="17" ry="4" fill="#000" opacity=".12" />
    <path d="M-14 0 L14 0 L11 43 C6 46 -6 46 -11 43Z" fill="#dfeaf0" opacity=".55" stroke="#b9cbd4" />
    <path d="M-12.8 15 L12.8 15 L11 43 C6 46 -6 46 -11 43Z" fill="#a9cbdb" opacity=".55" />
    <ellipse cx="0" cy="15" rx="12.6" ry="2.6" fill="#cfe4ee" />
  </g>
);

const Paper = ({ transform, lines = 6 }) => (
  <g transform={transform}>
    <path d="M0 0 L96 0 L112 40 L-10 40Z" fill="#000" opacity=".1" transform="translate(4 4)" />
    <path d="M0 0 L96 0 L112 40 L-10 40Z" fill="#fff" stroke="#dcd8cc" />
    {Array.from({ length: lines }, (_, i) => (
      <line key={i} x1={6 - i * 1.4} x2={70 + ((i * 17) % 22)} y1={7 + i * 5.4} y2={7 + i * 5.4} stroke="#a7adb5" strokeWidth="1.3" />
    ))}
  </g>
);

/** speaking: 'examiner' | 'examiner2' | 'partner' | 'candidate' | null */
export default function ExamRoomScene({ level, partnerName, speaking }) {
  const listening = (who) => Boolean(speaking) && speaking !== who;
  // Everybody looks at the person who is speaking; the candidate sits in front, so 0 = "at you".
  const lookOf = (who) => {
    const target = { examiner: 400, examiner2: 620, partner: 860 };
    if (!target[speaking] || speaking === who) return 0;
    return Math.sign(target[speaking] - target[who]);
  };
  const taking = speaking === 'candidate' || speaking === 'partner';
  const partner = PARTNER_LOOK[partnerName] || PARTNER_LOOK.Florian;

  // The lips follow the voice that is playing.
  const svgRef = useRef(null);
  useEffect(() => {
    const person = svgRef.current?.querySelector('.gx-talk');
    if (!person) return undefined;
    const mouth = person.querySelector('.gx-mouth');
    const lips = person.querySelector('.gx-lips');
    const show = (open) => {
      mouth.style.transform = `scaleY(${open})`;
      lips.style.opacity = open > 0.12 ? 0 : 1;
    };
    let shown = 0;
    const id = setInterval(() => {
      const level = speechLevel() ?? 0.4 + 0.4 * Math.sin(Date.now() / 90);
      shown += (level - shown) * 0.6;
      show(shown);
    }, 50);
    return () => {
      clearInterval(id);
      show(0);
    };
  }, [speaking]);

  return (
    <svg ref={svgRef} viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <style>{CSS}</style>
      <defs>
        <linearGradient id="gx-wall" x1="0" x2="1" y1="0" y2=".5">
          <stop offset="0" stopColor="#f4f0e6" />
          <stop offset=".55" stopColor="#e6e1d5" />
          <stop offset="1" stopColor="#cfc9bb" />
        </linearGradient>
        <linearGradient id="gx-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c4dff2" />
          <stop offset="1" stopColor="#eef6f9" />
        </linearGradient>
        <linearGradient id="gx-table" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d9b88c" />
          <stop offset="1" stopColor="#b98f5f" />
        </linearGradient>
        <linearGradient id="gx-light" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="640" fill="url(#gx-wall)" />
      {/* window */}
      <g>
        <rect x="36" y="40" width="222" height="300" fill="#fff" stroke="#c9c4b6" strokeWidth="3" />
        <rect x="48" y="52" width="94" height="276" fill="url(#gx-sky)" />
        <rect x="152" y="52" width="94" height="276" fill="url(#gx-sky)" />
        <path d="M48 262 C70 232 94 240 112 220 C124 236 136 240 142 236 L142 328 L48 328Z M152 240 C176 214 206 226 246 206 L246 328 L152 328Z" fill="#8fb08c" opacity=".75" />
        <path d="M48 286 L78 286 L78 262 L110 262 L110 300 L142 300 L142 328 L48 328Z M176 328 L176 268 L214 252 L246 268 L246 328Z" fill="#b8a998" opacity=".85" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x="44" y={48 + i * 9} width="206" height="5" fill="#f3f1ea" stroke="#dad6ca" strokeWidth=".6" />
        ))}
        <rect x="28" y="340" width="238" height="12" fill="#f8f6f0" stroke="#cdc8ba" />
        <path d="M250 60 L640 640 L120 640 L48 340Z" fill="url(#gx-light)" opacity=".35" />
      </g>
      <WallClock />
      {/* notice and whiteboard */}
      <g transform="translate(300 118)">
        <rect x="3" y="4" width="118" height="84" fill="#000" opacity=".1" />
        <rect width="118" height="84" fill="#fff" stroke="#d5d1c4" />
        <rect width="118" height="22" fill="#2f6f4f" />
        <text x="59" y="15.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">Prüfung</text>
        <text x="59" y="45" textAnchor="middle" fontSize="15" fontWeight="700" fill="#22262b" fontFamily="Arial, sans-serif">Bitte Ruhe!</text>
        <text x="59" y="65" textAnchor="middle" fontSize="10" fill="#555" fontFamily="Arial, sans-serif">Handys ausschalten</text>
      </g>
      <g transform="translate(690 36)">
        <rect x="5" y="7" width="400" height="216" fill="#000" opacity=".1" />
        <rect width="400" height="216" rx="3" fill="#fcfdfd" stroke="#aeb4b8" strokeWidth="6" />
        <g fontFamily="'Segoe Print','Bradley Hand','Comic Sans MS',cursive" fill="#28406b">
          <text x="36" y="52" fontSize="25">Mündliche Prüfung {level}</text>
          <text x="36" y="86" fontSize="18">Raum 2 · Sprechen</text>
        </g>
        <path d="M36 62 C130 58 220 66 322 60" stroke="#b5423c" strokeWidth="2.5" fill="none" />
        <rect x="140" y="216" width="120" height="7" fill="#9aa1a6" />
      </g>
      <rect y="396" width="1200" height="10" fill="#bdb6a5" opacity=".7" />

      <Person
        id="gx-weber" transform="translate(400 268) scale(.96)" style="bob" hair="#a08d7c" hairDark="#75655a" skin="#f0cbb0" shade="#d3a184"
        top="#33506f" topDark="#233a53" shirt="#f3f1ec" collar="blazer" glasses
        talking={speaking === 'examiner'} listening={listening('examiner')} look={lookOf('examiner')}
      />
      <Person
        id="gx-brandt" transform="translate(620 262)" style="short" hair="#8b8f93" hairDark="#5d6165" skin="#eebf9f" shade="#cc9474"
        top="#6b6257" topDark="#4c453c" shirt="#cfdeea" collar="shirt" lips="#ab6b5e"
        talking={speaking === 'examiner2'} listening={listening('examiner2')} look={lookOf('examiner2')}
      />

      {/* table */}
      <path d="M150 452 L1010 452 L1200 640 L0 640Z" fill="url(#gx-table)" />
      <path d="M150 452 L1010 452 L1016 459 L143 459Z" fill="#ecd2ab" />
      <g stroke="#a97f50" strokeOpacity=".25" strokeWidth="1.4" fill="none">
        <path d="M118 484 C400 478 760 492 1040 482 M80 522 C420 530 700 514 1080 526 M40 566 C380 560 800 576 1124 562 M12 606 C420 616 800 598 1160 612" />
      </g>
      <Paper transform="translate(352 472)" />
      <Paper transform="translate(588 470)" lines={5} />
      <NamePlate x={296} y={466} name="Fr. Weber" role="Prüferin" />
      <NamePlate x={520} y={466} name="Hr. Brandt" role="Prüfer" />
      <Glass x={722} y={436} />

      {/* Herr Brandt's writing hand */}
      <g transform="translate(618 470)">
        <g className={taking ? 'gx-write' : ''}>
          <path d="M66 -34 C58 -22 44 -8 28 4 C24 10 32 18 40 14 C62 6 84 -10 96 -30Z" fill="#6b6257" />
          <path d="M40 -4 C30 0 18 4 14 10 C12 17 22 20 32 17 C42 14 48 8 50 2Z" fill="#eebf9f" stroke="#cc9474" />
          <path d="M8 18 L30 -12 L33 -10 L11 19Z" fill="#1f3a68" />
        </g>
      </g>

      {/* partner, closer to the candidate */}
      <ellipse cx="872" cy="640" rx="210" ry="40" fill="#000" opacity=".12" />
      <Person
        id="gx-partner" transform="translate(860 330) scale(1.2)" {...partner}
        talking={speaking === 'partner'} listening={listening('partner')} look={speaking === 'candidate' ? -0.4 : lookOf('partner') || (speaking === 'partner' ? -0.4 : 0)}
      />
    </svg>
  );
}
