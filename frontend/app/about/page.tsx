import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Target, Rocket, Heart, Zap, MessageCircle, Palette, Code2, LifeBuoy, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"
import { CTASection } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "О компании",
  description: "PIZHAMA — веб-студия в Актобе, работаем с 2020 года. Сайты под ключ, онлайн-запись, WhatsApp-боты и CRM для бизнеса. Лендинг от 3 дней, дизайн главной — бесплатно до оплаты.",
  keywords: ["о компании", "веб-студия Актобе", "разработка сайтов в Актобе", "PIZHAMA"],
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
}

// Only verifiable facts here: founding year, our offer and working hours.
const facts = [
  { value: "2020", label: "Работаем с этого года" },
  { value: "3 дня", label: "Запуск лендинга" },
  { value: "0 ₸", label: "Дизайн главной до оплаты" },
  { value: "9–22", label: "На связи ежедневно" },
]

const values = [
  {
    icon: Target,
    title: "Сайт должен приводить клиентов",
    description: "Делаем не «красиво ради красоты», а так, чтобы посетитель понял цену, доверился и оставил заявку",
  },
  {
    icon: Zap,
    title: "Быстро",
    description: "Лендинг запускаем за 3 дня, на сообщения отвечаем в рабочее время без долгих пауз",
  },
  {
    icon: Heart,
    title: "Честно",
    description: "Сначала показываем дизайн главной страницы бесплатно, оплата — только если вам нравится",
  },
  {
    icon: Rocket,
    title: "Не бросаем после запуска",
    description: "Поддерживаем и дорабатываем сайт, остаёмся на связи после запуска",
  },
]

const steps = [
  { icon: MessageCircle, title: "Заявка", desc: "Пишете в WhatsApp или оставляете заявку на сайте. Разбираемся в задаче и бесплатно оцениваем проект." },
  { icon: Palette, title: "Дизайн главной — бесплатно", desc: "Показываем, как будет выглядеть ваш сайт, ещё до оплаты." },
  { icon: Code2, title: "Разработка", desc: "Делаем сайт под телефон, подключаем заявки в WhatsApp, онлайн-запись, оплату или CRM — что нужно бизнесу." },
  { icon: LifeBuoy, title: "Запуск и поддержка", desc: "Публикуем сайт на вашем домене и остаёмся на связи: правки, доработки, поддержка." },
]

const projects: { name: string; city: string; desc: string; url?: string }[] = [
  { name: "Фляжка", city: "Актобе", desc: "Сайт магазина оборудования: каталог, галерея, отзывы и заявки в WhatsApp", url: "https://flyazhka-aktobe.vercel.app/" },
  { name: "Спасибокс", city: "Актобе", desc: "Сайт сервиса продуктовых боксов" },
  { name: "GLCompany", city: "Алматы", desc: "Корпоративный сайт компании: продукция, отзывы, документы", url: "https://glcompany.kz/" },
]

const tech = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "Node.js"]

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Hero */}
        <div className="max-w-4xl mb-20">
          <span className="text-primary font-medium mb-4 block">О компании</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Веб-студия в Актобе с 2020 года
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            PIZHAMA делает сайты под ключ, онлайн-запись, WhatsApp- и Telegram-ботов и CRM
            для малого и среднего бизнеса. Работаем в Актобе и удалённо по всему Казахстану.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/contacts">
                Обсудить проект
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Facts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {facts.map((fact) => (
            <div key={fact.label} className="glass rounded-xl p-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{fact.value}</div>
              <div className="text-sm text-muted-foreground">{fact.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Как мы думаем</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="glass rounded-xl p-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4">
                  <value.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Как мы работаем</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={step.title} className="glass rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="text-primary font-bold">{index + 1}</span>
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Real projects */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Проекты клиентов</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target={project.url ? "_blank" : undefined}
                rel={project.url ? "noopener noreferrer" : undefined}
                className={`glass rounded-xl p-6 ${project.url ? "hover:bg-primary/5 transition-colors" : ""}`}
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {project.city}
                </div>
                <h3 className="font-semibold text-lg mb-2">{project.name}</h3>
                <p className="text-sm text-muted-foreground">{project.desc}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Tech */}
        <div className="glass-strong rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="text-2xl font-bold mb-4">На чём делаем</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Современный стек: сайты быстро открываются с телефона, хорошо индексируются в Google и легко дорабатываются
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-80">
            {tech.map((item) => (
              <span key={item} className="text-lg font-semibold">{item}</span>
            ))}
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  )
}
