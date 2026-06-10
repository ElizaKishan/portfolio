import Link from "next/link";
import "./globals.css";

export default function NotFound() {
  return (
    <div style={{ textAlign: 'left', padding: '50px' }}>
      <h1 className="text-4xl">404</h1>
      <p>Unfortunately, you seem to have left orbit. Get back home by clicking <Link href="/" className="text-[var(--color-green)]">here</Link>.</p>
    </div>
  )
}
