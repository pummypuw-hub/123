<template>
  <footer class="app-footer">
    <div class="footer-content">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="brand-logo">
              <span class="logo-icon">S</span>
              <span class="logo-text">Shyugj Technology</span>
            </div>
            <p class="brand-description">
              Leading the future with innovative technology solutions. We provide cutting-edge products and professional services for global businesses.
            </p>
            <div class="social-links">
              <a href="#" class="social-link" title="LinkedIn">
                <el-icon><Link /></el-icon>
              </a>
              <a href="#" class="social-link" title="Twitter">
                <el-icon><Share /></el-icon>
              </a>
              <a href="#" class="social-link" title="YouTube">
                <el-icon><VideoCamera /></el-icon>
              </a>
              <a href="#" class="social-link" title="WeChat">
                <el-icon><ChatDotRound /></el-icon>
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-title">{{ t('footer.quickLinks') }}</h4>
            <ul class="footer-links">
              <li><router-link to="/">{{ t('nav.home') }}</router-link></li>
              <li><router-link to="/products">{{ t('nav.products') }}</router-link></li>
              <li><router-link to="/about">{{ t('nav.about') }}</router-link></li>
              <li><router-link to="/contact">{{ t('nav.contact') }}</router-link></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-title">{{ t('footer.contactInfo') }}</h4>
            <ul class="footer-contact">
              <li>
                <el-icon><Location /></el-icon>
                <span>No. 888 Tech Avenue, Science Park, Shenzhen, China</span>
              </li>
              <li>
                <el-icon><Phone /></el-icon>
                <span>+86 755 8888 8888</span>
              </li>
              <li>
                <el-icon><Message /></el-icon>
                <span>contact@shyugj.com</span>
              </li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-title">{{ t('footer.newsletter') }}</h4>
            <p class="newsletter-desc">{{ t('footer.newsletterDesc') }}</p>
            <div class="newsletter-form">
              <el-input 
                v-model="email" 
                :placeholder="t('footer.email')"
                size="large"
                class="newsletter-input"
              >
                <template #append>
                  <el-button type="primary" @click="subscribeNewsletter">
                    {{ t('footer.subscribe') }}
                  </el-button>
                </template>
              </el-input>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <div class="container">
        <div class="footer-bottom-content">
          <p class="copyright">{{ t('footer.copyright') }}</p>
          <div class="footer-bottom-links">
            <a href="#">{{ t('footer.privacy') }}</a>
            <a href="#">{{ t('footer.terms') }}</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { 
  Link, Share, VideoCamera, ChatDotRound, 
  Location, Phone, Message 
} from '@element-plus/icons-vue'

const { t } = useI18n()
const email = ref('')

const subscribeNewsletter = () => {
  if (!email.value) {
    ElMessage.warning('Please enter your email address')
    return
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) {
    ElMessage.warning('Please enter a valid email address')
    return
  }
  
  ElMessage.success('Thank you for subscribing!')
  email.value = ''
}
</script>

<style lang="scss" scoped>
.app-footer {
  background: linear-gradient(180deg, #0a0e17 0%, #070a10 100%);
  color: rgba(255, 255, 255, 0.7);
}

.footer-content {
  padding: 60px 0 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1.2fr 1.5fr;
  gap: 40px;
}

.footer-brand {
  .brand-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
    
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
      font-size: 1.25rem;
      font-weight: 700;
      background: linear-gradient(135deg, #667eea 0%, #4facfe 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }
  
  .brand-description {
    font-size: 0.9rem;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 20px;
  }
  
  .social-links {
    display: flex;
    gap: 12px;
    
    .social-link {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      color: rgba(255, 255, 255, 0.6);
      font-size: 1.1rem;
      transition: all 0.3s ease;
      
      &:hover {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        transform: translateY(-2px);
      }
    }
  }
}

.footer-section {
  .footer-title {
    font-size: 1rem;
    font-weight: 600;
    color: white;
    margin-bottom: 20px;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -8px;
      width: 40px;
      height: 2px;
      background: linear-gradient(90deg, #667eea, transparent);
    }
  }
  
  .footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
    
    li {
      margin-bottom: 12px;
      
      a {
        color: rgba(255, 255, 255, 0.5);
        text-decoration: none;
        font-size: 0.9rem;
        transition: all 0.2s ease;
        
        &:hover {
          color: #667eea;
          padding-left: 4px;
        }
      }
    }
  }
  
  .footer-contact {
    list-style: none;
    padding: 0;
    margin: 0;
    
    li {
      display: flex;
      gap: 10px;
      margin-bottom: 16px;
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.5);
      line-height: 1.6;
      
      .el-icon {
        font-size: 1rem;
        color: #667eea;
        margin-top: 2px;
        flex-shrink: 0;
      }
    }
  }
  
  .newsletter-desc {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 16px;
  }
  
  .newsletter-form {
    :deep(.el-input-group__append) {
      background: transparent;
      border: none;
      padding: 0;
      
      .el-button {
        border-radius: 0 6px 6px 0;
        margin-left: -1px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: none;
        
        &:hover {
          opacity: 0.9;
        }
      }
    }
    
    :deep(.el-input__wrapper) {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: none;
      
      &:hover {
        border-color: rgba(102, 126, 234, 0.5);
      }
      
      &.is-focus {
        border-color: #667eea;
        box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
      }
    }
    
    :deep(.el-input__inner) {
      color: rgba(255, 255, 255, 0.8);
      
      &::placeholder {
        color: rgba(255, 255, 255, 0.3);
      }
    }
  }
}

.footer-bottom {
  padding: 24px 0;
  background: rgba(0, 0, 0, 0.3);
}

.footer-bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.copyright {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.4);
  margin: 0;
}

.footer-bottom-links {
  display: flex;
  gap: 24px;
  
  a {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.4);
    text-decoration: none;
    transition: color 0.2s ease;
    
    &:hover {
      color: #667eea;
    }
  }
}

@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
}

@media (max-width: 768px) {
  .footer-content {
    padding: 40px 0 20px;
  }
  
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-brand {
    .brand-description {
      margin-bottom: 16px;
    }
  }
  
  .footer-bottom-content {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
  
  .footer-bottom-links {
    gap: 16px;
  }
}
</style>
