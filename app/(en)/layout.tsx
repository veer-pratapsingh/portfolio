import { pageMetadata, Root } from "../root";

export { viewport } from "../root";
export const metadata = pageMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <Root lang="en">{children}</Root>;
}
