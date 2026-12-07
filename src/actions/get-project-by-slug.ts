'use server'

import type { Project, ProjectLink } from '@/types/projects'
import { getTranslations } from 'next-intl/server'
import { cache } from 'react'
import { z } from 'zod'
import { BASE_PROJECTS } from '@/lib/constants'
import { safeClient } from '@/lib/safe-action'
import { createPlaceholder, createSlug } from '@/lib/utils'

export const getProjectBySlug = safeClient.inputSchema(z.object({ slug: z.string() })).action(
  cache(async ({ parsedInput }): Promise<Project | undefined> => {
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

    const projectLinks = projectList.map((project, index): ProjectLink => {
      const { title } = projectList[index]
      const slug = createSlug(title)
      return { ...project, slug }
    })

    const projectIndex = projectLinks.findIndex((p) => p.slug === parsedInput.slug)

    if (projectIndex !== -1) {
      const baseProject = BASE_PROJECTS[projectIndex]
      const projectLink = projectLinks[projectIndex]
      const placeholders: string[] = []

      for (const screenshot of baseProject.screenshots) {
        const placeholder = await createPlaceholder(screenshot)
        placeholders.push(placeholder)
      }

      return {
        ...baseProject,
        ...projectLink,
        placeholders,
      }
    }
  })
)
