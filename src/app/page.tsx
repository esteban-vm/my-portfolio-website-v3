import * as Home from '@/components/home'
import { GridCard } from '@/styles/styled/shared'

export default function HomePage() {
  return (
    <main className='grid grow gap-2 md:grid-cols-4 lg:grid-cols-3'>
      {/* About Me */}
      <section className='order-first not-md:order-3 md:col-span-2 lg:col-span-1'>
        <Home.AboutMe />
      </section>

      {/* Call To Action */}
      <section className='order-2 md:col-span-2'>
        <Home.CallToAction />
      </section>

      {/* Date Time */}
      <section className='order-3 not-md:order-first md:col-span-2 lg:col-span-1'>
        <GridCard>
          <Home.DateTime />
        </GridCard>
      </section>

      {/* Contact Me */}
      <section className='order-4 not-md:order-last md:col-span-2'>
        <Home.ContactMe />
      </section>

      {/* My Projects */}
      <section className='order-last not-md:order-4 md:col-span-full'>
        <Home.MyProjects />
      </section>
    </main>
  )
}
