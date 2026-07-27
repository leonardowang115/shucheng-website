import type { MetadataRoute } from "next";
const routes=["","/solutions","/experience","/about","/contact","/privacy"];
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL??"https://www.shucheng-info.com";return routes.map((route)=>({url:`${base}${route}`,lastModified:new Date(),changeFrequency:route===""?"weekly":"monthly",priority:route===""?1:.7}))}
