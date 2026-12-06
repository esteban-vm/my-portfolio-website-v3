'use server'

import type { Project } from '@/types/projects'
import { getTranslations } from 'next-intl/server'
import { cache } from 'react'
import { BASE_PROJECTS } from '@/lib/constants'
import { safeClient } from '@/lib/safe-action'
import { createPlaceholder, createSlug } from '@/lib/utils'

export const getProjects = safeClient.action(
  cache(async () => {
    const t = await getTranslations('my_projects.list')

    const projectList: Pick<Project, 'description' | 'title'>[] = [
      {
        description:
          'Tienda virtual de ropas ficticia hecha con Next.js App Router, DaisyUI (TailwindCSS), TypeScript, Prisma ORM y PostgreSQL. Cuenta con exploración del catálogo de artículos en base al género, autenticación de clientes y administradores, protección de rutas, permisos basados en roles y cambio de tema a claro u oscuro según preferencias del usuario. Los datos son traídos de una base de datos PostgreSQL externa alojada en NeonDB y las imágenes de productos nuevos se suben a una nube de Cloudinary.',
        title: t('1.title'),
      },
      {
        description:
          'Clon de YouTube hecho con Next.js App Router, DaisyUI (TailwindCSS) y TypeScript. Hace uso de la API de YouTube y cuenta con buscador de videos, exploración temática de videos y cambio de tema a claro u oscuro persistente en LocalStorage.',
        title: t('2.title'),
      },
      {
        description:
          'Clon de Netflix hecho con Next.js App Router, Shadcn (TailwindCSS), Prisma ORM y TypeScript. Cuenta con autenticación básica (correo electrónico con contraseña), exploración de películas y tendencias actuales (con datos de ejemplo traídos de una base de datos PostgreSQL externa alojada en NeonDB y archivos multimedia alojados en Cloudinary), posibilidad de añadir múltiples perfiles por usuario y agregar favoritos.',
        title: t('3.title'),
      },
      {
        description:
          'Chatbot de IA hecho con Vite, React y TypeScript. Hace uso de la API de Gemini para generar las conversaciones, cuenta con posibilidad de cambio de idioma y tema de la interfaz, además de poder escribir y recibir mensajes renderizados como Markdown e instalar la aplicación de manera local como una PWA.',
        title: t('4.title'),
      },
      {
        description:
          'Clon de Instagram hecho con Next.js App Router, DaisyUI (TailwindCSS), TypeScript, Prisma ORM y PostgreSQL. Cuenta con autenticación básica (correo electrónico con contraseña), exploración de fotos, posibilidad de cambio de tema (claro/oscuro) e idioma (inglés/español).',
        title: t('5.title'),
      },
      {
        description:
          'Buscador simple y seguro de imágenes hecho con Next.js App Router, DaisyUI (TailwindCSS) y TypeScript. Hace uso de la API de Pixabay para obtener las imágenes, cuenta con un campo de búsqueda diferida, además de poder ver las imágenes a modo de presentación de diapositivas y/o a pantalla completa, entre otras opciones.',
        title: t('6.title'),
      },
      {
        description:
          'Aplicación simple de calculadora hecha con Vite, React, TypeScript y Emotion. Tiene cambio de tema (claro/oscuro), realiza operaciones aritméticas básicas (suma, resta, multiplicación y división), además cuenta con botones para cambio de signo (+/-), limpiar todo (AC), limpiar entrada (CE) y coma decimal, además de no permitir realizar divisiones por cero. Tiene posibilidad de instalación como PWA para usarla sin conexión así como poder utilizar el teclado para ingresar las cantidades y/o realizar las operaciones.',
        title: t('7.title'),
      },
      {
        description:
          'Versión web simple del juego de conectar 4 puntos de forma seguida tanto de forma vertical o diagonal; hecho con Vite, React y TypeScript. Se puede jugar por turnos de 2 jugadores o contra la máquina.',
        title: t('8.title'),
      },
      {
        description:
          'Juego de cartas simple hecho con Vite, TypeScript y Phaser. Se usó programación orientada a objetos para el desarrollo, además de la API de Canvas HTML. Se puede jugar tanto en móvil como en PC arrastrando las cartas.',
        title: t('9.title'),
      },
      {
        description:
          'Juego simple de disparos a zombies hecho con Vite, TypeScript y PixiJS. Se usó programación orientada a objetos para el desarrollo, además de la API de Canvas HTML. Se puede jugar tanto en móvil como en PC, y cuenta con variedad de enemigos, música, efectos de sonido y de clima y barra de salud del jugador.',
        title: t('10.title'),
      },
      {
        description:
          'Juego simple de supervivencia hecho con Vite, TypeScript y Phaser. Se usó programación orientada a objetos para el desarrollo, además de la API de Canvas HTML. Se recomienda jugar en PC o con un teclado, y cuenta con variedad de recursos y enemigos contra los que defenderse y/o atacar, así como efectos de sonido simples.',
        title: t('11.title'),
      },
      {
        description:
          'Página de destino para una agencia de diseño gráfico ficticia hecha con Next.js App Router, TypeScript y TailwindCSS; cuenta con secciones de Header, Servicios, Equipo, Portafolio, Testimonios, Contacto con validación de formulario y Footer. Cuenta con efectos de ondas para el fondo con SVG, animaciones hechas exclusivamente con CSS, además de un carrusel con un mínimo de JavaScript para su funcionalidad.',
        title: t('12.title'),
      },
      {
        description:
          'Página de destino para una agencia digital ficticia hecha con Next.js App Router, TypeScript y Emotion; cuenta con secciones de Header, llamada a la acción, Portafolio, Servicios, Testimonios, Precios y Footer, además de un formulario de contacto con validaciones previas al envío. La experiencia de usuario de complementa con animaciones hechas completamente con CSS, sin JavaScript.',
        title: t('13.title'),
      },
    ]

    return await Promise.all(
      BASE_PROJECTS.map(async (project, index): Promise<Project> => {
        const { description, title } = projectList[index]
        const slug = createSlug(title)
        const placeholders: string[] = []

        for (const screenshot of project.screenshots) {
          const placeholder = await createPlaceholder(screenshot)
          placeholders.push(placeholder)
        }

        return {
          ...project,
          description,
          placeholders,
          slug,
          title,
        }
      })
    )
  })
)
