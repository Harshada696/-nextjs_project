type CraftPreviewProps = {
  image: string
  onClick: () => void
}

export default function CraftPreview({
  image,
  onClick,
}: CraftPreviewProps) {
  return (
    <div
      onClick={onClick}
      className="relative w-[clamp(5rem,15vw,331px)] cursor-pointer transition hover:scale-105 flex-shrink-0"
    >
      <div className="absolute inset-0 -z-10">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover scale-110 opacity-[0.35] blur-[2px]"
        />
      </div>

      <div className="aspect-[4/3] overflow-hidden rounded-lg">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover opacity-[0.35] blur-[2px]"
        />
      </div>
    </div>
  )
}
