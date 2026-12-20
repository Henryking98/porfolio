"use client";

import { defineConfig, defineSingleton } from "sanity";
import { structureTool } from "sanity/structure";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

const homePageSingleton = defineSingleton({
  id: "homePage",
  documentId: "homePage",
  schemaType: "homePage",
  title: "Homepage",
});

const workPageSingleton = defineSingleton({
  id: "workPage",
  documentId: "workPage",
  schemaType: "workPage",
  title: "Work Page",
});

export default defineConfig({
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  document: {
    singletons: [homePageSingleton, workPageSingleton],
  },
  plugins: [structureTool({ structure })],
  schema,
});
