import Link from 'next/link';
import Image from 'next/image';

// Official BREAKTHROUGH SOLUTIONS logo.
// public/logo-dark.svg: version for the dark site (white lettering, white circle).
// public/logo.svg:      original colours, for light backgrounds.
// public/logo-icon.svg: round icon only.
export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="BREAKTHROUGH SOLUTIONS home">
      <Image src="/logo-dark.svg" alt="BREAKTHROUGH SOLUTIONS" width={215} height={40} className="logo-full" priority unoptimized />
    </Link>
  );
}
