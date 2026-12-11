import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { MatchList } from '@/components/matches/matchList'
import { BallLoader } from '@/components/ballLoader'
import { RefreshOnFocus } from '@/components/refreshOnFocus'
import { DeviceTimeZone } from '@/components/matches/deviceTimeZone'

export const metadata: Metadata = {
  title: 'Mañana',
  description: 'Partidos de fútbol de mañana y a qué hora se juegan.',
}

const page = () => {
  return (
    <div className="flex flex-1 flex-col gap-4 px-1">
      <div className="flex items-center justify-between">
        <h1 className="text-black text-2xl font-bold text-start">PARTIDOS DE MAÑANA</h1>
        <DeviceTimeZone />
      </div>
      <Suspense fallback={<BallLoader />}>
        <MatchList offsetDays={1} />
      </Suspense>
      {/* This component is used to refresh the page when the user comes back from the background */}
      <RefreshOnFocus />
    </div>
  )
}

export default page
