export default function PageHead({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="wrap pt-12 pb-10 md:pt-20 md:pb-14">
      <h1 className="max-w-[18ch] font-display text-[clamp(2.4rem,6vw,4.75rem)] font-bold">{title}</h1>
      {intro && <p className="mt-5 max-w-[40rem] text-xl text-mute">{intro}</p>}
      {children}
    </div>
  )
}
