export const contacts = {
  address: "Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi, 107A",
  phone: "+998 71 200 45 00",
  phoneHref: "tel:+998712004500",
  hours: "Dushanba–shanba, 09:00–20:00",
};

export const courses = [
  {
    id: "ielts",
    title: "IELTS Intensive",
    duration: "4 oy",
    rhythm: "Haftasiga 3 kun, 90 daqiqa",
    price: "890 000",
    summary:
      "Listening, Reading, Writing va Speaking bir tizimda. Har hafta mock test va shaxsiy izoh. Maqsad — 7.0 va undan yuqori.",
    featured: true,
  },
  {
    id: "frontend",
    title: "Frontend & AI dasturlash",
    duration: "6 oy",
    rhythm: "Haftasiga 3 kun, 2 soat",
    price: "1 250 000",
    summary:
      "Interfeys yasashni noldan o'rganasiz: HTML, CSS, JavaScript, React va sun'iy intellekt yordamchilari. Kurs oxirida tayyor portfolio.",
    featured: false,
  },
  {
    id: "design",
    title: "Grafik dizayn",
    duration: "4 oy",
    rhythm: "Haftasiga 3 kun, 90 daqiqa",
    price: "790 000",
    summary:
      "Figma, tipografika va brend uslubi. Logo, ijtimoiy tarmoq va taqdimot uchun buyurtmachiga ko'rsatadigan ishlar to'plami.",
    featured: false,
  },
] as const;

export type CourseId = (typeof courses)[number]["id"];

export const advantages = [
  {
    title: "Kichik guruhlar",
    text: "Har guruhda 10–12 nafar o'quvchi. Ustoz savolingizni keyinga qoldirmaydi.",
  },
  {
    title: "Amaliyot birinchi o'rinda",
    text: "Nazariya shu darsning o'zida mashq, mock test yoki loyihaga aylanadi.",
  },
  {
    title: "Natija kuzatiladi",
    text: "Har oy sinov va aniq keyingi qadam. 92% o'quvchi o'z maqsadiga yetadi.",
  },
  {
    title: "Mos jadval",
    text: "Ertalabki va kechki guruhlar. Ish yoki universitet bilan birga o'qish qulay.",
  },
];
