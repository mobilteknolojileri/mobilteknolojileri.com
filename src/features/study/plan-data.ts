// Generated from the audited study plan; edit the generator, not this file by hand.
// Strings are trusted static HTML (sup, sub, br) rendered with set:html.

export interface StudyVideo {
  id: string;
  title: string;
  minutes: number;
}

export interface StudyTask {
  id: string;
  html: string;
  note?: string;
  exams: string[];
  warning?: string;
  answer?: string;
}

export interface StudyDay {
  no: number;
  date: string;
  label: string;
  title: string;
  notes: string;
  figure: string;
  flag?: string;
  info?: string;
  videos: StudyVideo[];
  tasks: StudyTask[];
}

export const DAYS: StudyDay[] = [
  {
    no: 1,
    date: "2026-12-18",
    label: "18 Aralık Cuma",
    title: "Trigonometri sıfırdan",
    notes: "s.31-32",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><line x1="10" y1="66" x2="126" y2="66" stroke="#c9ced6"/><line x1="66" y1="10" x2="66" y2="122" stroke="#c9ced6"/><circle cx="66" cy="66" r="46" fill="none" stroke="#8a9099" stroke-width="1.5"/><line x1="66" y1="66" x2="101.2" y2="36.4" stroke="#191919" stroke-width="2"/><line x1="101.2" y1="36.4" x2="101.2" y2="66" stroke="#257de0" stroke-width="3"/><line x1="66" y1="66" x2="101.2" y2="66" stroke="#257de0" stroke-width="3"/><path d="M78,66 A12,12 0 0 0 75.2,58.3" fill="none" stroke="#191919"/><circle cx="101.2" cy="36.4" r="3.5" fill="#191919"/><text x="82.0" y="62.0" fill="#191919" font-size="9" text-anchor="start">θ</text><text x="80.0" y="40.0" fill="#191919" font-size="9" text-anchor="start">1</text><text x="116.0" y="52.0" fill="#257de0" font-size="10" text-anchor="start">sin θ</text><text x="84.0" y="79.0" fill="#257de0" font-size="10" text-anchor="middle">cos θ</text><text x="150.0" y="116.0" fill="#191919" font-size="9" text-anchor="middle">sin²θ + cos²θ = 1</text></svg>',
    videos: [
      {
        id: "Z9w7MtiNZT4",
        title: "Trigonometri nedir?",
        minutes: 4,
      },
      {
        id: "QERwYcS1Gb4",
        title: "Derece, radyan ve grad",
        minutes: 7,
      },
      {
        id: "kVY3VBX9xzc",
        title: "Dik üçgende sin, cos ve tan",
        minutes: 13,
      },
      {
        id: "ig-ovTpKk1w",
        title: "30°, 45° ve 60°'nin değerleri",
        minutes: 14,
      },
      {
        id: "OCg1gMOE4HQ",
        title: "Birim çember nedir?",
        minutes: 6,
      },
      {
        id: "vPiXU4Dbg6Q",
        title: "Birim çember ve trigonometri",
        minutes: 17,
      },
      {
        id: "22D6pM8i6XI",
        title: "0°, 90°, 180°, 270° ve 360°'nin değerleri",
        minutes: 14,
      },
      {
        id: "aYzpKsilT48",
        title: "Trigonometrinin temel kuralları",
        minutes: 22,
      },
      {
        id: "9UzR-jR-EZU",
        title: "Bölgeler ve işaretler",
        minutes: 16,
      },
      {
        id: "btftwzl1tnI",
        title: "Calculus'ta gereken bağıntılar",
        minutes: 9,
      },
    ],
    tasks: [
      {
        id: "d1-t1",
        html: "0°, 30°, 45°, 60° ve 90° için sin, cos ve tan değerlerini tablo hâlinde bakmadan yaz.",
        exams: [],
        answer:
          "sin: 0, 1/2, √2/2, √3/2, 1<br>cos: 1, √3/2, √2/2, 1/2, 0<br>tan: 0, √3/3, 1, √3, tanımsız<br>Notunda tan 90° için ∞ yazıyor, değer tanımsızdır.",
      },
      {
        id: "d1-t2",
        html: "π/6, π/4, π/3, π/2 ve π kaç derecedir? 120° ve 270° kaç radyandır?",
        exams: [],
        answer: "30°, 45°, 60°, 90° ve 180°<br>120° = 2π/3, 270° = 3π/2",
      },
      {
        id: "d1-t3",
        html: "Birim çemberi çiz, dört bölgede sin, cos ve tan'ın işaretini yaz.",
        exams: [],
        answer:
          "1. bölge: sin +, cos +, tan +<br>2. bölge: sin +, cos −, tan −<br>3. bölge: sin −, cos −, tan +<br>4. bölge: sin −, cos +, tan −",
      },
      {
        id: "d1-t4",
        html: "sin²x + cos²x = 1 eşitliğinden 1 + tan²x = 1/cos²x eşitliğini çıkar.",
        exams: [],
        answer:
          "cos x ≠ 0 iken iki tarafı cos²x'e böl. sin x / cos x = tan x olduğu için tan²x + 1 = 1/cos²x = sec²x olur.",
      },
    ],
  },
  {
    no: 2,
    date: "2026-12-19",
    label: "19 Aralık Cumartesi",
    title: "Ters trigonometri ve logaritma",
    notes: "s.37-39 ters trigonometri · s.43-46 logaritma",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><line x1="8" y1="88" x2="176" y2="88" stroke="#c9ced6"/><line x1="62" y1="6" x2="62" y2="126" stroke="#c9ced6"/><path d="M22.0,128.0 L142.0,8.0" fill="none" stroke="#8a9099" stroke-dasharray="4 3"/><path d="M12.0,86.4 L13.0,86.3 L14.0,86.2 L15.0,86.1 L16.0,86.0 L17.0,85.9 L18.0,85.8 L19.0,85.7 L20.0,85.6 L21.0,85.4 L22.0,85.3 L23.0,85.2 L24.0,85.0 L25.0,84.9 L26.0,84.7 L27.0,84.5 L28.0,84.3 L29.0,84.2 L30.0,84.0 L31.0,83.8 L32.0,83.5 L33.0,83.3 L34.0,83.1 L35.0,82.8 L36.0,82.5 L37.0,82.3 L38.0,82.0 L39.0,81.7 L40.0,81.3 L41.0,81.0 L42.0,80.6 L43.0,80.3 L44.0,79.9 L45.0,79.5 L46.0,79.0 L47.0,78.6 L48.0,78.1 L49.0,77.6 L50.0,77.0 L51.0,76.5 L52.0,75.9 L53.0,75.2 L54.0,74.6 L55.0,73.9 L56.0,73.2 L57.0,72.4 L58.0,71.6 L59.0,70.8 L60.0,69.9 L61.0,69.0 L62.0,68.0 L63.0,67.0 L64.0,65.9 L65.0,64.8 L66.0,63.6 L67.0,62.3 L68.0,61.0 L69.0,59.6 L70.0,58.2 L71.0,56.6 L72.0,55.0 L73.0,53.3 L74.0,51.6 L75.0,49.7 L76.0,47.7 L77.0,45.7 L78.0,43.5 L79.0,41.2 L80.0,38.8 L81.0,36.3 L82.0,33.6 L83.0,30.8 L84.0,27.9 L85.0,24.8 L86.0,21.6 L87.0,18.2 L88.0,14.6 L89.0,10.9" fill="none" stroke="#257de0" stroke-width="2"/><path d="M64.8,127.3 L65.6,122.3 L66.4,118.3 L67.2,114.9 L68.0,112.1 L68.8,109.6 L69.6,107.4 L70.4,105.4 L71.2,103.5 L72.0,101.9 L72.8,100.3 L73.6,98.9 L74.4,97.6 L75.2,96.3 L76.0,95.1 L76.8,94.0 L77.6,93.0 L78.4,92.0 L79.2,91.0 L80.0,90.1 L80.8,89.2 L81.6,88.4 L82.4,87.6 L83.2,86.8 L84.0,86.1 L84.8,85.4 L85.6,84.7 L86.4,84.0 L87.2,83.4 L88.0,82.8 L88.8,82.1 L89.6,81.6 L90.4,81.0 L91.2,80.4 L92.0,79.9 L92.8,79.4 L93.6,78.9 L94.4,78.4 L95.2,77.9 L96.0,77.4 L96.8,76.9 L97.6,76.5 L98.4,76.0 L99.2,75.6 L100.0,75.2 L100.8,74.7 L101.6,74.3 L102.4,73.9 L103.2,73.5 L104.0,73.2 L104.8,72.8 L105.6,72.4 L106.4,72.0 L107.2,71.7 L108.0,71.3 L108.8,71.0 L109.6,70.7 L110.4,70.3 L111.2,70.0 L112.0,69.7 L112.8,69.4 L113.6,69.0 L114.4,68.7 L115.2,68.4 L116.0,68.1 L116.8,67.8 L117.6,67.6 L118.4,67.3 L119.2,67.0 L120.0,66.7 L120.8,66.4 L121.6,66.2 L122.4,65.9 L123.2,65.6 L124.0,65.4 L124.8,65.1 L125.6,64.9 L126.4,64.6 L127.2,64.4 L128.0,64.1 L128.8,63.9 L129.6,63.6 L130.4,63.4 L131.2,63.2 L132.0,62.9 L132.8,62.7 L133.6,62.5 L134.4,62.3 L135.2,62.1 L136.0,61.8 L136.8,61.6 L137.6,61.4 L138.4,61.2 L139.2,61.0 L140.0,60.8 L140.8,60.6 L141.6,60.4 L142.4,60.2 L143.2,60.0 L144.0,59.8 L144.8,59.6 L145.6,59.4 L146.4,59.2 L147.2,59.0 L148.0,58.8 L148.8,58.6 L149.6,58.5 L150.4,58.3 L151.2,58.1 L152.0,57.9 L152.8,57.7 L153.6,57.6 L154.4,57.4 L155.2,57.2 L156.0,57.0 L156.8,56.9 L157.6,56.7 L158.4,56.5 L159.2,56.4 L160.0,56.2 L160.8,56.1 L161.6,55.9 L162.4,55.7 L163.2,55.6 L164.0,55.4 L164.8,55.3 L165.6,55.1" fill="none" stroke="#191919" stroke-width="2"/><text x="71.0" y="20.0" fill="#257de0" font-size="11" text-anchor="start" font-weight="600">eˣ</text><text x="147.0" y="53.0" fill="#191919" font-size="11" text-anchor="middle" font-weight="600">ln x</text><text x="120.0" y="19.0" fill="#8a9099" font-size="9" text-anchor="start">y = x</text></svg>',
    videos: [
      {
        id: "yw4rKwaMVxc",
        title: "Ters trigonometrik fonksiyon nedir?",
        minutes: 12,
      },
      {
        id: "eHaJUax2W-M",
        title: "arctan x",
        minutes: 22,
      },
      {
        id: "NpUia-UsR-k",
        title: "Üstel fonksiyon nedir?",
        minutes: 4,
      },
      {
        id: "xEr8ypXhkDk",
        title: "Üstel fonksiyonların grafiği",
        minutes: 17,
      },
      {
        id: "r-sSEj-vmAw",
        title: "Logaritma nedir?",
        minutes: 15,
      },
      {
        id: "KgS2KStGamg",
        title: "Logaritmanın 4 temel kuralı",
        minutes: 17,
      },
      {
        id: "FjwymJeE3x8",
        title: "Logaritmada taban değiştirme",
        minutes: 8,
      },
      {
        id: "_A_JCCaKlps",
        title: "e tabanında logaritma (ln)",
        minutes: 9,
      },
      {
        id: "1vSkTTScFbo",
        title: "Logaritmik fonksiyonların grafiği",
        minutes: 15,
      },
    ],
    tasks: [
      {
        id: "d2-t1",
        html: "arcsin(1/2), arctan 1 ve arctan √3 kaçtır? x → ∞ iken arctan x neye yaklaşır?",
        exams: ["2010-2011 finali, 6. soru", "2012-2013 bütünlemesi, 2. soru"],
        note: "s.37-39",
        answer: "π/6, π/4, π/3 ve π/2",
      },
      {
        id: "d2-t2",
        html: "ln e, ln 1, ln(a·b), ln(a/b) ve ln(aⁿ) neye eşittir?",
        exams: [],
        answer: "1, 0, ln a + ln b, ln a − ln b ve n·ln a (a, b > 0 için)",
      },
      {
        id: "d2-t3",
        html: "eˣ ile ln x'in grafiğini aynı eksende çiz, sonra yandaki şekille karşılaştır.",
        exams: [],
        answer:
          "İkisi birbirinin tersi, y = x doğrusuna göre simetrik. eˣ (0, 1) noktasından geçer, her zaman pozitiftir, y = 0 yatay asimptotudur. ln x (1, 0) noktasından geçer, yalnız x > 0'da tanımlıdır, x = 0 düşey asimptotudur.",
      },
    ],
  },
  {
    no: 3,
    date: "2026-12-20",
    label: "20 Aralık Pazar",
    title: "Türev kuralları: trigonometri, logaritma, üstel",
    notes: "s.80-87",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><defs><marker id="ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#257de0"/></marker></defs><path d="M120,28 Q143,33 150,54" fill="none" stroke="#257de0" stroke-width="2" marker-end="url(#ok)"/><path d="M150,84 Q127,88 120,108" fill="none" stroke="#257de0" stroke-width="2" marker-end="url(#ok)"/><path d="M70,108 Q47,104 40,84" fill="none" stroke="#257de0" stroke-width="2" marker-end="url(#ok)"/><path d="M40,54 Q63,49 70,28" fill="none" stroke="#257de0" stroke-width="2" marker-end="url(#ok)"/><rect x="69" y="9" width="52" height="20" rx="6" fill="#fff" stroke="#c9ced6"/><text x="95.0" y="24.0" fill="#191919" font-size="11" text-anchor="middle" font-weight="600">sin x</text><rect x="134" y="55" width="52" height="20" rx="6" fill="#fff" stroke="#c9ced6"/><text x="160.0" y="70.0" fill="#191919" font-size="11" text-anchor="middle" font-weight="600">cos x</text><rect x="69" y="101" width="52" height="20" rx="6" fill="#fff" stroke="#c9ced6"/><text x="95.0" y="116.0" fill="#191919" font-size="11" text-anchor="middle" font-weight="600">−sin x</text><rect x="4" y="55" width="52" height="20" rx="6" fill="#fff" stroke="#c9ced6"/><text x="30.0" y="70.0" fill="#191919" font-size="11" text-anchor="middle" font-weight="600">−cos x</text><text x="95.0" y="72.0" fill="#8a9099" font-size="10" text-anchor="middle">türev</text></svg>',
    videos: [
      {
        id: "Qa8A0qjh27Y",
        title: "Türevin tanım kuralları",
        minutes: 15,
      },
      {
        id: "9xzVkoNEfiw",
        title: "Türev kuralları",
        minutes: 54,
      },
      {
        id: "A2HKauJpFkU",
        title: "Çarpımın ve bölümün türevi",
        minutes: 12,
      },
      {
        id: "bc3SIRH51rs",
        title: "Zincir kuralı",
        minutes: 9,
      },
      {
        id: "CyZRb5DRUuo",
        title: "Bileşke fonksiyonun türevi",
        minutes: 12,
      },
      {
        id: "nqx32-hLmew",
        title: "Türev alma, örnek sorular 1",
        minutes: 12,
      },
      {
        id: "QDaVe5ck1uI",
        title: "Türev alma, örnek sorular 2",
        minutes: 10,
      },
      {
        id: "OnUNEPO7oao",
        title: "Logaritma yardımıyla türev alma",
        minutes: 20,
      },
      {
        id: "eLm5q6TR2UU",
        title: "Logaritmik türev, soru 1",
        minutes: 4,
      },
      {
        id: "6_HzJqeER1A",
        title: "Logaritmik türev, soru 2",
        minutes: 5,
      },
    ],
    tasks: [
      {
        id: "d3-t1",
        html: "tan x'i sin x / cos x diye yaz, türevini bölüm kuralıyla bul.",
        exams: [],
        note: "s.82",
        answer: "(cos²x + sin²x)/cos²x = 1/cos²x = 1 + tan²x",
      },
      {
        id: "d3-t2",
        html: "Ters trigonometrik türevlerin nereden geldiğini notundan oku: x = sin y yazılıp dik üçgen kuruluyor.",
        exams: [],
        note: "s.84",
      },
      {
        id: "d3-t3",
        html: "Türev tablosunu bakmadan yaz: sin u, cos u, tan u, cot u, sec u, cosec u, arcsin u, arccos u, arctan u, arccot u, ln u, logₐu, eᵘ, aᵘ.",
        exams: [],
        note: "s.83-86",
        answer:
          "(sin u)′ = u′·cos u<br>(cos u)′ = −u′·sin u<br>(tan u)′ = u′/cos²u<br>(cot u)′ = −u′/sin²u<br>(sec u)′ = u′·sec u·tan u<br>(cosec u)′ = −u′·cosec u·cot u<br>(arcsin u)′ = u′/√(1 − u²)<br>(arccos u)′ = −u′/√(1 − u²)<br>(arctan u)′ = u′/(1 + u²)<br>(arccot u)′ = −u′/(1 + u²)<br>(ln u)′ = u′/u<br>(logₐu)′ = u′/(u·ln a) = (u′/u)·logₐe<br>(eᵘ)′ = u′·eᵘ<br>(aᵘ)′ = u′·aᵘ·ln a",
      },
      {
        id: "d3-t4",
        html: "√(3x² − 5x), sin(1/x) ve cos(x³) fonksiyonlarının türevini al.",
        exams: [],
        note: "s.83",
        answer: "(6x − 5) / (2√(3x² − 5x))<br>−(1/x²)·cos(1/x)<br>−3x²·sin(x³)",
      },
      {
        id: "d3-t5",
        html: "y = arctan(1/x) − arccot(1/x) ise y′ = ?",
        exams: [],
        note: "s.85",
        answer: "y′ = −2/(1 + x²)",
      },
      {
        id: "d3-t6",
        html: "y = (sin x)<sup>cos x</sup> ve y = x<sup>ln x</sup> fonksiyonlarının türevini logaritmik türevle al.",
        exams: [],
        note: "s.87",
        answer:
          "(sin x)<sup>cos x</sup>·[−sin x·ln(sin x) + cos x·cot x]<br>x<sup>ln x</sup>·(2 ln x)/x",
      },
      {
        id: "d3-t7",
        html: "Geçen yılın türev sorusunun a-e şıklarını çöz. f ve g şıkları yarına kaldı.",
        exams: ["2025-2026 finali, 1. soru"],
      },
    ],
    flag: "Notunda s.80: “Vizede yok! Finalde var.”",
  },
  {
    no: 4,
    date: "2026-12-21",
    label: "21 Aralık Pazartesi",
    title: "Parametrik, kapalı, yüksek mertebeden türev ve teğet",
    notes: "s.88-98 · s.99-106",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><line x1="14" y1="66" x2="150" y2="66" stroke="#c9ced6"/><line x1="82" y1="12" x2="82" y2="120" stroke="#c9ced6"/><ellipse cx="82" cy="66" rx="56" ry="42" fill="none" stroke="#191919" stroke-width="2"/><line x1="153.6" y1="60.3" x2="89.6" y2="12.3" stroke="#257de0" stroke-width="2"/><circle cx="121.6" cy="36.3" r="3.5" fill="#191919"/><text x="127.6" y="30.3" fill="#191919" font-size="10" text-anchor="start">t</text><text x="8.0" y="14.0" fill="#191919" font-size="9" text-anchor="start">x = 4cos t</text><text x="8.0" y="26.0" fill="#191919" font-size="9" text-anchor="start">y = 3sin t</text><text x="95.0" y="126.0" fill="#257de0" font-size="10" text-anchor="middle" font-weight="600">y′ = yₜ / xₜ</text></svg>',
    videos: [
      {
        id: "F9a4hh98kJk",
        title: "Parametrik fonksiyonun türevi",
        minutes: 17,
      },
      {
        id: "zdC40aUnmnI",
        title: "Parametrikte 2. türev",
        minutes: 3,
      },
      {
        id: "i_G5n5Wkd4w",
        title: "Parametrik türev, soru 1",
        minutes: 9,
      },
      {
        id: "KffIvdEE06U",
        title: "Parametrik türev, soru 2",
        minutes: 4,
      },
      {
        id: "CREPsKSV5QE",
        title: "Kapalı fonksiyonun türevi",
        minutes: 22,
      },
      {
        id: "6_mIGrOMNiI",
        title: "Kapalı fonksiyonda 2. türev",
        minutes: 7,
      },
      {
        id: "rYQXk7VShBU",
        title: "Kapalı türev, soru 1",
        minutes: 6,
      },
      {
        id: "ZimHMsiHAXE",
        title: "Kapalı türev, soru 2",
        minutes: 6,
      },
      {
        id: "bjLC8dLtaEw",
        title: "Kapalı türev, soru 3",
        minutes: 5,
      },
      {
        id: "lwFMJg2WFPI",
        title: "Kapalı türev, soru 4",
        minutes: 5,
      },
      {
        id: "aLByz_v49No",
        title: "Yüksek mertebeden türev",
        minutes: 15,
      },
      {
        id: "Cy3Dd_HiRA4",
        title: "Yüksek mertebe, soru 1",
        minutes: 3,
      },
      {
        id: "j3itMt8GFQE",
        title: "Yüksek mertebe, soru 2",
        minutes: 4,
      },
      {
        id: "LJEUNMhxnwo",
        title: "Yüksek mertebe, soru 3",
        minutes: 4,
      },
      {
        id: "YxPUaharl5M",
        title: "Teğetin eğimi ve denklemi",
        minutes: 17,
      },
      {
        id: "er4sWjNr340",
        title: "Normalin eğimi ve denklemi",
        minutes: 9,
      },
      {
        id: "9V2AZshYid4",
        title: "Teğet, soru 1",
        minutes: 8,
      },
      {
        id: "Leuk_3LJeHQ",
        title: "Teğet, soru 2",
        minutes: 6,
      },
      {
        id: "yjCmHa0YYIM",
        title: "Normal, soru 1",
        minutes: 10,
      },
    ],
    tasks: [
      {
        id: "d4-t1",
        html: "x = t·sin t, y = t·cos t için y′ = ?",
        exams: ["2024-2025 finali, 2c"],
        note: "s.94-96",
        answer: "y′ = (cos t − t·sin t) / (sin t + t·cos t)",
      },
      {
        id: "d4-t2",
        html: "x = 4cos t, y = 3sin t için y″(π/4) = ?",
        exams: [],
        note: "s.90",
        warning: "Notta sonuç +3√2/8 yazılmış, doğrusu −3√2/8.",
        answer: "y″ = −3/(16·sin³t), y″(π/4) = −3√2/8",
      },
      {
        id: "d4-t3",
        html: "x = t/(t² + 1), y = t³ + 3t² − 2t + 1 için y′ = ?",
        exams: ["2025-2026 finali, 1g"],
        answer: "y′ = (3t² + 6t − 2)(t² + 1)² / (1 − t²)",
      },
      {
        id: "d4-t4",
        html: "x² + y² − 3xy + x − y = 0 için y′ = ? Notta y″ de soruluyor.",
        exams: ["2023-2024 finali, 3d"],
        note: "s.94-95",
        answer: "y′ = −(2x − 3y + 1) / (2y − 3x − 1)",
      },
      {
        id: "d4-t5",
        html: "cos(xy) = e<sup>x+y</sup> için y′ = ?",
        exams: ["2025-2026 finali, 1f"],
        answer: "y′ = −(y·sin(xy) + e<sup>x+y</sup>) / (x·sin(xy) + e<sup>x+y</sup>)",
      },
      {
        id: "d4-t6",
        html: "y = 1/x için y<sup>(n)</sup> = ?",
        exams: ["2024-2025 finali, 4. soru"],
        note: "s.88",
        answer: "y<sup>(n)</sup> = (−1)ⁿ·n! / xⁿ⁺¹",
      },
      {
        id: "d4-t7",
        html: "y = cos 3x ve y = ln x için y<sup>(n)</sup> = ?",
        exams: [],
        note: "s.98",
        answer: "cos 3x için: 3ⁿ·cos(3x + nπ/2)<br>ln x için: (−1)ⁿ⁻¹·(n − 1)! / xⁿ",
      },
      {
        id: "d4-t8",
        html: "f(x) = x³ − 3x eğrisinin x = 2 noktasındaki teğet ve normal denklemini yaz.",
        exams: [],
        note: "s.101",
        answer: "Teğet: y = 9x − 16<br>Normal: y = −x/9 + 20/9",
      },
      {
        id: "d4-t9",
        html: "Notundaki 6 teğet ve normal alıştırmasını çöz. 4. alıştırma eski bir final sorusu.",
        exams: ["2011-2012 finali, 3. soru"],
        note: "s.102-106",
        answer:
          "1) Teğet y = √2, normal x = π/4<br>2) Teğet y = −5x/4 − 1/2, normal y = 4x/5 − 1/2<br>3) Teğet x = 1, normal y = 0<br>4) Teğet y = 2x, normal y = −x/2<br>5) Teğet y = −2x/π + π/2, normal y = πx/2 + π/2<br>6) Teğet y = −x + 2, normal y = x",
      },
      {
        id: "d4-t10",
        html: "y = (1 + x<sup>1/3</sup>)<sup>2/3</sup> eğrisinin x = −8 noktasındaki teğet ve normal denklemini yaz.",
        exams: ["2025-2026 finali, 2. soru"],
        answer:
          "Nokta (−8, 1), eğim y′(−8) = −1/18<br>Teğet: y = 1 − (x + 8)/18<br>Normal: y = 18(x + 8) + 1",
      },
    ],
  },
  {
    no: 5,
    date: "2026-12-22",
    label: "22 Aralık Salı",
    title: "Yaklaşık değer ve L'Hôpital",
    notes: "s.123-130 · s.141-146",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><line x1="8" y1="112" x2="182" y2="112" stroke="#c9ced6"/><line x1="40" y1="6" x2="40" y2="124" stroke="#c9ced6"/><path d="M7.0,88.3 L8.1,89.3 L9.2,90.3 L10.3,91.2 L11.4,92.0 L12.5,92.9 L13.6,93.7 L14.7,94.5 L15.8,95.2 L16.9,95.9 L18.0,96.6 L19.1,97.2 L20.2,97.9 L21.3,98.4 L22.4,99.0 L23.5,99.5 L24.6,100.0 L25.7,100.4 L26.8,100.8 L27.9,101.2 L29.0,101.5 L30.1,101.9 L31.2,102.1 L32.3,102.4 L33.4,102.6 L34.5,102.8 L35.6,102.9 L36.7,103.1 L37.8,103.1 L38.9,103.2 L40.0,103.2 L41.1,103.2 L42.2,103.1 L43.3,103.1 L44.4,102.9 L45.5,102.8 L46.6,102.6 L47.7,102.4 L48.8,102.1 L49.9,101.9 L51.0,101.5 L52.1,101.2 L53.2,100.8 L54.3,100.4 L55.4,100.0 L56.5,99.5 L57.6,99.0 L58.7,98.4 L59.8,97.9 L60.9,97.2 L62.0,96.6 L63.1,95.9 L64.2,95.2 L65.3,94.5 L66.4,93.7 L67.5,92.9 L68.6,92.0 L69.7,91.2 L70.8,90.3 L71.9,89.3 L73.0,88.3 L74.1,87.3 L75.2,86.3 L76.3,85.2 L77.4,84.1 L78.5,83.0 L79.6,81.8 L80.7,80.6 L81.8,79.4 L82.9,78.1 L84.0,76.8 L85.1,75.5 L86.2,74.1 L87.3,72.7 L88.4,71.3 L89.5,69.8 L90.6,68.3 L91.7,66.8 L92.8,65.2 L93.9,63.6 L95.0,62.0 L96.1,60.3 L97.2,58.6 L98.3,56.9 L99.4,55.1 L100.5,53.3 L101.6,51.5 L102.7,49.6 L103.8,47.7 L104.9,45.8 L106.0,43.8 L107.1,41.8 L108.2,39.8 L109.3,37.7 L110.4,35.6 L111.5,33.5 L112.6,31.3 L113.7,29.1 L114.8,26.9 L115.9,24.6 L117.0,22.3 L118.1,20.0 L119.2,17.7 L120.3,15.3 L121.4,12.8 L122.5,10.4 L123.6,7.9 L124.7,5.4 L125.8,2.8 L126.9,0.2 L128.0,-2.4 L129.1,-5.1 L130.2,-7.7 L131.3,-10.5 L132.4,-13.2 L133.5,-16.0 L134.6,-18.8 L135.7,-21.7 L136.8,-24.6 L137.9,-27.5 L139.0,-30.4 L140.1,-33.4 L141.2,-36.5 L142.3,-39.5 L143.4,-42.6 L144.5,-45.7 L145.6,-48.9 L146.7,-52.0 L147.8,-55.3 L148.9,-58.5 L150.0,-61.8 L151.1,-65.1 L152.2,-68.5 L153.3,-71.8 L154.4,-75.3 L155.5,-78.7 L156.6,-82.2 L157.7,-85.7 L158.8,-89.3 L159.9,-92.8 L161.0,-96.4 L162.1,-100.1 L163.2,-103.8 L164.3,-107.5 L165.4,-111.2 L166.5,-115.0 L167.6,-118.8 L168.7,-122.7 L169.8,-126.5 L170.9,-130.5 L172.0,-134.4 L173.1,-138.4 L174.2,-142.4 L175.3,-146.4 L176.4,-150.5 L177.5,-154.6 L178.6,-158.8 L179.7,-162.9 L180.8,-167.1 L181.9,-171.4 L183.0,-175.6" fill="none" stroke="#191919" stroke-width="2"/><path d="M62.0,113.5 L128.0,10.5" fill="none" stroke="#257de0" stroke-width="2"/><path d="M68.6,40.3 L132.4,81.1" fill="none" stroke="#191919" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="97.2" cy="58.6" r="3.5" fill="#191919"/><text x="150.0" y="20.0" fill="#257de0" font-size="10" text-anchor="start" font-weight="600">teğet</text><text x="150.0" y="100.0" fill="#191919" font-size="10" text-anchor="start">normal</text><text x="14.0" y="20.0" fill="#191919" font-size="9" text-anchor="start">eğim = f′(x₀)</text></svg>',
    videos: [
      {
        id: "RQzKFwOZAEI",
        title: "Lineer yaklaşım (yaklaşık değer)",
        minutes: 13,
      },
      {
        id: "iLmWUh1Q9Gk",
        title: "Yaklaşık değer, soru 1",
        minutes: 13,
      },
      {
        id: "mLNpfTsrhFY",
        title: "Yaklaşık değer, soru 2",
        minutes: 4,
      },
      {
        id: "hzYFy57ErKM",
        title: "Yaklaşık değer, soru 3",
        minutes: 7,
      },
      {
        id: "h1iQlw0OOjc",
        title: "Belirsizlik çeşitleri ve L'Hôpital",
        minutes: 6,
      },
      {
        id: "0sQ8fnYR2UY",
        title: "0/0 belirsizliği",
        minutes: 10,
      },
      {
        id: "lvr7OUbLWQs",
        title: "∞/∞ belirsizliği",
        minutes: 9,
      },
      {
        id: "QQB7VaIgPM0",
        title: "∞ − ∞ belirsizliği",
        minutes: 8,
      },
      {
        id: "4T4n0vQR9rQ",
        title: "0 · ∞ belirsizliği",
        minutes: 8,
      },
      {
        id: "TqIxWhzbZ8c",
        title: "1<sup>∞</sup>, 0⁰ ve ∞⁰ belirsizlikleri",
        minutes: 13,
      },
      {
        id: "IB0BKmj-V3o",
        title: "L'Hôpital, soru 1",
        minutes: 9,
      },
      {
        id: "aay-9bmNlmw",
        title: "L'Hôpital, soru 2",
        minutes: 5,
      },
      {
        id: "SJ8iVXJd8E8",
        title: "L'Hôpital, soru 3",
        minutes: 6,
      },
      {
        id: "lsvAoVjy-vI",
        title: "L'Hôpital, soru 4",
        minutes: 9,
      },
      {
        id: "Vkvuk9ZKtRg",
        title: "L'Hôpital, soru 5",
        minutes: 6,
      },
      {
        id: "hnXGv-wG3p8",
        title: "L'Hôpital, soru 6",
        minutes: 2,
      },
      {
        id: "1cN0yEyHGmM",
        title: "L'Hôpital, soru 7",
        minutes: 4,
      },
    ],
    tasks: [
      {
        id: "d5-t1",
        html: "√7'nin yaklaşık değerini türev yardımıyla hesapla.",
        exams: [],
        note: "s.130",
        answer:
          "f(x) = √x, x = 9, Δx = −2<br>√7 ≈ 3 + (1/6)·(−2) = 8/3 ≈ 2,67 (gerçek değer 2,6458)",
      },
      {
        id: "d5-t2",
        html: "Notundaki ilk 5 limiti L'Hôpital ile çöz. 3. limit eski bir final sorusu.",
        exams: ["2012-2013 finali, 6a"],
        note: "s.141",
        answer: "4/π, 1/2, 0, −10/3, 1",
      },
      {
        id: "d5-t3",
        html: "lim<sub>x→0</sub> (1/x − 1/(eˣ − 1)) ve lim<sub>x→∞</sub> (x − √(x² − x + 1)) = ?",
        exams: ["2012-2013 finali, 6c, ilk limit", "2012-2013 bütünlemesi, 6c, ikinci limit"],
        note: "s.143",
        answer: "İkisi de 1/2",
      },
      {
        id: "d5-t4",
        html: "lim<sub>x→0</sub> (1/sin²x − 1/x²) = ?",
        exams: ["2025-2026 finali, 5a"],
        answer: "1/3",
      },
      {
        id: "d5-t5",
        html: "lim<sub>x→0⁻</sub> (1 − 2ˣ)<sup>sin x</sup> = ?",
        exams: ["2025-2026 finali, 5b"],
        note: "s.145",
        answer:
          "x → 0⁺ olamaz, çünkü 1 − 2ˣ negatif olur. ln y = sin x · ln(1 − 2ˣ) → 0, limit e⁰ = 1. Notta limitin yönü yazılmamış.",
      },
      {
        id: "d5-t6",
        html: "lim<sub>x→0⁻</sub> (1 − eˣ)<sup>sin x</sup> = ?",
        exams: [],
        note: "s.127",
        warning:
          "Notta sonuç −2 yazılmış, doğrusu 1. İlk L'Hôpital'dan sonra payda 0 değil, ikinci L'Hôpital gereksiz.",
        answer: "ln y = sin x · ln(1 − eˣ) → 0, limit e⁰ = 1",
      },
    ],
    flag: "Notunda s.130: “Sınavda çıkabilir.” (√7'nin yaklaşık değeri)",
  },
  {
    no: 6,
    date: "2026-12-23",
    label: "23 Aralık Çarşamba",
    title: "Artan-azalan, ekstremum, konkavlık",
    notes: "s.107-112 · s.119-122 · s.131-134 · s.138-140",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><line x1="10" y1="66" x2="182" y2="66" stroke="#c9ced6"/><path d="M12.2,139.7 L14.0,131.0 L15.8,122.7 L17.6,114.8 L19.4,107.5 L21.2,100.5 L23.0,94.0 L24.8,87.9 L26.6,82.2 L28.4,76.9 L30.2,72.0 L32.0,67.5 L33.8,63.4 L35.6,59.6 L37.4,56.1 L39.2,53.0 L41.0,50.2 L42.8,47.8 L44.6,45.6 L46.4,43.7 L48.2,42.2 L50.0,40.8 L51.8,39.8 L53.6,39.0 L55.4,38.4 L57.2,38.1 L59.0,38.0 L60.8,38.1 L62.6,38.4 L64.4,38.9 L66.2,39.6 L68.0,40.4 L69.8,41.4 L71.6,42.5 L73.4,43.8 L75.2,45.2 L77.0,46.8 L78.8,48.4 L80.6,50.1 L82.4,51.9 L84.2,53.8 L86.0,55.7 L87.8,57.7 L89.6,59.7 L91.4,61.8 L93.2,63.9 L95.0,66.0 L96.8,68.1 L98.6,70.2 L100.4,72.3 L102.2,74.3 L104.0,76.3 L105.8,78.2 L107.6,80.1 L109.4,81.9 L111.2,83.6 L113.0,85.2 L114.8,86.8 L116.6,88.2 L118.4,89.5 L120.2,90.6 L122.0,91.6 L123.8,92.4 L125.6,93.1 L127.4,93.6 L129.2,93.9 L131.0,94.0 L132.8,93.9 L134.6,93.6 L136.4,93.0 L138.2,92.2 L140.0,91.2 L141.8,89.8 L143.6,88.3 L145.4,86.4 L147.2,84.2 L149.0,81.8 L150.8,79.0 L152.6,75.9 L154.4,72.4 L156.2,68.6 L158.0,64.5 L159.8,60.0 L161.6,55.1 L163.4,49.8 L165.2,44.1 L167.0,38.0 L168.8,31.5 L170.6,24.5 L172.4,17.2 L174.2,9.3 L176.0,1.0 L177.8,-7.7" fill="none" stroke="#191919" stroke-width="2"/><circle cx="59.0" cy="38.0" r="4" fill="#257de0"/><text x="59.0" y="28.0" fill="#191919" font-size="10" text-anchor="middle" font-weight="600">max</text><circle cx="131.0" cy="94.0" r="4" fill="#257de0"/><text x="131.0" y="112.0" fill="#191919" font-size="10" text-anchor="middle" font-weight="600">min</text><circle cx="95.0" cy="66.0" r="4" fill="#fff"/><circle cx="95.0" cy="66.0" r="4" fill="none" stroke="#257de0" stroke-width="2"/><text x="109.0" y="58.0" fill="#191919" font-size="10" text-anchor="start" font-weight="600">büküm</text></svg>',
    videos: [
      {
        id: "TeRoIhEx4s0",
        title: "1. ve 2. türevin yorumu, giriş",
        minutes: 6,
      },
      {
        id: "JgpN-A2LFsw",
        title: "1. türevin yorumu: artan, azalan",
        minutes: 29,
      },
      {
        id: "9XHBpauMCrM",
        title: "Daima artan ve daima azalan fonksiyonlar",
        minutes: 8,
      },
      {
        id: "ukH48VtJ9og",
        title: "Yerel ve mutlak max-min",
        minutes: 11,
      },
      {
        id: "Sjh9mPrO9ok",
        title: "Aralıkta mutlak max-min bulma",
        minutes: 14,
      },
      {
        id: "K3QJxPEiRMU",
        title: "Kapalı aralıkta max-min, soru 1",
        minutes: 10,
      },
      {
        id: "XzgGHC9dGiE",
        title: "Kapalı aralıkta max-min, soru 2",
        minutes: 9,
      },
      {
        id: "sJLPmw5bjfg",
        title: "2. türev testi",
        minutes: 8,
      },
      {
        id: "hUXibtM7T1A",
        title: "Konkav, konveks ve büküm",
        minutes: 10,
      },
      {
        id: "8Fp3Iu9SZkU",
        title: "1. ve 2. türev yorumu, soru 1",
        minutes: 18,
      },
      {
        id: "88yg2pKacKo",
        title: "1. ve 2. türev yorumu, soru 2",
        minutes: 17,
      },
      {
        id: "UmuNFFY1Jcc",
        title: "1. ve 2. türev yorumu, soru 3",
        minutes: 9,
      },
    ],
    tasks: [
      {
        id: "d6-t1",
        html: "f(x) = x³ − 3x fonksiyonunun yerel ekstremum noktalarını bul.",
        exams: [],
        note: "s.108",
        answer: "x = −1'de yerel max 2, x = 1'de yerel min −2",
      },
      {
        id: "d6-t2",
        html: "f(x) = 3x⁴ − 4x³ + 12 fonksiyonunun [−2, 2] aralığındaki mutlak max ve min değerini bul.",
        exams: [],
        note: "s.111",
        answer:
          "f′ = 12x²(x − 1). Mutlak max f(−2) = 92, mutlak min f(1) = 11. x = 0 kritik nokta ama ekstremum değil, f′ işaret değiştirmiyor.",
      },
      {
        id: "d6-t3",
        html: "f(x) = √(x² + x + 1) fonksiyonunun [−1, 0] aralığındaki mutlak max ve min değerini bul.",
        exams: [],
        note: "s.133",
        warning: "Notta min ve max etiketleri ters yazılmış.",
        answer: "Mutlak min √3/2 (x = −1/2), mutlak max 1 (x = −1 ve x = 0)",
      },
      {
        id: "d6-t4",
        html: "y = 3x⁵ − 10x³ eğrisinin yerel ekstremum ve büküm noktalarını bul.",
        exams: [],
        note: "s.120-121",
        warning:
          "Notta max ve min değerlerinin işareti ters. Tablodaki konkav-konveks etiketlerine de güvenme, y″'nün işaretinden kendin bul.",
        answer:
          "y′ = 15x²(x² − 2), y″ = 60x(x² − 1)<br>Yerel max (−√2, 8√2), yerel min (√2, −8√2). x = 0'da y′ = 0 ama ekstremum yok.<br>Büküm noktaları (−1, 7), (0, 0), (1, −7)",
      },
      {
        id: "d6-t5",
        html: "y = x/(1 + x²) eğrisinin konkav ve konveks olduğu aralıkları ve büküm noktalarını bul. Sınavda “dönüm noktası” deniyor, aynı şey.",
        exams: ["2011-2012 finali, 4. soru"],
        note: "s.138-139",
        answer:
          "y″ = 2x(x² − 3) / (1 + x²)³<br>Konkav: (−∞, −√3) ve (0, √3)<br>Konveks: (−√3, 0) ve (√3, ∞)<br>Büküm: (−√3, −√3/4), (0, 0), (√3, √3/4)",
      },
      {
        id: "d6-t6",
        html: "f(x) = x⁴ − 6x² + 5 fonksiyonunun artan, azalan, konkav ve konveks olduğu aralıkları bul.",
        exams: ["2022-2023 finali, 3. soru"],
        answer:
          "f′ = 4x(x² − 3). Artan: (−√3, 0) ve (√3, ∞). Azalan: (−∞, −√3) ve (0, √3).<br>f″ = 12(x² − 1). Konveks: (−∞, −1) ve (1, ∞). Konkav: (−1, 1). Büküm: (±1, 0)",
      },
      {
        id: "d6-t7",
        html: "y = x⁴/3 − 2x² + 4 eğrisinin konveks ve konkav olduğu aralıkları ve dönüm noktalarını bul.",
        exams: ["2023-2024 finali, 7. soru"],
        answer:
          "y″ = 4(x² − 1). Konveks: (−∞, −1) ve (1, ∞). Konkav: (−1, 1). Dönüm noktaları (±1, 7/3)",
      },
    ],
    flag: "Notunda s.148: “Varsa büküm noktası sorusu gelir!”",
    info: "Notta konveks = yukarı bükümlü (f″ > 0), konkav = aşağı bükümlü (f″ < 0).",
  },
  {
    no: 7,
    date: "2026-12-24",
    label: "24 Aralık Perşembe",
    title: "En büyük ve en küçük değer problemleri, asimptot",
    notes: "s.113-118 · s.135-137 · s.148-150",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><line x1="8" y1="116" x2="182" y2="116" stroke="#c9ced6"/><line x1="95" y1="6" x2="95" y2="124" stroke="#c9ced6"/><rect x="53.0" y="48.8" width="84.0" height="67.2" fill="#e3eefc" stroke="#257de0" stroke-width="2"/><path d="M21.5,118.1 L22.5,115.2 L23.6,112.3 L24.6,109.5 L25.7,106.7 L26.8,103.9 L27.8,101.2 L28.9,98.5 L29.9,95.9 L31.0,93.3 L32.0,90.8 L33.0,88.3 L34.1,85.8 L35.1,83.4 L36.2,81.1 L37.2,78.7 L38.3,76.4 L39.4,74.2 L40.4,72.0 L41.5,69.8 L42.5,67.7 L43.5,65.6 L44.6,63.6 L45.6,61.6 L46.7,59.6 L47.8,57.7 L48.8,55.9 L49.9,54.0 L50.9,52.2 L52.0,50.5 L53.0,48.8 L54.1,47.1 L55.1,45.5 L56.1,43.9 L57.2,42.4 L58.2,40.9 L59.3,39.5 L60.4,38.1 L61.4,36.7 L62.4,35.4 L63.5,34.1 L64.5,32.9 L65.6,31.7 L66.7,30.5 L67.7,29.4 L68.8,28.3 L69.8,27.3 L70.8,26.3 L71.9,25.4 L73.0,24.5 L74.0,23.6 L75.0,22.8 L76.1,22.0 L77.2,21.3 L78.2,20.6 L79.2,19.9 L80.3,19.3 L81.3,18.7 L82.4,18.2 L83.5,17.7 L84.5,17.3 L85.5,16.9 L86.6,16.5 L87.7,16.2 L88.7,16.0 L89.8,15.7 L90.8,15.5 L91.8,15.4 L92.9,15.3 L94.0,15.2 L95.0,15.2 L96.0,15.2 L97.1,15.3 L98.2,15.4 L99.2,15.5 L100.2,15.7 L101.3,16.0 L102.3,16.2 L103.4,16.5 L104.5,16.9 L105.5,17.3 L106.5,17.7 L107.6,18.2 L108.7,18.7 L109.7,19.3 L110.8,19.9 L111.8,20.6 L112.8,21.3 L113.9,22.0 L115.0,22.8 L116.0,23.6 L117.0,24.5 L118.1,25.4 L119.2,26.3 L120.2,27.3 L121.2,28.3 L122.3,29.4 L123.3,30.5 L124.4,31.7 L125.5,32.9 L126.5,34.1 L127.6,35.4 L128.6,36.7 L129.7,38.1 L130.7,39.5 L131.8,40.9 L132.8,42.4 L133.8,43.9 L134.9,45.5 L135.9,47.1 L137.0,48.8 L138.1,50.5 L139.1,52.2 L140.2,54.0 L141.2,55.9 L142.2,57.7 L143.3,59.6 L144.3,61.6 L145.4,63.6 L146.4,65.6 L147.5,67.7 L148.6,69.8 L149.6,72.0 L150.7,74.2 L151.7,76.4 L152.8,78.7 L153.8,81.1 L154.8,83.4 L155.9,85.8 L156.9,88.3 L158.0,90.8 L159.1,93.3 L160.1,95.9 L161.1,98.5 L162.2,101.2 L163.2,103.9 L164.3,106.7 L165.4,109.5 L166.4,112.3 L167.4,115.2 L168.5,118.1" fill="none" stroke="#191919" stroke-width="2"/><text x="95.0" y="86.6" fill="#257de0" font-size="10" text-anchor="middle" font-weight="600">A = 2x · y</text><text x="150.0" y="18.0" fill="#191919" font-size="10" text-anchor="middle">y = 12 − x²</text><text x="137.0" y="127.0" fill="#191919" font-size="9" text-anchor="middle">x</text><text x="53.0" y="127.0" fill="#191919" font-size="9" text-anchor="middle">−x</text></svg>',
    videos: [
      {
        id: "q7JTh2eOYlo",
        title: "Optimizasyon problemleri, giriş",
        minutes: 26,
      },
      {
        id: "3ItuAbdU--4",
        title: "Optimizasyon, örnek 1",
        minutes: 14,
      },
      {
        id: "q9a-_a5SfFM",
        title: "Optimizasyon, örnek 2",
        minutes: 8,
      },
      {
        id: "sSNgg07IeJ8",
        title: "Optimizasyon, örnek 3",
        minutes: 6,
      },
      {
        id: "PlKrwo6h8e8",
        title: "Optimizasyon, örnek 4",
        minutes: 6,
      },
      {
        id: "BnsVDBMEvyM",
        title: "Optimizasyon, örnek 5",
        minutes: 10,
      },
      {
        id: "3ARdMb_-L-o",
        title: "Optimizasyon, örnek 6",
        minutes: 7,
      },
      {
        id: "H3h3VXdYKxM",
        title: "Optimizasyon, örnek 7",
        minutes: 5,
      },
      {
        id: "OfdZ-eGkY6I",
        title: "Asimptot nedir?",
        minutes: 4,
      },
      {
        id: "RDFliZG-zbY",
        title: "Düşey asimptot",
        minutes: 7,
      },
      {
        id: "bSdAts-vr9E",
        title: "Yatay asimptot",
        minutes: 14,
      },
      {
        id: "POxzQiTaUGA",
        title: "Eğik asimptot",
        minutes: 13,
      },
      {
        id: "3qhOuclx43w",
        title: "Asimptot, soru 1",
        minutes: 13,
      },
      {
        id: "WjCJr17rLeg",
        title: "Asimptot, soru 2",
        minutes: 9,
      },
    ],
    tasks: [
      {
        id: "d7-t1",
        html: "Hipotenüsü 10√2 olan dik üçgenin alanı en fazla kaç br² olur?",
        exams: ["2010-2011 finali, 5. soru", "2023-2024 finali, 5. soru"],
        note: "s.135",
        answer:
          "b² + c² = 200, A = ½·b·√(200 − b²). A′ = 0 → b = 10. Dik kenarlar 10 ve 10, alan 50 br²",
      },
      {
        id: "d7-t2",
        html: "Alanı 36 cm² olan dikdörtgenin çevresi en az kaç cm olur?",
        exams: ["2011-2012 yaz okulu finali, 3. soru"],
        note: "s.136-137",
        answer: "a·b = 36, Ç = 2a + 72/a. Ç′ = 0 → a = 6. 6 × 6 kare, çevre 24 cm",
      },
      {
        id: "d7-t3",
        html: "Kâğıdın 24 cm²'lik kısmına yazı yazılacak. Alttan ve üstten 1,5 cm, sağdan ve soldan 1 cm boşluk bırakılırsa kâğıdın alanı en az kaç cm² olur?",
        exams: ["2012-2013 bütünlemesi, 4. soru"],
        note: "s.116-117",
        answer:
          "Yazı alanı: genişlik x, yükseklik 24/x. A = (x + 2)(24/x + 3), A′ = 0 → x = 4.<br>Yazı alanı 4 × 6, kâğıt 6 × 9, alan 54 cm²",
      },
      {
        id: "d7-t4",
        html: "y = x + 4, y = −x + 4 doğruları ve Ox ekseniyle sınırlanan bölgeye bir dikdörtgen çiziliyor. İki köşesi bu doğrular üzerinde, iki köşesi Ox ekseni üzerinde. Alanı en fazla kaç br² olur?",
        exams: ["2024-2025 finali, 7. soru"],
        note: "s.117",
        answer:
          "Köşeler (±x, 4 − x). A = 2x(4 − x), A′ = 8 − 4x = 0 → x = 2. Taban 4, yükseklik 2, alan 8 br²",
      },
      {
        id: "d7-t5",
        html: "İki köşesi y = 12 − x² parabolü, iki köşesi Ox ekseni üzerinde olan ve parabolün Ox ekseni üstündeki bölgesine çizilen dikdörtgenin alanı en fazla kaç br² olur?",
        exams: ["2011-2012 finali, 5. soru", "2025-2026 finali, 3. soru"],
        answer:
          "Köşeler (±x, 12 − x²), 0 < x < 2√3. A = 2x(12 − x²), A′ = 24 − 6x² = 0 → x = 2, A″(2) = −24 < 0, maksimum. Boyutlar 4 × 8, alan 32 br²",
      },
      {
        id: "d7-t6",
        html: "Kenarı 12 cm olan kare kartonun köşelerinden eş kareler kesilip üstü açık bir kutu yapılıyor. Kutunun hacmi en fazla kaç cm³ olur?",
        exams: [],
        note: "s.118",
        answer:
          "Kesilen karenin kenarı x. V = x(12 − 2x)², V′ = 0 → x = 2 (x = 6 olamaz). Hacim 128 cm³",
      },
      {
        id: "d7-t7",
        html: "y = x/(1 + x) eğrisinin asimptotlarını bul.",
        exams: [],
        note: "s.149",
        answer: "Düşey asimptot x = −1, yatay asimptot y = 1, eğik asimptot yok",
      },
      {
        id: "d7-t8",
        html: "y = (x² + x + 1)/(x − 1) eğrisinin asimptotlarını bul.",
        exams: ["2023-2024 finali, 8. soru"],
        answer:
          "Bölme: (x² + x + 1)/(x − 1) = x + 2 + 3/(x − 1)<br>Düşey asimptot x = 1, eğik asimptot y = x + 2, yatay asimptot yok",
      },
    ],
  },
  {
    no: 8,
    date: "2026-12-25",
    label: "25 Aralık Cuma",
    title: "Eğri çizimi",
    notes: "s.147-154",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><line x1="8" y1="78" x2="182" y2="78" stroke="#c9ced6"/><line x1="95" y1="6" x2="95" y2="124" stroke="#c9ced6"/><line x1="69.0" y1="6" x2="69.0" y2="124" stroke="#257de0" stroke-dasharray="4 3"/><line x1="121.0" y1="6" x2="121.0" y2="124" stroke="#257de0" stroke-dasharray="4 3"/><line x1="8" y1="64.0" x2="182" y2="64.0" stroke="#257de0" stroke-dasharray="4 3"/><path d="M9.2,62.6 L9.5,62.6 L9.8,62.6 L10.1,62.6 L10.4,62.5 L10.7,62.5 L11.0,62.5 L11.3,62.5 L11.6,62.5 L11.9,62.5 L12.2,62.5 L12.5,62.5 L12.8,62.4 L13.1,62.4 L13.4,62.4 L13.7,62.4 L14.0,62.4 L14.3,62.4 L14.6,62.4 L14.9,62.4 L15.2,62.3 L15.5,62.3 L15.8,62.3 L16.1,62.3 L16.4,62.3 L16.7,62.3 L17.0,62.3 L17.3,62.2 L17.6,62.2 L17.9,62.2 L18.2,62.2 L18.5,62.2 L18.8,62.2 L19.1,62.1 L19.4,62.1 L19.7,62.1 L20.0,62.1 L20.3,62.1 L20.6,62.1 L20.9,62.0 L21.2,62.0 L21.5,62.0 L21.8,62.0 L22.1,62.0 L22.4,61.9 L22.6,61.9 L22.9,61.9 L23.2,61.9 L23.5,61.9 L23.8,61.8 L24.1,61.8 L24.4,61.8 L24.7,61.8 L25.0,61.8 L25.3,61.7 L25.6,61.7 L25.9,61.7 L26.2,61.7 L26.5,61.6 L26.8,61.6 L27.1,61.6 L27.4,61.6 L27.7,61.5 L28.0,61.5 L28.3,61.5 L28.6,61.5 L28.9,61.4 L29.2,61.4 L29.5,61.4 L29.8,61.4 L30.1,61.3 L30.4,61.3 L30.7,61.3 L31.0,61.2 L31.3,61.2 L31.6,61.2 L31.9,61.1 L32.2,61.1 L32.5,61.1 L32.8,61.0 L33.1,61.0 L33.4,61.0 L33.7,60.9 L34.0,60.9 L34.3,60.9 L34.6,60.8 L34.9,60.8 L35.2,60.7 L35.5,60.7 L35.8,60.7 L36.1,60.6 L36.4,60.6 L36.7,60.5 L37.0,60.5 L37.3,60.4 L37.6,60.4 L37.9,60.3 L38.2,60.3 L38.5,60.2 L38.8,60.2 L39.1,60.1 L39.4,60.1 L39.7,60.0 L40.0,60.0 L40.3,59.9 L40.6,59.9 L40.9,59.8 L41.2,59.7 L41.5,59.7 L41.8,59.6 L42.1,59.5 L42.4,59.5 L42.7,59.4 L43.0,59.3 L43.3,59.3 L43.6,59.2 L43.9,59.1 L44.2,59.0 L44.5,59.0 L44.8,58.9 L45.1,58.8 L45.4,58.7 L45.7,58.6 L46.0,58.5 L46.3,58.4 L46.6,58.3 L46.9,58.2 L47.2,58.1 L47.5,58.0 L47.8,57.9 L48.1,57.8 L48.4,57.7 L48.7,57.6 L48.9,57.4 L49.2,57.3 L49.5,57.2 L49.8,57.1 L50.1,56.9 L50.4,56.8 L50.7,56.6 L51.0,56.5 L51.3,56.3 L51.6,56.1 L51.9,56.0 L52.2,55.8 L52.5,55.6 L52.8,55.4 L53.1,55.2 L53.4,55.0 L53.7,54.8 L54.0,54.6 L54.3,54.3 L54.6,54.1 L54.9,53.8 L55.2,53.6 L55.5,53.3 L55.8,53.0 L56.1,52.7 L56.4,52.3 L56.7,52.0 L57.0,51.7 L57.3,51.3 L57.6,50.9 L57.9,50.5 L58.2,50.0 L58.5,49.6 L58.8,49.1 L59.1,48.5 L59.4,48.0 L59.7,47.4 L60.0,46.7 L60.3,46.1 L60.6,45.3 L60.9,44.5 L61.2,43.7 L61.5,42.8 L61.8,41.8 L62.1,40.7 L62.4,39.5 L62.7,38.2 L63.0,36.8 L63.3,35.2 L63.6,33.5 L63.9,31.5 L64.2,29.3 L64.5,26.9 L64.8,24.0 L65.1,20.7 L65.4,16.9 L65.7,12.4" fill="none" stroke="#191919" stroke-width="2"/><path d="M72.4,121.2 L72.7,117.5 L72.9,114.2 L73.2,111.3 L73.4,108.8 L73.7,106.6 L74.0,104.6 L74.2,102.8 L74.5,101.1 L74.7,99.6 L75.0,98.3 L75.3,97.1 L75.5,95.9 L75.8,94.9 L76.0,93.9 L76.3,93.0 L76.6,92.2 L76.8,91.4 L77.1,90.7 L77.3,90.0 L77.6,89.4 L77.9,88.8 L78.1,88.2 L78.4,87.7 L78.6,87.2 L78.9,86.7 L79.2,86.3 L79.4,85.9 L79.7,85.5 L79.9,85.1 L80.2,84.7 L80.5,84.4 L80.7,84.1 L81.0,83.7 L81.2,83.5 L81.5,83.2 L81.8,82.9 L82.0,82.7 L82.3,82.4 L82.5,82.2 L82.8,82.0 L83.1,81.7 L83.3,81.5 L83.6,81.4 L83.8,81.2 L84.1,81.0 L84.4,80.8 L84.6,80.7 L84.9,80.5 L85.1,80.4 L85.4,80.2 L85.6,80.1 L85.9,79.9 L86.2,79.8 L86.4,79.7 L86.7,79.6 L86.9,79.5 L87.2,79.4 L87.5,79.3 L87.7,79.2 L88.0,79.1 L88.2,79.0 L88.5,78.9 L88.8,78.9 L89.0,78.8 L89.3,78.7 L89.5,78.6 L89.8,78.6 L90.1,78.5 L90.3,78.5 L90.6,78.4 L90.8,78.4 L91.1,78.3 L91.4,78.3 L91.6,78.2 L91.9,78.2 L92.1,78.2 L92.4,78.1 L92.7,78.1 L92.9,78.1 L93.2,78.1 L93.4,78.1 L93.7,78.0 L94.0,78.0 L94.2,78.0 L94.5,78.0 L94.7,78.0 L95.0,78.0 L95.3,78.0 L95.5,78.0 L95.8,78.0 L96.0,78.0 L96.3,78.0 L96.6,78.1 L96.8,78.1 L97.1,78.1 L97.3,78.1 L97.6,78.1 L97.9,78.2 L98.1,78.2 L98.4,78.2 L98.6,78.3 L98.9,78.3 L99.2,78.4 L99.4,78.4 L99.7,78.5 L99.9,78.5 L100.2,78.6 L100.5,78.6 L100.7,78.7 L101.0,78.8 L101.2,78.9 L101.5,78.9 L101.8,79.0 L102.0,79.1 L102.3,79.2 L102.5,79.3 L102.8,79.4 L103.1,79.5 L103.3,79.6 L103.6,79.7 L103.8,79.8 L104.1,79.9 L104.4,80.1 L104.6,80.2 L104.9,80.4 L105.1,80.5 L105.4,80.7 L105.6,80.8 L105.9,81.0 L106.2,81.2 L106.4,81.4 L106.7,81.5 L106.9,81.7 L107.2,82.0 L107.5,82.2 L107.7,82.4 L108.0,82.7 L108.2,82.9 L108.5,83.2 L108.8,83.5 L109.0,83.7 L109.3,84.1 L109.5,84.4 L109.8,84.7 L110.1,85.1 L110.3,85.5 L110.6,85.9 L110.8,86.3 L111.1,86.7 L111.4,87.2 L111.6,87.7 L111.9,88.2 L112.1,88.8 L112.4,89.4 L112.7,90.0 L112.9,90.7 L113.2,91.4 L113.4,92.2 L113.7,93.0 L114.0,93.9 L114.2,94.9 L114.5,95.9 L114.7,97.1 L115.0,98.3 L115.3,99.6 L115.5,101.1 L115.8,102.8 L116.0,104.6 L116.3,106.6 L116.6,108.8 L116.8,111.3 L117.1,114.2 L117.3,117.5 L117.6,121.2" fill="none" stroke="#191919" stroke-width="2"/><path d="M124.3,12.4 L124.6,16.9 L124.9,20.7 L125.2,24.0 L125.5,26.9 L125.8,29.3 L126.1,31.5 L126.4,33.5 L126.7,35.2 L127.0,36.8 L127.3,38.2 L127.6,39.5 L127.9,40.7 L128.2,41.8 L128.5,42.8 L128.8,43.7 L129.1,44.5 L129.4,45.3 L129.7,46.1 L130.0,46.7 L130.3,47.4 L130.6,48.0 L130.9,48.5 L131.2,49.1 L131.5,49.6 L131.8,50.0 L132.1,50.5 L132.4,50.9 L132.7,51.3 L133.0,51.7 L133.3,52.0 L133.6,52.3 L133.9,52.7 L134.2,53.0 L134.5,53.3 L134.8,53.6 L135.1,53.8 L135.4,54.1 L135.7,54.3 L136.0,54.6 L136.3,54.8 L136.6,55.0 L136.9,55.2 L137.2,55.4 L137.5,55.6 L137.8,55.8 L138.1,56.0 L138.4,56.1 L138.7,56.3 L139.0,56.5 L139.3,56.6 L139.6,56.8 L139.9,56.9 L140.2,57.1 L140.5,57.2 L140.8,57.3 L141.1,57.4 L141.3,57.6 L141.6,57.7 L141.9,57.8 L142.2,57.9 L142.5,58.0 L142.8,58.1 L143.1,58.2 L143.4,58.3 L143.7,58.4 L144.0,58.5 L144.3,58.6 L144.6,58.7 L144.9,58.8 L145.2,58.9 L145.5,59.0 L145.8,59.0 L146.1,59.1 L146.4,59.2 L146.7,59.3 L147.0,59.3 L147.3,59.4 L147.6,59.5 L147.9,59.5 L148.2,59.6 L148.5,59.7 L148.8,59.7 L149.1,59.8 L149.4,59.9 L149.7,59.9 L150.0,60.0 L150.3,60.0 L150.6,60.1 L150.9,60.1 L151.2,60.2 L151.5,60.2 L151.8,60.3 L152.1,60.3 L152.4,60.4 L152.7,60.4 L153.0,60.5 L153.3,60.5 L153.6,60.6 L153.9,60.6 L154.2,60.7 L154.5,60.7 L154.8,60.7 L155.1,60.8 L155.4,60.8 L155.7,60.9 L156.0,60.9 L156.3,60.9 L156.6,61.0 L156.9,61.0 L157.2,61.0 L157.5,61.1 L157.8,61.1 L158.1,61.1 L158.4,61.2 L158.7,61.2 L159.0,61.2 L159.3,61.3 L159.6,61.3 L159.9,61.3 L160.2,61.4 L160.5,61.4 L160.8,61.4 L161.1,61.4 L161.4,61.5 L161.7,61.5 L162.0,61.5 L162.3,61.5 L162.6,61.6 L162.9,61.6 L163.2,61.6 L163.5,61.6 L163.8,61.7 L164.1,61.7 L164.4,61.7 L164.7,61.7 L165.0,61.8 L165.3,61.8 L165.6,61.8 L165.9,61.8 L166.2,61.8 L166.5,61.9 L166.8,61.9 L167.1,61.9 L167.4,61.9 L167.6,61.9 L167.9,62.0 L168.2,62.0 L168.5,62.0 L168.8,62.0 L169.1,62.0 L169.4,62.1 L169.7,62.1 L170.0,62.1 L170.3,62.1 L170.6,62.1 L170.9,62.1 L171.2,62.2 L171.5,62.2 L171.8,62.2 L172.1,62.2 L172.4,62.2 L172.7,62.2 L173.0,62.3 L173.3,62.3 L173.6,62.3 L173.9,62.3 L174.2,62.3 L174.5,62.3 L174.8,62.3 L175.1,62.4 L175.4,62.4 L175.7,62.4 L176.0,62.4 L176.3,62.4 L176.6,62.4 L176.9,62.4 L177.2,62.4 L177.5,62.5 L177.8,62.5 L178.1,62.5 L178.4,62.5 L178.7,62.5 L179.0,62.5 L179.3,62.5 L179.6,62.5 L179.9,62.6 L180.2,62.6 L180.5,62.6 L180.8,62.6" fill="none" stroke="#191919" stroke-width="2"/><text x="125.0" y="122.0" fill="#257de0" font-size="9" text-anchor="start">x = 1</text><text x="176.0" y="60.0" fill="#257de0" font-size="9" text-anchor="end">y = 1</text></svg>',
    videos: [
      {
        id: "KVvx5ufL7m8",
        title: "Türev ile grafik çizme",
        minutes: 44,
      },
      {
        id: "OKopyuV8UKg",
        title: "Grafik çizme, örnek 1",
        minutes: 23,
      },
      {
        id: "bUmV2ltrJFo",
        title: "Grafik çizme, örnek 2",
        minutes: 15,
      },
      {
        id: "p874gqpZefc",
        title: "Grafik çizme, örnek 3",
        minutes: 29,
      },
      {
        id: "siOIIoVYYoY",
        title: "Grafik çizme, örnek 4",
        minutes: 24,
      },
      {
        id: "kzgNozeT8a4",
        title: "Grafik çizme, örnek 5",
        minutes: 22,
      },
    ],
    tasks: [
      {
        id: "d8-t1",
        html: "y = 3x − x³ grafiğini çiz.",
        exams: [],
        note: "s.150-151",
        answer:
          "Eksenleri (0, 0) ve (±√3, 0) noktalarında keser. Azalan (−∞, −1) ve (1, ∞), artan (−1, 1). x = −1'de yerel min −2, x = 1'de yerel max 2. Asimptotu yok.",
      },
      {
        id: "d8-t2",
        html: "y = (x² + x − 1)/(x − 1)² grafiğini çiz.",
        exams: ["2011-2012 finali, 8. soru"],
        note: "s.152-154",
        answer:
          "Düşey asimptot x = 1 (iki yanda y → +∞), yatay asimptot y = 1. y′ = (1 − 3x)/(x − 1)³. Azalan (−∞, 1/3) ve (1, ∞), artan (1/3, 1). x = 1/3'te yerel min −5/4. Eksenleri (0, −1) ve ((−1 ± √5)/2, 0) noktalarında keser.",
      },
      {
        id: "d8-t3",
        html: "y = x²/(x² − 1) grafiğini çiz.",
        exams: [
          "2010-2011 yaz okulu finali, 7b",
          "2022-2023 finali, 7a",
          "2025-2026 finali, 6. soru",
        ],
        answer:
          "Düşey asimptotlar x = −1 ve x = 1, yatay asimptot y = 1. y′ = −2x/(x² − 1)². Artan (−∞, −1) ve (−1, 0), azalan (0, 1) ve (1, ∞). x = 0'da yerel max 0. |x| > 1'de y > 1. Çift fonksiyon, y eksenine göre simetrik.",
      },
      {
        id: "d8-t4",
        html: "y = 4x/(x − 1)² grafiğini çiz. 2024-2025'te payda x² − 2x + 1 diye açık yazılmış.",
        exams: ["2011-2012 yaz okulu finali, 7. soru", "2024-2025 finali, 9. soru"],
        answer:
          "Düşey asimptot x = 1 (iki yanda y → +∞), yatay asimptot y = 0. y′ = −4(x + 1)/(x − 1)³. Azalan (−∞, −1) ve (1, ∞), artan (−1, 1). x = −1'de yerel min −1. Ekseni yalnız (0, 0)'da keser.",
      },
      {
        id: "d8-t5",
        html: "y = (x² + x + 1)/(x − 1) grafiğini çiz.",
        exams: ["2023-2024 finali, 8. soru"],
        answer:
          "Düşey asimptot x = 1, eğik asimptot y = x + 2. y′ = (x² − 2x − 2)/(x − 1)², kritik noktalar x = 1 ± √3. x = 1 − √3'te yerel max 3 − 2√3 ≈ −0,46, x = 1 + √3'te yerel min 3 + 2√3 ≈ 6,46. y eksenini (0, −1)'de keser, x eksenini kesmez.",
      },
      {
        id: "d8-t6",
        html: "y = (x² − 4)/(x + 1)² grafiğini çiz.",
        exams: ["2012-2013 finali, 7. soru"],
        answer:
          "Düşey asimptot x = −1 (iki yanda y → −∞), yatay asimptot y = 1. y′ = 2(x + 4)/(x + 1)³. Artan (−∞, −4) ve (−1, ∞), azalan (−4, −1). x = −4'te yerel max 4/3. Eksenleri (0, −4) ve (±2, 0) noktalarında keser.",
      },
    ],
    flag: "Notunda s.151: “Konveks konkav burada değil, ayrıca farklı soruda sorulacakmış.”",
  },
  {
    no: 9,
    date: "2026-12-26",
    label: "26 Aralık Cumartesi",
    title: "Notundaki 17 eski final ve bütünleme sorusu",
    notes: "Video yok. Notu kapat, kâğıda çöz, sonra notla karşılaştır.",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><rect x="40" y="26" width="20" height="20" rx="4" fill="#e3eefc" stroke="#257de0" stroke-width="2"/><path d="M44,36 L49,41 L57,31" fill="none" stroke="#257de0" stroke-width="2.5"/><rect x="70" y="33" width="80" height="6" rx="3" fill="#c9ced6"/><rect x="40" y="58" width="20" height="20" rx="4" fill="#e3eefc" stroke="#257de0" stroke-width="2"/><path d="M44,68 L49,73 L57,63" fill="none" stroke="#257de0" stroke-width="2.5"/><rect x="70" y="65" width="60" height="6" rx="3" fill="#c9ced6"/><rect x="40" y="90" width="20" height="20" rx="4" fill="#fff" stroke="#257de0" stroke-width="2"/><rect x="70" y="97" width="70" height="6" rx="3" fill="#c9ced6"/><text x="150.0" y="116.0" fill="#191919" font-size="11" text-anchor="middle" font-weight="600">17 soru</text></svg>',
    videos: [],
    tasks: [
      {
        id: "d9-t1",
        html: "y = 1/x için y<sup>(n)</sup>",
        note: "s.88",
        exams: ["2024-2025 finali, 4. soru"],
      },
      {
        id: "d9-t2",
        html: "x² + y² − 3xy + x − y = 0 türevi",
        note: "s.94",
        exams: ["2023-2024 finali, 3d"],
      },
      {
        id: "d9-t3",
        html: "x = t·sin t, y = t·cos t türevi",
        note: "s.94",
        exams: ["2024-2025 finali, 2c"],
      },
      {
        id: "d9-t4",
        html: "x &lt; 0 için 2sin x, x ≥ 0 için 3x² + 2x olan fonksiyonun x = 0'daki teğeti",
        note: "s.102-104",
        exams: ["2011-2012 finali, 3. soru"],
      },
      {
        id: "d9-t5",
        html: "24 cm²'lik yazı alanı olan kâğıt",
        note: "s.116",
        exams: ["2012-2013 bütünlemesi, 4. soru"],
      },
      {
        id: "d9-t6",
        html: "y = ±x + 4 doğruları arasındaki dikdörtgen",
        note: "s.117",
        exams: ["2024-2025 finali, 7. soru"],
      },
      {
        id: "d9-t7",
        html: "Hipotenüsü 10√2 olan dik üçgen",
        note: "s.135",
        exams: ["2023-2024 finali, 5. soru"],
      },
      {
        id: "d9-t8",
        html: "Alanı 36 cm² olan dikdörtgenin çevresi",
        note: "s.136",
        exams: ["2011-2012 yaz okulu finali, 3. soru"],
      },
      {
        id: "d9-t9",
        html: "y = x/(1 + x²) konkavlığı",
        note: "s.138",
        exams: ["2011-2012 finali, 4. soru"],
      },
      {
        id: "d9-t10",
        html: "lim<sub>x→1</sub> (ln x − x + 1)/(x² − 3x + 2)",
        note: "s.141",
        exams: ["2012-2013 finali, 6a"],
      },
      {
        id: "d9-t11",
        html: "lim<sub>x→0⁺</sub> ln(sin x)/ln(tan x)",
        note: "s.123-124",
        exams: ["2012-2013 bütünlemesi, 6a"],
      },
      {
        id: "d9-t12",
        html: "lim<sub>x→π/2</sub> (π² − 4x²)·tan x (soru listesinde)",
        note: "s.142",
        exams: ["2010-2011 yaz okulu finali, 6c"],
      },
      {
        id: "d9-t13",
        html: "lim<sub>x→0</sub> (1/x − 1/(eˣ − 1)) (soru listesinde)",
        note: "s.143",
        exams: ["2012-2013 finali, 6c"],
      },
      {
        id: "d9-t14",
        html: "lim<sub>x→∞</sub> (x − √(x² − x + 1)) (soru listesinde)",
        note: "s.143",
        exams: ["2012-2013 bütünlemesi, 6c"],
      },
      {
        id: "d9-t15",
        html: "lim<sub>x→0⁻</sub> (1 − 2ˣ)<sup>sin x</sup> (notta yön yazılmamış)",
        note: "s.145",
        exams: ["2025-2026 finali, 5b"],
      },
      {
        id: "d9-t16",
        html: "lim<sub>x→∞</sub> (ln x)<sup>1/x</sup>",
        note: "s.146",
        exams: ["2011-2012 yaz okulu finali, 6a"],
      },
      {
        id: "d9-t17",
        html: "y = (x² + x − 1)/(x − 1)² grafiği",
        note: "s.152",
        exams: ["2011-2012 finali, 8. soru"],
      },
    ],
  },
  {
    no: 10,
    date: "2026-12-27",
    label: "27 Aralık Pazar",
    title: "Süreklilik tekrarı ve deneme",
    notes: "Süreklilik vize konusu, son iki finalde çıktı.",
    figure:
      '<svg viewBox="0 0 190 130" aria-hidden="true"><circle cx="95" cy="62" r="44" fill="#e3eefc" stroke="#191919" stroke-width="2"/><line x1="95.0" y1="24.0" x2="95.0" y2="18.0" stroke="#191919" stroke-width="2"/><line x1="114.0" y1="29.1" x2="117.0" y2="23.9" stroke="#191919" stroke-width="2"/><line x1="127.9" y1="43.0" x2="133.1" y2="40.0" stroke="#191919" stroke-width="2"/><line x1="133.0" y1="62.0" x2="139.0" y2="62.0" stroke="#191919" stroke-width="2"/><line x1="127.9" y1="81.0" x2="133.1" y2="84.0" stroke="#191919" stroke-width="2"/><line x1="114.0" y1="94.9" x2="117.0" y2="100.1" stroke="#191919" stroke-width="2"/><line x1="95.0" y1="100.0" x2="95.0" y2="106.0" stroke="#191919" stroke-width="2"/><line x1="76.0" y1="94.9" x2="73.0" y2="100.1" stroke="#191919" stroke-width="2"/><line x1="62.1" y1="81.0" x2="56.9" y2="84.0" stroke="#191919" stroke-width="2"/><line x1="57.0" y1="62.0" x2="51.0" y2="62.0" stroke="#191919" stroke-width="2"/><line x1="62.1" y1="43.0" x2="56.9" y2="40.0" stroke="#191919" stroke-width="2"/><line x1="76.0" y1="29.1" x2="73.0" y2="23.9" stroke="#191919" stroke-width="2"/><line x1="95" y1="62" x2="109.1" y2="45.1" stroke="#191919" stroke-width="4" stroke-linecap="round"/><line x1="95" y1="62" x2="124.4" y2="79.0" stroke="#257de0" stroke-width="3" stroke-linecap="round"/><text x="95.0" y="124.0" fill="#191919" font-size="11" text-anchor="middle" font-weight="600">80 dakika</text></svg>',
    videos: [],
    tasks: [
      {
        id: "d10-t1",
        html: "x &lt; 3 için x² − 1, x ≥ 3 için 2ax olan fonksiyonun her yerde sürekli olması için a ne olmalıdır?",
        exams: ["2024-2025 finali, 1. soru"],
        answer: "x = 3'te iki parça eşit olmalı: 3² − 1 = 2a·3, yani a = 4/3",
      },
      {
        id: "d10-t2",
        html: "f(x) = (x³ − 1)/(x² − 1) hangi noktalarda süreksizdir, süreksizlik çeşidi nedir?",
        exams: ["2023-2024 finali, 2. soru"],
        answer:
          "x = 1'de limit 3/2, kaldırılabilir süreksizlik. x = −1'de sağ limit +∞, sol limit −∞, sonsuz süreksizlik.",
      },
      {
        id: "d10-t3",
        html: "Deneme 1: 2022-2023 finalini 80 dakika süre tutarak çöz.",
        exams: ["2022-2023 finali"],
      },
      {
        id: "d10-t4",
        html: "Deneme 2: 2025-2026 finalini 80 dakika süre tutarak çöz, sonra çözümle karşılaştır.",
        exams: ["2025-2026 finali"],
      },
      {
        id: "d10-t5",
        html: "Yanlış yaptığın soru türünün gününe dön, o günün sorularını yeniden çöz.",
        exams: [],
      },
      {
        id: "d10-t6",
        html: "Vakit kalırsa 2024-2025 ve 2023-2024 finalleri.",
        exams: ["2024-2025 finali", "2023-2024 finali"],
      },
    ],
  },
];
