export function ParallaxBackground({ src }: { src: string }) {
  return (
    <div aria-hidden="true" className="parallax-bg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="parallax-bg__img" decoding="async" src={src} />
    </div>
  );
}
