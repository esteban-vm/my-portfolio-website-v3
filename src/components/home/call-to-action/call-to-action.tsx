import { getTranslations } from 'next-intl/server'
import { FaDownload } from 'react-icons/fa6'
import tw from 'tailwind-styled-components'
import { GridCard } from '@/styles/styled/shared'

export async function CallToAction() {
  const t = await getTranslations('call_to_action')

  return (
    <GridCard className='gap-2 text-center font-wellfleet uppercase'>
      <Title>{t('title')}</Title>
      <Subtitle>{t('subtitle')}</Subtitle>
      <Button type='button'>
        <FaDownload />
        <span className='font-geist font-semibold uppercase'>{t('cv_link')}</span>
      </Button>
    </GridCard>
  )
}

const Title = tw.h1`
  text-3xl
  font-bold
  text-balance
  lg:text-4xl
`

const Subtitle = tw.h2`
  text-lg
  text-pretty
  text-foreground/80
  lg:text-xl
`

const Button = tw.button`
  flex
  cursor-pointer
  items-center
  gap-2
  rounded-md
  bg-teal-600
  px-3
  py-1.5
  text-sm
  text-background-content
  hover:opacity-80
  active:scale-[99%]
  dark:bg-teal-400
`
