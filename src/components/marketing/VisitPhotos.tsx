import Image from "next/image";

const photos = [
  { file: "visit-aerial", alt: "Aerial view of the plot and farm track", height: 270 },
  { file: "visit-sowing", alt: "Workers sowing the field", height: 320 },
  { file: "visit-field", alt: "Crop stand across the field", height: 320 },
];

export function VisitPhotos() {
  return (
    <div className="w-photos">
      {photos.map(({ file, alt, height }) => (
        <i key={file}>
          <Image src={`/marketing/farm/${file}.webp`} alt={alt} width={480} height={height} loading="lazy" unoptimized />
        </i>
      ))}
    </div>
  );
}
