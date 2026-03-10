import React, { useState } from 'react';
import { Menu, X, ArrowRight, MapPin, Instagram, Send, ChevronDown, ChevronUp } from 'lucide-react';

const servicesData = [
  {
    title: "Худож. Макияж (Перманент)",
    items: [
      { name: "“Воздушные брови”", price: "5000₽" },
      { name: "Корректировка первичной работы", price: "3000₽" },
      { name: "“Сочные губы”", price: "6000₽" },
      { name: "Художественная стрелка", price: "6000₽" },
      { name: "Раскрас межресничного пространства", price: "5000₽" },
      { name: "Корректировка через 2 месяца по желанию", price: "3500₽" },
      { name: "Рефреш (обновление) через 6-18 месяцев", price: "5000₽" },
      { name: "Мини-тату", price: "5000₽" },
    ]
  },
  {
    title: "Уход за лицом",
    items: [
      { name: "Кислородное детокс-очищение", price: "3000₽" },
      { name: "Фарфоровое обновление", price: "2000₽" },
      { name: "Экопилинг", price: "1500₽" },
      { name: "Кислородный уход", price: "2000₽" },
      { name: "Альгинатная маска", price: "1000₽" },
      { name: "Эко обновление", price: "2500₽" },
      { name: "Эко лифтинг", price: "2500₽" },
      { name: "Массаж лица", price: "500₽/сеанс" },
      { name: "Точечное очищение кожи", price: "200₽" },
      { name: "Локальное очищение кожи", price: "500₽/сеанс" },
    ],
  },
  {
    title: "Барбершоп",
    items: [
      { name: "Стрижка", price: "800₽" },
      { name: "Детская стрижка", price: "600₽" },
      { name: "Тонировка волос", price: "500₽" },
      { name: "Стрижка под насадку", price: "600₽" },
      { name: "Бритье головы", price: "600₽" },
      { name: "Окантовка", price: "500₽" },
      { name: "Моделирование бороды", price: "600₽" },
      { name: "Тонировка бороды", price: "400₽" },
      { name: "Депиляция лица воском", price: "400₽" },
      { name: "Стрижка + борода", price: "1200₽" },
      { name: "Отец + сын", price: "1200₽" },
      { name: "Отец + сын + сын", price: "1800₽" },
      { name: "Друг + друг", price: "1400₽" },
    ]
  },
  {
    title: "Бьюти-стилистика & Обучение",
    items: [
      { name: "Макияж любой сложности", price: "от 2000₽" },
      { name: "+накладные ресницы", price: "500₽" },
      { name: "Прическа", price: "от 2500₽" },
      { name: "Горячая укладка", price: "от 1500₽" },
      { name: "Свадебный макияж", price: "3500₽" },
      { name: "Свадебная прическа", price: "4000₽" },

    ]
  },
  {
    title: "Пирс-прайс",
    items: [
      { name: "Моментальный парный пирс-шот", price: "1800₽" },
      { name: "Смена украшения", price: "500₽" },
      { name: "Хеликс, нострил", price: "1600₽" },
      { name: "Трагус, пупок, конч", price: "2000₽" },
      { name: "Осмотр, консультация", price: "300₽" },
      { name: "Удаление гранулемы", price: "600₽" },
      { name: "Восстановление точки", price: "700₽" },
      { name: "Чистка украшения и прокола", price: "500₽" },
      { name: "Снять/надеть украшение", price: "400₽" },
      { name: "Уходовый спрей", price: "150₽" },
    ]

  }
];

const AccordionItem = ({ title, items, expandedItems }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-black/10 py-8">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left group">
        <h3 className="text-3xl md:text-4xl font-serif group-hover:opacity-70 transition-opacity">{title}</h3>
        <span className="text-black/50 group-hover:text-black transition-colors">
          {isOpen ? <ChevronUp size={32} strokeWidth={1} /> : <ChevronDown size={32} strokeWidth={1} />}
        </span>
      </button>
      {isOpen && (
        <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
          {items.map((item: any, idx: number) => (
            <div key={idx} className="flex justify-between items-end text-base md:text-lg">
              <span className="text-black/80">{item.name}</span>
              <div className="flex-grow border-b border-dotted border-black/20 mx-4 mb-2"></div>
              <span className="font-mono text-black/90">{item.price}</span>
            </div>
          ))}
          {expandedItems && (
            <div className="mt-8 pt-6 border-t border-black/5">
              <p className="text-xs uppercase tracking-widest text-black/40 mb-6">Полный прайс</p>
              <div className="space-y-4">
                {expandedItems.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-end text-sm md:text-base text-black/60">
                    <span>{item.name}</span>
                    <div className="flex-grow border-b border-dotted border-black/10 mx-4 mb-2"></div>
                    <span className="font-mono">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen relative selection:bg-black selection:text-white">
      {/* Navigation Bar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
        <div className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-sm rounded-full px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-serif tracking-tight">Ринадовы</div>

          <div className="hidden md:flex items-center gap-8 text-sm text-black/70">
            <a href="#about" className="hover:text-black transition-colors">О нас</a>
            <a href="#masters" className="hover:text-black transition-colors">Иннара</a>
            <a href="#masters" className="hover:text-black transition-colors">Эльфард</a>
            <a href="#services" className="hover:text-black transition-colors">Услуги</a>
            <a href="#contacts" className="hover:text-black transition-colors">Контакты</a>
          </div>

          <a href="https://t.me/innara_rinadova" target="_blank" rel="noreferrer" className="hidden md:inline-block px-8 py-3 bg-[#1A1A1A] text-white rounded-full text-xs uppercase tracking-widest hover:bg-black/80 transition-colors">
            Записаться
          </a>

          <button className="md:hidden text-black" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 text-2xl font-serif">
          <a href="#about" onClick={() => setIsMenuOpen(false)}>О нас</a>
          <a href="#masters" onClick={() => setIsMenuOpen(false)}>Иннара</a>
          <a href="#masters" onClick={() => setIsMenuOpen(false)}>Эльфард</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Услуги</a>
          <a href="#contacts" onClick={() => setIsMenuOpen(false)}>Контакты</a>
          <a href="https://t.me/innara_rinadova" target="_blank" rel="noreferrer" className="mt-8 px-10 py-4 bg-[#1A1A1A] text-white rounded-full text-sm font-sans uppercase tracking-widest">
            Записаться
          </a>
        </div>
      )}

      {/* Section 01: Hero Banner */}
      <section className="pt-40 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <h1 className="text-[14vw] lg:text-[7.5rem] leading-[0.85] font-serif tracking-tight mb-8 uppercase">
              Искусство <br /> <span className="italic text-black/60 lowercase">быть собой.</span>
            </h1>
            <p className="text-lg md:text-xl text-black/70 max-w-md mb-12 font-light leading-relaxed">
              Бьюти-пространство «Ринадовы» в Астрахани. Авторский подход, необычная атмосфера и честные цены.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#masters" className="px-8 py-4 bg-[#1A1A1A] text-white rounded-full text-xs uppercase tracking-widest hover:bg-black/80 transition-colors">
                Выбрать мастера
              </a>
              <a href="#services" className="px-8 py-4 bg-transparent border border-black/20 text-black rounded-full text-xs uppercase tracking-widest hover:bg-black/5 transition-colors">
                Смотреть прайс
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-2 gap-4 h-[60vh] lg:h-[70vh]">
              <div className="h-full pt-12">
                <img src="Снимок экрана 2026-03-10 152147.png" alt="Interior" className="w-full h-full object-cover rounded-t-full rounded-bl-full shadow-sm" referrerPolicy="no-referrer" />
              </div>
              <div className="h-full pb-12">
                <img src="photo_2025-12-07_12-03-57.jpg" alt="Beauty" className="w-full h-full object-cover rounded-b-full rounded-tr-full shadow-sm" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Neo-Bento "Why Us" */}
      <section id="about" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="md:col-span-2 lg:col-span-2 bg-white rounded-[2.5rem] p-10 md:p-14 shadow-sm flex flex-col justify-between min-h-[360px]">
            <h3 className="text-4xl md:text-6xl font-serif mb-8 leading-none">Больше,<br />чем салон.</h3>
            <p className="text-lg text-black/70 max-w-md font-light leading-relaxed">
              Уникальный интерьер, в котором хочется остаться. Мы создали место, которое вдохновляет, расслабляет и ломает стереотипы о классических парикмахерских.
            </p>
          </div>
          <div className="bg-[#1A1A1A] text-white rounded-[2.5rem] p-10 md:p-12 shadow-sm flex flex-col justify-between min-h-[360px]">
            <h3 className="text-4xl font-serif mb-8">Честный<br />прайс.</h3>
            <p className="text-white/70 font-light leading-relaxed">
              Премиальное качество и лучшие материалы по самым доступным ценам в Астрахани. Стрижки от 800₽, эстетика лица от 1500₽.
            </p>
          </div>
          <div className="bg-[#EAE8E3] rounded-[2.5rem] p-10 md:p-12 shadow-sm flex flex-col justify-between min-h-[360px]">
            <h3 className="text-4xl font-serif mb-8">Парный<br />формат.</h3>
            <p className="text-black/70 font-light leading-relaxed">
              Приходите вместе. Пока Иннара создает идеальный макияж, Эльфард оформит безупречную бороду.<br /><br /><span className="font-mono text-sm">Отец + Сын: 1200₽</span>
            </p>
          </div>
        </div>
      </section>

      {/* Section 03: The Masters */}
      <section id="masters" className="py-32 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-6xl md:text-8xl font-serif tracking-tight">Наши мастера</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Card 1 */}
          <div className="group">
            <div className="relative overflow-hidden rounded-[2.5rem] mb-8 aspect-[3/4]">
              <img src="photo_2025-03-02_10-56-35.jpg" alt="Иннара" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <a href="https://t.me/innara_rinadova" target="_blank" rel="noreferrer" className="px-8 py-4 bg-white/90 backdrop-blur-md text-black rounded-full text-xs uppercase tracking-widest hover:bg-white transition-colors">
                  Записаться к Иннаре
                </a>
              </div>
            </div>
            <h3 className="text-4xl font-serif mb-3">Иннара</h3>
            <p className="text-xs uppercase tracking-widest text-black/40 mb-6">Перманент • Бьюти-стилистика • Пирсинг • Уход</p>
            <p className="text-black/70 max-w-md font-light leading-relaxed">
              Создаю архитектуру лица и подчеркиваю природную красоту — от «воздушных бровей» до полных свадебных образов.
            </p>
          </div>
          {/* Card 2 */}
          <div className="group md:mt-32">
            <div className="relative overflow-hidden rounded-[2.5rem] mb-8 aspect-[3/4]">
              <img src="photo_2026-03-10_15-28-31.jpg" alt="Эльфард" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <a href="https://t.me/elfardrinadov" target="_blank" rel="noreferrer" className="px-8 py-4 bg-white/90 backdrop-blur-md text-black rounded-full text-xs uppercase tracking-widest hover:bg-white transition-colors">
                  Записаться к Эльфарду
                </a>
              </div>
            </div>
            <h3 className="text-4xl font-serif mb-3">Эльфард</h3>
            <p className="text-xs uppercase tracking-widest text-black/40 mb-6">Барбершоп • Фейд • Оформление бороды</p>
            <p className="text-black/70 max-w-md font-light leading-relaxed">
              Мужская территория. Строгие линии, идеальные формы и сервис, к которому хочется возвращаться снова и снова.
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: The Menu / Services */}
      <section id="services" className="py-32 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-6xl md:text-8xl font-serif tracking-tight mb-6">Меню услуг</h2>
          <p className="text-black/50 uppercase tracking-widest text-sm">Premium value for a reasonable price</p>
        </div>
        <div className="border-t border-black/10">
          {servicesData.map((service: any, idx) => (
            <AccordionItem key={idx} title={service.title} items={service.items} expandedItems={service.expandedItems} />
          ))}
        </div>
      </section>

      {/* Section 05: Education */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-[#1A1A1A] text-white rounded-[3rem] p-10 md:p-16 lg:p-24 flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-5/12">
            <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-none">Обучение<br />от Иннары</h2>
            <p className="text-white/70 text-lg mb-12 font-light leading-relaxed">
              Освой новую профессию или научись создавать идеальный макияж для себя.
            </p>
            <a href="https://t.me/innara_rinadova" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full text-xs uppercase tracking-widest hover:bg-white/90 transition-colors">
              Узнать программу <ArrowRight size={16} />
            </a>
          </div>
          <div className="lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="text-2xl font-serif mb-3">Курс "Начинающий визажист"</div>
              <div className="font-mono text-white/50 mb-6">20 000₽</div>
              <p className="text-white/70 text-sm font-light">Твой старт в бьюти-индустрии.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="text-2xl font-serif mb-3">Курс "Сам себе визажист"</div>
              <div className="font-mono text-white/50 mb-6">6 000₽</div>
              <p className="text-white/70 text-sm font-light">Сделай свою косметичку эффективной на 100%.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-sm md:col-span-2 hover:bg-white/10 transition-colors">
              <div className="text-2xl font-serif mb-3">МК по технике в макияже</div>
              <div className="font-mono text-white/50 mb-6">5 000₽</div>
              <p className="text-white/70 text-sm font-light">Повышение квалификации для профи.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Final Conversion & Location */}
      <section id="contacts" className="py-32 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-6xl md:text-8xl font-serif mb-10 leading-none">Ждем вас<br />в Ринадовых.</h2>
            <div className="flex items-center gap-4 text-xl text-black/70 mb-16 font-light">
              <MapPin className="text-black" size={24} />
              <p>Г. Астрахань, ул. Белгородская, 1 к 4.</p>
            </div>
            <a href="https://t.me/innara_rinadova" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-10 py-5 bg-[#1A1A1A] text-white rounded-full text-sm uppercase tracking-widest hover:bg-black/80 transition-colors">
              Записаться на визит <ArrowRight size={18} />
            </a>
          </div>
          <div className="relative h-[500px] rounded-[3rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 shadow-sm">
            <iframe id="map_845801665" frameBorder="0" width="100%" height="100%" className="w-full h-full" src="https://makemap.2gis.ru/widget?data=eJw1j8FOg0AQht9lPEqaBSm7kHho2libElLqoVHTAylj3WRhyTIYkfDuDkX3-P0z_34zgHUlOiy3aCskp7GF5H0A6huEBJ6woM4heNA426CjWz7AxRrrOL8TgfI_As5Jk5k2xP45b7O1FKnMv142eUfblUg3x2u5vhev6VH3Ky32zLN1zDynjHk68d0j15TYXpxuSNuayxj87OoSvyHxxf8bPbjOsv2k8md6sLomnr9YPkjXBd0OCdVCSOFHkRdGi4elDML4zPu6hEQqOZ49qIrmYFs9fziAKQiSeTYMwsiPpQpk7IGZ4qktitVSCBX6MvLZztqK3RR3src15vSJaN5ulFyH4y_sIWsy" sandbox="allow-modals allow-forms allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation"></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 px-4 md:px-8 border-t border-black/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 mb-20">
          <div className="text-4xl font-serif tracking-tight">Ринадовы</div>
          <div className="flex gap-8">
            <a href="https://www.instagram.com/rinadovi.official/" target="_blank" rel="noreferrer" className="text-black/40 hover:text-black transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://t.me/innara_rinadova" target="_blank" rel="noreferrer" className="text-black/40 hover:text-black transition-colors">
              <Send size={24} />
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-black/40 uppercase tracking-widest">
          <div>Copyright 2026. Designed for High Conversion.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Section 07: Credits */}
      <div className="bg-[#1A1A1A] py-12 px-4 text-center">
        <p className="text-sm text-white/70 mb-3 font-light">Этот сайт разработала <span className="font-medium text-white">Эля Ринадова</span></p>
        <p className="text-xs text-white/40 mb-8 uppercase tracking-widest">Веб-дизайнер сайтов с высокой конверсией</p>
        <a href="https://t.me/ellrinad" target="_blank" rel="noreferrer" className="inline-block px-8 py-3 border border-white/20 text-white rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
          Хочу такой же
        </a>
      </div>
    </div>
  );
}
