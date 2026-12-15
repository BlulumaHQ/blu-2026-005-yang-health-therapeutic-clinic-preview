import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { useLang } from "@/contexts/LangContext";
import massageImg from "@/assets/yangs-health-hero-01.webp";
import acupunctureImg from "@/assets/yangs-health-acupuncture-01.webp";
import clinicImg from "@/assets/clinic-storefront.webp";

// H01 Flow Field. The header (72px) is transparent and runs over the hero, so every target below adds 72px
// and the copy keeps a top offset. Phone max(440, min(560, 100svh-72-120)) + 72 · tablet portrait min(70svh, 640) + 72 ·
// laptop/desktop min(80svh, 750, 100svh-72-64) + 72, never below 460 + 72.
const HERO_H =
  "h-[max(512px,min(632px,calc(100svh-120px)))] md:h-[calc(min(70svh,640px)+72px)] lg:h-[max(532px,min(calc(80svh+72px),822px,calc(100svh-64px)))]";

type Cta = { label: string; to?: string; href?: string };

const btnSolid = "inline-block px-7 py-3 bg-gold text-primary-foreground text-sm uppercase tracking-widest hover:opacity-90 transition-opacity";
const btnLine = "inline-block px-7 py-3 border border-gold text-gold text-sm uppercase tracking-widest hover:bg-gold hover:text-primary-foreground transition-colors";

function CtaLink({ c, cls }: { c: Cta; cls: string }) {
  return c.href ? <a href={c.href} className={cls}>{c.label}</a> : <Link to={c.to!} className={cls}>{c.label}</Link>;
}

function Copy({ eyebrow, title, body, main = false, primary, secondary }: {
  eyebrow: string; title: ReactNode; body: string; main?: boolean; primary: Cta; secondary?: Cta;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="container mx-auto flex h-full flex-col justify-center px-4 pb-14 pt-20 lg:pt-24">
      <div className="flex max-w-[620px] flex-col gap-4 md:gap-5 [@media(max-height:760px)]:gap-3">
        <p data-hero-in className="text-xs uppercase tracking-[0.3em] text-gold-light md:text-sm">{eyebrow}</p>
        <H data-hero-title className="font-heading text-[clamp(34px,min(5.6vw,8.4svh),76px)] font-light leading-[1.05] text-section-dark-foreground">
          {title}
        </H>
        <div data-hero-in className="h-px w-20 bg-gold" />
        <p data-hero-in className="max-w-[500px] text-sm leading-relaxed tracking-wide text-section-dark-foreground/80 md:text-base [@media(max-height:700px)]:hidden">{body}</p>
        <div data-hero-in className="flex flex-wrap gap-3 pt-1">
          <CtaLink c={primary} cls={btnSolid} />
          {secondary && <CtaLink c={secondary} cls={btnLine} />}
        </div>
      </div>
    </div>
  );
}

const HomeHero = () => {
  const { lang, t } = useLang();

  const slides = useMemo<HeroSlide[]>(() => [
    {
      kind: "designed", canvas: "flow", reveal: "fade", textFx: "chars",
      content: (
        <Copy
          main
          eyebrow={t("Yang's Health Therapeutic Clinic · Richmond", "百医堂健康治疗中心 · 列治文")}
          title={<>{t("Years of Experience.", "多年临床经验，")}<br /><span className="italic text-gold">{t("A Lifetime of Relaxation.", "一辈子的轻松自在。")}</span></>}
          body={t(
            "Acupuncture, TCM and registered massage therapy under one roof. Where pressure becomes pleasure.",
            "中医针灸与注册按摩一站式服务。把压力按走，把舒适留下。",
          )}
          primary={{ label: t("Book Your Visit", "预约就诊"), to: "/contact-us/" }}
          secondary={{ label: t("View Our Rates", "查看价格"), to: "/registered-massage-therapy/" }}
        />
      ),
    },
    {
      kind: "photo", src: massageImg, alt: t("Registered massage therapist working on a client's shoulders", "注册按摩治疗师为客人放松肩背"),
      reveal: "shutters", textFx: "blur",
      content: (
        <Copy
          eyebrow={t("01 · Registered Massage Therapy", "01 · 注册按摩治疗")}
          title={<>{t("Tight shoulders,", "肩颈紧绷，")}<br /><span className="italic text-gold">{t("finally let go.", "终于放松。")}</span></>}
          body={t(
            "Clinical massage for desk strain, over-used muscles and chronic pain, by a registered massage therapist.",
            "针对久坐劳损、肌肉过度使用和慢性疼痛，由注册按摩治疗师为您治疗。",
          )}
          primary={{ label: t("RMT Services", "按摩服务"), to: "/registered-massage-therapy/" }}
          secondary={{ label: t("Book Your Visit", "预约就诊"), to: "/contact-us/" }}
        />
      ),
    },
    {
      kind: "photo", src: acupunctureImg, alt: t("Acupuncture needles placed along the upper back", "针灸治疗"),
      reveal: "circle", textFx: "lines",
      content: (
        <Copy
          eyebrow={t("02 · Traditional Chinese Medicine", "02 · 传统中医")}
          title={<>{t("Acupuncture, cupping", "针灸、拔罐，")}<br /><span className="italic text-gold">{t("and moxibustion.", "还有艾灸。")}</span></>}
          body={t(
            "Restore flow along the meridians and ease pain with treatments from a licensed TCM practitioner.",
            "由注册中医师疏通经络、调和气血，缓解各类疼痛。",
          )}
          primary={{ label: t("TCM Services", "中医服务"), to: "/chinese-traditional-medicine/" }}
        />
      ),
    },
    {
      kind: "photo", src: clinicImg, alt: t("Yang's Health clinic storefront at Parker Place, Richmond", "百医堂诊所门面，列治文百家店"),
      reveal: "diagonal", textFx: "words",
      content: (
        <Copy
          eyebrow={t("03 · Parker Place, Richmond", "03 · 列治文百家店")}
          title={<>{t("Open 7 days.", "每天营业，")}<br /><span className="italic text-gold">{t("Direct billing.", "保险直接结算。")}</span></>}
          body={t(
            "10:00 AM – 9:00 PM at Unit 1140, 4380 No. 3 Rd. Extended health usually covers 70–100% of fees.",
            "营业时间 10:00 AM – 9:00 PM，地址 Unit 1140, 4380 No. 3 Rd。补充医疗保险通常可报销 70–100%。",
          )}
          primary={{ label: t("Call (604) 285-4968", "致电 (604) 285-4968"), href: "tel:6042854968" }}
          secondary={{ label: t("Directions", "交通路线"), to: "/contact-us/" }}
        />
      ),
    },
  ], [t]);

  return (
    <HeroStage
      key={lang}
      slides={slides}
      className={`bg-section-dark ${HERO_H}`}
      overlay="linear-gradient(90deg, rgba(31,26,21,.86) 0%, rgba(31,26,21,.62) 55%, rgba(31,26,21,.35) 100%), linear-gradient(180deg, rgba(31,26,21,.55) 0%, transparent 28%)"
      designedBg="radial-gradient(120% 100% at 85% 40%, #3a2e22 0%, #241d17 50%, #17120e 100%)"
      canvasColor="#d1a35c"
      accent="#d9a441"
    />
  );
};

export default HomeHero;
