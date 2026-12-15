import type { BaseProject } from '@/types/projects'

// i18n
export const LOCALES = ['en', 'es'] as const
export const LOCALE_COOKIE = 'MY_PORTFOLIO_LOCALE'

// Theming
export const THEME_STORAGE = 'MY_PORTFOLIO_THEME'
export const THEME_COOKIE = 'MY_PORTFOLIO_THEME'

// UI
export const MODAL_ROOT_ID = 'modal-root'
export const CONTAINER_ID = 'container'
export const PROJECT_DESC_ID = 'project-description'

// Metadata
export const NAME = 'Esteban V.M.'
export const EMAIL = 'estebanvm1990@gmail.com'

// Projects
export const BASE_PROJECTS: BaseProject[] = [
  {
    demo: 'https://my-teslo-shop.vercel.app/',
    repo: 'https://github.com/esteban-vm/my-teslo-shop',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://youtube-clone-six-liard.vercel.app/',
    repo: 'https://github.com/esteban-vm/youtube-clone',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://nextflix-jade.vercel.app/',
    repo: 'https://github.com/esteban-vm/nextflix',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://react-ai-chatbot-tawny.vercel.app/',
    repo: 'https://github.com/esteban-vm/react-ai-chatbot',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://instagram-clone-v2-mu.vercel.app/',
    repo: 'https://github.com/esteban-vm/instagram-clone-v2',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://snap-tiles-beryl.vercel.app/',
    repo: 'https://github.com/esteban-vm/snap-tiles',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://calculator-esteban-vm.vercel.app/',
    repo: 'https://github.com/esteban-vm/calculator',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://connect-4-game-v2.vercel.app/',
    repo: 'https://github.com/esteban-vm/connect-4-game-v2',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://card-game-ruby.vercel.app/',
    repo: 'https://github.com/esteban-vm/card-game',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://zombie-horde-game.vercel.app/',
    repo: 'https://github.com/esteban-vm/zombie-horde-game',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://survival-game-rosy.vercel.app/',
    repo: 'https://github.com/esteban-vm/survival-game',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://bizwizz.vercel.app/',
    repo: 'https://github.com/esteban-vm/bizwizz',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
  {
    demo: 'https://digisolve-xi.vercel.app/',
    repo: 'https://github.com/esteban-vm/digisolve',
    screenshots: ['/images/screenshot(1).webp', '/images/screenshot(2).webp', '/images/screenshot(3).webp'],
  },
]
