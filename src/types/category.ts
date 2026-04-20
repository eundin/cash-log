import type { CATEGORY_OPTION } from "../constants/category";

export type Category = (typeof CATEGORY_OPTION)[number]["value"];
