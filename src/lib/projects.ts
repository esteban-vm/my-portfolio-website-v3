import type { ProjectLink } from '@/types/projects'
import { getTranslations } from 'next-intl/server'
import path from 'node:path'
import sharp from 'sharp'
import { PROJECTS_WITH_SLUGS } from './constants'

export async function getLinks(): Promise<ProjectLink[]> {
  const t = await getTranslations('my_projects.list')

  const projects: Omit<ProjectLink, 'slug'>[] = [
    { description: t('1.description'), title: t('1.title') },
    { description: t('2.description'), title: t('2.title') },
    { description: t('3.description'), title: t('3.title') },
    { description: t('4.description'), title: t('4.title') },
    { description: t('5.description'), title: t('5.title') },
    { description: t('6.description'), title: t('6.title') },
    { description: t('7.description'), title: t('7.title') },
    { description: t('8.description'), title: t('8.title') },
    { description: t('9.description'), title: t('9.title') },
    { description: t('10.description'), title: t('10.title') },
    { description: t('11.description'), title: t('11.title') },
    { description: t('12.description'), title: t('12.title') },
    { description: t('13.description'), title: t('13.title') },
  ]

  return projects.map((project, index): ProjectLink => {
    const { slug } = PROJECTS_WITH_SLUGS[index]
    return { ...project, slug }
  })
}

export async function getPlaceholder(src: string) {
  try {
    let input: ArrayBuffer | string

    if (src.startsWith('http')) {
      const response = await fetch(src)
      input = await response.arrayBuffer()
    } else {
      input = path.join(process.cwd(), 'public', src)
    }

    const buffer = await sharp(input)
      .resize({ height: 4 * 7, width: 3 * 7 })
      .blur()
      .toFormat('webp')
      .toBuffer()

    return `data:image/webp;base64,${buffer.toString('base64')}`
  } catch {
    return 'data:image/webp;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  }
}
