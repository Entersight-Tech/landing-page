import { COMPANY } from "@/lib/company";
import styles from "./CompanyLegal.module.css";

/**
 * Legal business details (NĐ 248/2026 Điều 4) for every page footer. Lines come from COMPANY in
 * src/lib/company.ts; empty fields are skipped and nothing renders until legalName is set.
 */
export function companyLegalLines(): string[] {
  if (!COMPANY.legalName) return [];
  return [
    COMPANY.legalName,
    COMPANY.taxCode && `Mã số doanh nghiệp: ${COMPANY.taxCode}${COMPANY.taxCodeIssued ? `, ${COMPANY.taxCodeIssued}` : ""}`,
    COMPANY.address && `Địa chỉ trụ sở: ${COMPANY.address}`,
  ].filter((l): l is string => Boolean(l));
}

export default function CompanyLegal({ className }: { className?: string }) {
  const lines = companyLegalLines();
  if (!lines.length) return null;
  return (
    <address className={`${styles.legal}${className ? ` ${className}` : ""}`}>
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
      <span>
        Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </span>
    </address>
  );
}
