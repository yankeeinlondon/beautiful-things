import { addons }  from "storybook/manager-api";
import { themes } from "storybook/theming";

export const parameters = {
    darkMode: {
        dark: { ...themes.dark, appBg: 'black' },
        light: { ...themes.light, appBg: 'white' },
        current: "dark"
    }
}
