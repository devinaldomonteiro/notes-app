'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

export default function AuthCard({
  title,
  image,
  actionLabel,
  altText,
  footerText,
  footerHref,
  children,
}: {
  title: string;
  image: string;
  actionLabel: string;
  altText: string;
  footerText: string;
  footerHref: string;
  children: ReactNode;
}) {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <img src={image} alt={altText} className="auth-illustration" />
        <h1>{title}</h1>
        {children}
        <button type="submit" form="auth-form" className="primary-btn">{actionLabel}</button>
        <Link href={footerHref} className="tiny-link">{footerText}</Link>
      </div>
    </div>
  );
}
