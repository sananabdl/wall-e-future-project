import { useEffect, useState } from 'react';
import { SectionId } from '../types';

const SECTION_IDS: SectionId[] = [
  'ana-sayfa',
  'film-analizi',
  'karakterler',
  'tasarim-yaklasimi',
  'degerlendirme',
  'sonuc',
];

export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('ana-sayfa');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setActiveSection('ana-sayfa');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('sonuc');
        return;
      }

      const triggerLine = window.innerHeight * 0.35;
      let current: SectionId = 'ana-sayfa';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return activeSection;
}
