"use client"

import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import koCommon from "../public/locales/ko/common.json"
import enCommon from "../public/locales/en/common.json"
import jaCommon from "../public/locales/ja/common.json"
import zhCommon from "../public/locales/zh/common.json"

const resources = {
    ko: { common: koCommon },
    en: { common: enCommon },
    ja: { common: jaCommon },
    zh: { common: zhCommon },
}

if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
        resources,
        lng: "ko",
        fallbackLng: "ko",
        supportedLngs: ["ko", "en", "ja", "zh"],
        nonExplicitSupportedLngs: true,
        debug: false,
        interpolation: { escapeValue: false },
        defaultNS: "common",
        ns: ["common"],
        react: { useSuspense: false },
    })
}

export default i18n
