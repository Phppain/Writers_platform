export const koreanDarkTheme = {
  token: {
    colorPrimary: "#4C9EFF", // акцент как в Toss
    colorBgBase: "#0D0D0D",
    colorTextBase: "#EDEDED",
    colorBorder: "#2A2A2A",
    borderRadius: 12,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif",
  },
  components: {
    Layout: {
      bodyBg: "#0D0D0D",
      headerBg: "#0D0D0D",
    },
    Card: {
      colorBgContainer: "#1A1A1A",
      borderRadius: 14,
      padding: 24,
      boxShadow: "0 4px 14px rgba(0,0,0,0.45)",
    },
    Input: {
      colorBgContainer: "#1A1A1A",
      colorText: "#EDEDED",
      colorBorder: "#333",
      controlHeight: 44,
      borderRadius: 10,
    },
    Button: {
      borderRadius: 10,
      controlHeight: 44,
      colorBgContainer: "#4C9EFF",
      colorText: "#ffffff",
      fontWeight: 600,
    },
    Menu: {
      colorBgContainer: "#0D0D0D",
      itemColor: "#CFCFCF",
      itemHoverColor: "#ffffff",
      itemHoverBg: "#1D1D1D",
      itemSelectedBg: "#1D1D1D",
      itemSelectedColor: "#4C9EFF",
    },
  },
};