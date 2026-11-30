import type { InputHTMLAttributes } from 'react';

type Props = {
  id: string;
  icon?: string | null;
  backgroundColor?: string | null;
  border?: string | null;
} & InputHTMLAttributes<HTMLInputElement>;

function Input(props: Props) {
  const {
    id,
    icon,
    backgroundColor,
    border = 'border-gray-03',
    ...rest
  } = props;

  return (
    <>
      <input
        className={`py-3 pl-4 text-sm rounded-md w-full border text-gray-01
          ${border} focus:border-black focus:outline-none focus:ring-0
          ${backgroundColor || ''}
        `}
        id={id}
        {...rest}
      />
    </>
  );
}

export default Input;
