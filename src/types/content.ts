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
      }
    | {
          category: "pro";
          /** Boxes of the architecture-diagram placeholder (NDA work) */
          flow: [string, string, string];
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
