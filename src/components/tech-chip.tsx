interface TechChipProps {
  children: React.ReactNode;
}

export default function TechChip({ children }: TechChipProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600">
      {children}
    </span>
  );
}
