"use client";

type Props = {
  sizes: string[];
  value: string;
  onChange: (size: string) => void;
};

export function SizePicker({ sizes, value, onChange }: Props) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">
        Size
      </p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const selected = value === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onChange(size)}
              className={`min-h-11 min-w-11 border px-3 py-2 text-sm font-medium ${
                selected
                  ? "border-ink bg-ink text-bone"
                  : "border-line bg-transparent text-ink hover:border-ink"
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
