import type { Metadata } from "next";

export function pageMetadata(title:string,description:string,path:string):Metadata {
  return { title, description, alternates:{canonical:path}, openGraph:{title:`${title}｜数程`,description,url:path,type:"website",locale:"zh_CN",siteName:"数程"} };
}
