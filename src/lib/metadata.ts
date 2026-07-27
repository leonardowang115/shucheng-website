import type { Metadata } from "next";

export function pageMetadata(title:string,description:string,path:string):Metadata {
  return { title, description, alternates:{canonical:path}, openGraph:{title:`${title}｜数程`,description,url:path,type:"website",locale:"zh_CN",siteName:"数程",images:[{url:"/opengraph-image",width:1200,height:630,alt:"数程｜企业业务流程、管理工具与系统定制"}]} };
}
