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
    title: "Dört limit türü, ekstremum ve iki grafik",
    notes:
      "6 saat net · Sabah türev ve limit, öğleden sonra işaret tablosu ve problemler, akşam grafik. Her 45–50 dakikadan sonra mola ver.",
    flag: "f′ işareti yükseliş ve inişi, f″ işareti eğriliği gösterir. Büküm için f″ işaret değiştirmeli ve nokta eğrinin üzerinde olmalı.",
    info: "Süre daralırsa kâğıt problemini pazar gününe bırak. Üslü limiti ve polinom grafiğini bugün en az bir kez bitir.",
    figure: archive[5]!.figure,
    videos: [
      ...videos(5, 9, 8, 10),
      ...videos(6, 4, 9),
      ...videos(7, 1, 9, 10, 11),
      ...videos(8, 2),
      ...videos(7, 12),
    ],
    tasks: [
      {
        ...practice(
          "karisik",
          "1–24",
          "30 dk · Önce kuralı yaz, sonra türet. ① sin(3x²)　② x² cos x　③ x/(x+2)　④ y=xˣ (x &gt; 0)　⑤ x²+y²=9　⑥ x=t², y=t³. En az 5 doğru hedefle.",
        ),
        answer:
          "① 6x cos(3x²)　② 2x cos x − x² sin x　③ 2/(x+2)²　④ xˣ(ln x+1)　⑤ −x/y (y ≠ 0)　⑥ 3t/2 (t ≠ 0).",
      },
      practice(
        "limit",
        "28–33",
        "55 dk · 0/0, çarpım ve fark. 10.4, 11.1–11.4 ve bir çıkmış çöz. Köklerde eşlenik, kesirlerde ortak payda dene.",
        "11",
      ),
      practice(
        "us",
        "34–36",
        "35 dk · İki kolay üslü limit ve bir çıkmış çöz. ln y limitinden sonra e üzeri sonucu yaz.",
        "13",
      ),
      practice(
        "ekstrem",
        "40–42",
        "35 dk · 14.2–14.4’ü çöz. Yerel ekstremum için işaret değişimini, mutlak ekstremum için uçları da kontrol et.",
        "18",
      ),
      practice(
        "egri",
        "37–39",
        "35 dk · 13.4 ve 2026 finalindeki x + 1/x için ikinci türev tablosu kur. Sıfırın neden büküm olmadığını açıkla.",
        "18",
      ),
      practice(
        "alan",
        "43–45",
        "55 dk · Parabolün altında dikdörtgen ve hipotenüsü verilen üçgen. Şekli çiz, alanı tek değişkene indir, en büyük değeri bul.",
        "19",
      ),
      practice(
        "polinom",
        "46–49",
        "45 dk · 3x − x³ ile x³ − x grafiklerini kökler, ekstremum ve uç yönleriyle çiz.",
        "22",
      ),
      practice(
        "oran",
        "50–53",
        "50 dk · Düşey ve yatay asimptotlardan başla. x²/(x²−1) grafiğini üç dal halinde çiz.",
        "21",
      ),
      practice(
        "tekrar",
        "13–36",
        "20 dk · Cuma gününden kalan üç yanlışı kapalı defterle yeniden çöz.",
      ),
      practice(
        "kagit",
        "62",
        "Ek 20 dk · 2013 bütünlemesindeki kâğıt problemini iç ve dış dikdörtgen çizerek çöz.",
        "19",
        true,
      ),
    ],
  },
  {
    no: 3,
    date: "2026-12-27",
    label: "27 Aralık Pazar",
    title: "Son hafta grafikleri ve 85 dakikalık prova",
    notes:
      "5 saat 30 dk net · Sabah grafikler, öğleden sonra deneme, akşam eksikleri kapatma. İlk turda en iyi bildiğin soruları seç.",
    flag: "Prova hedefi 14 alt sorudan en az 11’ini yardım almadan bitirmek. Finalin puanlama ve seçim kurallarını sınav kâğıdından kontrol et.",
    info: "Denemede türev ve limite 30 dk, teğet ve eğriliğe 10 dk, ekstremum ve probleme 15 dk, grafiklere 25 dk, kontrole 5 dk ayır.",
    figure: archive[7]!.figure,
    videos: videos(8, 4),
    tasks: [
      practice(
        "pazarturev",
        "19–24",
        "30 dk · Cuma en çok karışan iki kuralı ve bir kapalı, bir parametrik türevi yeniden çöz.",
        "5",
      ),
      practice(
        "grafik",
        "54–57",
        "30 dk · Logaritmada iç ifadenin pozitif olduğu aralığı bul. Üstel fonksiyonun iki tek yanlı limitini yaz.",
        "24",
      ),
      practice(
        "son",
        "58–60",
        "60 dk · Son hafta çizilen üç grafik. Önce x−1/x ve yansıması, sonra üstel ve logaritmik grafikler. Tanımsız aralığı tara.",
        "26",
      ),
      practice(
        "deneme",
        "64–69",
        "85 dk · 14 alt soruyu çöz. Çözümleri kapalı tut. Takıldığın soruyu işaretleyip ikinci turda dön.",
      ),
      practice(
        "kontrol",
        "112–116",
        "35 dk · Her yanlışa kural seçimi, işlem veya süre etiketi koy. İlk hatalı satırı yeniden yaz.",
      ),
      practice(
        "yanlis",
        "64–69",
        "50 dk · En çok zorlandığın üç soruyu boş kâğıtta yeniden çöz. Sonra her biri için benzer bir çıkmış dene.",
        "1",
      ),
      practice(
        "sonkarma",
        "61–63",
        "40 dk · Teğet ve normal, büküm, kâğıt problemi ve bir türev çöz. Kâğıt problemini dün yaptıysan ikinci bir limit çöz.",
        "18",
      ),
    ],
  },
  {
    no: 4,
    date: "2026-12-28",
    label: "28 Aralık Pazartesi",
    title: "Sınav sabahı · Genel Matematik I · 13.00",
    notes: "D-103 / D-202 · 40 dakika. Yeni konu açma. Sınavda önce seçim ve puan yönergesini oku.",
    figure: archive[2]!.figure,
    videos: [],
    tasks: [
      practice("sabahkural", "4–9", "8 dk · Zincir, çarpım ve bölümden birer kısa türev çöz."),
      practice("sabah1", "13–15", "7 dk · Bir teğet ve normal yaz.", "16"),
      practice("sabah2", "25–36", "12 dk · √7, bir 0/0 ve bir üslü limit çöz.", "15"),
      practice(
        "sabah3",
        "37–49",
        "13 dk · Bir ikinci türev tablosu ve bir polinom taslağı çiz. Son hafta grafiklerinin asimptotlarını hatırla.",
        "26",
      ),
    ],
  },
];
