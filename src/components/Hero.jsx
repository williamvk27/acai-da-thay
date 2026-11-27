/**
 * Faixa de destaque do topo.
 * @param {{ eyebrow?: string, title: string, highlight?: string, description?: string }} props
 */
export default function Hero({ eyebrow, title, highlight, description }) {
  return (
    <section className="relative overflow-hidden bg-berry px-[22px] pt-[44px] pb-[66px] text-white after:absolute after:right-[-55px] after:bottom-[-105px] after:h-[160px] after:w-[380px] after:rounded-[50%] after:bg-[#7b285d] after:shadow-[-160px_-10px_0_-35px_var(--color-lime)] after:content-[''] mobile:px-5 mobile:pt-[37px] mobile:pb-[55px]">
      <div className="relative z-[1] m-auto max-w-[1080px]">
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
          <p className="my-[1em] max-w-[540px] text-[15px] leading-[1.65] text-[#eadde6] mobile:text-[14px]">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
