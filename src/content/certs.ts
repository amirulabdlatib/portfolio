import type { Cert } from "@/types/content";

// Add a `url` (Credly or the issuer's page) to show that row's "Verify" link
export const certs: Cert[] = [
    { name: "AWS Certified Solutions Architect – Associate", issuer: "AWS", date: "2026-11", url: "https://www.credly.com/badges/473ff9f8-ce32-41d4-a29c-c81b968144cc/public_url" },
    { name: "OCI Certified Foundations Associate", issuer: "Oracle", date: "2026-10", url: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=FEFB353C151A6E811EB9F251EE697D11DF03995325A8D62EEEBF199F3BE92B85" },
    { name: "AWS Certified Cloud Practitioner", issuer: "AWS", date: "2026-09", url: "https://www.credly.com/badges/60683191-fd69-4210-845c-bc25a6cb2271/public_url" },
    { name: "Graduate Technologist", issuer: "MBOT", date: "2026-02" },
];
