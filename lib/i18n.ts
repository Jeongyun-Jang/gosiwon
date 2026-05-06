"use client"

import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import resourcesToBackend from "i18next-resources-to-backend"

if (!i18n.isInitialized) {
    i18n
        .use(initReactI18next)
        .use(
            resourcesToBackend((language: string, namespace: string) =>
                import(`../public/locales/${language}/${namespace}.json`)
            )
        )
        .init({
            lng: "ko",
            fallbackLng: "ko",
            supportedLngs: ["ko", "en", "ja", "zh"],
            nonExplicitSupportedLngs: true,
            debug: false,
            interpolation: {
                escapeValue: false,
            },
            defaultNS: "common",
            ns: ["common"],
        })
}

export default i18n
