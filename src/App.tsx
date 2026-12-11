import { motion } from 'framer-motion';
import { Wifi, Radio, Headphones, ArrowRight, Mail, Phone, Github, Facebook, Youtube, Send, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-karma-accent to-karma-lime flex items-center justify-center">
            <span className="text-white font-bold text-lg">K</span>
          </div>
          <span className="text-xl font-bold text-white">the<span className="text-karma-accent-light">Karma</span></span>
        </a>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-karma-muted hover:text-karma-accent-light transition-colors text-sm">О нас</a>
          <a href="#services" className="text-karma-muted hover:text-karma-accent-light transition-colors text-sm">Услуги</a>
          <a href="#why-us" className="text-karma-muted hover:text-karma-accent-light transition-colors text-sm">Почему мы</a>
          <a href="#contacts" className="text-karma-muted hover:text-karma-accent-light transition-colors text-sm">Контакты</a>
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          <a href="https://app.the-karma.com/" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-karma-accent to-karma-lime text-white text-sm font-medium hover:opacity-90 transition-opacity">
            Войти
          </a>
        </div>
        
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {mobileOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass-strong border-t border-karma-border"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            <a href="#about" onClick={() => setMobileOpen(false)} className="text-karma-muted hover:text-karma-accent-light transition-colors">О нас</a>
            <a href="#services" onClick={() => setMobileOpen(false)} className="text-karma-muted hover:text-karma-accent-light transition-colors">Услуги</a>
            <a href="#why-us" onClick={() => setMobileOpen(false)} className="text-karma-muted hover:text-karma-accent-light transition-colors">Почему мы</a>
            <a href="#contacts" onClick={() => setMobileOpen(false)} className="text-karma-muted hover:text-karma-accent-light transition-colors">Контакты</a>
            <a href="https://app.the-karma.com/" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-karma-accent to-karma-lime text-white text-sm font-medium text-center">
              Войти
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-karma-accent/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-karma-lime/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-karma-accent/3 rounded-full blur-[100px]" />
      </div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(34,197,94,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.3) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <div className="w-2 h-2 rounded-full bg-karma-accent animate-pulse" />
            <span className="text-sm text-karma-muted">Более 1700 объектов в РФ, СНГ и за рубежом</span>
          </div>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
        >
          <span className="text-white">the</span>
          <span className="gradient-text">Karma</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-karma-muted max-w-3xl mx-auto mb-4 italic"
        >
          "Выполняй свою работу наилучшим образом, не привязывая труд к материальному вознаграждению"
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base text-karma-muted/60 max-w-2xl mx-auto mb-12"
        >
          Название берёт своё начало из увлечения индийской философией, совпавшего по времени с желанием проверить, насколько это возможно — без инвестиций и административного ресурса — на незнакомом рынке построить источник дохода.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#services" className="px-8 py-4 rounded-xl bg-gradient-to-r from-karma-accent to-karma-lime text-white font-medium hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center gap-2">
            Наши услуги <ArrowRight size={18} />
          </a>
          <a href="#contacts" className="px-8 py-4 rounded-xl glass text-white font-medium hover:bg-white/5 transition-all flex items-center justify-center gap-2">
            Связаться с нами
          </a>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="text-karma-accent animate-bounce" size={24} />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeInUp}>
            <span className="text-karma-accent text-sm font-medium uppercase tracking-wider mb-4 block">Кто мы?</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Два человека.<br />
              <span className="gradient-text">Техническая и коммерческая</span> компетенции.
            </h2>
            <p className="text-karma-muted text-lg leading-relaxed mb-6">
              Мы стоим у истоков wifi-маркетинга в РФ. Когда мы начинали, в мире было всего 4 компании, занимающихся wifi-авторизацией.
            </p>
            <p className="text-karma-muted text-lg leading-relaxed">
              В начале 2013 мы подключили первые объекты — Baga bar и Oki-Doki на Новокузнецкой. К началу 2026 года на нашем ПО работает более <span className="text-white font-semibold">1700 объектов</span> в РФ, СНГ и за рубежом.
            </p>
          </motion.div>
          
          <motion.div variants={scaleIn} className="relative">
            <div className="glass rounded-2xl p-8 glow">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4">
                  <div className="text-4xl font-bold gradient-text mb-2">12+</div>
                  <div className="text-karma-muted text-sm">Лет опыта</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-4xl font-bold gradient-text mb-2">1700+</div>
                  <div className="text-karma-muted text-sm">Объектов</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-4xl font-bold gradient-text mb-2">4</div>
                  <div className="text-karma-muted text-sm">Первые в мире</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-4xl font-bold gradient-text mb-2">∞</div>
                  <div className="text-karma-muted text-sm">Карма</div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-karma-accent/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-karma-lime/10 rounded-full blur-2xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Quotes() {
  const quotes = [
    { text: "Expect the best, prepare the worst, capitalize on what comes", author: "Zig Ziglar" },
    { text: "You don't close a sale, you open a relationship if you want to build a long-term successful enterprise", author: "Patricia Fripp" },
    { text: "Obstacles can't stop you, problems can't stop you, most of all other people can't stop you, only you can stop you", author: "Jeffrey Gitomer" },
  ];
  
  return (
    <section className="py-16 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-karma-accent/3 to-transparent" />
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {quotes.map((quote, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="glass rounded-xl p-6 hover:border-karma-accent/30 transition-all group"
            >
              <div className="text-karma-accent text-3xl mb-3 opacity-50 group-hover:opacity-100 transition-opacity">"</div>
              <p className="text-karma-muted italic text-sm leading-relaxed mb-4">{quote.text}</p>
              <p className="text-karma-lime text-sm font-medium">— {quote.author}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: <Wifi size={28} />,
      title: "Wi-Fi Авторизация",
      subtitle: "Wi-Fi «Раздающий»",
      description: "Классический вариант получения Wi-Fi в соответствии с законодательством РФ, по номеру телефона, а также его маркетинговые разновидности: через социальные сети, показ видеоролика, проведение опроса, с последующим редиректом на сайт или страницу в соцсети.",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      icon: <Radio size={28} />,
      title: "Wi-Fi Сканер",
      subtitle: "Wi-Fi «Слушающий»",
      description: "«Прослушивание» воздуха на предмет отправляемых устройствами пакетов с уникальным физическим идентификатором — MAC-адресом. Собранные MAC-адреса отправляются на рекламные площадки для показа контекстной рекламы.",
      gradient: "from-lime-500 to-green-600",
      note: "Фактически перестало работать в связи с рандомизацией MAC-адресов"
    },
    {
      icon: <Headphones size={28} />,
      title: "Wi-Fi Консалтинг",
      subtitle: "Технический и Коммерческий",
      description: "За 12+ лет мы увидели множество подходов к Wi-Fi, методов его монетизации и технологий продвижения. Можем поделиться опытом — по телефону (бесплатно) или приняв участие в проекте.",
      gradient: "from-teal-500 to-green-600"
    }
  ];
  
  return (
    <section id="services" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-karma-accent text-sm font-medium uppercase tracking-wider mb-4 block">Что мы делаем?</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Три основных <span className="gradient-text">направления</span>
          </h2>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="glass rounded-2xl p-8 hover:border-karma-accent/30 transition-all group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />
              
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
              <p className="text-karma-accent-light text-sm mb-4">{service.subtitle}</p>
              <p className="text-karma-muted text-sm leading-relaxed mb-4">{service.description}</p>
              
              {service.note && (
                <p className="text-xs text-karma-lime/80 italic mt-2">{service.note}</p>
              )}
              
              <a href="#contacts" className="inline-flex items-center gap-2 text-karma-accent-light text-sm font-medium hover:text-white transition-colors mt-4">
                Узнать больше <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyUs() {
  const reasons = [
    {
      icon: "💎",
      title: "Мы ценим каждое взаимодействие",
      description: "Мы ни разу не пользовались рекламой. Если Вы про нас услышали — это значит, что кто-то нас порекомендовал, а значит наши вложения в труд нашли отклик."
    },
    {
      icon: "🔌",
      title: "API",
      description: "Wi-Fi — специфическая область ИТ. Вы можете воспользоваться нашим опытом, чтобы интегрировать этот источник данных в Вашу CRM или иную платформу достаточно быстро."
    },
    {
      icon: "🏢",
      title: "Авторизация для разных типов локаций",
      description: "Функционал полностью закрывает потребности соответствия сетей Wi-Fi законам РФ, а также потребности маркетинга в генерации лидов."
    },
    {
      icon: "🤝",
      title: "Индивидуальный подход",
      description: "Любой обратившийся к нам — заказчик, партнёр, провайдер, разработчик, конкурент — любые запросы рассматриваются осознанно и внимательно."
    },
    {
      icon: "💻",
      title: "Участие в разработке",
      description: "В области авторизации и Wi-Fi мы можем действительно усилить и обогатить опытом разработку смежных продуктов."
    },
    {
      icon: "🛡️",
      title: "Независимость",
      description: "Проект строился только на вложениях собственного времени и сил. Развитие шло естественно и органично, давая стабильность и возможность выбирать, с кем работать."
    }
  ];
  
  return (
    <section id="why-us" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-karma-accent/3 to-transparent" />
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-karma-accent text-sm font-medium uppercase tracking-wider mb-4 block">Почему мы?</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Более <span className="gradient-text">12 лет</span> в сфере Wi-Fi маркетинга
          </h2>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="glass rounded-xl p-6 hover:border-karma-accent/30 transition-all group"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">{reason.icon}</div>
              <h3 className="text-lg font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-karma-muted text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-10 md:p-14 relative overflow-hidden glow"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-karma-accent/5 rounded-full blur-3xl" />
          
          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <Github size={28} className="text-white" />
              <h2 className="text-2xl md:text-3xl font-bold text-white">Open-Source история</h2>
            </div>
            
            <p className="text-karma-muted text-lg leading-relaxed mb-6">
              Часто нас спрашивают, почему же всё-таки вы стали open-source? Короткий и простой ответ — <em className="text-white">да потому, что никто не сможет разобраться, как оно на самом деле работает!</em>
            </p>
            
            <p className="text-karma-muted leading-relaxed mb-6">
              Нам начали писать много писем из разных стран мира с просьбой объяснить, что и как у нас устроено. В 2022 мы убрали код с GitHub и теперь предоставляем решение на коммерческой основе — только тем, кому это действительно интересно.
            </p>
            
            <p className="text-karma-muted leading-relaxed mb-8">
              Мы не бросаем этих людей на произвол судьбы, а шагаем рядом, слушаем и слышим обратную связь, и помогаем в пределах нашей узкой, но глубокой компетенции.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="https://github.com/the-karma" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 border border-karma-accent/20 text-white hover:bg-karma-accent/10 transition-all">
                <Github size={18} /> GitHub
              </a>
              <a href="#contacts" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-karma-accent to-karma-lime text-white hover:opacity-90 transition-all">
                Обсудить проект <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Clients() {
  const clients = [
    "Almatel", "iFlat", "Ташыр", "АКАДО", "ИнтИнформ",
    "Алма-ТВ", "RM.com", "Hyundai", "Toyota", "МГИМО", "Myata"
  ];
  
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-karma-accent text-sm font-medium uppercase tracking-wider mb-4 block">Партнёры</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Нам <span className="gradient-text">доверяют</span>
          </h2>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          {clients.map((client, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className="glass rounded-xl px-6 py-4 hover:border-karma-accent/30 transition-all hover:scale-105"
            >
              <span className="text-karma-muted font-medium">{client}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contacts" className="py-20 px-6 border-t border-karma-border relative">
      <div className="absolute inset-0 bg-gradient-to-t from-karma-darker to-transparent" />
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Как с нами связаться?</h2>
          <p className="text-karma-muted">Мы всегда открыты для новых проектов и сотрудничества</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <div className="glass rounded-xl p-6 text-center">
            <Mail className="mx-auto text-karma-accent mb-3" size={24} />
            <p className="text-karma-muted text-sm mb-1">E-mail</p>
            <a href="mailto:push@the-karma.com" className="text-white hover:text-karma-accent-light transition-colors">push@the-karma.com</a>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <Phone className="mx-auto text-karma-accent mb-3" size={24} />
            <p className="text-karma-muted text-sm mb-1">Телефон</p>
            <a href="tel:+74952225159" className="text-white hover:text-karma-accent-light transition-colors">+7 (495) 222-51-59</a>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <Send className="mx-auto text-karma-accent mb-3" size={24} />
            <p className="text-karma-muted text-sm mb-1">Telegram</p>
            <a href="https://t.me/pushthekarma" target="_blank" rel="noopener noreferrer" className="text-white hover:text-karma-accent-light transition-colors">@pushthekarma</a>
          </div>
        </motion.div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-karma-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-karma-accent to-karma-lime flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="text-sm text-karma-muted">© 2013—2026 theKarma. All Rights Reserved.</span>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/pushthekarma/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-karma-muted hover:text-karma-accent-light transition-colors">
              <Facebook size={18} />
            </a>
            <a href="https://t.me/pushthekarma" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-karma-muted hover:text-karma-accent-light transition-colors">
              <Send size={18} />
            </a>
            <a href="https://www.youtube.com/channel/UCPpDMAumGDjHZZuVMpJFsUA" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-karma-muted hover:text-karma-accent-light transition-colors">
              <Youtube size={18} />
            </a>
            <a href="https://github.com/the-karma" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-karma-muted hover:text-karma-accent-light transition-colors">
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-karma-dark text-karma-text overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Quotes />
      <Services />
      <WhyUs />
      <OpenSource />
      <Clients />
      <Footer />
    </div>
  );
}

export default App;
