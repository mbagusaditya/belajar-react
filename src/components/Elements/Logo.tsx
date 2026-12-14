type Props = {
  variant: 'primary' | 'secondary';
};

function Logo(props: Props) {
  const { variant = 'primary' } = props;

  const variantClasses = {
    primary: 'text-primary text-4xl',
    secondary: 'text-primary text-sm sm:text-2xl',
  };

  return (
    <>
      <div
        className={`flex justify-center font-poppins tracking-wide
          ${variantClasses[variant] || variantClasses.primary}`}
      >
        <span className="font-bold">FINE</span>
        bank
        <span className="font-bold">.IO</span>
      </div>
    </>
  );
}

export default Logo;
