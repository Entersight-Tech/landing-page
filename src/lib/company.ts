// Company and product facts shared by the footers and JSON-LD.

/**
 * Business details for the footer legal block and /thong-tin-doanh-nghiep.
 * Fill each field only from the company's registration certificate
 * (Giấy chứng nhận đăng ký doanh nghiệp). Empty fields are not shown, and the
 * block stays hidden until `legalName` is set.
 */
export const COMPANY = {
  brand: "Entersight",
  /** Tên doanh nghiệp đầy đủ, đúng như trên giấy đăng ký. */
  // 23/12/2026: from masothue.com + doanhnghiep.biz (third-party sites, not yet checked against the national
  // registration portal). Owner still has to confirm the issue date against the certificate and send the issuing
  // office. Leave a field empty rather than guess.
  legalName: "CÔNG TY TNHH ENTERSIGHT",
  /** Mã số doanh nghiệp (mã số thuế). */
  taxCode: "0319824428",
  /** Ngày cấp và nơi cấp mã số doanh nghiệp, ví dụ "cấp lần đầu ngày … tại …". */
  taxCodeIssued: "cấp lần đầu ngày 08/12/2026", // nơi cấp: chưa có
  /** Địa chỉ trụ sở chính. */
  address: "59/48A đường số 8, Phường Thủ Đức, Thành phố Hồ Chí Minh",
  /** Nơi cấp, đúng như trên giấy chứng nhận. Chưa có: để trống, không đoán. */
  issuedBy: "",
  /**
   * Người đại diện theo pháp luật (NĐ 248/2026 Điều 4 khoản 1). Owner 23/12/2026: shown only on
   * /thong-tin-doanh-nghiep, which every footer links to (NĐ 248 Điều 17 khoản 1 điểm a), not in the footers.
   */
  representative: "Lê Phước Thành",
  /** Chức danh người đại diện. Chưa có. */
  representativeTitle: "",
  // Owner 23/12/2026: email is the only contact channel (no phone, no Zalo). Keep it that way.
  /** The one public contact address, used everywhere on the site and in JSON-LD. */
  email: "info@entersight.vn",
};

/** Page with every NĐ 248/2026 Điều 4 detail, linked from every footer. */
export const COMPANY_INFO_PATH = "/thong-tin-doanh-nghiep";

/** Emage AI: the fashion photo studio, named MUSE Studio until 16/11/2026. */
export const EMAGE = {
  name: "Emage AI",
  formerName: "MUSE Studio",
  url: "https://emageai.studio",
  /** Same one-line description as BRAND_DEFINITION in Entersight-Tech/fashion-ai lib/brand.ts. */
  line: "phòng chụp AI cho thời trang dành cho người Việt",
};
