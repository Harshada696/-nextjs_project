"use client"

import { useState } from "react"
import { Craft } from "@/mockdata/crafts"
import CraftCarousel from "@/components/carousel/CraftCarousel"
import CraftModal from "@/components/carousel/CraftModal"

type Props = {
  regionData: Craft[]
}

export default function RegionCarousel({ regionData }: Props) {
  const [activeRegion, setActiveRegion] = useState<Craft | null>(null)

  return (
    <>
      <CraftCarousel
        data={regionData}
        onItemClick={setActiveRegion} // small improvement we’ll add
      />

      {activeRegion && (
        <CraftModal
          craft={activeRegion}
          onClose={() => setActiveRegion(null)}
        />
      )}
    </>
  )
}
