/** 部署到 GitHub Pages 時，替圖片網址加上子路徑 */
export default function pagesImageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
