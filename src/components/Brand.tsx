import { Link } from "@tanstack/react-router";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Nano Code Labs — início">
      <img src="/favicon.svg" alt="" width={30} height={30} />
      nano<span className="accent">code</span>labs
    </Link>
  );
}
