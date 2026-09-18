import { hero, figures } from "@/data/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      {hero.availability && (
        <p className="hero__availability">{hero.availability}</p>
      )}

      <h1 className="hero__headline">{hero.headline}</h1>
      <p className="hero__intro">{hero.intro}</p>

      <div className="hero__links">
        <a href={hero.links.resume}>Resume</a>
        <a href={hero.links.email}>Email</a>
        <a href={hero.links.linkedin}>LinkedIn</a>
        <a href={hero.links.github}>GitHub</a>
      </div>

      {/* ------------------------------------------------------------
          ThreeUI 元件放這裡。
          裝好元件後，把下面整個 <div> 換成例如：
            <AtTheHorizon />
          ------------------------------------------------------------ */}
      <div className="hero__visual">
        <p className="hero__visual-placeholder">
          ThreeUI 元件位置。裝好之後把 components/Hero.tsx 裡這個
          區塊換成你選的元件。
        </p>
      </div>

      {figures.length > 0 && (
        <div className="figures">
          {figures.map((figure) => (
            <div key={figure.label}>
              <p className="figure__value">{figure.value}</p>
              <p className="figure__label">{figure.label}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
