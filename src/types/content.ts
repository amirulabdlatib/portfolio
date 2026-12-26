import type { StaticImageData } from "next/image";

export type Project = {
    name: string;
    /** Year and month the project started, `YYYY-MM`. Sorts the list, not shown */
    createdAt?: `${number}-${number}`;
    /** Tabs where this project gets the large featured spot. In a tab with none, the newest project gets it */
    featuredIn?: ("all" | "pro" | "side" | "cloud")[];
    /** Decides the filter tab and the start of the tag, nothing else */
    category: "pro" | "side" | "cloud";
    /** Shown in the tag (`Professional · Edtech`) */
    industry?: string;
    purpose: string;
    description: string;
    /** Longer write-up, shown in the project modal */
    details?: string;
    stack: string[];
} & (
    | {
          /** Under NDA: shows the redacted NDA screen illustration, so it can't have a screenshot or live link */
          nda: true;
      }
    | {
          nda: false;
          /** Shown in the browser-frame placeholder */
          domain: string;
          /** Live site. Adds the "Visit live site" link and the "Live" tag */
          url?: string;
          /** Replaces "Live" in the tag, for a live site that is not fully launched (`Side · Testing phase`) */
          status?: string;
          /** Screenshot, imported from `src/assets/projects/`. Replaces the drawn placeholder */
          image?: StaticImageData;
      }
);

export type ToolGroup = {
    title: string;
    tools: string[];
};

export type Cert = {
    name: string;
    issuer: string;
    /** Year and month, `YYYY-MM` */
    date: `${number}-${number}`;
    url?: string;
};
