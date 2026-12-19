export default function GoodCodeTitle({ className = "" }) {
  return (
    <span className={className}>
      The Good{" "}
      <span>
        <span className="text-[var(--brand-coral)]">&lsaquo;</span>
        <span>Code</span>
        <span className="text-[var(--brand-coral)]">&rsaquo;</span>
      </span>{" "}
      Project
    </span>
  );
}
