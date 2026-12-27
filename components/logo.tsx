export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber text-base font-extrabold text-navy-deep">
        Z
      </span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
        Ziyo Academy
      </span>
    </span>
  );
}
