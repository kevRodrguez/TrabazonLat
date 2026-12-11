import { cityImage } from "@/lib/og/city-image";

export const alt = "Trabazón";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return cityImage(slug);
}
