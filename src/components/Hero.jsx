/**
 * Faixa de destaque do topo.
 * Com `image`, mostra uma ilustração à direita (no celular, menor e ao lado do texto).
 * @param {{ eyebrow?: string, title: string, highlight?: string, description?: string,
 *           image?: { src: string, alt: string, width?: number, height?: number } }} props
 */
export default function Hero({ eyebrow, title, highlight, description, image }) {
  return (
    <section className="relative overflow-hidden bg-berry px-[22px] pt-[44px] pb-[66px] text-white after:absolute after:right-[-55px] after:bottom-[-105px] after:h-[160px] after:w-[380px] after:rounded-[50%] after:bg-[#7b285d] after:shadow-[-160px_-10px_0_-35px_var(--color-lime)] after:content-[''] mobile:px-5 mobile:pt-[37px] mobile:pb-[55px]">
      <div className="relative z-[1] m-auto max-w-[1080px]">
        {/* Com imagem, o texto reserva espaço à direita para não ficar por baixo dela */}
        <div className={image ? 'pr-[calc(clamp(190px,26vw,300px)+40px)] mobile:pr-0' : ''}>
          {eyebrow && (
            <div className="text-[11px] font-extrabold tracking-[.16em] text-[#cbe282] uppercase">{eyebrow}</div>
          )}
          <h1 className="mx-0 my-3 max-w-[680px] font-oswald text-[clamp(34px,6vw,61px)] leading-[1.04] font-semibold">
            {title}
            {highlight && (
              <>
                {' '}
                <strong className="text-[#d5ec8c]">{highlight}</strong>
              </>
            )}
          </h1>
          {description && (
            <p
              className={`my-[1em] max-w-[540px] text-[15px] leading-[1.65] text-[#eadde6] mobile:text-[14px] ${image ? 'mobile:max-w-[62%]' : ''}`}
            >
              {description}
            </p>
          )}
        </div>

        {image && (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="pointer-events-none absolute right-10 bottom-[-70px] h-auto w-[clamp(190px,26vw,300px)] max-w-none select-none mobile:right-[-14px] mobile:bottom-[-62px] mobile:w-[128px]"
          />
        )}
      </div>
    </section>
  )
}
