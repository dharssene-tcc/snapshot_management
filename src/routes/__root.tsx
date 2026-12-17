import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '../styles.css?url'
import Header from '#/components/Header'
import Sidebar from '#/components/Sidebar'
import MainPage from '#/components/MainPage'
import * as React from 'react'
import type { Data } from "../types/data";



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
  const [selectedId, setSelectedId] = React.useState(2508)
  const [data, setData] = React.useState<Data[]>([
    {id: 24, date_type: "S&OP Cycle 09", date: "9/17/2026", desc: "Weekly commercial snapshot", quater_flag: "Q1", time: "3:30 AM"},
    {id: 2508, date_type: "juin", date: "5/31/2027", desc: "Landing Mensuel", quater_flag: "Q3", time: "3:30 AM"},
    {id: 2509, date_type: "octobre", date: "10/11/2027", desc: "Monthly demand forecast", quater_flag: "Q2", time: "3:30 AM"},
    {id: 2510, date_type: "novembre", date: "11/11/2026", desc: "Regional sales review", quater_flag: "Q4", time: "4:30 AM"},
    {id: 2511, date_type: "decembre", date: "12/15/2026", desc: "Year-end inventory snapshot", quater_flag: "Q1", time: "3:30 AM"},
  ])

  const updateRecord = (updated: Data) => {
    setData(records => records.map(record => record.id === updated.id ? updated : record))
  }

  return (
    <>
      <Header />
      <div className='flex'>
        <Sidebar 
          data = {data}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <MainPage 
          data = {data}
          selectedId={selectedId}
          onSave={updateRecord}
        />
      </div>
    </>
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
