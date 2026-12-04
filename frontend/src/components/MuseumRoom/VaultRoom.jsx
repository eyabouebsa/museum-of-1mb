import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { artifacts } from '../../data/artifacts';
import RoomBackdrop from './RoomBackdrop';
import styles from './VaultRoom.module.css';

const QUOTE = 'Le futur ne sera pas plus lourd. Il sera plus intelligent.';

/* ---------- Décor généré une seule fois (pseudo-aléatoire stable) ---------- */
function rng(seed) {
    let s = seed;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function buildScene() {
    const r = rng(46);
    const streams = Array.from({ length: 7 }, (_, i) => ({ left: 8 + i * 13 + r() * 5, d: 4 + r() * 5 }));
    const dust = Array.from({ length: 26 }, () => ({
        left: r() * 100, bottom: r() * 40, size: 1 + r() * 2.5, d: 7 + r() * 8, dl: -r() * 12,
    }));
    const cells = [];
    for (let y = -15; y <= 15; y++) {
        for (let x = -15; x <= 15; x++) {
            const px = x * 11, py = y * 11, dist = Math.hypot(px, py);
            if (dist > 135 || dist < 52) continue;
            cells.push({
                x: 200 + px - 3, y: 200 + py - 3,
                fill: r() > 0.9 ? '#5dffb2' : '#5ef2ff',
                op: +(0.12 + r() * 0.4).toFixed(2),
                t: 2 + r() * 4, s: -r() * 6,
            });
        }
    }
    return { streams, dust, cells };
}

/* ---------- Données : tolère plusieurs noms de champs ---------- */
const pick = (a, ...keys) => {
    for (const k of keys) if (a && a[k] != null && a[k] !== '') return a[k];
    return '';
};

const normalize = (a) => ({
    id: a.id,
    name: pick(a, 'name', 'title', 'nom'),
    size: pick(a, 'size', 'weight', 'poids', 'sizeLabel'),
    desc: pick(a, 'description', 'desc', 'text'),
    problem: pick(a, 'problem', 'probleme', 'problème'),
    solution: pick(a, 'solution'),
});

function toKo(label) {
    const m = String(label).replace(',', '.').match(/([\d.]+)\s*(mo|ko|o)\b/i);
    if (!m) return null;
    const v = parseFloat(m[1]);
    const u = m[2].toLowerCase();
    return u === 'mo' ? v * 1024 : u === 'ko' ? v : v / 1024;
}

const fr = (n) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 });

/* ---------- Objets 3D réalistes (SVG léger) ---------- */
const CROWN = [
    ['60,52 36,76 68,76', '#e2fffc', '#7ae8e0'],
    ['60,52 100,52 68,76', '#a5f6f0', '#3fc9c4'],
    ['100,52 68,76 100,76', '#f0fffe', '#8cefe8'],
    ['100,52 100,76 132,76', '#7fe9ee', '#27aabf'],
    ['140,52 100,52 132,76', '#cdfcff', '#55d6e6'],
    ['140,52 132,76 164,76', '#6fd9e8', '#1b8aa6'],
];
const PAVILION = [
    ['36,80 68,80 100,172', '#3fd2b8', '#0b5f5c'],
    ['68,80 100,80 100,172', '#66e8d2', '#12797a'],
    ['100,80 132,80 100,172', '#2fb0c8', '#0a4560'],
    ['132,80 164,80 100,172', '#177fa0', '#052f45'],
];

function Plinth({ id, tone }) {
    return (
        <g>
            <defs>
                <linearGradient id={`${id}pb`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#03090d" /><stop offset=".3" stopColor="#1b3a40" /><stop offset=".5" stopColor="#2a565c" /><stop offset=".75" stopColor="#10262b" /><stop offset="1" stopColor="#02070a" />
                </linearGradient>
                <radialGradient id={`${id}pt`} cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#1d4348" /><stop offset="1" stopColor="#061418" /></radialGradient>
                <radialGradient id={`${id}pl`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={tone} stopOpacity=".75" /><stop offset="1" stopColor={tone} stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse cx="100" cy="207" rx="80" ry="7" fill="#000" opacity=".5" />
            <path d="M34 166V196A66 12 0 0 0 166 196V166Z" fill={`url(#${id}pb)`} />
            <path d="M34 186A66 12 0 0 0 166 186" fill="none" stroke={tone} strokeOpacity=".35" />
            <ellipse cx="100" cy="166" rx="66" ry="12" fill={`url(#${id}pt)`} stroke={tone} strokeOpacity=".7" />
            <ellipse cx="100" cy="166" rx="54" ry="9" fill="none" stroke="#fff" strokeOpacity=".08" />
            <ellipse cx="100" cy="166" rx="40" ry="7" fill={`url(#${id}pl)`} />
        </g>
    );
}

function Crystal() {
    const id = useId().replace(/:/g, '');
    const facets = [...CROWN, ...PAVILION];
    return (
        <svg className={styles.obj} viewBox="0 0 200 216" aria-hidden="true">
            <defs>
                {facets.map((f, i) => (
                    <linearGradient key={i} id={`${id}f${i}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor={f[1]} /><stop offset="1" stopColor={f[2]} />
                    </linearGradient>
                ))}
                <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#9ff3f0" /></linearGradient>
                <radialGradient id={`${id}h`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5ef2ff" stopOpacity=".55" /><stop offset="1" stopColor="#5ef2ff" stopOpacity="0" /></radialGradient>
                <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
                <clipPath id={`${id}c`}><polygon points="74,34 126,34 164,76 164,80 100,172 36,80 36,76" /></clipPath>
            </defs>

            <Plinth id={id} tone="#5ef2ff" />
            <ellipse cx="100" cy="166" rx="24" ry="4" fill="#000" opacity=".4" />

            <g className={styles.float}>
                <g transform="translate(100 146) scale(.72) translate(-100 -172)">
                    <circle cx="100" cy="100" r="92" fill={`url(#${id}h)`} />
                    <polygon points="74,34 126,34 140,52 60,52" fill={`url(#${id}t)`} />
                    {CROWN.map((f, i) => <polygon key={`c${i}`} points={f[0]} fill={`url(#${id}f${i})`} />)}
                    <rect x="36" y="76" width="128" height="4" fill="#0b4a50" opacity=".85" />
                    {PAVILION.map((f, i) => <polygon key={`p${i}`} points={f[0]} fill={`url(#${id}f${CROWN.length + i})`} />)}

                    {/* réfractions internes */}
                    <g fill="none" stroke="#fff" strokeOpacity=".28" strokeLinejoin="round">
                        <path d="M68 80L100 126L132 80M100 80V172M84 52L68 76M116 52L132 76" />
                    </g>
                    <g fill="none" stroke="#eafffd" strokeOpacity=".6" strokeWidth=".8" strokeLinejoin="round">
                        <polygon points="74,34 126,34 164,76 164,80 100,172 36,80 36,76" />
                        <path d="M60 52H140M36 76H164M74 34L60 52M126 34L140 52" />
                    </g>

                    {/* reflet qui balaie la pierre */}
                    <g clipPath={`url(#${id}c)`}>
                        <g transform="skewX(-20)"><rect className={styles.glint} x="-40" y="30" width="26" height="150" fill={`url(#${id}s)`} /></g>
                    </g>

                    {/* éclats de lumière */}
                    <path className={styles.sparkle} d="M88 34L90.5 43.5L100 46L90.5 48.5L88 58L85.5 48.5L76 46L85.5 43.5Z" fill="#fff" />
                    <path className={styles.sparkle} style={{ animationDelay: '-1.6s' }} d="M150 64L151.5 69L157 70.5L151.5 72L150 77L148.5 72L143 70.5L148.5 69Z" fill="#fff" />
                </g>
            </g>
        </svg>
    );
}

function Dome() {
    const id = useId().replace(/:/g, '');
    return (
        <svg className={styles.obj} viewBox="0 0 200 216" aria-hidden="true">
            <defs>
                <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".14" stopColor="#bffff4" stopOpacity=".07" /><stop offset=".5" stopColor="#5ef2ff" stopOpacity=".03" /><stop offset=".86" stopColor="#bffff4" stopOpacity=".07" /><stop offset="1" stopColor="#fff" stopOpacity=".28" />
                </linearGradient>
                <radialGradient id={`${id}h`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5dffb2" stopOpacity=".6" /><stop offset="1" stopColor="#5dffb2" stopOpacity="0" /></radialGradient>
                <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4fffb" /><stop offset="1" stopColor="#a4f7d8" /></linearGradient>
                <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#66ebbd" /><stop offset="1" stopColor="#16a082" /></linearGradient>
                <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2fd3a1" /><stop offset="1" stopColor="#0a6a58" /></linearGradient>
            </defs>

            <Plinth id={id} tone="#5dffb2" />

            {/* socle intérieur + lumière */}
            <ellipse cx="100" cy="162" rx="40" ry="6" fill="#071d1f" stroke="#5dffb2" strokeOpacity=".5" />
            <ellipse cx="100" cy="162" rx="26" ry="4" fill="#5dffb2" opacity=".35" />

            {/* fond de la cloche */}
            <ellipse cx="100" cy="164" rx="48" ry="8" fill="none" stroke="#bffff4" strokeOpacity=".22" />

            {/* cube lumineux */}
            <g className={styles.float}>
                <circle cx="100" cy="122" r="46" fill={`url(#${id}h)`} />
                <polygon points="100,102 122,113 100,124 78,113" fill={`url(#${id}a)`} />
                <polygon points="78,113 100,124 100,150 78,139" fill={`url(#${id}b)`} />
                <polygon points="100,124 122,113 122,139 100,150" fill={`url(#${id}d)`} />
                <g fill="none" stroke="#eafff9" strokeOpacity=".65" strokeLinejoin="round">
                    <polygon points="100,106 111,112 100,118 89,112" />
                    <path d="M83 124L92 129V137M83 135L88 138M117 124L108 129V139" />
                </g>
                <g fill="none" stroke="#fff" strokeOpacity=".85" strokeLinejoin="round">
                    <path d="M100 102L122 113V139L100 150L78 139V113Z" /><path d="M78 113L100 124L122 113M100 124V150" />
                </g>
                <circle className={styles.sparkle} cx="76" cy="96" r="1.6" fill="#fff" />
                <circle className={styles.sparkle} style={{ animationDelay: '-1.2s' }} cx="126" cy="100" r="1.3" fill="#5dffb2" />
                <circle className={styles.sparkle} style={{ animationDelay: '-2.1s' }} cx="112" cy="88" r="1.1" fill="#fff" />
            </g>

            {/* cloche de verre */}
            <path d="M52 164V108A48 48 0 0 1 148 108V164Z" fill={`url(#${id}g)`} />
            <path d="M52 164V108A48 48 0 0 1 148 108V164" fill="none" stroke="#e6fffb" strokeOpacity=".5" strokeWidth="1.2" />
            <path d="M52 164A48 8 0 0 0 148 164" fill="none" stroke="#e6fffb" strokeOpacity=".6" strokeWidth="1.2" />
            <circle cx="100" cy="57" r="5" fill="#bffff4" fillOpacity=".25" stroke="#e6fffb" strokeOpacity=".6" />
            <path d="M63 150V112A37 37 0 0 1 80 80" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
            <path d="M138 148V116" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="118" cy="72" rx="9" ry="3" fill="#fff" opacity=".3" transform="rotate(-28 118 72)" />
        </svg>
    );
}

/* ---------- Carte d'artefact ---------- */
function VaultCard({ a, index }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const ko = toKo(a.size);
    const pct = ko == null ? null : (ko / 1024) * 100;
    const isSurvivor = /survivor/i.test(a.name);

    const onMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        const el = ref.current;
        const b = el.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width;
        const y = (e.clientY - b.top) / b.height;
        el.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
    };
    const onLeave = () => {
        ref.current.style.setProperty('--rx', '0deg');
        ref.current.style.setProperty('--ry', '0deg');
    };

    return (
        <article
            ref={ref}
            className={`${styles.card} ${open ? styles.open : ''}`}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            data-hover
        >
            {isSurvivor ? <Dome /> : <Crystal />}

            <div className={styles.meta}>
                <span>ARCHIVE 2046-{String.fromCharCode(65 + index)}</span>
                <span className={styles.size}>{a.size}</span>
            </div>
            <h3>{a.name}</h3>
            <p className={styles.desc}>{a.desc}</p>

            <dl className={styles.rows}>
                <div><dt>Problème</dt><dd>{a.problem}</dd></div>
                <div><dt>Solution</dt><dd className={styles.ok}>{a.solution}</dd></div>
            </dl>

            {pct != null && (
                <>
                    <div className={styles.bar}><span>Part du budget 1 Mo</span><span>{fr(pct)} %</span></div>
                    <div className={styles.track}><i style={{ '--w': `${pct}%` }} /></div>
                </>
            )}

            <div className={styles.more}>
                <div>
                    <ul>
                        <li>Poids : {a.size}</li>
                        {pct != null && <li>Budget 1 Mo utilisé : {fr(pct)} %</li>}
                        <li>Statut : conservé dans l’archive</li>
                    </ul>
                </div>
            </div>

            <button
                type="button"
                className={styles.detail}
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
            >
                Examiner l’artefact
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7 1v12M1 7h12" /></svg>
            </button>
        </article>
    );
}

/* ---------- Salle 2046 ---------- */
export default function VaultRoom({ period, onBack }) {
    const scene = useMemo(buildScene, []);
    const ringRef = useRef(null);
    const reduce = useMemo(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        []
    );
    const list = (artifacts[period.year] || []).map(normalize);

    // Curseur-anneau (souris uniquement)
    useEffect(() => {
        const ring = ringRef.current;
        if (!ring || !window.matchMedia('(pointer: fine)').matches) return undefined;
        const move = (e) => {
            ring.classList.add(styles.on);
            ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            const hit = e.target.closest && e.target.closest('button, a, [data-hover]');
            ring.classList.toggle(styles.big, !!hit);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
    }, []);

    return (
        <div className={styles.room}>
            {/* Photos d'archive qui tournent en fondu derrière la sphère */}
            <RoomBackdrop key={period.year} year={period.year} ambient={period.ambient} height="min(100svh, 820px)" />

            <header className={styles.hero}>
                <button type="button" className={styles.back} onClick={onBack}>
                    <span aria-hidden="true">←</span> Retour à la carte
                </button>

                <div className={styles.arches} aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => <div key={i} className={styles.arch} style={{ '--i': i }} />)}
                </div>

                <div className={styles.fx} aria-hidden="true">
                    {scene.streams.map((s, i) => (
                        <span key={`s${i}`} className={styles.stream} style={{ left: `${s.left}%`, '--d': `${s.d}s` }} />
                    ))}
                    {scene.dust.map((d, i) => (
                        <span
                            key={`d${i}`}
                            className={styles.dust}
                            style={{ left: `${d.left}%`, bottom: `${d.bottom}%`, width: d.size, height: d.size, '--d': `${d.d}s`, '--dl': `${d.dl}s` }}
                        />
                    ))}
                </div>

                <span className={styles.salle}>Salle {period.year}</span>

                <div className={styles.stage}>
                    <span className={styles.year} aria-hidden="true">{period.year}</span>
                    <div className={styles.floor} aria-hidden="true" />
                    <div className={styles.beam} aria-hidden="true" />

                    <svg className={styles.sphere} viewBox="0 0 400 400" role="img" aria-label="Sphère de verre contenant le dernier 1 Mo de mémoire numérique">
                        <defs>
                            <radialGradient id="v-body" cx="36%" cy="30%" r="75%"><stop offset="0" stopColor="#9ffff0" stopOpacity=".38" /><stop offset=".5" stopColor="#0e5a58" stopOpacity=".2" /><stop offset="1" stopColor="#021016" stopOpacity=".7" /></radialGradient>
                            <linearGradient id="v-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8ffcff" /><stop offset=".5" stopColor="#5ef2ff" stopOpacity=".15" /><stop offset="1" stopColor="#5dffb2" /></linearGradient>
                            <radialGradient id="v-core" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#d9fffa" /><stop offset=".35" stopColor="#5ef2ff" stopOpacity=".8" /><stop offset="1" stopColor="#5ef2ff" stopOpacity="0" /></radialGradient>
                            <clipPath id="v-clip"><circle cx="200" cy="200" r="150" /></clipPath>
                        </defs>
                        <ellipse cx="200" cy="378" rx="120" ry="12" fill="#5ef2ff" opacity=".25" />
                        <ellipse cx="200" cy="378" rx="170" ry="18" fill="none" stroke="#5ef2ff" strokeOpacity=".3" />
                        <circle cx="200" cy="200" r="150" fill="url(#v-body)" />
                        <g clipPath="url(#v-clip)">
                            <g className={styles.cells}>
                                {scene.cells.map((c, i) => (
                                    <rect
                                        key={i} x={c.x} y={c.y} width="6" height="6" rx="1.5"
                                        fill={c.fill} opacity={c.op} style={{ '--t': `${c.t}s`, '--s': `${c.s}s` }}
                                    />
                                ))}
                            </g>
                            <circle cx="200" cy="200" r="92" fill="url(#v-core)" opacity=".7" />
                        </g>
                        <g className={styles.core}>
                            <polygon points="200,150 238,200 200,250 162,200" fill="none" stroke="#d9fffa" strokeOpacity=".9" strokeWidth="1.2" />
                            <polygon points="200,170 220,200 200,230 180,200" fill="#d9fffa" fillOpacity=".25" stroke="#fff" strokeOpacity=".8" />
                        </g>
                        <text x="200" y="283" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="15" letterSpacing="4" fill="#d9fffa">1 MO</text>
                        <circle cx="200" cy="200" r="150" fill="none" stroke="url(#v-rim)" strokeWidth="1.5" />
                        <ellipse cx="150" cy="115" rx="62" ry="26" fill="#fff" opacity=".16" transform="rotate(-32 150 115)" />
                        <g transform="rotate(-16 200 200)" fill="none">
                            <ellipse cx="200" cy="200" rx="190" ry="52" stroke="#5ef2ff" strokeOpacity=".35" />
                            <circle r="4" fill="#5ef2ff">
                                {!reduce && <animateMotion dur="9s" repeatCount="indefinite" path="M10 200a190 52 0 1 0 380 0a190 52 0 1 0 -380 0" />}
                            </circle>
                        </g>
                        <g transform="rotate(26 200 200)" fill="none">
                            <ellipse cx="200" cy="200" rx="176" ry="38" stroke="#5dffb2" strokeOpacity=".3" />
                            <circle r="3" fill="#5dffb2">
                                {!reduce && <animateMotion dur="13s" repeatCount="indefinite" path="M24 200a176 38 0 1 0 352 0a176 38 0 1 0 -352 0" />}
                            </circle>
                        </g>
                    </svg>
                </div>

                <h1 className={styles.title}>{period.title}</h1>
                <p className={styles.quote}>« {QUOTE} »</p>
                <div className={styles.scroll} aria-hidden="true" />
            </header>

            <main className={styles.archive}>
                <div className={styles.head}>
                    <div>
                        <h2>Les Trésors de la Dernière Archive</h2>
                        <p>Découvrez les artefacts numériques qui ont survécu à l’effondrement digital.</p>
                    </div>
                    {list.length > 0 && (
                        <span className={styles.count}>
                            {list.length} {list.length > 1 ? 'artefacts conservés' : 'artefact conservé'}
                        </span>
                    )}
                </div>

                {list.length > 0 ? (
                    <div className={styles.grid}>
                        {list.map((a, i) => <VaultCard key={a.id ?? a.name} a={a} index={i} />)}
                    </div>
                ) : (
                    <p className={styles.empty}>Aucun artefact n’est conservé dans cette archive pour le moment.</p>
                )}
            </main>

            <footer className={styles.foot}>Archive scellée en 2046 · Budget restant : 1 Mo</footer>
            <div ref={ringRef} className={styles.ring} />
        </div>
    );
}