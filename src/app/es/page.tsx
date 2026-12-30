import HomePage from "@/components/pages/HomePage";
import { homeMetadata } from "@/lib/meta";

export const metadata = homeMetadata("es");

export default function Page() {
  return <HomePage lang="es" />;
}
