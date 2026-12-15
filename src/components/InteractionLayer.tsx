import { useEffect } from 'react';

export default function InteractionLayer() {
  useEffect(() => {
    const spotlight = document.createElement('div');
    spotlight.className = 'cursor-spotlight';
    document.body.appendChild(spotlight);
    const move = (event: MouseEvent) => {
      spotlight.style.setProperty('--cursor-x', event.clientX + 'px');
      spotlight.style.setProperty('--cursor-y', event.clientY + 'px');
    };
    const magnetic = Array.from(document.querySelectorAll<HTMLElement>('button, .nav-button'));
    const magnetMove = (event: MouseEvent) => {
      const el = event.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) * 0.10;
      const dy = (event.clientY - rect.top - rect.height / 2) * 0.10;
      el.style.setProperty('--mag-x', dx + 'px');
      el.style.setProperty('--mag-y', dy + 'px');
    };
    const magnetReset = (event: Event) => {
      const el = event.currentTarget as HTMLElement;
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    };
    const top = document.createElement('button');
    top.type = 'button'; top.className = 'back-to-top'; top.setAttribute('aria-label', 'Retour en haut'); top.textContent = '↑';
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(top);
    const scroll = () => top.classList.toggle('visible', window.scrollY > 420);
    window.addEventListener('mousemove', move);
    window.addEventListener('scroll', scroll, { passive: true });
    magnetic.forEach(el => { el.addEventListener('mousemove', magnetMove); el.addEventListener('mouseleave', magnetReset); });
    return () => {
      window.removeEventListener('mousemove', move); window.removeEventListener('scroll', scroll);
      magnetic.forEach(el => { el.removeEventListener('mousemove', magnetMove); el.removeEventListener('mouseleave', magnetReset); });
      spotlight.remove(); top.remove();
    };
  }, []);
  return null;
}
