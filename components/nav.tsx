import Link from "next/link";
import { routes } from "../lib/routes";

export function Nav() {
  return (
    <nav>
      {routes.map((route) => (
        <Link key={route} href={route} prefetch={false}>
          {route}
        </Link>
      ))}
    </nav>
  );
}
