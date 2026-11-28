import React from 'react';

interface NextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children?: React.ReactNode;
  className?: string;
  prefetch?: boolean;
}

export default function NextLink({
  href,
  children,
  className = '',
  prefetch: _prefetch,
  ...props
}: NextLinkProps) {
  void _prefetch;
  return (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  );
}
