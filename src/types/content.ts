import type { StaticImageData } from "next/image";

export type Project = {
    name: string;
    purpose: string;
    description: string;
    /** Longer write-up, shown in the project modal */
    details?: string;
    stack: string[];
} & (
    | {
          category: "side";
          /** Shown in the browser-frame placeholder */
          domain: string;
          /** Live site. Adds the "Visit live site" link and the "Live" tag */
          url?: string;
          /** Screenshot, imported from `src/assets/projects/`. Replaces the drawn placeholder */
          image?: StaticImageData;
      }
    | {
          /** Under NDA: always shown with the redacted NDA screen illustration, never screenshots */
          category: "pro";
          /** Client's industry, shown in the tag (`Professional · Edtech`) */
          industry: string;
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
