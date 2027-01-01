import { useRef } from 'react';
import { contactEmail, contactWireframeEllipses, socialLinks } from '../contents';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contactEmail.address
  )}&su=${encodeURIComponent(contactEmail.subject)}`;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      });

      introTl
        .fromTo(
          '.contact-intro-item',
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
          }
        )
        .fromTo(
          '.contact-title-line',
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '+=0.05'
        )
        .fromTo(
          '.contact-action',
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '<0.14'
        )
        .fromTo(
          '.contact-footer-item, .contact-social-link',
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '<0.12'
        );

      return () => introTl.kill();
    },
    { scope: sectionRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={sectionRef} id="contact" className="w-full min-h-screen bg-[#dedcd7] text-zinc-950 py-20 px-6 sm:px-12 md:px-16 flex flex-col justify-between">
      {/* Top Header */}
      <div className="border-b border-zinc-400/60 pb-6">
        <span className="contact-intro-item text-xs font-mono tracking-widest text-zinc-600 uppercase">
          04 / CONTACT
        </span>
      </div>

      {/* Main Headline in Instrument Serif */}
      <div className="my-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
        <div className="max-w-2xl">
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[104px] font-serif uppercase tracking-tight text-zinc-950 leading-[0.88]">
            <span className="contact-title-line block">LET'S MAKE</span>
            <span className="contact-title-line block">SOMETHING</span>
            <span className="contact-title-line block italic font-normal">
              UNEXPECTED.
            </span>
          </h2>

          <div className="mt-8 sm:mt-10">
            <a
              href={gmailComposeHref}
              target="_blank"
              rel="noreferrer"
              aria-label={`Send an email to ${contactEmail.address} via Gmail`}
              className="contact-action group inline-flex items-center gap-3 rounded-full bg-zinc-950 px-6 py-3 font-mono text-xs uppercase tracking-widest text-[#eae8e3] transition-colors hover:bg-[#0038ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0038ff]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
              >
                <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>{contactEmail.label}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>

        {/* Generative Wireframe Loops Graphic mapped from contents.js */}
        <div className="w-64 sm:w-80 md:w-96 h-64 sm:h-80 flex items-center justify-center select-none pointer-events-none opacity-80">
          <svg
            className="w-full h-full"
            viewBox="0 0 300 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {contactWireframeEllipses.map((ellipse, idx) => (
              <ellipse
                key={idx}
                cx="150"
                cy="120"
                rx={ellipse.rx}
                ry={ellipse.ry}
                transform={`rotate(${ellipse.rot} 150 120)`}
                stroke="#52525b"
                strokeWidth="1"
                fill="none"
              />
            ))}
          </svg>
        </div>
      </div>


      {/* Footer Bottom Bar */}
      <div className="w-full border-t border-zinc-300 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-zinc-600 uppercase">
        <span className="contact-footer-item">© ARCHIVE / ALL RIGHTS RESERVED</span>

        {/* Social Links mapped from contents.js */}
        <div className="flex items-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="contact-social-link hover:text-black transition-colors"
            >
              {social.label}
            </a>
          ))}
        </div>

        <button
          onClick={scrollToTop}
          className="contact-footer-item hover:text-black transition-colors cursor-pointer"
        >
          BACK TO TOP &uarr;
        </button>
      </div>
    </footer>
  );
};

export default Contact;
