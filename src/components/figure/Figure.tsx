import Image from "next/image";

export function Figure({ sizes = "190px" }: { sizes?: string }) {
  return <Image
    className="figure"
    src="/brand/identity-original.jpg"
    width={640}
    height={640}
    alt=""
    sizes={sizes}
  />;
}
