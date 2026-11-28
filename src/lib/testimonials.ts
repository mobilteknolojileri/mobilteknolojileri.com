/**
 * Reviews from https://bionluk.com/goldsword, newest first.
 * Copied word for word, typos included, so anyone can find the same text on the profile.
 * Last compared with the profile on 28 November 2026.
 */
export interface Testimonial {
  /** Bionluk username */
  user: string;
  profile: string;
  rating: number;
  text: string;
  /** Shown on the home page (six different people) */
  home?: true;
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    user: "enes4181",
    profile: "https://bionluk.com/enes4181",
    rating: 5,
    text: "Samsung Galaxy Tab A9 SM-X110 tabletin aşırı donmadan dolayı reset sonrası açılmama sorununu kısa sürede halletti. Güvenilir ve çözüm odaklı olduğu için kendisine çok teşekkür ederim. Tablet, telefonlarında yazılımsal sorunlar yaşayanların arkadaşa danışmasını tavsiye ederim.",
  },
  {
    user: "celaldemir2376",
    profile: "https://bionluk.com/celaldemir2376",
    rating: 5,
    text: "Ellerine sağlık daha önceden yaptığı bir projeye bi kaç ekleme yaptırdık hızlı bir şekilde teslim etti teşekkürler",
  },
  {
    user: "erenardic",
    profile: "https://bionluk.com/erenardic",
    rating: 5,
    text: "İşini hakkıyla yapan nadir yazılımcılardan. Gerçekten çok memnun kaldım. Diğer yazılımcıların yapamadığı, 2 ay bekllettiği, yarım yamalak bıraktığı işi sıfırdan yeniden 1 hafta da yaparak çok güzel bir iş çıkardı. Emeğinize sağlık. Kesinlikle temiz ve profesyonel bir iş istiyorsanız tavsiye ederim",
    home: true,
  },
  {
    user: "bicakli",
    profile: "https://bionluk.com/bicakli",
    rating: 5,
    text: "Şuana kadar karşılaştığım en ilgili, işini iyi bilen ve yapanlar arasında, isim düşerse kesinlikle tekrar geleceğim kişi. Tekraren çok teşekkür ederim, hızlı ve etkili bir şekilde halloldu. İşin dışında verdiğiniz tavsiyeler için de ayrıca teşekkür ederim.",
    home: true,
  },
  {
    user: "yakup02",
    profile: "https://bionluk.com/yakup02",
    rating: 5,
    text: "bu üçüncü çalışmamız ve hiç şaşırtmayan bir mükemmellik anlayışı gerçekten çok güzel olmuş her şey için teşekkür eder anlayışın için ayrıca teşekkür ederim daha fazla iş yapmak dileğiyle...",
    home: true,
  },
  {
    user: "celaldemir2376",
    profile: "https://bionluk.com/celaldemir2376",
    rating: 5,
    text: "Ellerine sağlık hızlı ve çok güzel bir site oldu tam istediğim gibi oldu",
  },
  {
    user: "ocbslim",
    profile: "https://bionluk.com/ocbslim",
    rating: 5,
    text: "Gercekten bilgili ve istenileni cok hizli sekilde sonuclandiran bir yazilimci. Kesinlikle islerinizi teslim edebilirsiniz. Bundan sonra hep beraber olacagiz. Tesekkür ederim.",
  },
  {
    user: "ardaras",
    profile: "https://bionluk.com/ardaras",
    rating: 5,
    text: "Hızlı dönüş, kaliteli iş. İstediklerimi gayet iyi anlayıp direkt yardımcı oldu. Anlaştığımız süreden de kısa sürede teslim etti. Çok saygılı biri. Yolun açık olsun.",
  },
  {
    user: "siete7",
    profile: "https://bionluk.com/siete7",
    rating: 5,
    text: "İletişim oldukça iyi. Tüm soruları cevap veriyor. Ekstra işler de olsa yardımcı olmaya çalışıyor. Kesinlikle tavsiye ederim.",
  },
  {
    user: "yakup02",
    profile: "https://bionluk.com/yakup02",
    rating: 5,
    text: "elinize emeğinize sağlık daha iyi ve büyük projelerde tekrar tekrar arayacağım isimsiniz kolay gelsin",
  },
  {
    user: "gokaymemis",
    profile: "https://bionluk.com/gokaymemis",
    rating: 5,
    text: "İşinde çok profesyonel ama bir o kadar mütevazi. Ellerine sağlık abi çok iyi iş çıkardın.",
  },
  {
    user: "celaldemir2376",
    profile: "https://bionluk.com/celaldemir2376",
    rating: 5,
    text: "Yakın süreçte 2 tane proje yaptırdım 2 projeyide sorunsuz ve kısa sürede bitirdi çok teşekkürler",
  },
  {
    user: "okankaf",
    profile: "https://bionluk.com/okankaf",
    rating: 5,
    text: "kafasi calisiyor. sizden tonla detay istemiyor. projeyi iyi kavriyor ve teknik mukemmellik haricinde fikir duzeyinde katki yapiyor. ikinci proje de cok basarili oldu ucuncuyu verdik",
  },
  {
    user: "okankaf",
    profile: "https://bionluk.com/okankaf",
    rating: 5,
    text: "basarili bir sonuc daha. 4ncu projeyi verdik",
    home: true,
  },
  {
    user: "yakup02",
    profile: "https://bionluk.com/yakup02",
    rating: 5,
    text: "istediğimden erken bitti soru cevap ilğili tüm sorunları ve diğer sorunlara odak tanıması güzeldi yine çalışmak isterim",
  },
  {
    user: "siete7",
    profile: "https://bionluk.com/siete7",
    rating: 5,
    text: "Sorunsuz bir alışveriş oldu. İstediklerim olduğu gibi yerine getirildi. Gönül rahatlığıyla iş yapabilirsiniz.",
  },
  {
    user: "okankaf",
    profile: "https://bionluk.com/okankaf",
    rating: 5,
    text: "basarili ve profesyonel freelancer. . projeyi anlastigimiz sekilde ve zamanda tamamladi",
  },
  {
    user: "erenardic",
    profile: "https://bionluk.com/erenardic",
    rating: 5,
    text: "2. İşimiz de de mükemmel bir iş çıkardı. Süpersiniz 🙏🏻",
  },
  {
    user: "ugurcancaglar",
    profile: "https://bionluk.com/ugurcancaglar",
    rating: 5,
    text: "Siparişi zamanında tamamladı. Projeyle kendi projesiymiş gibi ilgilendi. Çok teşekkür ederim 🙏",
    home: true,
  },
  {
    user: "ardaras",
    profile: "https://bionluk.com/ardaras",
    rating: 5,
    text: "Sürekli çalıştığım biri, her seferinde anlayışıyla ve desteğiyle beni kurtarıyor. Çok teşekkürler.",
    home: true,
  },
  {
    user: "visionsoftware",
    profile: "https://bionluk.com/visionsoftware",
    rating: 5,
    text: "Gayet iyi ve hızlı",
  },
  {
    user: "furkancelik530",
    profile: "https://bionluk.com/furkancelik530",
    rating: 5,
    text: "uygulama tasarımı işi verildi güzel bir iş çıkardı iletişimi iyiydi eline sağlık",
  },
  {
    user: "okankaf",
    profile: "https://bionluk.com/okankaf",
    rating: 5,
    text: "cok iyi",
  },
  {
    user: "okankaf",
    profile: "https://bionluk.com/okankaf",
    rating: 5,
    text: "super",
  },
];

export const HOME_TESTIMONIALS: readonly Testimonial[] = TESTIMONIALS.filter(
  (item) => item.home === true,
);

// The home section needs six different people
if (new Set(HOME_TESTIMONIALS.map((item) => item.user)).size !== HOME_TESTIMONIALS.length) {
  throw new Error("Two home testimonials come from the same user; remove one `home: true` flag.");
}

export const TESTIMONIAL_COUNT = TESTIMONIALS.length;

export const TESTIMONIAL_PEOPLE = new Set(TESTIMONIALS.map((item) => item.user)).size;

/** Returning customers: people with more than one review */
export const TESTIMONIAL_REPEAT_PEOPLE = Object.values(
  TESTIMONIALS.reduce<Record<string, number>>((counts, item) => {
    counts[item.user] = (counts[item.user] ?? 0) + 1;
    return counts;
  }, {}),
).filter((count) => count > 1).length;
