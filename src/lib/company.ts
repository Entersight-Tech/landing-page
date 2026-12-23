// Company and product facts shared by the footers and JSON-LD.

/**
 * Business details for the legal block in the home page footer.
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
  // Owner 23/12/2026: the legal representative's name is not shown on the site, and
  // email is the only contact channel (no phone, no Zalo). Keep it that way.
  /** The one public contact address, used everywhere on the site and in JSON-LD. */
  email: "info@entersight.vn",
};

/** Emage AI: the fashion photo studio, named MUSE Studio until 16/11/2026. */
export const EMAGE = {
  name: "Emage AI",
  formerName: "MUSE Studio",
  url: "https://emageai.studio",
  /** Same one-line description as BRAND_DEFINITION in Entersight-Tech/fashion-ai lib/brand.ts. */
  line: "phòng chụp AI cho thời trang dành cho người Việt",
};
