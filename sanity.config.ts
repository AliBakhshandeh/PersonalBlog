import { sanityApiVersion, sanityDataset, sanityProjectId } from "@/lib/sanity/env";
import { schemaTypes } from "@/sanity/schemas";

export const sanityConfig = {
  name: "ali_personal_blog",
  title: "Ali Personal Blog",
  projectId: sanityProjectId || "set-project-id",
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  basePath: "/studio",
  schema: {
    types: schemaTypes,
  },
};

