import 'styled-components'; 

 

declare module "styled-components" {
    export interface DefaultTheme {
        colors: {
            text: string;
            surface: string;
            border: string;
            primary: string;
            background: string;
            activeBtn: string;
            secondary: string;
            error: string;
            success: string;
        };
        spacing: {
            sm: string;
            md: string;
            lg: string;
            xl: string;
        };
        shadows:{
            main: string;
            navbar: string;
        };
        breakpoints: {
            desktop: string;
            tablet: string;
            mobile: string;
        };
        borderRadius:{
            sm: string;
            md: string;
            lg: string;
            xl: string;
        }

    }
}
 