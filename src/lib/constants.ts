import type { Project } from '@/types/projects'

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
export const PROJECTS: Project[] = [
  {
    demo: 'https://my-teslo-shop.vercel.app/',
    description:
      'Tienda virtual de ropas ficticia hecha con Next.js App Router, DaisyUI (TailwindCSS), TypeScript, Prisma ORM y PostgreSQL. Cuenta con exploración del catálogo de artículos en base al género, autenticación de clientes y administradores, protección de rutas, permisos basados en roles y cambio de tema a claro u oscuro según preferencias del usuario. Los datos son traídos de una base de datos PostgreSQL externa alojada en NeonDB y las imágenes de productos nuevos se suben a una nube de Cloudinary',
    repo: 'https://github.com/esteban-vm/my-teslo-shop',
    screenshot: '',
    slug: 'project_1',
    title: 'Teslo Shop',
  },
  {
    demo: 'https://youtube-clone-six-liard.vercel.app/',
    description:
      'Clon de YouTube hecho con Next.js App Router, DaisyUI (TailwindCSS) y TypeScript. Hace uso de la API de YouTube y cuenta con buscador de videos, exploración temática de videos y cambio de tema a claro u oscuro persistente en LocalStorage.',
    repo: 'https://github.com/esteban-vm/youtube-clone',
    screenshot: '',
    slug: 'project_2',
    title: 'VidTube',
  },
  {
    demo: 'https://nextflix-jade.vercel.app/',
    description:
      'Clon de Netflix hecho con Next.js App Router, Shadcn (TailwindCSS), Prisma ORM y TypeScript. Cuenta con autenticación básica (correo electrónico con contraseña), exploración de películas y tendencias actuales (con datos de ejemplo traídos de una base de datos PostgreSQL externa alojada en NeonDB y archivos multimedia alojados en Cloudinary), posibilidad de añadir múltiples perfiles por usuario y agregar favoritos.',
    repo: 'https://github.com/esteban-vm/nextflix',
    screenshot: '',
    slug: 'project_3',
    title: 'Nextflix',
  },
  {
    demo: 'https://react-ai-chatbot-tawny.vercel.app/',
    description:
      'Chatbot de IA hecho con Vite, React y TypeScript. Hace uso de la API de Gemini para generar las conversaciones, cuenta con posibilidad de cambio de idioma y tema de la interfaz, además de poder escribir y recibir mensajes renderizados como Markdown e instalar la aplicación de manera local como una PWA.',
    repo: 'https://github.com/esteban-vm/react-ai-chatbot',
    screenshot: '',
    slug: 'project_4',
    title: 'Chatbot de IA',
  },
  {
    demo: 'https://instagram-clone-v2-mu.vercel.app/',
    description:
      'Clon de Instagram hecho con Next.js App Router, DaisyUI (TailwindCSS), TypeScript, Prisma ORM y PostgreSQL. Cuenta con autenticación básica (correo electrónico con contraseña), exploración de fotos, posibilidad de cambio de tema (claro/oscuro) e idioma (inglés/español)',
    repo: 'https://github.com/esteban-vm/instagram-clone-v2',
    screenshot: '',
    slug: 'project_5',
    title: 'Clon de Instagram',
  },
  {
    demo: 'https://snap-tiles-beryl.vercel.app/',
    description:
      'Buscador simple y seguro de imágenes hecho con Next.js App Router, DaisyUI (TailwindCSS) y TypeScript. Hace uso de la API de Pixabay para obtener las imágenes, cuenta con un campo de búsqueda diferida, además de poder ver las imágenes a modo de presentación de diapositivas y/o a pantalla completa, entre otras opciones.',
    repo: 'https://github.com/esteban-vm/snap-tiles',
    screenshot: '',
    slug: 'project_6',
    title: 'Buscador de imágenes',
  },
  {
    demo: 'https://calculator-esteban-vm.vercel.app/',
    description:
      'Aplicación simple de calculadora hecha con Vite, React, TypeScript y Emotion. Tiene cambio de tema (claro/oscuro), realiza operaciones aritméticas básicas (suma, resta, multiplicación y división), además cuenta con botones para cambio de signo (+/-), limpiar todo (AC), limpiar entrada (CE) y coma decimal, además de no permitir realizar divisiones por cero. Tiene posibilidad de instalación como PWA para usarla sin conexión así como poder utilizar el teclado para ingresar las cantidades y/o realizar las operaciones.',
    repo: 'https://github.com/esteban-vm/calculator',
    screenshot: '',
    slug: 'project_7',
    title: 'Calculadora',
  },
  {
    demo: 'https://connect-4-game-v2.vercel.app/',
    description:
      'Versión web simple del juego de conectar 4 puntos de forma seguida tanto de forma vertical o diagonal; hecho con Vite, React y TypeScript. Se puede jugar por turnos de 2 jugadores o contra la máquina.',
    repo: 'https://github.com/esteban-vm/connect-4-game-v2',
    screenshot: '',
    slug: 'project_8',
    title: 'Conecta 4',
  },
  {
    demo: 'https://card-game-ruby.vercel.app/',
    description:
      'Juego de cartas simple hecho con Vite, TypeScript y Phaser. Se usó programación orientada a objetos para el desarrollo, además de la API de Canvas HTML. Se puede jugar tanto en móvil como en PC arrastrando las cartas.',
    repo: 'https://github.com/esteban-vm/card-game',
    screenshot: '',
    slug: 'project_9',
    title: 'Juego de cartas',
  },
  {
    demo: 'https://zombie-horde-game.vercel.app/',
    description:
      'Juego simple de disparos a zombies hecho con Vite, TypeScript y PixiJS. Se usó programación orientada a objetos para el desarrollo, además de la API de Canvas HTML. Se puede jugar tanto en móvil como en PC, y cuenta con variedad de enemigos, música, efectos de sonido y de clima y barra de salud del jugador',
    repo: 'https://github.com/esteban-vm/zombie-horde-game',
    screenshot: '',
    slug: 'project_10',
    title: 'Juego de zombies',
  },
  {
    demo: 'https://survival-game-rosy.vercel.app/',
    description:
      'Juego simple de supervivencia hecho con Vite, TypeScript y Phaser. Se usó programación orientada a objetos para el desarrollo, además de la API de Canvas HTML. Se recomienda jugar en PC o con un teclado, y cuenta con variedad de recursos y enemigos contra los que defenderse y/o atacar, así como efectos de sonido simples.',
    repo: 'https://github.com/esteban-vm/survival-game',
    screenshot: '',
    slug: 'project_11',
    title: 'Juego de supervivencia',
  },
  {
    demo: 'https://bizwizz.vercel.app/',
    description:
      'Página de destino para una agencia de diseño gráfico ficticia hecha con Next.js App Router, TypeScript y TailwindCSS; cuenta con secciones de Header, Servicios, Equipo, Portafolio, Testimonios, Contacto con validación de formulario y Footer. Cuenta con efectos de ondas para el fondo con SVG, animaciones hechas exclusivamente con CSS, además de un carrusel con un mínimo de JavaScript para su funcionalidad.',
    repo: 'https://github.com/esteban-vm/bizwizz',
    screenshot: '',
    slug: 'project_12',
    title: 'Página de destino ficticia',
  },
  {
    demo: 'https://digisolve-xi.vercel.app/',
    description:
      'Página de destino para una agencia digital ficticia hecha con Next.js App Router, TypeScript y Emotion; cuenta con secciones de Header, llamada a la acción, Portafolio, Servicios, Testimonios, Precios y Footer, además de un formulario de contacto con validaciones previas al envío. La experiencia de usuario de complementa con animaciones hechas completamente con CSS, sin JavaScript.',
    repo: 'https://github.com/esteban-vm/digisolve',
    screenshot: '',
    slug: 'project_13',
    title: 'Página de destino ficticia',
  },
]
