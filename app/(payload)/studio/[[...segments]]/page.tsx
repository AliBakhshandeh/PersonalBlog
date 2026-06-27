import configPromise from "@payload-config";
import { RootPage, generatePageMetadata } from "@payloadcms/next/views";
import { importMap } from "@/app/(payload)/studio/importMap";

type StudioPageProps = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

export const generateMetadata = ({ params, searchParams }: StudioPageProps) =>
  generatePageMetadata({ config: configPromise, params, searchParams });

export default function StudioPage({ params, searchParams }: StudioPageProps) {
  return RootPage({ config: configPromise, importMap, params, searchParams });
}
