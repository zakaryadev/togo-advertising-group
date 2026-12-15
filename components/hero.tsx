import Link from "next/link";
import HeroScene from "@/components/HeroScene/HeroScene";
import { heroCopy, labels, type Locale } from "@/data/site";

const tickerData: Record<Locale, string> = {
  uz: "Tom va kranga reklama  •  Obyomli harf  •  Yorug'lik qutisi  •  LED ekran  •  Neon reklama  •  Yuguruvchi qator  •  Kontrajur yoritish  •  Fasad reklamasi  •  Tom ustiga logotip  •  Stella  •  Navigatsiya ko'rsatkichlari  •  Banner bosma  •  UV bosma  •  Poligrafiya  •  Roll Up  •  Press-wall  •  Suvenirlar  •  Avtomobil brendlash  •  ",
  ru: "Реклама на крышах и кранах  •  Объёмные буквы  •  Световые короба  •  LED экраны  •  Неоновая реклама  •  Бегущая строка  •  Контражурная подсветка  •  Фасадная реклама  •  Крышные установки  •  Стеллы  •  Навигация  •  Печать баннеров  •  УФ-печать  •  Полиграфия  •  Roll Up  •  Press-wall  •  Сувениры  •  Брендирование авто  •  ",
  en: "Rooftop & crane ads  •  3D letters  •  Lightboxes  •  LED screens  •  Neon signs  •  LED tickers  •  Backlit illumination  •  Facade branding  •  Rooftop signs  •  Pylons  •  Wayfinding  •  Banner printing  •  UV printing  •  Print production  •  Roll Up  •  Press-wall  •  Corporate gifts  •  Fleet branding  •  ",
};
const specificationLabels = { uz: ["BOSMA KENGLIGI", "BOSMA ANIQLIGI", "KONSTRUKSIYA KAFOLATI", "BALANDLIKDAGI MONTAJ"], ru: ["ШИРИНА ПЕЧАТИ", "РАЗРЕШЕНИЕ", "ГАРАНТИЯ КОНСТРУКЦИИ", "ВЫСОТНЫЙ МОНТАЖ"], en: ["PRINT WIDTH", "RESOLUTION", "STRUCTURE WARRANTY", "HEIGHT INSTALLATION"] } as const;

export default function Hero({ locale }: { locale: Locale }) {
  const copy = heroCopy;
  const specs = specificationLabels[locale];
  const ticker = tickerData[locale];

  return <>
    <section className="hero wrap" id="home">
      <div className="herotext">
        <span className="eyebrow">{copy.eyebrow[locale]}</span>
        <h1><span>{copy.title1[locale]} </span><em>{copy.title2[locale]}</em><span className="t3"> {copy.title3[locale]}</span></h1>
        <p className="lead">{copy.lead[locale]}</p>
        <div className="hbtns"><Link href={`/${locale}/aloqa`} className="cta">{labels.request[locale]}</Link><a href="https://price.togogroup.uz" target="_blank" rel="noreferrer" className="cta ghost">{copy.priceCatalog[locale]}</a></div>
      </div>
      <div className="scene" aria-hidden="true"><HeroScene lang={locale} /></div>
    </section>
    <div className="specs wrap"><div className="spec"><i>{specs[0]}</i><b>3.2 m</b></div><div className="spec"><i>{specs[1]}</i><b>1440 dpi</b></div><div className="spec"><i>{specs[2]}</i><b>12 {locale === "ru" ? "мес." : locale === "en" ? "months" : "oy"}</b></div><div className="spec"><i>{specs[3]}</i><b>{locale === "ru" ? "Кран и фасад" : locale === "en" ? "Crane & facade" : "Kran va fasad"}</b></div></div>
    <div className="mq bleed"><div><span>{ticker}</span><span>{ticker}</span></div></div>
  </>;
}
