import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { MatchList } from '@/components/matches/matchList'
import { BallLoader } from '@/components/ballLoader'

export const metadata: Metadata = {
  title: 'Hoy',
  description: 'Partidos de fútbol de hoy y a qué hora se juegan.',
}

const page = () => {
  return (
    <div className="flex flex-1 flex-col gap-4 px-1">
      <h1 className="text-black text-2xl font-bold text-center">PARTIDOS DE HOY</h1>
      <Suspense fallback={<BallLoader />}>
        <MatchList offsetDays={0} />
      </Suspense>
    </div>
  )
}

export default page
