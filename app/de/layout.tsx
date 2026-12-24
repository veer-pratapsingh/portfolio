import { pageMetadata, Root } from "../root";

export { viewport } from "../root";
export const metadata = pageMetadata("de");

export default function GermanLayout({ children }: { children: React.ReactNode }) {
  return <Root lang="de">{children}</Root>;
}
