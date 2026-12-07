import React from 'react';
import { Header } from './components/Header';
import {
  DishIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  MarigoldIcon,
  PhoneIcon,
  StarIcon,
  TickIcon,
  WhatsAppIcon,
} from './components/Icons';
import {
  ABOUT_DIFFERENTIATORS,
  FOOTER_LINKS,
  GALLERY_ITEMS,
  HERO_HIGHLIGHTS,
  MENU_ITEMS,
  PRICING_ITEMS,
  RESTAURANT_INFO,
  REVIEWS,
  TRUST_STATS,
  buildWhatsAppUrl,
} from './data/restaurantData';

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2 font-bold text-[14px] tracking-[2px] uppercase mb-[14px] ${
        light ? 'text-gold' : 'text-brand-red'
      }`}
    >
      <MarigoldIcon />
      {children}
    </div>
  );
}

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />

      <main id="top">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-[70px] pb-[100px] max-[1080px]:py-[84px] max-[520px]:py-[68px]">
          <MarigoldIcon className="absolute pointer-events-none opacity-90 w-[130px] h-[130px] top-[30px] -left-[40px]" />

          <div className="w-[min(1180px,92%)] mx-auto grid grid-cols-[1.1fr_0.9fr] gap-[60px] items-center max-[1080px]:gap-[30px] max-[820px]:grid-cols-1">
            <div>
              <Eyebrow>Falnabigha, Sodhgaya</Eyebrow>
              <h1 className="text-[clamp(38px,6vw,68px)] mb-5">
                Pizza, burgers and proper Indian <em className="not-italic text-brand-red">chaat</em>, made fresh at
                Falnabigha for ten years!
              </h1>
              <p className="text-[19px] font-semibold mb-[26px] max-w-[520px]">
                Delicious food, fresh flavours, memorable moments. Cheesy pizza on one plate, dahi papdi chaat on the
                next, one roof.
              </p>

              <div className="flex flex-wrap gap-[14px] mb-[22px]">
                <a
                  href={buildWhatsAppUrl('Hello Demodekho Restaurant, I saw your website. I want to order food.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-[10px] py-[14px] px-[26px] rounded-full font-bold text-[17px] border-2 border-transparent bg-brand-red text-cream hover:bg-brand-red-dark active:scale-[0.97] transition-[transform,background-color,color] duration-150 max-[520px]:w-full"
                >
                  <WhatsAppIcon />
                  WhatsApp Order
                </a>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-[10px] py-[14px] px-[26px] rounded-full font-bold text-[17px] border-2 border-ink text-ink bg-transparent hover:bg-ink hover:text-cream active:scale-[0.97] transition-[transform,background-color,color] duration-150 max-[520px]:w-full"
                >
                  <PhoneIcon />
                  Call Now
                </a>
              </div>

              <div className="flex flex-wrap gap-x-[22px] gap-y-2 text-[15px] text-[#555] font-medium">
                {HERO_HIGHLIGHTS.map((item) => (
                  <span key={item} className="inline-flex items-center gap-[7px]">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[440px] max-[820px]:min-h-[380px] max-[820px]:-order-1 max-[820px]:mb-5">
              <div className="absolute -right-[40px] max-[1080px]:-right-[20px] max-[820px]:right-0 top-0 w-[88%] max-[820px]:w-[80%] aspect-[1/1.05] hero-blob overflow-hidden bg-brand-red shadow-card">
                <img
                  src="/images/dish-1.jpg"
                  alt="Pepperoni pizza fresh from the oven at Demodekho"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute left-0 -bottom-[10px] w-[46%] aspect-square rounded-[24px] overflow-hidden border-[6px] border-cream bg-gold shadow-card -rotate-[5deg]">
                <img
                  src="/images/dish-2.jpg"
                  alt="Dahi papdi chaat with chutneys and sev"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute right-[6%] -bottom-[24px] bg-gold text-ink rounded-full w-[118px] h-[118px] max-[520px]:w-[96px] max-[520px]:h-[96px] grid place-items-center text-center font-display leading-[1.05] border-4 border-cream rotate-[8deg] z-[2]">
                <div>
                  <b className="text-[38px] max-[520px]:text-[30px] block font-normal">10</b>
                  <small className="text-[13px] font-body font-bold tracking-[1px] uppercase">years of taste</small>
                </div>
              </div>

              <MarigoldIcon className="absolute pointer-events-none opacity-90 w-[90px] h-[90px] bottom-[40px] right-[3%]" />
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="py-0" aria-label="Why people trust us">
          <div className="w-[min(1180px,92%)] mx-auto">
            <div className="bg-ink text-cream rounded-[18px] grid grid-cols-4 py-[34px] px-5 max-[820px]:grid-cols-2 max-[820px]:gap-y-5">
              {TRUST_STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`text-center py-[6px] px-[14px] ${
                    index < TRUST_STATS.length - 1 ? 'border-r border-dashed border-[#FFF8E7]/30' : ''
                  } ${index === 1 ? 'max-[820px]:border-r-0' : ''}`}
                >
                  <b className="block font-display text-[42px] text-gold font-normal leading-[1.1]">{stat.value}</b>
                  <span className="text-[15px] opacity-85">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu-items" className="py-[100px] max-[1080px]:py-[84px] max-[520px]:py-[68px]">
          <div className="w-[min(1180px,92%)] mx-auto">
            <div className="flex justify-between items-end gap-[30px] flex-wrap mb-[44px]">
              <div>
                <Eyebrow>Our menu</Eyebrow>
                <h2 className="text-[clamp(30px,4.4vw,48px)] mb-4">What&apos;s cooking today</h2>
              </div>
              <p className="max-w-[560px] text-[#4a4a4a]">
                Western favourites and street-side chaat, made to order. Tap any dish to ask for today&apos;s price on
                WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-6 gap-[22px] max-[820px]:grid-cols-2 max-[520px]:grid-cols-1">
              {MENU_ITEMS.map((item) => {
                const isFeatured = item.variant === 'featured';
                const isSoft = item.variant === 'soft';

                const spanClasses = isFeatured
                  ? 'col-span-3 max-[820px]:col-span-2 max-[520px]:col-span-1'
                  : item.desktopSpan === 'half'
                    ? 'col-span-3 max-[820px]:col-span-1'
                    : 'col-span-2 max-[820px]:col-span-1';

                const surfaceClasses = isFeatured
                  ? 'bg-brand-red text-cream border-brand-red'
                  : isSoft
                    ? 'bg-soft border-line'
                    : 'bg-card-cream border-line';

                return (
                  <article
                    key={item.id}
                    className={`${spanClasses} ${surfaceClasses} border rounded-[18px] p-[26px] flex flex-col gap-[10px] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card`}
                  >
                    <div className="w-[52px] h-[52px] rounded-[14px] bg-gold grid place-items-center">
                      <DishIcon type={item.icon} />
                    </div>
                    <h3 className="text-[24px]">{item.name}</h3>
                    <p className="text-[16px] opacity-90 flex-1">{item.description}</p>
                    <div className={`font-bold text-[15px] ${isFeatured ? 'text-gold' : 'text-brand-red'}`}>
                      Price: ask on WhatsApp
                    </div>
                    <a
                      href={buildWhatsAppUrl(item.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-[10px] py-[9px] px-[18px] rounded-full font-bold text-[15px] border-2 border-transparent active:scale-[0.97] transition-[transform,background-color,color] duration-150 ${
                        isFeatured
                          ? 'bg-gold text-ink hover:bg-gold-hover'
                          : 'bg-brand-red text-cream hover:bg-brand-red-dark'
                      }`}
                    >
                      <WhatsAppIcon />
                      Order on WhatsApp
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="relative bg-soft py-[100px] max-[1080px]:py-[84px] max-[520px]:py-[68px]">
          <div className="w-[min(1180px,92%)] mx-auto grid grid-cols-[0.8fr_1.2fr] gap-[70px] items-start max-[1080px]:gap-[40px] max-[820px]:grid-cols-1">
            <div>
              <div
                aria-label={RESTAURANT_INFO.ownerName}
                className="w-[220px] h-[220px] max-[520px]:w-[170px] max-[520px]:h-[170px] rounded-full bg-brand-red text-gold grid place-items-center font-display text-[86px] max-[520px]:text-[66px] border-[8px] border-cream shadow-card"
              >
                {RESTAURANT_INFO.ownerInitials}
              </div>
              <h3 className="mt-[22px] text-[28px]">{RESTAURANT_INFO.ownerName}</h3>
              <p className="text-[#555] font-medium">{RESTAURANT_INFO.ownerRole}</p>
            </div>

            <div>
              <Eyebrow>About us</Eyebrow>
              <h2 className="text-[clamp(30px,4.4vw,48px)] mb-4">Ten years, one counter, same hands</h2>
              <p className="mb-4 max-w-[620px]">
                I started Demodekho in 2016 with a small counter and two things I knew well: my father&apos;s way of
                making chaat and the pizza and burgers young people kept asking for. People told me to pick one. I
                decided to keep both.
              </p>
              <p className="mb-4 max-w-[620px]">
                Ten years later, I still remember our first Sunday evening, when we ran out of papdi by 7 PM. Many of
                those same families still come, now with their children. That is what I am proud of.
              </p>
              <p className="mb-4 max-w-[620px]">
                Come hungry. Sit down, eat, and tell us what you want more of. We listen.
              </p>

              <ul className="grid grid-cols-2 max-[520px]:grid-cols-1 gap-x-6 gap-y-3 mt-7">
                {ABOUT_DIFFERENTIATORS.map((point) => (
                  <li key={point} className="flex gap-3 items-start font-semibold text-[16px]">
                    <TickIcon />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-[100px] max-[1080px]:py-[84px] max-[520px]:py-[68px]">
          <div className="w-[min(1180px,92%)] mx-auto">
            <div className="flex justify-between items-end gap-[30px] flex-wrap mb-[44px]">
              <div>
                <Eyebrow>Gallery</Eyebrow>
                <h2 className="text-[clamp(30px,4.4vw,48px)] mb-4">Straight from our kitchen</h2>
              </div>
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-[10px] py-[9px] px-[18px] rounded-full font-bold text-[15px] border-2 border-ink text-ink bg-transparent hover:bg-ink hover:text-cream active:scale-[0.97] transition-[transform,background-color,color] duration-150"
              >
                More on Instagram {RESTAURANT_INFO.instagramHandle}
              </a>
            </div>

            <div className="grid grid-cols-6 auto-rows-[150px] gap-4 max-[820px]:grid-cols-4 max-[820px]:auto-rows-[120px] max-[520px]:auto-rows-[105px]">
              {GALLERY_ITEMS.map((photo) => (
                <figure
                  key={photo.id}
                  className={`${photo.gridClass} group relative rounded-[18px] overflow-hidden bg-gradient-to-br from-brand-red to-gold`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                  />
                  <figcaption className="absolute left-3 bottom-3 bg-cream py-[3px] px-3 rounded-full text-[14px] font-bold">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="bg-soft py-[100px] max-[1080px]:py-[84px] max-[520px]:py-[68px]">
          <div className="w-[min(1180px,92%)] mx-auto">
            <Eyebrow>What people say</Eyebrow>
            <h2 className="text-[clamp(30px,4.4vw,48px)] mb-4">Words from our regulars</h2>

            <div className="grid grid-cols-[1.2fr_1fr_1fr] max-[820px]:grid-cols-1 gap-[22px] items-start mt-9">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className={`${review.highlight ? 'bg-gold' : 'bg-card-cream'} ${
                    review.offsetClass ?? ''
                  } border border-line rounded-[18px] p-7`}
                >
                  <div className="flex gap-[3px] mb-3" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <StarIcon key={starIndex} />
                    ))}
                  </div>
                  <p className="mb-4">{review.text}</p>
                  <div className="font-bold">
                    {review.author}
                    <small
                      className={`block font-medium text-[14px] ${
                        review.highlight ? 'text-[#3a3a3a]' : 'text-[#666]'
                      }`}
                    >
                      {review.location}
                    </small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="bg-ink text-cream py-[100px] max-[1080px]:py-[84px] max-[520px]:py-[68px]">
          <div className="w-[min(1180px,92%)] mx-auto grid grid-cols-[0.9fr_1.1fr] max-[820px]:grid-cols-1 gap-[70px] max-[1080px]:gap-9 items-start">
            <div>
              <Eyebrow light>Prices</Eyebrow>
              <h2 className="text-[clamp(30px,4.4vw,48px)] mb-4">Simple, honest rates</h2>
              <p className="max-w-[560px] text-[#FFF8E7]/85">
                No hidden charges. Message us any dish and we reply with today&apos;s rate and size options.
              </p>
              <p className="mt-[22px] opacity-80 text-[15px]">
                The full menu with printed rates is available at the restaurant and on WhatsApp.
              </p>
            </div>

            <ul>
              {PRICING_ITEMS.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-[18px] border-b border-dashed border-[#FFF8E7]/30"
                >
                  <span className="font-display text-[22px]">{item.name}</span>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold font-bold whitespace-nowrap border-b-2 border-gold hover:text-gold-hover hover:border-gold-hover transition-colors"
                  >
                    Ask price
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact & Find Us Section */}
        <section id="contact" className="py-[100px] max-[1080px]:py-[84px] max-[520px]:py-[68px]">
          <div className="w-[min(1180px,92%)] mx-auto">
            <Eyebrow>Find us</Eyebrow>
            <h2 className="text-[clamp(30px,4.4vw,48px)] mb-4">Come hungry, we are nearby</h2>

            <div className="grid grid-cols-[1.1fr_0.9fr] max-[820px]:grid-cols-1 gap-[40px] max-[1080px]:gap-9 mt-[34px]">
              <div className="rounded-[18px] overflow-hidden border border-line min-h-[420px] shadow-card">
                <iframe
                  title="Demodekho Restaurant location on Google Maps"
                  src={RESTAURANT_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full min-h-[420px] border-0"
                />
              </div>

              <div>
                <h3 className="text-[24px] mb-[10px]">Opening hours</h3>
                <div className="grid grid-cols-[1fr_auto] gap-x-5 gap-y-2 mb-[26px] py-[18px] px-5 bg-soft rounded-[14px] font-semibold">
                  <span>{RESTAURANT_INFO.hoursDays}</span>
                  <span className="text-right text-brand-red">{RESTAURANT_INFO.hoursTime}</span>
                </div>

                <h3 className="text-[24px] mb-[10px]">Reach us</h3>
                <ul className="grid gap-3 mb-6">
                  <li className="flex gap-3 items-start">
                    <PhoneIcon className="w-6 h-6 flex-none mt-[3px] text-brand-red" />
                    <span>
                      Call:{' '}
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="border-b border-line hover:border-brand-red break-words"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <WhatsAppIcon className="w-6 h-6 flex-none mt-[3px] text-brand-red" />
                    <span>
                      WhatsApp:{' '}
                      <a
                        href={buildWhatsAppUrl('Hello Demodekho Restaurant, I have a question.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-line hover:border-brand-red break-words"
                      >
                        {RESTAURANT_INFO.whatsappDisplay}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <MailIcon />
                    <span>
                      Email:{' '}
                      <a
                        href={`mailto:${RESTAURANT_INFO.email}`}
                        className="border-b border-line hover:border-brand-red break-words"
                      >
                        {RESTAURANT_INFO.email}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <InstagramIcon />
                    <span>
                      Instagram:{' '}
                      <a
                        href={RESTAURANT_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-line hover:border-brand-red break-words"
                      >
                        {RESTAURANT_INFO.instagramHandle}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <MapPinIcon />
                    <span>{RESTAURANT_INFO.address}</span>
                  </li>
                </ul>

                <a
                  href={buildWhatsAppUrl('Hello Demodekho Restaurant, I want to reserve a table.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-[10px] py-[14px] px-[26px] rounded-full font-bold text-[17px] border-2 border-transparent bg-brand-red text-cream hover:bg-brand-red-dark active:scale-[0.97] transition-[transform,background-color,color] duration-150"
                >
                  <WhatsAppIcon />
                  Ask about a table
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-brand-red text-cream pt-[80px] pb-[120px]">
        <div className="w-[min(1180px,92%)] mx-auto">
          <div className="grid grid-cols-[1.2fr_0.8fr] max-[820px]:grid-cols-1 gap-[50px] items-center mb-[46px]">
            <div>
              <h2 className="text-[clamp(30px,4vw,46px)] mb-4">{RESTAURANT_INFO.name}</h2>
              <p className="opacity-90 max-w-[480px]">{RESTAURANT_INFO.tagline}</p>
            </div>
            <div>
              <a
                href={buildWhatsAppUrl('Hello Demodekho Restaurant, I want to place an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-[10px] py-[20px] px-[34px] rounded-full font-bold text-[20px] border-2 border-transparent bg-gold text-ink hover:bg-gold-hover active:scale-[0.97] transition-[transform,background-color,color] duration-150"
              >
                <WhatsAppIcon />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-[26px] gap-y-3 font-semibold py-[26px] border-y border-[#FFF8E7]/30"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex justify-between flex-wrap gap-3 mt-[22px] text-[15px]">
            <span>&copy; {currentYear} Demodekho Restaurant. All rights reserved.</span>
            <span className="lowercase">built with ❤️ by 21.coders</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="hidden max-[820px]:grid grid-cols-2 fixed left-0 right-0 bottom-0 z-[60] bg-cream border-t border-line pt-[10px] px-[10px] mobile-bar-safe gap-[10px]">
        <a
          href={RESTAURANT_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-[10px] py-[13px] px-[10px] rounded-full font-bold text-[17px] border-2 border-ink text-ink bg-transparent hover:bg-ink hover:text-cream active:scale-[0.97] transition-[transform,background-color,color] duration-150"
        >
          <PhoneIcon />
          Call
        </a>
        <a
          href={buildWhatsAppUrl('Hello Demodekho Restaurant, I want to order food.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-[10px] py-[13px] px-[10px] rounded-full font-bold text-[17px] border-2 border-transparent bg-brand-red text-cream hover:bg-brand-red-dark active:scale-[0.97] transition-[transform,background-color,color] duration-150"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
