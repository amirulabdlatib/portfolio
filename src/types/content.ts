export type Cert = {
    name: string;
    issuer: string;
    /** Year and month, `YYYY-MM` */
    date: `${number}-${number}`;
    url?: string;
};
