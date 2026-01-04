import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'



import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Nura - Neuroscience Based Flashcards',
      },
      {
        name: 'description',
        content: 'Master any subject with Nura, the neuroscience-based flashcard app designed for optimal retention and learning efficiency.',
      },
      {
        name: 'keywords',
        content: 'neuroscience, flashcards, learning, education, memory, retention, study aid',
      },
      // Open Graph
      {
        property: 'og:title',
        content: 'Nura - Neuroscience Based Flashcards',
      },
      {
        property: 'og:description',
        content: 'Master any subject with Nura, the neuroscience-based flashcard app designed for optimal retention and learning efficiency.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:image',
        content: 'https://res.cloudinary.com/moyadev/image/upload/v1765763475/NeuraLab/neura-programs_r32jjr.png',
      },
      {
        property: 'og:site_name',
        content: 'Nura',
      },
      // Twitter
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'Nura - Neuroscience Based Flashcards',
      },
      {
        name: 'twitter:description',
        content: 'Master any subject with Nura, the neuroscience-based flashcard app designed for optimal retention and learning efficiency.',
      },
      {
        name: 'twitter:image',
        content: 'https://res.cloudinary.com/moyadev/image/upload/v1765763475/NeuraLab/neura-programs_r32jjr.png',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
