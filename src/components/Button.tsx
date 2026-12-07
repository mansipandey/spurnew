import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean };

/** Spur button; `primary` uses the brand colour. */
export function Button({ primary, ...props }: Props) {
  return <button type="button" className={primary ? 'btn primary' : 'btn'} {...props} />;
}
