const sharedStyles = {
  spacing: {
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px"
  },
  borderRadius: {
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px"
  },
  breakpoints: {
    mobile: "576px",
    tablet: "768px",
    desktop: "1024px"
  }
};

export const theme = {
  ...sharedStyles,
  colors: {
    primary: "#0056b3",
    secondary: "#6c757d",
    background: "#f8f9fa",
    activeBtn: "#dddddd",
    surface: "#ffffff",
    error: "#dc3545",
    text: "#212529",
    border: "#dee2e6",
    success: "#28a745"
  },
  shadows:{
    main: "0 2px 4px rgba(0, 0, 0, 0.1)" ,
    navbar: "0 2px 1px  rgba(207, 207, 207, 0.2)"
  }
};

 export const darkTheme = {
  ...sharedStyles,
  colors: {
    primary: "#5e8ec0",
    secondary: "#6c757d",
    background: "#222222",
    activeBtn: "#444444",
    surface: "#303030",
    error: "#dc3545",
    text: "#ebebeb",
    border: "#444444", 
    success: "#28a745",
  },
  shadows:{
    main: "0 2px 4px rgba(0, 0, 0, 0.1)" ,
    navbar:  "0 2px 1px  rgba(116, 116, 116, 0.2)"
  }
};