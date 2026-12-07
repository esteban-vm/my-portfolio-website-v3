'use server'

import type { ProjectLink } from '@/types/projects'
import { getTranslations } from 'next-intl/server'
import { cache } from 'react'
import { safeClient } from '@/lib/safe-action'
import { createSlug } from '@/lib/utils'

export const getAllProjects = safeClient.action(
  cache(async (): Promise<ProjectLink[]> => {
    const t = await getTranslations('my_projects.list')

    const projectList: Omit<ProjectLink, 'slug'>[] = [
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

    return projectList.map((project, index): ProjectLink => {
      const { title } = projectList[index]
      const slug = createSlug(title)
      return { ...project, slug }
    })
  })
)
