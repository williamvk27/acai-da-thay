/** Selo arredondado da marca. */
export default function Logo({ letter = 'a' }) {
  return (
    <div
      aria-hidden="true"
      className="grid h-[42px] w-[42px] rotate-[-8deg] place-items-center rounded-[50%_50%_45%_10%] bg-lime text-[21px] text-berry"
    >
      {letter}
    </div>
  )
}
