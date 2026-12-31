import { renderSafeMdx } from "@/lib/content/render-mdx";

export async function SafeMdx({ body }: { body: string }) {
  const html = await renderSafeMdx(body);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
