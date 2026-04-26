<template>
  <header class="app-header">
    <div class="container">
      <div class="header-content">
        <router-link to="/" class="logo">
          <span class="logo-icon">S</span>
          <span class="logo-text">Shyugj</span>
          <span class="logo-slogan">{{ t('header.slogan') }}</span>
        </router-link>
        
        <nav class="desktop-nav" v-if="!isMobile">
          <router-link 
            v-for="item in navItems" 
            :key="item.key" 
            :to="item.path"
            class="nav-link"
            :class="{ active: route.name === item.name }"
          >
            {{ t(item.label) }}
          </router-link>
          
          <div class="language-switcher">
            <el-dropdown @command="handleLanguageChange" trigger="click">
              <span class="language-btn">
                <el-icon><Flag /></el-icon>
                <span>{{ currentLocale === 'zh' ? '中文' : 'EN' }}</span>
                <el-icon class="arrow-icon"><ArrowDown /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="en" :class="{ active: currentLocale === 'en' }">
                    <span>English</span>
                  </el-dropdown-item>
                  <el-dropdown-item command="zh" :class="{ active: currentLocale === 'zh' }">
                    <span>中文</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </nav>
        
        <div class="mobile-menu-toggle" v-if="isMobile" @click="mobileMenuOpen = !mobileMenuOpen">
          <el-icon v-if="!mobileMenuOpen"><Menu /></el-icon>
          <el-icon v-else><Close /></el-icon>
        </div>
      </div>
    </div>
    
    <div class="mobile-nav" v-if="isMobile && mobileMenuOpen">
      <div class="container">
        <nav class="mobile-nav-list">
          <router-link 
            v-for="item in navItems" 
            :key="item.key" 
            :to="item.path"
            class="mobile-nav-link"
            :class="{ active: route.name === item.name }"
            @click="mobileMenuOpen = false"
          >
            {{ t(item.label) }}
          </router-link>
          
          <div class="mobile-language-switcher">
            <span class="switcher-label">{{ currentLocale === 'zh' ? '语言：' : 'Language: ' }}</span>
            <el-radio-group v-model="radioLocale" size="small" @change="handleLanguageChange">
              <el-radio-button value="en">EN</el-radio-button>
              <el-radio-button value="zh">中文</el-radio-button>
            </el-radio-group>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useI18nStore } from '@/stores/i18n'
import { Flag, ArrowDown, Menu, Close } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()
const i18nStore = useI18nStore()

const isMobile = ref(false)
const mobileMenuOpen = ref(false)
const radioLocale = ref(locale.value)

const navItems = [
  { key: 'home', name: 'home', path: '/', label: 'nav.home' },
  { key: 'products', name: 'products', path: '/products', label: 'nav.products' },
  { key: 'about', name: 'about', path: '/about', label: 'nav.about' },
  { key: 'contact', name: 'contact', path: '/contact', label: 'nav.contact' }
]

const currentLocale = computed(() => i18nStore.currentLocale)

const handleResize = () => {
  isMobile.value = window.innerWidth <= 768
  if (!isMobile.value) {
    mobileMenuOpen.value = false
  }
}

const handleLanguageChange = (lang: string) => {
  i18nStore.setLocale(lang)
  radioLocale.value = lang
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style lang="scss" scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(10, 14, 23, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  text-decoration: none;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.02);
    color: white;
  }
  
  .logo-icon {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8px;
    font-size: 1.5rem;
    font-weight: bold;
    color: white;
  }
  
  .logo-text {
    font-size: 1.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #4facfe 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .logo-slogan {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.6);
    border-left: 1px solid rgba(255, 255, 255, 0.2);
    padding-left: 12px;
    margin-left: 8px;
    line-height: 1.2;
  }
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s ease;
  position: relative;
  
  &:hover {
    color: white;
    background: rgba(255, 255, 255, 0.1);
  }
  
  &.active {
    color: white;
    background: rgba(102, 126, 234, 0.2);
    
    &::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 50%;
      transform: translateX(-50%);
      width: 40%;
      height: 2px;
      background: linear-gradient(90deg, #667eea, #764ba2);
      border-radius: 1px;
    }
  }
}

.language-switcher {
  margin-left: 20px;
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  padding-left: 20px;
}

.language-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 6px;
  transition: all 0.2s ease;
  
  &:hover {
    color: white;
    background: rgba(255, 255, 255, 0.1);
  }
  
  .arrow-icon {
    font-size: 12px;
    transition: transform 0.2s ease;
  }
}

.mobile-menu-toggle {
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 8px;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.1);
  }
}

.mobile-nav {
  background: rgba(10, 14, 23, 0.98);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-nav-list {
  display: flex;
  flex-direction: column;
  padding: 16px 0;
}

.mobile-nav-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  padding: 14px 0;
  font-size: 1rem;
  font-weight: 500;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.2s ease;
  
  &:hover {
    color: white;
    padding-left: 8px;
  }
  
  &.active {
    color: #667eea;
  }
}

.mobile-language-switcher {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  
  .switcher-label {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.95rem;
  }
}

@media (max-width: 768px) {
  .header-content {
    height: 60px;
  }
  
  .logo {
    .logo-slogan {
      display: none;
    }
    
    .logo-text {
      font-size: 1.25rem;
    }
    
    .logo-icon {
      width: 36px;
      height: 36px;
      font-size: 1.25rem;
    }
  }
}
</style>
