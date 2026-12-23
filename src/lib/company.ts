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
  legalName: "",
  /** Mã số doanh nghiệp (mã số thuế). */
  taxCode: "",
  /** Ngày cấp và nơi cấp mã số doanh nghiệp, ví dụ "cấp lần đầu ngày … tại …". */
  taxCodeIssued: "",
  /** Địa chỉ trụ sở chính. */
  address: "",
  /** Người đại diện theo pháp luật (để trống nếu không muốn hiện). */
  representative: "",
  email: "info@entersight-tech.com",
  phone: "0941 233 481",
};

/** Emage AI: the fashion photo studio, named MUSE Studio until 16/11/2026. */
export const EMAGE = {
  name: "Emage AI",
  formerName: "MUSE Studio",
  url: "https://emageai.studio",
  /** Same one-line description as BRAND_DEFINITION in Entersight-Tech/fashion-ai lib/brand.ts. */
  line: "phòng chụp AI cho thời trang dành cho người Việt",
};
