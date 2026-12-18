import type { ProjectPageProps } from './page'
import { ImageResponse } from 'next/og'
import { getProjectBySlug } from '@/actions'
import { NAME } from '@/lib/constants'

export const alt = 'Project'
export const size = { height: 630, width: 1200 }
export const contentType = 'image/png'

export default async function Image({ params }: ProjectPageProps) {
  const { slug } = await params
  const { data: project } = await getProjectBySlug({ slug })

  return new ImageResponse(
    <div
      style={{
        alignItems: 'center',
        background: 'linear-gradient(to bottom, #000, #1a1a1a)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        fontSize: 48,
        height: '100%',
        justifyContent: 'center',
        padding: '80px',
        width: '100%',
      }}
    >
      <h1 style={{ fontSize: 72, fontWeight: 'bold', textAlign: 'center' }}>
        {NAME} | {project?.title}
      </h1>
      <p style={{ boxOrient: 'vertical', fontSize: 36, lineClamp: 2, marginTop: 20, opacity: 0.8, overflow: 'hidden' }}>
        {project?.description}
      </p>
    </div>,
    { ...size }
  )
}
