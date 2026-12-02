'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { FaCheck } from 'react-icons/fa'
import { FaRegCopy, FaRegEnvelope } from 'react-icons/fa6'
import tw from 'tailwind-styled-components'
import { EMAIL } from '@/lib/constants'

export function EmailLink() {
  const t = useTranslations('contact_me.email_link')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2_000)
    return () => clearTimeout(timer)
  }, [copied])

  const onCopy = async () => {
    await navigator.clipboard.writeText(EMAIL)
    setCopied(true)
  }

  return (
    <Wrapper>
      <FaRegEnvelope className='size-4 text-current/60' />
      <div className='grow'>
        <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>
      </div>
      <Button disabled={copied} onClick={onCopy} title={copied ? t('copied') : t('copy')} type='button'>
        {copied ? <FaCheck className='text-emerald-600 dark:text-emerald-400' /> : <FaRegCopy />}
      </Button>
    </Wrapper>
  )
}

const Wrapper = tw.div`
  flex
  items-center
  justify-between
  gap-2
  rounded-lg
  bg-background
  px-3
  py-2
  text-sm
  ring-1
  ring-foreground/10
`
const Link = tw.a`
  text-sm
  font-semibold
  text-sky-600
  hover:underline
  hover:opacity-90
  dark:text-sky-400
`
const Button = tw.button`
  text-current/60
  enabled:cursor-pointer
  enabled:hover:opacity-90
  [&_svg]:size-4
`
