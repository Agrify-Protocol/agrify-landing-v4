import Image from "next/image";

const logos = [
  { file: "xrpl-commons", label: "XRPL Commons", width: 145, height: 34 },
  { file: "mercy-corps", label: "Mercy Corps", width: 80, height: 30 },
  { file: "ripple", label: "Ripple", width: 93, height: 28 },
  { file: "esa", label: "European Space Agency", width: 24, height: 34 },
  { file: "fund-it-forward", label: "Fund It Forward", width: 73, height: 30 },
];

export function PartnerLogos() {
  return (
    <section className="supported" aria-label="Supported by">
      <p className="label">Supported by</p>
      <div className="marquee">
        <div className="marquee__track">
          {[0, 1, 2, 3].flatMap((copy) => logos.map(({ file, label, width, height }) => (
            <Image
              key={`${copy}-${file}`}
              src={`/marketing/logos/${file}.png`}
              alt={copy ? "" : label}
              aria-hidden={copy ? true : undefined}
              width={width}
              height={height}
              unoptimized
            />
          )))}
        </div>
      </div>
    </section>
  );
}
