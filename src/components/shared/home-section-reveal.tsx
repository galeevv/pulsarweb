import { CipherReveal } from "@/components/cipher-reveal"

export function HomeSectionReveal({ text, className }: { text: string; className?: string }) {
  return (
    <CipherReveal
      text={text}
      className={className}
      trigger="view"
      from="scrambled"
      order="left"
      duration={0.68}
      scramble={0.16}
      scrambleOpacity={0.62}
      rate={15}
      hover="none"
      loop={false}
      charset="АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ"
      style={{
        fontFamily: "inherit",
        fontSize: "inherit",
        fontWeight: "inherit",
        letterSpacing: "inherit",
        lineHeight: "inherit",
        textAlign: "inherit",
      }}
    />
  )
}
