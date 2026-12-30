// Without its own file, this route would inherit the site-wide Twitter image.
export { default, alt, size, contentType, generateStaticParams } from "./opengraph-image";
export const dynamic = "force-static";
