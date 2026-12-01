import type { SchemaTypeDefinition } from "sanity";
import { article } from "./article";
import { service } from "./service";
import { profile } from "./profile";
import { galleryItem } from "./galleryItem";

export const schemaTypes: SchemaTypeDefinition[] = [article, service, profile, galleryItem];