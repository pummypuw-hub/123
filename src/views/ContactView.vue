<template>
  <div class="contact-view">
    <section class="page-header">
      <div class="container">
        <div class="header-content">
          <div class="breadcrumbs">
            <router-link to="/">{{ t('nav.home') }}</router-link>
            <el-icon><ArrowRight /></el-icon>
            <span>{{ t('nav.contact') }}</span>
          </div>
          <h1 class="page-title">{{ t('contact.title') }}</h1>
          <p class="page-subtitle">{{ t('contact.subtitle') }}</p>
        </div>
      </div>
    </section>
    
    <section class="contact-section section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info-section">
            <div class="info-card">
              <h3>{{ t('footer.contactInfo') }}</h3>
              
              <div class="info-items">
                <div class="info-item">
                  <div class="info-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                    <el-icon><Location /></el-icon>
                  </div>
                  <div class="info-content">
                    <h4>{{ t('contact.info.address') }}</h4>
                    <p>No. 888 Tech Avenue, Science Park<br />Nanshan District, Shenzhen, China</p>
                  </div>
                </div>
                
                <div class="info-item">
                  <div class="info-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                    <el-icon><Phone /></el-icon>
                  </div>
                  <div class="info-content">
                    <h4>{{ t('contact.info.phone') }}</h4>
                    <p>+86 755 8888 8888</p>
                    <p class="secondary">+86 138 8888 8888</p>
                  </div>
                </div>
                
                <div class="info-item">
                  <div class="info-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                    <el-icon><Message /></el-icon>
                  </div>
                  <div class="info-content">
                    <h4>{{ t('contact.info.email') }}</h4>
                    <p>contact@shyugj.com</p>
                    <p class="secondary">sales@shyugj.com</p>
                  </div>
                </div>
                
                <div class="info-item">
                  <div class="info-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                    <el-icon><Clock /></el-icon>
                  </div>
                  <div class="info-content">
                    <h4>{{ t('contact.info.businessHours') }}</h4>
                    <p>{{ t('contact.info.weekdays') }}</p>
                    <p class="secondary">{{ t('contact.info.weekend') }}</p>
                  </div>
                </div>
              </div>
              
              <div class="social-section">
                <h4>{{ t('footer.followUs') }}</h4>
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
            </div>
          </div>
          
          <div class="contact-form-section">
            <div class="form-card">
              <div class="form-header">
                <div class="form-icon">
                  <el-icon><Edit /></el-icon>
                </div>
                <div>
                  <h3>{{ currentLocale === 'zh' ? '发送留言' : 'Send Message' }}</h3>
                  <p>{{ currentLocale === 'zh' ? '填写以下表单，我们将尽快与您联系' : 'Fill out the form below and we will contact you soon' }}</p>
                </div>
              </div>
              
              <el-form 
                :model="formData" 
                :rules="formRules" 
                ref="formRef" 
                label-position="top"
                class="contact-form"
              >
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item :label="t('contact.form.name')" prop="name">
                      <el-input 
                        v-model="formData.name" 
                        size="large"
                        :placeholder="currentLocale === 'zh' ? '请输入您的姓名' : 'Enter your name'"
                      >
                        <template #prefix>
                          <el-icon><User /></el-icon>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item :label="t('contact.form.email')" prop="email">
                      <el-input 
                        v-model="formData.email" 
                        size="large"
                        :placeholder="currentLocale === 'zh' ? '请输入您的邮箱' : 'Enter your email'"
                      >
                        <template #prefix>
                          <el-icon><Message /></el-icon>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item :label="t('contact.form.company')" prop="company">
                      <el-input 
                        v-model="formData.company" 
                        size="large"
                        :placeholder="currentLocale === 'zh' ? '请输入公司名称（可选）' : 'Enter company name (optional)'"
                      >
                        <template #prefix>
                          <el-icon><OfficeBuilding /></el-icon>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item :label="t('contact.form.subject')" prop="subject">
                      <el-select 
                        v-model="formData.subject" 
                        size="large"
                        :placeholder="currentLocale === 'zh' ? '请选择咨询主题' : 'Select subject'"
                        style="width: 100%;"
                      >
                        <el-option 
                          v-for="(subject, index) in subjects" 
                          :key="index"
                          :label="subject[currentLocale]"
                          :value="subject.en"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-form-item :label="t('contact.form.message')" prop="message">
                  <el-input 
                    v-model="formData.message" 
                    type="textarea" 
                    :rows="5"
                    size="large"
                    :placeholder="currentLocale === 'zh' ? '请输入您的留言内容...' : 'Enter your message...'"
                    class="message-input"
                  />
                </el-form-item>
                
                <el-form-item>
                  <el-button 
                    type="primary" 
                    size="large"
                    :loading="submitting"
                    @click="submitForm"
                    class="submit-btn"
                  >
                    <el-icon v-if="!submitting"><Promotion /></el-icon>
                    {{ submitting ? t('common.loading') : t('contact.form.submit') }}
                  </el-button>
                </el-form-item>
              </el-form>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="map-section">
      <div class="container">
        <div class="section-title">
          <h2>{{ t('contact.map.title') }}</h2>
        </div>
        
        <div class="map-container">
          <div class="map-placeholder">
            <div class="map-icon">
              <el-icon><Location /></el-icon>
            </div>
            <h3>No. 888 Tech Avenue, Science Park</h3>
            <p>Nanshan District, Shenzhen, China</p>
            <div class="map-actions">
              <a href="https://maps.google.com" target="_blank" class="btn btn-primary">
                <el-icon><Location /></el-icon>
                {{ currentLocale === 'zh' ? '在地图中查看' : 'View on Map' }}
              </a>
            </div>
          </div>
          
          <div class="map-info-cards">
            <div class="mini-info-card">
              <div class="mini-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <el-icon><Location /></el-icon>
              </div>
              <div class="mini-content">
                <span class="mini-label">{{ currentLocale === 'zh' ? '地址' : 'Address' }}</span>
                <span class="mini-value">Nanshan, Shenzhen</span>
              </div>
            </div>
            <div class="mini-info-card">
              <div class="mini-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                <el-icon><Phone /></el-icon>
              </div>
              <div class="mini-content">
                <span class="mini-label">{{ currentLocale === 'zh' ? '电话' : 'Phone' }}</span>
                <span class="mini-value">+86 755 8888 8888</span>
              </div>
            </div>
            <div class="mini-info-card">
              <div class="mini-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                <el-icon><Message /></el-icon>
              </div>
              <div class="mini-content">
                <span class="mini-label">{{ currentLocale === 'zh' ? '邮箱' : 'Email' }}</span>
                <span class="mini-value">contact@shyugj.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useI18nStore } from '@/stores/i18n'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { 
  ArrowRight, Location, Phone, Message, Clock, 
  Link, Share, VideoCamera, ChatDotRound, Edit, 
  User, OfficeBuilding, Promotion 
} from '@element-plus/icons-vue'

const { t } = useI18n()
const i18nStore = useI18nStore()

const currentLocale = computed(() => i18nStore.currentLocale)
const formRef = ref<FormInstance>()
const submitting = ref(false)

interface FormData {
  name: string
  email: string
  company: string
  subject: string
  message: string
}

const formData = reactive<FormData>({
  name: '',
  email: '',
  company: '',
  subject: '',
  message: ''
})

const subjects = [
  { zh: '产品咨询', en: 'Product Inquiry' },
  { zh: '技术支持', en: 'Technical Support' },
  { zh: '商务合作', en: 'Business Cooperation' },
  { zh: '售后服务', en: 'After-sales Service' },
  { zh: '其他问题', en: 'Other Questions' }
]

const formRules: FormRules = {
  name: [
    { required: true, message: t('contact.form.required'), trigger: 'blur' },
    { min: 2, message: currentLocale.value === 'zh' ? '姓名至少2个字符' : 'Name must be at least 2 characters', trigger: 'blur' }
  ],
  email: [
    { required: true, message: t('contact.form.required'), trigger: 'blur' },
    { type: 'email', message: t('contact.form.emailInvalid'), trigger: 'blur' }
  ],
  subject: [
    { required: true, message: t('contact.form.required'), trigger: 'change' }
  ],
  message: [
    { required: true, message: t('contact.form.required'), trigger: 'blur' },
    { min: 10, message: currentLocale.value === 'zh' ? '留言内容至少10个字符' : 'Message must be at least 10 characters', trigger: 'blur' }
  ]
}

const submitForm = async () => {
  if (!formRef.value) return
  
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return
  
  submitting.value = true
  
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  ElMessage.success({
    message: t('common.messageSent'),
    duration: 3000,
    showClose: true
  })
  
  formData.name = ''
  formData.email = ''
  formData.company = ''
  formData.subject = ''
  formData.message = ''
  submitting.value = false
}
</script>

<style lang="scss" scoped>
.contact-view {
  padding-top: 70px;
}

.page-header {
  background: linear-gradient(135deg, #0a0e17 0%, #151b28 100%);
  padding: 60px 0;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: 
      radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.2) 0%, transparent 50%),
      radial-gradient(circle at 80% 50%, rgba(118, 75, 162, 0.2) 0%, transparent 50%);
  }
}

.header-content {
  position: relative;
  z-index: 1;
  text-align: center;
  
  .breadcrumbs {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-bottom: 20px;
    font-size: 0.9rem;
    
    a {
      color: rgba(255, 255, 255, 0.6);
      text-decoration: none;
      transition: color 0.2s ease;
      
      &:hover {
        color: #667eea;
      }
    }
    
    .el-icon {
      color: rgba(255, 255, 255, 0.4);
      font-size: 0.8rem;
    }
    
    span {
      color: rgba(255, 255, 255, 0.8);
    }
  }
  
  .page-title {
    font-size: 3rem;
    font-weight: 700;
    color: white;
    margin-bottom: 12px;
    background: linear-gradient(135deg, #ffffff 0%, #667eea 50%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .page-subtitle {
    font-size: 1.125rem;
    color: rgba(255, 255, 255, 0.6);
    margin: 0;
  }
}

.section {
  padding: 100px 0;
}

.section-title {
  text-align: center;
  margin-bottom: 40px;
  
  h2 {
    font-size: 2rem;
    font-weight: 700;
    background: linear-gradient(135deg, #1f2937 0%, #374151 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.contact-section {
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 50%);
  
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 48px;
  }
}

.info-card {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
  
  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 32px;
  }
  
  .info-items {
    display: flex;
    flex-direction: column;
    gap: 28px;
    margin-bottom: 32px;
  }
  
  .info-item {
    display: flex;
    gap: 16px;
    
    .info-icon {
      width: 52px;
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      flex-shrink: 0;
      
      .el-icon {
        font-size: 1.5rem;
        color: white;
      }
    }
    
    .info-content {
      flex: 1;
      
      h4 {
        font-size: 1rem;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 8px;
      }
      
      p {
        font-size: 0.95rem;
        color: #6b7280;
        line-height: 1.6;
        margin: 0;
        
        &.secondary {
          margin-top: 4px;
          font-size: 0.85rem;
          color: #9ca3af;
        }
      }
    }
  }
  
  .social-section {
    padding-top: 28px;
    border-top: 1px solid #e5e7eb;
    
    h4 {
      font-size: 1rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 16px;
    }
    
    .social-links {
      display: flex;
      gap: 12px;
      
      .social-link {
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
        border-radius: 10px;
        color: #667eea;
        font-size: 1.25rem;
        transition: all 0.3s ease;
        
        &:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: translateY(-2px);
        }
      }
    }
  }
}

.form-card {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
  
  .form-header {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 32px;
    
    .form-icon {
      width: 56px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 14px;
      
      .el-icon {
        font-size: 1.75rem;
        color: white;
      }
    }
    
    h3 {
      font-size: 1.5rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 4px;
    }
    
    p {
      font-size: 0.95rem;
      color: #6b7280;
      margin: 0;
    }
  }
  
  .contact-form {
    :deep(.el-form-item__label) {
      font-weight: 500;
      color: #374151;
    }
    
    :deep(.el-input__wrapper),
    :deep(.el-textarea__inner),
    :deep(.el-select .el-input__wrapper) {
      border-radius: 10px;
      padding: 12px 16px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
      transition: all 0.2s ease;
      
      &:hover {
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.1);
      }
      
      &.is-focus,
      &.is-focused {
        box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
        border-color: #667eea;
      }
    }
    
    :deep(.el-textarea__inner) {
      resize: none;
    }
    
    .message-input {
      :deep(.el-textarea__inner) {
        min-height: 120px;
      }
    }
    
    .submit-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 16px;
      font-size: 1.05rem;
      font-weight: 600;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
      transition: all 0.3s ease;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 30px rgba(102, 126, 234, 0.5);
      }
    }
  }
}

.map-section {
  background: linear-gradient(180deg, #ffffff 0%, #f5f7fa 100%);
  padding: 80px 0;
  
  .map-container {
    position: relative;
  }
  
  .map-placeholder {
    height: 400px;
    background: linear-gradient(135deg, #e8ecf0 0%, #f0f4f8 100%);
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
    
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: 
        radial-gradient(circle at 30% 70%, rgba(102, 126, 234, 0.15) 0%, transparent 40%),
        radial-gradient(circle at 70% 30%, rgba(118, 75, 162, 0.15) 0%, transparent 40%);
    }
    
    .map-icon {
      position: relative;
      z-index: 1;
      width: 80px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      margin-bottom: 20px;
      box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
      
      .el-icon {
        font-size: 2.5rem;
        color: white;
      }
    }
    
    h3 {
      position: relative;
      z-index: 1;
      font-size: 1.375rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 8px;
    }
    
    p {
      position: relative;
      z-index: 1;
      font-size: 1rem;
      color: #6b7280;
      margin-bottom: 24px;
    }
    
    .map-actions {
      position: relative;
      z-index: 1;
      
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 12px 28px;
        border-radius: 50px;
        font-weight: 500;
        
        &.btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          text-decoration: none;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
          transition: all 0.3s ease;
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 30px rgba(102, 126, 234, 0.5);
          }
        }
      }
    }
  }
  
  .map-info-cards {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 32px;
    flex-wrap: wrap;
    
    .mini-info-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 24px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
      
      .mini-icon {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        
        .el-icon {
          font-size: 1.1rem;
          color: white;
        }
      }
      
      .mini-content {
        display: flex;
        flex-direction: column;
        
        .mini-label {
          font-size: 0.8rem;
          color: #9ca3af;
          font-weight: 500;
        }
        
        .mini-value {
          font-size: 0.9rem;
          color: #1f2937;
          font-weight: 500;
        }
      }
    }
  }
}

@media (max-width: 1024px) {
  .contact-section {
    .contact-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    
    .contact-info-section {
      order: 2;
    }
    
    .contact-form-section {
      order: 1;
    }
  }
}

@media (max-width: 768px) {
  .contact-view {
    padding-top: 60px;
  }
  
  .page-header {
    padding: 40px 0;
    
    .page-title {
      font-size: 2rem;
    }
  }
  
  .section {
    padding: 60px 0;
  }
  
  .form-card {
    padding: 24px;
    
    .form-header {
      flex-direction: column;
      text-align: center;
    }
    
    .contact-form {
      :deep(.el-col) {
        width: 100%;
      }
    }
  }
  
  .map-section {
    .map-placeholder {
      height: 320px;
      
      h3 {
        font-size: 1.125rem;
        padding: 0 20px;
        text-align: center;
      }
      
      p {
        font-size: 0.9rem;
      }
    }
    
    .map-info-cards {
      gap: 16px;
      
      .mini-info-card {
        padding: 12px 16px;
      }
    }
  }
}
</style>
