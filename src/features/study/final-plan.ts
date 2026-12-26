import { DAYS as archive, type StudyDay, type StudyTask } from "./plan-data";

const videos = (day: number, ...positions: number[]) =>
  positions.map((position) => {
    const video = archive[day - 1]!.videos[position - 1]!;
    return { ...video, key: video.key ?? `d${day}-v${position}`, optional: true };
  });

type FinalTask = StudyTask & { questions?: string };
type FinalDay = Omit<StudyDay, "tasks"> & { tasks: FinalTask[] };

function practice(id: string, html: string, questions?: string): FinalTask {
  return { id: `final26-${id}`, html, questions, exams: [] };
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
          "15 dk · İşlem yapmadan her ifadenin ilk kuralını yaz.<br>① x³ + sin x　② x² sin x　③ sin(x²)<br>④ (sin x)²　⑤ sin x / x　⑥ xˣ",
        ),
        answer:
          "① Toplam　② Çarpım　③ Zincir, dışı sinüs　④ Zincir, dışı kare　⑤ Bölüm　⑥ Logaritmik türev (x &gt; 0).",
      },
      practice(
        "temel",
        "40 dk · Kuvvet ve zincir. 1.2, 1.3, 2.1, 2.2 ve 2.4’ü çöz. Her iç fonksiyonun altını çiz.",
      ),
      practice(
        "carpim",
        "45 dk · 3.1–3.4’ü çöz. Sonra 4.1 ve 4.2’de yalnız dış türevi yazıp iç türevle çarp.",
      ),
      practice(
        "log",
        "35 dk · 6.2 ve 6.3’te sabit tabanla değişken tabanı karşılaştır. Sonra 6.4’te x^(ln x) türevini bakmadan al.",
      ),
      practice(
        "teget",
        "35 dk · Önce f(a), sonra f′(a). 5.3 ve 5.4’te teğet ile normali yaz. 5.5 veya 5.6 ile kontrol et.",
      ),
      practice(
        "yaklasik",
        "25 dk · 9.5 ve 9.6 · √7 ve ln(0,98) için yakın sayıyı seç, farkın işaretini kontrol et ve yaklaşımı hesapla.",
      ),
      practice(
        "kapali",
        "40 dk · xy ve y² terimlerini ayrı türet. 7.3–7.5’te y′ terimlerini topla.",
      ),
      practice("param", "30 dk · 8.2, 8.4 ve 8.5’i çöz. Dikey hız üstte, yatay hız altta."),
      practice(
        "limitilk",
        "35 dk · Önce yerine koy. 10.1–10.4’te hangi limitlerde L’Hôpital kullanılabildiğini belirle, sonuçları bul.",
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
    info: "Limitler ve yerel–mutlak ayrımı tamam. İkinci videodan sonra bırak.",
    figure: archive[5]!.figure,
    videos: [...videos(5, 9, 8, 10), ...videos(6, 4, 1, 2)],
    tasks: [
      practice(
        "limit",
        "55 dk · 0/0, çarpım ve fark. 10.4, 11.1–11.4’ü çöz. Köklerde eşlenik, kesirlerde ortak payda dene.",
      ),
      practice(
        "us",
        "35 dk · 12.1–12.6 arasından iki üslü limit çöz. ln y limitinden sonra e üzeri sonucu yaz.",
      ),
    ],
  },
  {
    no: 3,
    date: "2026-12-27",
    label: "27 Aralık Pazar",
    title: "Türev uygulamaları, grafikler ve 2026 finali",
    notes: "",
    figure: archive[7]!.figure,
    videos: [...videos(6, 9, 5), ...videos(7, 1), ...videos(8, 2), ...videos(7, 10, 11, 12)],
    tasks: [
      practice("limit123", "Üslü limiti yeniden çöz ve cevabını kontrol et.", "Alıştırma 12.3"),
      practice("egri", "Konkav, konveks ve büküm", "Alıştırma 13.1–13.6"),
      practice("ekstrem", "Yerel ve mutlak maksimum, minimum", "Alıştırma 14.1–14.6"),
      practice("alan", "Optimizasyon", "Alıştırma 15.1–15.6"),
      practice("polinom", "Polinom grafikleri", "Alıştırma 16.1–16.6"),
      practice("ikigrafik", "Rasyonel grafikler ve asimptotlar", "Alıştırma 17.1–17.6"),
      practice("final2026", "2026 finalini çözüme bakmadan çöz.", "Sorular 1–6"),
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
        "09.00–10.00 · 2025 finalinden 2c (parametrik türev), 5 (teğet), 8b (limit) ve 9 (grafik).",
      ),
      practice("final2024", "10.15–11.00 · 2024 finalinden 3c (türev), 6b (limit) ve 8 (grafik)."),
      practice(
        "sabahyanlis",
        "11.00–11.30 · Pazar gecesi işaretlediğin soruları çözüme bakmadan yeniden dene.",
      ),
      practice(
        "sabahozet",
        "11.30–11.50 · Sınav Sabahı Özet Kartı’nı oku. Türev kuralları, belirsizlikler ve grafik çizim sırasını hatırla.",
      ),
    ],
  },
];
