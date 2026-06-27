import configPromise from "@payload-config";
import { RootLayout } from "@payloadcms/next/layouts";
import { handleServerFunctions } from "@payloadcms/next/layouts";
import React from "react";
import { importMap } from "@/app/(payload)/studio/importMap";
import "@payloadcms/next/css";

type StudioLayoutProps = {
  children: React.ReactNode;
};

export default function StudioLayout({ children }: StudioLayoutProps) {
  async function serverFunction(args: any) {
    "use server";

    return handleServerFunctions({
      ...args,
      config: configPromise,
      importMap,
    });
  }

  return (
    <RootLayout config={configPromise} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  );
}
