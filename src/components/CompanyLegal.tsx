import Link from "next/link";
import { COMPANY, COMPANY_INFO_PATH } from "@/lib/company";
import styles from "./CompanyLegal.module.css";

/**
 * Legal business details (NĐ 248/2026 Điều 4) for every page footer. Lines come from COMPANY in
 * src/lib/company.ts; empty fields are skipped and nothing renders until legalName is set.
 */
/** "0319824428, cấp lần đầu ngày … tại …"; empty parts are left out. */
export function companyRegistration(): string {
  const issued = [COMPANY.taxCodeIssued, COMPANY.issuedBy && `tại ${COMPANY.issuedBy}`].filter(Boolean).join(" ");
  return [COMPANY.taxCode, issued].filter(Boolean).join(", ");
}

export function companyLegalLines(): string[] {
  if (!COMPANY.legalName) return [];
  return [
    COMPANY.legalName,
    COMPANY.taxCode && `Mã số doanh nghiệp: ${companyRegistration()}`,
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
      <span>
        <Link href={COMPANY_INFO_PATH}>Thông tin doanh nghiệp</Link>
      </span>
    </address>
  );
}
