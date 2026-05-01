export const PRESETS = {
  default: {
    pdfEngine: "xelatex",
    papersize: "a4",
    margin: "2.5cm",
    fontsize: "11pt",
    lineheight: "1.15",
    pageNumbers: true,
    cjk: false
  },
  letterhead: {
    pdfEngine: "xelatex",
    papersize: "a4",
    margin: "2.5cm",
    fontsize: "11pt",
    lineheight: "1.15",
    pageNumbers: false,
    cjk: false,
    logoHeight: "1.2cm",
    headheight: "44pt",
    headsep: "20pt"
  },
  company: {
    pdfEngine: "xelatex",
    papersize: "a4",
    margin: "2.5cm",
    fontsize: "11pt",
    lineheight: "1.15",
    pageNumbers: false,
    cjk: false,
    logoHeight: "1.2cm",
    headheight: "44pt",
    headsep: "20pt"
  },
  plain: {
    pdfEngine: "xelatex",
    papersize: "a4",
    margin: "2.5cm",
    fontsize: "11pt",
    lineheight: "1.2",
    pageNumbers: true,
    cjk: false
  }
};

export const DEFAULT_PRESET = "default";
