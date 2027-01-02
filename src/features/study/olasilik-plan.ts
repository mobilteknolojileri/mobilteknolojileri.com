export type Video = {
  id: string;
  title: string;
  minutes: number;
  /** Start of the part worth watching, in seconds */
  start?: number;
  /** End of the part worth watching, in seconds */
  end?: number;
  optional?: boolean;
};

export type Task = {
  id: string;
  text: string;
  detail?: string;
  answer?: string;
  optional?: boolean;
};

export type Day = {
  date: string;
  label: string;
  title: string;
  note?: string;
  videos: Video[];
  solve: Task[];
  proofs: Task[];
};

export const days: Day[] = [
  {
    date: "2027-01-01",
    label: "1 Ocak Cuma, akşam",
    title: "Gereken kadar integral",
    note: "Yanında dakika aralığı yazan videonun sadece o kısmını izle, kalanı gerekmiyor.",
    videos: [
      { id: "IiFc9w127Kw", title: "İntegral temel bilgiler", minutes: 12 },
      { id: "y-vBcb6k_vk", title: "Kuvvet kuralı ve toplam", minutes: 11, end: 630 },
      { id: "y-vBcb6k_vk", title: "e üzeri integrali", minutes: 4, start: 1080, end: 1330 },
      { id: "FhKnxSdSUko", title: "Belirli integral", minutes: 7, end: 420 },
      { id: "6HQV3zg4ExQ", title: "Kesikli olasılık dağılımı", minutes: 18 },
      { id: "o2FQh7NTUMc", title: "Rastgele değişken nedir", minutes: 14 },
    ],
    solve: [
      {
        id: "integral-kuvvet",
        text: "0’dan 2’ye 3x² integralini al.",
        answer: "İlkel fonksiyon x³. 2³ − 0³ = 8.",
      },
      {
        id: "integral-sabit",
        text: "0’dan 2’ye (3/8)x² integralini al.",
        answer:
          "İlkel fonksiyon x³/8. 8/8 − 0 = 1. Bir yoğunluk fonksiyonunun toplam alanı hep 1’dir.",
      },
      {
        id: "integral-ustel",
        text: "0’dan sonsuza 2e^(−2x) integralini al.",
        detail: "x sonsuza giderken e^(−2x) sıfır olur.",
        answer: "İlkel fonksiyon −e^(−2x). Sonsuzda 0, 0’da −1. 0 − (−1) = 1.",
      },
    ],
    proofs: [],
  },
  {
    date: "2027-01-02",
    label: "2 Ocak Cumartesi",
    title: "Kesikli değişkenler, beklenen değer ve varyans",
    videos: [
      { id: "tZJpvA1sp0Y", title: "Birikimli dağılım fonksiyonu nedir", minutes: 11 },
      { id: "i9eBGn5S4TY", title: "Kesikli dağılımdan birikimli dağılıma", minutes: 16 },
      { id: "xb2ahpnK-GU", title: "Kesikli dağılımda beklenen değer", minutes: 6 },
      { id: "hnIuXZTuQC8", title: "Kesikli dağılımda varyans", minutes: 7 },
      { id: "i0tmdxrAmDo", title: "Beklenen değer ve varyans özellikleri", minutes: 10 },
      { id: "zou2dA0-vD8", title: "Moment üreten fonksiyon nedir", minutes: 6 },
      { id: "29dgQx0Jzxs", title: "Moment üreten fonksiyon", minutes: 19 },
      {
        id: "j6xKiAiyZ58",
        title: "Moment üreten fonksiyonun özellikleri",
        minutes: 10,
        optional: true,
      },
      { id: "x7U2e_DcFaI", title: "Markov eşitsizliği", minutes: 8, optional: true },
      { id: "IKtjtUzkHa8", title: "Chebyshev eşitsizliği", minutes: 19, optional: true },
    ],
    solve: [
      { id: "07-once", text: "07 · Soru 1–15" },
      { id: "07-sira", text: "07 · Soru 16–28", optional: true },
      { id: "08-once", text: "08 · Soru 1–17" },
      { id: "08-sira", text: "08 · Soru 18–33", optional: true },
    ],
    proofs: [
      {
        id: "isp-varyans",
        text: "Var(X) = E[X²] − μ² ve Var(aX + b) = a² Var(X)",
        detail: "08 · Soru 2 ve 3",
      },
      { id: "isp-z", text: "E[Z] = 0 ve Var(Z) = 1", detail: "08 · Soru 6" },
      { id: "isp-kduzgun", text: "Kesikli düzgün dağılımın E ve Var’ı", detail: "08 · Soru 7" },
    ],
  },
  {
    date: "2027-01-03",
    label: "3 Ocak Pazar",
    title: "Binomdan Poisson’a kesikli dağılımlar",
    videos: [
      { id: "KUqamB3SuzI", title: "Bernoulli", minutes: 11 },
      { id: "jUYCpCQ9LoM", title: "Binom", minutes: 21 },
      { id: "sgIksH4rv1Q", title: "Hipergeometrik", minutes: 15 },
      { id: "SjnMmp19PDk", title: "Geometrik", minutes: 7 },
      { id: "39UGoYI96Q8", title: "Negatif binom", minutes: 7 },
      { id: "KKcvratByfs", title: "Negatif binomda E ve Var", minutes: 11 },
      { id: "6938zXG9FWU", title: "Poisson", minutes: 16 },
      { id: "r9Ef5t-3New", title: "Binoma Poisson yaklaşımı", minutes: 19 },
      { id: "dk5tybqB0OQ", title: "Bernoulli ispatı", minutes: 4, start: 594, optional: true },
      { id: "6DBmr8x4WWw", title: "Binom ispatı", minutes: 4, start: 1794, optional: true },
      { id: "D-zktG0XBmw", title: "Geometrikte E ve Var", minutes: 15, optional: true },
      { id: "nkxyua7d-Co", title: "Poisson ispatı", minutes: 10, start: 698, optional: true },
      { id: "O3lLFO9ZErU", title: "Hafızasızlık özelliği", minutes: 22, optional: true },
    ],
    solve: [
      { id: "09-once", text: "09 · Soru 1–20" },
      { id: "10-once", text: "10 · Soru 1–18" },
      { id: "09-sira", text: "09 · Soru 21–35", optional: true },
      { id: "10-sira", text: "10 · Soru 19–31", optional: true },
    ],
    proofs: [
      { id: "isp-binom", text: "Bernoulli ve binom: E ve Var", detail: "09 · Soru 1, 5 ve 6" },
      {
        id: "isp-hiper",
        text: "Hipergeometrik: E ve Var, binoma geçiş",
        detail: "09 · Soru 14 ve 15",
      },
      { id: "isp-geo", text: "Geometrik ve negatif binom: E ve Var", detail: "10 · Soru 2 ve 7" },
      {
        id: "isp-poisson",
        text: "Poisson: E = Var = λ, binomdan geçiş",
        detail: "10 · Soru 12 ve 14",
      },
    ],
  },
  {
    date: "2027-01-04",
    label: "4 Ocak Pazartesi",
    title: "Sürekli değişkenler",
    note: "Önce bunu bitir, günün kalanı Bilgisayar Bilimlerine Giriş’in.",
    videos: [
      { id: "l54iimVZF8M", title: "Sürekli olasılık dağılımı", minutes: 21 },
      { id: "W_EfvJkL9tc", title: "Yoğunluktan birikimli dağılıma", minutes: 11 },
      { id: "nAviwAbJ2qc", title: "Sürekli dağılımda beklenen değer", minutes: 5 },
      { id: "Qkk-GWHMKSU", title: "Sürekli dağılımda varyans", minutes: 7 },
      { id: "MFnvOTgyypA", title: "Sürekli dağılımda medyan", minutes: 6 },
    ],
    solve: [
      { id: "11-once", text: "11 · Soru 1–22" },
      { id: "11-sira", text: "11 · Soru 23–34", optional: true },
      { id: "bbg", text: "Bilgisayar Bilimlerine Giriş tekrarı" },
    ],
    proofs: [],
  },
  {
    date: "2027-01-05",
    label: "5 Ocak Salı, öğleden sonra",
    title: "Düzgün, üstel ve bütün ispatlar",
    videos: [
      { id: "c7NJSvwiZfg", title: "Sürekli düzgün dağılım", minutes: 14 },
      { id: "PRg0BPt9fDY", title: "Üstel dağılım", minutes: 20 },
      { id: "pWWSLhYSADQ", title: "Düzgün ispatı", minutes: 7, start: 599, optional: true },
      { id: "fT2iDa_Dzp0", title: "Üstel ispatı", minutes: 14, start: 964, optional: true },
      { id: "pRsroB7rvx8", title: "Bayes, örnek soru", minutes: 11, optional: true },
      {
        id: "_TYobV7Paug",
        title: "Koşullu olasılık ve bağımsız olaylar",
        minutes: 8,
        optional: true,
      },
      { id: "4udveIN-BD8", title: "Elektrik devresinde olasılık", minutes: 8, optional: true },
    ],
    solve: [
      { id: "12-once", text: "12 · Soru 1–15" },
      { id: "06-once", text: "06 · “Vakit kalırsa” çizgisine kadar" },
      { id: "05-once", text: "05 · “Vakit kalırsa” çizgisine kadar" },
      { id: "12-sira", text: "12 · Soru 16–29", optional: true },
    ],
    proofs: [
      { id: "isp-duzgun", text: "Sürekli düzgün: E ve Var", detail: "12 · Soru 1 ve 2" },
      { id: "isp-ustel", text: "Üstel: E ve Var", detail: "12 · Soru 7" },
      { id: "isp-geoustel", text: "Geometrikten üstele geçiş", detail: "12 · Soru 14" },
      { id: "isp-hepsi", text: "Önceki günlerin ispatlarını kâğıda bakmadan yeniden yaz" },
    ],
  },
  {
    date: "2027-01-06",
    label: "6 Ocak Çarşamba, sabah",
    title: "Son tekrar",
    note: "Yeni konu açma.",
    videos: [],
    solve: [
      { id: "son-not", text: "Final Öncesi notunu oku" },
      { id: "son-harita", text: "Dağılım haritası", detail: "12 numaralı PDF’in son sayfası" },
      { id: "son-yanlis", text: "Takıldığın soruları çözüme bakmadan yeniden dene" },
    ],
    proofs: [{ id: "son-ispat", text: "Takıldığın ispatları bir kez daha yaz" }],
  },
];
