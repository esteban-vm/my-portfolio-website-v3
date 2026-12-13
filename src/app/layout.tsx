import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@teispace/next-themes'
import { getTheme, getThemeScriptProps } from '@teispace/next-themes/server'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import tw from 'tailwind-styled-components'
import { Footer, Header } from '@/components/root'
import { CONTAINER_ID, MODAL_ROOT_ID, NAME, THEME_COOKIE, THEME_STORAGE } from '@/lib/constants'
import { Geist, Wellfleet } from '@/lib/fonts'
import '@/styles/css/globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata')

  return {
    authors: { name: NAME, url: 'https://github.com/esteban-vm' },
    description: t('description'),
    generator: 'Next.js',
    keywords: [t('keywords.1'), t('keywords.2'), t('keywords.3'), t('keywords.4')],
    title: {
      default: t('title.default', { name: NAME }),
      template: t('title.template', { name: NAME }),
    },
  }
}

export const viewport: Viewport = {
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  width: 'device-width',
}

export default async function RootLayout({ children, modals }: LayoutProps<'/'>) {
  const locale = await getLocale()
  const initialTheme = (await getTheme()) ?? ''

  return (
    <html
      className={`${Geist.variable} ${Wellfleet.variable} h-full antialiased`}
      data-scroll-behavior='smooth'
      dir='ltr'
      lang={locale}
      suppressHydrationWarning
    >
      <head>
        <script {...getThemeScriptProps({ attribute: 'class', initialTheme })} />
      </head>
      <body className='relative h-full'>
        <ThemeProvider
          attribute='class'
          cookieOptions={{ name: THEME_COOKIE }}
          defaultTheme='system'
          disableTransitionOnChange
          enableColorScheme
          enableSystem
          initialTheme={initialTheme}
          storage='hybrid'
          storageKey={THEME_STORAGE}
          themes={['light', 'dark']}
        >
          <NextIntlClientProvider>
            {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
            <Background className='grid-bg'>
              <Container id={CONTAINER_ID}>
                <Header />
                <Content>{children}</Content>
                {modals}
                <Footer />
              </Container>
              <div id={MODAL_ROOT_ID} />
            </Background>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

const Background = tw.div`
  fixed
  inset-0
  size-full
  overflow-auto
  bg-background
  text-foreground
  has-open:paused
  motion-safe:animate-grid-move
`

const Container = tw.div`
  relative
  mx-auto
  flex
  min-h-full
  w-full
  max-w-7xl
  flex-col
  px-2
  font-geist
`

const Content = tw.div`
  mt-4
  mb-2
  flex
  grow
  flex-col
  items-center
  justify-center
`
