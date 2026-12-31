import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';

export default function FloatingWhatsApp() {
  const { pathname } = useLocation();

  let targetNumber = STUDIO_INFO.waClientNumber;
  let label = 'WhatsApp Us';
  let text = 'Hi The Digital Pulse MB! I want to discuss a website or digital package.';

  if (pathname === '/photoshoot') {
    targetNumber = STUDIO_INFO.waPhotoshootNumber;
    label = `WhatsApp ${STUDIO_INFO.photoshootDisplay}`;
    text = 'Hi! I want to inquire about Photoshoot & Core Video Production Services.';
  } else if (pathname === '/career') {
    targetNumber = STUDIO_INFO.waHiringNumber;
    label = `Career WA ${STUDIO_INFO.phoneDisplay}`;
    text = 'Hi Mayank! I am applying for the 2 hr/day weekly stipend opportunity at The Digital Pulse MB.';
  }

  return (
    <a
      className="floating-wa"
      href={buildWhatsAppLink(targetNumber, text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
