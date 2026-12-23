import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY, COMPANY_INFO_PATH, EMAGE } from "@/lib/company";
import { companyRegistration } from "@/components/CompanyLegal";
import workStyles from "../work/work.module.css";
import styles from "./page.module.css";
import logo from "../../../public/figma/logo-mono-reverse.png";

/**
 * Thông tin doanh nghiệp (23/12/2026): the NĐ 248/2026 Điều 4 details about the operator, including the legal
 * representative, which the footers leave out. Every footer links here (Điều 17 khoản 1 điểm a). Data: COMPANY in
 * src/lib/company.ts; empty fields are skipped. Email is the only contact (owner 23/12/2026).
 */
const title = "Thông tin doanh nghiệp | Entersight";
const description = `${COMPANY.legalName}: mã số doanh nghiệp, địa chỉ trụ sở, người đại diện theo pháp luật và email liên hệ.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: COMPANY_INFO_PATH },
  openGraph: { type: "website", locale: "vi_VN", url: COMPANY_INFO_PATH, siteName: "Entersight", title, description },
};

const rows = (
  [
    ["Tên doanh nghiệp", COMPANY.legalName],
    ["Mã số doanh nghiệp", COMPANY.taxCode && companyRegistration()],
    ["Địa chỉ trụ sở chính", COMPANY.address],
    [
      "Người đại diện theo pháp luật",
      COMPANY.representative && `${COMPANY.representative}${COMPANY.representativeTitle ? ` — ${COMPANY.representativeTitle}` : ""}`,
    ],
  ] as Array<[string, string]>
).filter(([, v]) => Boolean(v));

export default function CompanyInfoPage() {
  return (
    <div className={workStyles.page}>
      <header className={workStyles.bar}>
        <Link href="/" className={workStyles.logo} aria-label="Entersight — trang chủ">
          <Image src={logo} alt="Entersight" priority />
        </Link>
      </header>
      <main id="main" className={`container ${styles.main}`}>
        <h1 className={styles.title}>Thông tin doanh nghiệp</h1>
        <p className={styles.lead}>
          Website entersight-tech.com và sản phẩm{" "}
          <a href={EMAGE.url}>{EMAGE.name}</a> do {COMPANY.legalName} vận hành.
        </p>
        <dl className={styles.list}>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div>
            <dt>Email liên hệ</dt>
            <dd>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </dd>
          </div>
        </dl>
        <p className={styles.note}>
          Mọi câu hỏi, phản ánh hoặc khiếu nại, vui lòng gửi email tới {COMPANY.email}. Đây là kênh liên hệ chính thức duy
          nhất của Entersight.
        </p>
      </main>
      <footer className={`container ${workStyles.foot}`}>
        <span>© {new Date().getFullYear()} Entersight</span>
        <Link href="/">entersight-tech.com</Link>
      </footer>
    </div>
  );
}
