import { getProjectLinks } from '@/actions'
import { GridCard } from '@/styles/styled/shared'
import { ProjectContainer } from './project-container'
import { ProjectLink } from './project-link'

export async function MyProjects() {
  const { data: projects } = await getProjectLinks()

  return (
    <GridCard className='items-start'>
      <ProjectContainer>
        {projects?.map((project) => (
          <ProjectLink key={crypto.randomUUID()} {...project} />
        ))}
      </ProjectContainer>
    </GridCard>
  )
}
