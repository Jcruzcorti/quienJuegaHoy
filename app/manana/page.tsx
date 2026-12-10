import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { MatchList } from '@/components/matches/matchList'
import { BallLoader } from '@/components/ballLoader'

export const metadata: Metadata = {
  title: 'Mañana',
  description: 'Partidos de fútbol de mañana y a qué hora se juegan.',
}

const page = () => {
  return (
    <div className="flex flex-1 flex-col gap-4 px-1">
      <h1 className="text-black text-2xl font-bold text-center">PARTIDOS DE MAÑANA</h1>
      <Suspense fallback={<BallLoader />}>
        <MatchList offsetDays={1} />
      </Suspense>
    </div>
  )
}

export default page
