import type { Config } from "vike/types";
import vikeReact from "vike-react/config";
import { OG_IMAGE_URL, SITE_DESCRIPTION, SITE_TITLE } from "../lib/site";

export default {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  image: OG_IMAGE_URL,
  lang: "de",

  prerender: true,

  extends: [vikeReact],
} satisfies Config;
