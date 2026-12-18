import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '../styles.css?url'
import Header from '#/components/Header'
import Sidebar from '#/components/Sidebar'
import MainPage from '#/components/MainPage'
import QueryProvider from '#/components/QueryProvider'
import { useEffect, useState } from 'react'
import { snapshotQuery } from '#/queries/snapshotQuery'
import { useQuery } from '@tanstack/react-query'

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
        title: 'TanStack Start Starter',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

function RootLayout() {
  return (
    <QueryProvider>
      <SnapshotLayout />
    </QueryProvider>
  )
}

function SnapshotLayout() {
  const [selectedSnapshotId, setSelectedSnapshotId] = useState<number | null>(
    null,
  )

  const [isNewSnapshot, setIsNewSnapshot] = useState(false)

  const { data: snapshots = [], isPending, isError } = useQuery(snapshotQuery())

  useEffect(() => {
    if (selectedSnapshotId === null && snapshots.length > 0 && !isNewSnapshot) {
      setSelectedSnapshotId(snapshots[0].snapshot_id)
    }
  }, [snapshots, selectedSnapshotId, isNewSnapshot])

  const selectedSnapshot = snapshots.find(
    (snapshot) => snapshot.snapshot_id === selectedSnapshotId,
  )

  if (isPending) {
    return (
      <div className="min-h-screen bg-[#f7f7f7] p-4 text-sm text-[#555]">
        Loading snapshots...
      </div>
    )
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f7f7f7] p-4 text-sm text-red-600">
        Failed to load snapshots!
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7] p-3 sm:p-4 lg:flex lg:h-screen lg:min-h-0 lg:flex-col lg:overflow-hidden">
      <Header />
      <div className="flex flex-col gap-3 lg:min-h-0 lg:flex-1 lg:flex-row lg:overflow-hidden">
        <Sidebar
          snapshots={snapshots}
          selectedSnapshotId={selectedSnapshotId}
          onSelectSnapshot={(id) => {
            setSelectedSnapshotId(id)
            setIsNewSnapshot(false)
          }}
          onNewSnapshot={() => {
            setIsNewSnapshot(true)
            setSelectedSnapshotId(null)
          }}
        />

        <MainPage
          data={isNewSnapshot ? undefined : selectedSnapshot}
          isNewSnapshot={isNewSnapshot}
          onSnapshotSaved={(id) => {
            setSelectedSnapshotId(id)
            setIsNewSnapshot(false)
          }}
          onCancelNew={() => {
            setIsNewSnapshot(false)
            setSelectedSnapshotId(null)
          }}
        />
      </div>
    </div>
  )
}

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
