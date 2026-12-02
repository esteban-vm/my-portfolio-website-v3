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

// Metadata
export const NAME = 'Esteban V.M.'
export const EMAIL = 'estebanvm1990@gmail.com'

// Projects
export const BASE_PROJECTS: BaseProject[] = [
  {
    demo: 'https://my-teslo-shop.vercel.app/',
    repo: 'https://github.com/esteban-vm/my-teslo-shop',
    screenshot: '',
  },
  {
    demo: 'https://youtube-clone-six-liard.vercel.app/',
    repo: 'https://github.com/esteban-vm/youtube-clone',
    screenshot: '',
  },
  {
    demo: 'https://nextflix-jade.vercel.app/',
    repo: 'https://github.com/esteban-vm/nextflix',
    screenshot: '',
  },
  {
    demo: 'https://react-ai-chatbot-tawny.vercel.app/',
    repo: 'https://github.com/esteban-vm/react-ai-chatbot',
    screenshot: '',
  },
  {
    demo: 'https://instagram-clone-v2-mu.vercel.app/',
    repo: 'https://github.com/esteban-vm/instagram-clone-v2',
    screenshot: '',
  },
  {
    demo: 'https://snap-tiles-beryl.vercel.app/',
    repo: 'https://github.com/esteban-vm/snap-tiles',
    screenshot: '',
  },
  {
    demo: 'https://calculator-esteban-vm.vercel.app/',
    repo: 'https://github.com/esteban-vm/calculator',
    screenshot: '',
  },
  {
    demo: 'https://connect-4-game-v2.vercel.app/',
    repo: 'https://github.com/esteban-vm/connect-4-game-v2',
    screenshot: '',
  },
  {
    demo: 'https://card-game-ruby.vercel.app/',
    repo: 'https://github.com/esteban-vm/card-game',
    screenshot: '',
  },
  {
    demo: 'https://zombie-horde-game.vercel.app/',
    repo: 'https://github.com/esteban-vm/zombie-horde-game',
    screenshot: '',
  },
  {
    demo: 'https://survival-game-rosy.vercel.app/',
    repo: 'https://github.com/esteban-vm/survival-game',
    screenshot: '',
  },
  {
    demo: 'https://bizwizz.vercel.app/',
    repo: 'https://github.com/esteban-vm/bizwizz',
    screenshot: '',
  },
  {
    demo: 'https://digisolve-xi.vercel.app/',
    repo: 'https://github.com/esteban-vm/digisolve',
    screenshot: '',
  },
]
