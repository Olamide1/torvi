export function Accent({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <em className={`font-display italic font-normal ${dark ? "text-[#F59E0B]" : "text-[#B45309]"}`}>{children}</em>;
}
