import path from "path";
import { fileURLToPath } from "url";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Categories } from "@/collections/Categories";
import { Comments } from "@/collections/Comments";
import { Media } from "@/collections/Media";
import { Posts } from "@/collections/Posts";
import { Users } from "@/collections/Users";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: dirname,
    },
    meta: {
      titleSuffix: "- Ali Personal Blog",
    },
  },
  collections: [Users, Media, Categories, Posts, Comments],
  db: sqliteAdapter({
    client: {
      url: process.env.PAYLOAD_DATABASE_URI ?? "file:./.data/payload.db",
    },
    push: true,
  }),
  editor: lexicalEditor(),
  routes: {
    admin: "/studio",
    api: "/api/payload",
    graphQL: "/api/payload/graphql",
    graphQLPlayground: "/api/payload/graphql-playground",
  },
  secret: process.env.PAYLOAD_SECRET ?? process.env.AUTH_SECRET ?? "local-payload-secret-change-me",
  sharp: sharp as any,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
