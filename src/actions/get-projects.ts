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
