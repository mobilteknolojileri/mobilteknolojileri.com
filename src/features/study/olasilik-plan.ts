export type Video = {
  /** YouTube video id */
  video: string;
  title: string;
  minutes: number;
  /** Start of the part worth watching, in seconds */
  start?: number;
  /** End of the part worth watching, in seconds */
  end?: number;
};

export type Task = {
  id: string;
  text: string;
  detail?: string;
  answer?: string;
};

/** Videos on the left, the questions they prepare for on the right */
export type Row = { videos: Video[]; tasks: Task[] };

export type Day = {
  date: string;
  label: string;
  title: string;
  note?: string;
  /** In working order */
  rows: Row[];
  /** Only if there is time left, not counted towards progress */
  extra?: Row;
};

export const days: Day[] = [
  {
    date: "2027-01-01",
    label: "1 Ocak Cuma, akşam",
    title: "Gereken kadar integral",
    note: "Yanında dakika aralığı yazan videonun sadece o kısmını izle, kalanı gerekmiyor.",
    rows: [
      {
        videos: [
          { video: "IiFc9w127Kw", title: "İntegral temel bilgiler", minutes: 12 },
          { video: "y-vBcb6k_vk", title: "Kuvvet kuralı ve toplam", minutes: 11, end: 630 },
          { video: "y-vBcb6k_vk", title: "e üzeri integrali", minutes: 4, start: 1080, end: 1330 },
          { video: "FhKnxSdSUko", title: "Belirli integral", minutes: 7, end: 420 },
        ],
        tasks: [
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
      },
      {
        videos: [
          { video: "6HQV3zg4ExQ", title: "Kesikli olasılık dağılımı", minutes: 18 },
          { video: "o2FQh7NTUMc", title: "Rastgele değişken nedir", minutes: 14 },
        ],
        tasks: [],
      },
    ],
  },
  {
    date: "2027-01-02",
    label: "2 Ocak Cumartesi",
    title: "Kesikli değişkenler, beklenen değer ve varyans",
    rows: [
      { videos: [], tasks: [{ id: "07-s1", text: "07 · Soru 1-2", detail: "Kütle fonksiyonu" }] },
      {
        videos: [
          { video: "tZJpvA1sp0Y", title: "Birikimli dağılım fonksiyonu nedir", minutes: 11 },
          { video: "i9eBGn5S4TY", title: "Kesikli dağılımdan birikimli dağılıma", minutes: 16 },
        ],
        tasks: [{ id: "07-s3", text: "07 · Soru 3-5", detail: "Dağılım fonksiyonu. İspat: 4" }],
      },
      {
        videos: [{ video: "xb2ahpnK-GU", title: "Kesikli dağılımda beklenen değer", minutes: 6 }],
        tasks: [{ id: "07-s6", text: "07 · Soru 6", detail: "Beklenen değer" }],
      },
      {
        videos: [
          { video: "hnIuXZTuQC8", title: "Kesikli dağılımda varyans", minutes: 7 },
          { video: "i0tmdxrAmDo", title: "Beklenen değer ve varyans özellikleri", minutes: 10 },
        ],
        tasks: [
          {
            id: "07-s7",
            text: "07 · Soru 7-11",
            detail: "Varyans, rastgele değişkenin fonksiyonu",
          },
          { id: "07-s12", text: "07 · Soru 12-15", detail: "Temel kesikli dağılımlar" },
        ],
      },
      {
        videos: [],
        tasks: [
          {
            id: "08-s1",
            text: "08 · Soru 1-5",
            detail: "Doğrusallık, hesap formülü, ölçekleme. İspat: 1, 2, 3, 4",
          },
          {
            id: "08-s6",
            text: "08 · Soru 6-8",
            detail: "Standartlaştırma, kesikli düzgün, kuyruk formülü. İspat: 6, 7",
          },
          {
            id: "08-s9",
            text: "08 · Soru 9-11",
            detail: "Momentler, çarpıklık ve basıklık. İspat: 9",
          },
        ],
      },
      {
        videos: [
          { video: "zou2dA0-vD8", title: "Moment üreten fonksiyon nedir", minutes: 6 },
          { video: "29dgQx0Jzxs", title: "Moment üreten fonksiyon", minutes: 19 },
        ],
        tasks: [
          { id: "08-s12", text: "08 · Soru 12-14", detail: "Moment üreten fonksiyon" },
          { id: "08-s15", text: "08 · Soru 15-17", detail: "Jensen, Markov ve Chebyshev" },
        ],
      },
    ],
    extra: {
      videos: [
        { video: "x7U2e_DcFaI", title: "Markov eşitsizliği", minutes: 8 },
        { video: "IKtjtUzkHa8", title: "Chebyshev eşitsizliği", minutes: 19 },
        { video: "j6xKiAiyZ58", title: "Moment üreten fonksiyonun özellikleri", minutes: 10 },
      ],
      tasks: [
        { id: "07-s16", text: "07 · Soru 16-28" },
        { id: "08-s18", text: "08 · Soru 18-33" },
      ],
    },
  },
  {
    date: "2027-01-03",
    label: "3 Ocak Pazar",
    title: "Binomdan Poisson’a kesikli dağılımlar",
    rows: [
      {
        videos: [{ video: "KUqamB3SuzI", title: "Bernoulli", minutes: 11 }],
        tasks: [{ id: "09-s1", text: "09 · Soru 1", detail: "Bernoulli. İspat: 1" }],
      },
      {
        videos: [{ video: "jUYCpCQ9LoM", title: "Binom", minutes: 21 }],
        tasks: [
          { id: "09-s2", text: "09 · Soru 2-4", detail: "Binom. İspat: 2" },
          { id: "09-s5", text: "09 · Soru 5-7", detail: "Binomda E ve Var. İspat: 5, 6" },
          { id: "09-s8", text: "09 · Soru 8-11", detail: "Mod ve toplamsallık. İspat: 8, 11" },
        ],
      },
      {
        videos: [{ video: "sgIksH4rv1Q", title: "Hipergeometrik", minutes: 15 }],
        tasks: [
          { id: "09-s12", text: "09 · Soru 12-14", detail: "Hipergeometrik. İspat: 14" },
          {
            id: "09-s15",
            text: "09 · Soru 15-20",
            detail: "Hipergeometrikten binoma, özet tablosu. İspat: 15",
          },
        ],
      },
      {
        videos: [{ video: "SjnMmp19PDk", title: "Geometrik", minutes: 7 }],
        tasks: [
          { id: "10-s1", text: "10 · Soru 1-6", detail: "Geometrik, hafızasızlık. İspat: 1, 2" },
        ],
      },
      {
        videos: [
          { video: "39UGoYI96Q8", title: "Negatif binom", minutes: 7 },
          { video: "KKcvratByfs", title: "Negatif binomda E ve Var", minutes: 11 },
        ],
        tasks: [{ id: "10-s7", text: "10 · Soru 7-10", detail: "Negatif binom. İspat: 7" }],
      },
      {
        videos: [{ video: "6938zXG9FWU", title: "Poisson", minutes: 16 }],
        tasks: [{ id: "10-s11", text: "10 · Soru 11-13", detail: "Poisson. İspat: 12" }],
      },
      {
        videos: [{ video: "r9Ef5t-3New", title: "Binoma Poisson yaklaşımı", minutes: 19 }],
        tasks: [
          { id: "10-s14", text: "10 · Soru 14-15", detail: "Binomdan Poisson’a. İspat: 14" },
          { id: "10-s16", text: "10 · Soru 16-18", detail: "Poisson süreci" },
        ],
      },
    ],
    extra: {
      videos: [
        { video: "dk5tybqB0OQ", title: "Bernoulli ispatı", minutes: 4, start: 594 },
        { video: "6DBmr8x4WWw", title: "Binom ispatı", minutes: 4, start: 1794 },
        { video: "D-zktG0XBmw", title: "Geometrikte E ve Var", minutes: 15 },
        { video: "nkxyua7d-Co", title: "Poisson ispatı", minutes: 10, start: 698 },
        { video: "O3lLFO9ZErU", title: "Hafızasızlık özelliği", minutes: 22 },
      ],
      tasks: [
        { id: "09-s21", text: "09 · Soru 21-35" },
        { id: "10-s19", text: "10 · Soru 19-31" },
      ],
    },
  },
  {
    date: "2027-01-04",
    label: "4 Ocak Pazartesi",
    title: "Sürekli değişkenler",
    note: "Önce bunu bitir, günün kalanı Bilgisayar Bilimlerine Giriş’in.",
    rows: [
      {
        videos: [],
        tasks: [{ id: "11-s1", text: "11 · Soru 1-3", detail: "Gereken kadar integral" }],
      },
      {
        videos: [
          { video: "l54iimVZF8M", title: "Sürekli olasılık dağılımı", minutes: 21 },
          { video: "W_EfvJkL9tc", title: "Yoğunluktan birikimli dağılıma", minutes: 11 },
        ],
        tasks: [{ id: "11-s4", text: "11 · Soru 4-10", detail: "Yoğunluk ve dağılım fonksiyonu" }],
      },
      {
        videos: [
          { video: "nAviwAbJ2qc", title: "Sürekli dağılımda beklenen değer", minutes: 5 },
          { video: "Qkk-GWHMKSU", title: "Sürekli dağılımda varyans", minutes: 7 },
        ],
        tasks: [
          { id: "11-s11", text: "11 · Soru 11-16", detail: "Beklenen değer ve varyans. İspat: 11" },
        ],
      },
      {
        videos: [{ video: "MFnvOTgyypA", title: "Sürekli dağılımda medyan", minutes: 6 }],
        tasks: [
          { id: "11-s17", text: "11 · Soru 17-19", detail: "Yüzdelik, medyan ve mod" },
          { id: "11-s20", text: "11 · Soru 20-22", detail: "Dönüşüm ve karma dağılımlar" },
        ],
      },
      { videos: [], tasks: [{ id: "bbg", text: "Bilgisayar Bilimlerine Giriş tekrarı" }] },
    ],
    extra: { videos: [], tasks: [{ id: "11-s23", text: "11 · Soru 23-34" }] },
  },
  {
    date: "2027-01-05",
    label: "5 Ocak Salı, öğleden sonra",
    title: "Düzgün, üstel ve bütün ispatlar",
    rows: [
      {
        videos: [{ video: "c7NJSvwiZfg", title: "Sürekli düzgün dağılım", minutes: 14 }],
        tasks: [
          {
            id: "12-s1",
            text: "12 · Soru 1-6",
            detail: "Düzgün dağılım, sabit içeren yoğunluk. İspat: 1, 2",
          },
        ],
      },
      {
        videos: [{ video: "PRg0BPt9fDY", title: "Üstel dağılım", minutes: 20 }],
        tasks: [
          {
            id: "12-s7",
            text: "12 · Soru 7-12",
            detail: "Üstel, hafızasızlık, Poisson süreci. İspat: 7",
          },
          {
            id: "12-s13",
            text: "12 · Soru 13-15",
            detail: "Dönüşüm, geometrikten üstele, dağılım haritası. İspat: 14",
          },
        ],
      },
      {
        videos: [],
        tasks: [
          {
            id: "06-once",
            text: "06 · “Vakit kalırsa” çizgisine kadar",
            detail: "Bağımsız olaylar",
          },
        ],
      },
      {
        videos: [],
        tasks: [
          {
            id: "05-once",
            text: "05 · “Vakit kalırsa” çizgisine kadar",
            detail: "Toplam olasılık ve Bayes",
          },
        ],
      },
      {
        videos: [],
        tasks: [
          {
            id: "isp-hepsi",
            text: "Bütün E ve Var ispatlarını bakmadan boş kâğıda yaz",
            detail: "08 · 2, 3, 6, 7 | 09 · 1, 5, 6, 14, 15 | 10 · 2, 7, 12, 14 | 12 · 1, 2, 7, 14",
          },
        ],
      },
    ],
    extra: {
      videos: [
        { video: "pWWSLhYSADQ", title: "Düzgün ispatı", minutes: 7, start: 599 },
        { video: "fT2iDa_Dzp0", title: "Üstel ispatı", minutes: 14, start: 964 },
        { video: "pRsroB7rvx8", title: "Bayes, örnek soru", minutes: 11 },
        { video: "_TYobV7Paug", title: "Koşullu olasılık ve bağımsız olaylar", minutes: 8 },
        { video: "4udveIN-BD8", title: "Elektrik devresinde olasılık", minutes: 8 },
      ],
      tasks: [{ id: "12-s16", text: "12 · Soru 16-29" }],
    },
  },
  {
    date: "2027-01-06",
    label: "6 Ocak Çarşamba, sabah",
    title: "Son tekrar",
    note: "Yeni konu açma.",
    rows: [
      {
        videos: [],
        tasks: [
          { id: "son-not", text: "Final Öncesi notunu oku" },
          {
            id: "son-harita",
            text: "Dağılım haritası",
            detail: "Çözümlü 12 PDF’inin son sayfası (s. 34)",
          },
          { id: "son-yanlis", text: "Takıldığın soruları çözüme bakmadan yeniden dene" },
          { id: "son-ispat", text: "Takıldığın ispatları bir kez daha yaz" },
        ],
      },
    ],
  },
];
