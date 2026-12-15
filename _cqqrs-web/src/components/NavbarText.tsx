import React from 'react';

interface NavbarTextProps {
  label: string;
}

export default function NavbarText({label}: NavbarTextProps): React.JSX.Element {
  return <span className="navbar__item">{label}</span>;
}