import { DAYS as archive, type StudyDay, type StudyTask } from "./plan-data";

const videos = (day: number, ...positions: number[]) =>
  positions.map((position) => {
    const video = archive[day - 1]!.videos[position - 1]!;
    return { ...video, key: video.key ?? `d${day}-v${position}`, optional: true };
  });

type FinalTask = StudyTask & { pages: string; solutionPage?: string };
type FinalDay = Omit<StudyDay, "tasks"> & { tasks: FinalTask[] };

function practice(
  id: string,
  pages: string,
  html: string,
  solutionPage?: string,
  optional = false,
): FinalTask {
  return { id: `final26-${id}`, html, exams: [], optional, pages, solutionPage };
}

export const DAYS: FinalDay[] = [
  {
    no: 1,
    date: "2026-12-25",
    label: "25 Aralık Cuma",
    title: "Türev kuralını seç, sonra işlemi yap",
    notes:
      "5 saat net · Sürelere ihtiyaç duyduğun videolar dahil. Her blokta önce soruyu dene. Kuralı seçemediğinde ilgili videoyu aç ve örneği durdurup kendin tamamla.",
    flag: "Son işlem ne? Toplamda terimleri ayır. Çarpımda iki katkıyı topla. Bölümde paydanın karesini unutma. İç içe fonksiyonda dış türevi iç türevle çarp.",
    info: "İlk turda 6 kuraldan en az 5’ini seç. Daha azsa 15 dakika yalnız karıştırdığın iki türü karşılaştır. Sonra teğet ve yaklaşık değere geç.",
    figure: archive[2]!.figure,
    videos: [...videos(3, 4, 3, 8), ...videos(4, 15, 16, 5, 1), ...videos(5, 1, 5, 6)],
    tasks: [
      {
        ...practice(
          "secim",
          "1–9",
          "15 dk · İşlem yapmadan her ifadenin ilk kuralını yaz.<br>① x³ + sin x　② x² sin x　③ sin(x²)<br>④ (sin x)²　⑤ sin x / x　⑥ xˣ",
        ),
        answer:
          "① Toplam　② Çarpım　③ Zincir, dışı sinüs　④ Zincir, dışı kare　⑤ Bölüm　⑥ Logaritmik türev (x &gt; 0).",
      },
      practice(
        "temel",
        "1–6",
        "40 dk · Kuvvet ve zincir. 1.2, 1.3, 2.1, 2.2 ve 2.4’ü çöz. Her iç fonksiyonun altını çiz.",
      ),
      practice(
        "carpim",
        "7–12",
        "45 dk · 3.1–3.4’ü çöz. Sonra 4.1 ve 4.2’de yalnız dış türevi yazıp iç türevle çarp.",
        "1",
      ),
      practice(
        "log",
        "16–18",
        "35 dk · 6.2 ve 6.3’te sabit tabanla değişken tabanı karşılaştır. Sonra x^(ln x) türevini bakmadan al.",
        "4",
      ),
      practice(
        "teget",
        "13–15",
        "35 dk · Önce f(a), sonra f′(a). 5.3 ve 5.4’te teğet ile normali yaz. Bir çıkmışla kontrol et.",
        "16",
      ),
      practice(
        "yaklasik",
        "25–27",
        "25 dk · √7 ve ln(0,98) için yakın sayıyı seç, farkın işaretini kontrol et ve yaklaşımı hesapla.",
        "15",
      ),
      practice(
        "kapali",
        "19–21",
        "40 dk · xy ve y² terimlerini ayrı türet. 7.3, 7.4 ve ilk çıkmışta y′ terimlerini topla.",
        "5",
      ),
      practice(
        "param",
        "22–24",
        "30 dk · 8.2, 8.4 ve 2025 finalini çöz. Dikey hız üstte, yatay hız altta.",
        "7",
      ),
      practice(
        "limitilk",
        "28–30",
        "35 dk · Önce yerine koy. 10.1–10.4’te hangi limitlerde L’Hôpital kullanılabildiğini belirle, sonuçları bul.",
        "9",
      ),
    ],
  },
  {
    no: 2,
    date: "2026-12-26",
    label: "26 Aralık Cumartesi",
    title: "Limitler ve birinci türevin yorumu",
    notes:
      "Bu gece sadece iki video izle. Önce giriş (5 dk 45 sn), ardından birinci türevin yorumu (29 dk 21 sn). Toplam 35 dk 6 sn.",
    flag: "f′ artıdan eksiye geçerse yerel maksimum, eksiden artıya geçerse yerel minimum vardır. İşaret değişmiyorsa x³ örneğini hatırla.",
    info: "Limitler ve yerel–mutlak ayrımı tamam. İkinci videodan sonra bırak. Defter çalışması pazar sabahı 10.00’da başlayacak.",
    figure: archive[5]!.figure,
    videos: [...videos(5, 9, 8, 10), ...videos(6, 4, 1, 2)],
    tasks: [
      practice(
        "limit",
        "28–33",
        "55 dk · 0/0, çarpım ve fark. 10.4, 11.1–11.4’ü çöz. Köklerde eşlenik, kesirlerde ortak payda dene.",
        "11",
      ),
      practice(
        "us",
        "34–36",
        "35 dk · Defterden iki üslü limit çöz. ln y limitinden sonra e üzeri sonucu yaz.",
        "13",
      ),
    ],
  },
  {
    no: 3,
    date: "2026-12-27",
    label: "27 Aralık Pazar",
    title: "Türev uygulamaları, grafikler ve 2026 finali",
    notes:
      "Kısa plan 6 sa 45 dk, tam plan 8 sa 15 dk. Kısa planda 11.45’te 13. bölümden çık, 14.00’te optimizasyonu bitir ve 15.30’daki örneği atla. 16.45’te kendi çizimine, 20.00’de provaya başla.",
    flag: "Büküm için f″ işaret değiştirmeli ve nokta eğri üzerinde olmalı. Grafikte tanımsız noktaların iki tarafını ayrı incele.",
    info: "17.45–20.00 yemek ve dinlenme. 2026 finalini çözümsüz aç. Çözüm sayfalarına 21.30’da bak.",
    figure: archive[7]!.figure,
    videos: [...videos(6, 5, 9), ...videos(7, 1, 9, 10, 11, 12), ...videos(8, 2)],
    tasks: [
      practice(
        "ekstrem",
        "40–42",
        "10.00–10.35 · Aralıkta mutlak max-min videosunu izle (14 dk). Ardından 14.1–14.4’ü çöz. Önce f′ işaret tablosunu kur. Kapalı aralıkta uçların ve içteki kritik noktaların f değerlerini karşılaştır.",
      ),
      practice(
        "ikinciyorum",
        "37–39",
        "10.35–11.00 · İkinci türevin yorumu. Konkav, konveks ve büküm videosunu izle. 13.1 ve 13.2’de f′ ile f″ işaretlerinin ne anlattığını ayır.",
      ),
      practice(
        "egri",
        "37–39",
        "11.15–12.00 · 13.3–13.6’yı çöz. x + 1/x için sıfırın neden büküm noktası olmadığını açıkla.",
        "18",
      ),
      practice(
        "alan",
        "43–45",
        "13.00–14.15 · Optimizasyona giriş videosunu izle. Önce 15.1’i, sonra 15.5’teki dikdörtgeni çöz. Alanı tek değişkene indir.",
        "19",
      ),
      practice(
        "asimptot",
        "50–53",
        "14.30–15.15 · Asimptot videolarını izle. Düşey ve yatay asimptotları bul. Eğik asimptot için s. 58’e bak.",
      ),
      practice(
        "grafikornek",
        "46–49",
        "15.30–16.30 · Grafik çizimi örneğini izle. Çizimden önce videoyu durdurup kökleri, kritik noktaları ve işaret tablosunu kendin çıkar.",
        undefined,
        true,
      ),
      practice(
        "ikigrafik",
        "46–53",
        "16.45–17.45 · Bir polinom ve bir rasyonel grafik çiz. x³ − x ile başla. Ardından x²/(x²−1) grafiğini üç dal halinde çiz.",
        "21",
      ),
      practice(
        "final2026",
        "",
        "20.00–21.15 · 2 Ocak 2026 finalinin altı sorusunu süre tutarak çöz. Takıldığını işaretle ve ikinci turda dön.",
      ),
      practice(
        "kontrol2026",
        "",
        "21.30–22.15 · Çözümleri karşılaştır. 1. soru s. 1, 4, 5, 7 · 2. soru s. 16 · 3. soru s. 19 · 4. soru s. 18 · 5. soru s. 11, 13 · 6. soru s. 21.",
        "1",
      ),
      practice(
        "yanlis2026",
        "",
        "22.15–22.45 · İki yanlışı boş kâğıtta yeniden çöz. Hâlâ takıldığın adımları sabaha ayır.",
      ),
      practice(
        "grafik",
        "54–57",
        "Ek 30 dk · Logaritmik ve üstel grafiklerden birer örnek incele.",
        "24",
        true,
      ),
    ],
  },
  {
    no: 4,
    date: "2026-12-28",
    label: "28 Aralık Pazartesi",
    title: "Sınav sabahı · Genel Matematik I · 13.00",
    notes:
      "D-103 / D-202 · 11.50’de çalışmayı bırak. Yemek ve ulaşım için zaman ayır. Yeni konu açma.",
    figure: archive[2]!.figure,
    videos: [],
    tasks: [
      practice(
        "final2025",
        "",
        "09.00–10.00 · 2025 finalinden 2c (parametrik türev), 5 (teğet), 8b (limit) ve 9 (grafik). Çözümler sırasıyla s. 7, 16, 13 ve 21.",
        "7",
      ),
      practice(
        "final2024",
        "",
        "10.15–11.00 · 2024 finalinden 3c (türev), 6b (limit) ve 8 (grafik). Çözümler sırasıyla s. 4, 13 ve 22.",
        "4",
      ),
      practice(
        "sabahyanlis",
        "",
        "11.00–11.30 · Pazar gecesi işaretlediğin soruları çözüme bakmadan yeniden dene.",
      ),
      practice(
        "sabahozet",
        "",
        "11.30–11.50 · Sınav Sabahı Özet Kartı’nı oku. Türev kuralları, belirsizlikler ve grafik çizim sırasını hatırla.",
      ),
    ],
  },
];
