import { getProjects } from '@/actions'
import { GridCard } from '@/styles/styled'
import { ProjectContainer } from './project-container'
import { ProjectLink } from './project-link'

export async function MyProjects() {
  const { data: projects } = await getProjects()

  return (
    <GridCard className='items-start'>
      <ProjectContainer>
        {projects?.map((project) => (
          <ProjectLink key={crypto.randomUUID()} project={project} />
        ))}
      </ProjectContainer>
    </GridCard>
  )
}
