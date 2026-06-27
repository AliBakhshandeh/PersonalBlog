import { defineConfig } from "sanity";
import { visionTool } from "@sanity/vision";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "@/lib/sanity/env";
import { schemaTypes } from "@/sanity/schemas";

export const sanityConfig = defineConfig({
  name: "ali_personal_blog",
  title: "Ali Personal Blog",
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  basePath: "/studio",
  plugins: [visionTool()],
  schema: {
    types: schemaTypes,
  },
});

export default sanityConfig;
