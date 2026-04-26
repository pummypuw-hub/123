import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

export const useI18nStore = defineStore('i18n', () => {
  const currentLocale = ref('en')
  const { locale, t } = useI18n()

  const setLocale = (newLocale: string) => {
    currentLocale.value = newLocale
    locale.value = newLocale
  }

  const getPageTitle = (pageName: string) => {
    return t(`pageTitle.${pageName}`)
  }

  const isChinese = computed(() => currentLocale.value === 'zh')
  const isEnglish = computed(() => currentLocale.value === 'en')

  return {
    currentLocale,
    setLocale,
    getPageTitle,
    isChinese,
    isEnglish
  }
})
