import React, { Suspense } from 'react'
import { MatchList } from '@/components/matches/matchList'
import { BallLoader } from '@/components/ballLoader'

const page = () => {
  return (
    <div className="flex flex-1 flex-col gap-4 px-1">
      <div className="text-black text-2xl font-bold text-center">PARTIDOS DE MAÑANA</div>
      <Suspense fallback={<BallLoader />}>
        <MatchList offsetDays={1} />
      </Suspense>
    </div>
  )
}

export default page
