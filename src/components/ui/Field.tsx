import type { ReactNode } from "react";

/** Label above, control, error under it. `children` gets the props that tie them together. */
export default function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: ReactNode;
  error?: string;
  className?: string;
  children: (p: { id: string; className: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">{label}</label>
      {children({ id, className: "field", "aria-invalid": !!error, "aria-describedby": error ? `${id}-err` : undefined })}
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  );
}
