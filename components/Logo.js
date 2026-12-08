import Link from 'next/link';
import Image from 'next/image';
import logo from '@/public/logo.jpg';

// Official BREAKTHROUGH logo (public/logo.jpg), clipped to a circle in CSS.
export function LogoMark({ size = 40 }) {
  return (
    <Image src={logo} alt="" width={size} height={size} className="logo-mark" priority />
  );
}

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="BREAKTHROUGH home">
      <LogoMark />
      <span>BREAKTHROUGH</span>
    </Link>
  );
}
