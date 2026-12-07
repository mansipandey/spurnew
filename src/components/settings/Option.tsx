interface Props {
  type: 'radio' | 'checkbox';
  name?: string;
  checked: boolean;
  title: string;
  detail: string;
  onChange: (checked: boolean) => void;
}

/** A radio or checkbox shown as a bordered card with an explanation. */
export function Option({ type, name, checked, title, detail, onChange }: Props) {
  return (
    <label className="option">
      <input type={type} name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span><strong>{title}</strong><br /><span className="hint">{detail}</span></span>
    </label>
  );
}
