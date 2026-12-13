export const RESUME_URL =
  "https://drive.google.com/file/d/19DXPBOm2ad8MBW82AiIWoLHTmETVnler/view?usp=drive_link";

export const downloadResume = () => {
  const link = document.createElement("a");

  link.href = "/images/SRUDHI_P_G_Resume.pdf";
  link.download = "SRUDHI_P_G_Resume.pdf";

  document.body.appendChild(link);
  link.click();
  link.remove();
};