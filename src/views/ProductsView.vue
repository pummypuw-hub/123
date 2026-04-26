<template>
  <div class="products-view">
    <section class="page-header">
      <div class="container">
        <div class="header-content">
          <div class="breadcrumbs">
            <router-link to="/">{{ t('nav.home') }}</router-link>
            <el-icon><ArrowRight /></el-icon>
            <span>{{ t('nav.products') }}</span>
          </div>
          <h1 class="page-title">{{ t('products.title') }}</h1>
          <p class="page-subtitle">{{ t('products.subtitle') }}</p>
        </div>
      </div>
    </section>
    
    <section class="products-section">
      <div class="container">
        <div class="filter-section">
          <div class="filter-left">
            <span class="filter-label">Category:</span>
            <div class="category-tabs">
              <el-button
                v-for="category in categories"
                :key="category.key"
                :type="selectedCategory === category.key ? 'primary' : 'default'"
                size="large"
                @click="selectedCategory = category.key"
              >
                {{ category[currentLocale] }}
              </el-button>
            </div>
          </div>
          <div class="filter-right">
            <el-input
              v-model="searchQuery"
              :placeholder="t('products.filter.search')"
              size="large"
              clearable
              style="width: 280px;"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>
        </div>
        
        <div class="products-info">
          <span class="result-count">
            {{ filteredProducts.length }} {{ currentLocale === 'zh' ? '个产品' : 'Products' }}
          </span>
        </div>
        
        <div class="products-grid" v-if="filteredProducts.length > 0">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id" 
            class="product-card-item"
          >
            <div class="product-card">
              <div class="product-image-wrapper">
                <div class="product-image">
                  <img :src="product.image" :alt="product.name[currentLocale]" />
                </div>
                <div class="product-badge">
                  <el-icon><Cpu /></el-icon>
                  <span>{{ getCategoryName(product.category) }}</span>
                </div>
              </div>
              
              <div class="product-details">
                <h3 class="product-name">{{ product.name[currentLocale] }}</h3>
                <div class="product-meta">
                  <div class="product-rating">
                    <el-rate v-model="product.rating" disabled size="small" />
                    <span class="sales-count">({{ product.sales }} {{ currentLocale === 'zh' ? '销量' : 'sold' }})</span>
                  </div>
                  <span class="product-price">{{ product.price }}</span>
                </div>
                <p class="product-desc">{{ product.description[currentLocale] }}</p>
                
                <div class="product-actions">
                  <el-button type="primary" size="large" @click="openProductDialog(product)">
                    <el-icon><View /></el-icon>
                    {{ t('products.card.viewDetails') }}
                  </el-button>
                  <el-button type="success" size="large" @click="openInquireDialog(product)">
                    <el-icon><Message /></el-icon>
                    {{ t('products.card.inquire') }}
                  </el-button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="empty-state" v-else>
          <el-empty :description="t('common.noData')" />
        </div>
      </div>
    </section>
    
    <el-dialog
      v-model="productDialogVisible"
      :title="selectedProduct?.name[currentLocale] || ''"
      width="800px"
      :destroy-on-close="true"
      class="product-detail-dialog"
    >
      <div v-if="selectedProduct" class="product-detail-content">
        <div class="detail-header">
          <div class="detail-image">
            <img :src="selectedProduct.image" :alt="selectedProduct.name[currentLocale]" />
          </div>
          <div class="detail-info">
            <h2>{{ selectedProduct.name[currentLocale] }}</h2>
            <div class="detail-price">
              <span class="price">{{ selectedProduct.price }}</span>
            </div>
            <div class="detail-meta">
              <div class="meta-item">
                <el-icon><Star /></el-icon>
                <el-rate v-model="selectedProduct.rating" disabled size="small" />
              </div>
              <div class="meta-item">
                <el-icon><TrendCharts /></el-icon>
                <span>{{ selectedProduct.sales }}+ {{ currentLocale === 'zh' ? '销量' : 'sales' }}</span>
              </div>
            </div>
            <p class="detail-description">{{ selectedProduct.description[currentLocale] }}</p>
            <div class="detail-actions">
              <el-button type="primary" size="large" @click="openInquireDialog(selectedProduct)">
                <el-icon><Message /></el-icon>
                {{ t('products.dialog.inquire') }}
              </el-button>
            </div>
          </div>
        </div>
        
        <el-tabs v-model="activeTab" class="detail-tabs">
          <el-tab-pane :label="t('products.dialog.parameters')" name="parameters">
            <div class="parameters-table">
              <table>
                <tbody>
                  <tr v-for="(value, key) in selectedProduct.parameters" :key="key">
                    <td class="param-label">{{ value[currentLocale].split('：')[0] || value[currentLocale].split(':')[0] }}</td>
                    <td class="param-value">
                      {{ value[currentLocale].includes('：') ? value[currentLocale].split('：')[1] : 
                         value[currentLocale].includes(':') ? value[currentLocale].split(':')[1] : 
                         value[currentLocale] }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </el-tab-pane>
          <el-tab-pane :label="t('products.dialog.specifications')" name="specifications">
            <div class="specifications-content">
              <p>{{ selectedProduct.specifications[currentLocale] }}</p>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
      
      <template #footer>
        <el-button @click="productDialogVisible = false">{{ t('products.dialog.close') }}</el-button>
      </template>
    </el-dialog>
    
    <el-dialog
      v-model="inquireDialogVisible"
      :title="currentLocale === 'zh' ? '产品询价' : 'Product Inquiry'"
      width="600px"
      :destroy-on-close="true"
    >
      <div v-if="selectedProduct" class="inquire-content">
        <div class="inquire-product-info">
          <div class="inquire-product-img">
            <img :src="selectedProduct.image" :alt="selectedProduct.name[currentLocale]" />
          </div>
          <div class="inquire-product-detail">
            <h4>{{ selectedProduct.name[currentLocale] }}</h4>
            <span class="price">{{ selectedProduct.price }}</span>
          </div>
        </div>
        
        <el-form :model="inquireForm" :rules="inquireRules" ref="inquireFormRef" label-position="top">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item :label="currentLocale === 'zh' ? '您的姓名' : 'Your Name'" prop="name">
                <el-input v-model="inquireForm.name" size="large" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item :label="currentLocale === 'zh' ? '电子邮箱' : 'Email'" prop="email">
                <el-input v-model="inquireForm.email" size="large" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item :label="currentLocale === 'zh' ? '公司名称' : 'Company'" prop="company">
            <el-input v-model="inquireForm.company" size="large" />
          </el-form-item>
          <el-form-item :label="currentLocale === 'zh' ? '采购数量' : 'Quantity'" prop="quantity">
            <el-input-number v-model="inquireForm.quantity" size="large" :min="1" :max="10000" />
          </el-form-item>
          <el-form-item :label="currentLocale === 'zh' ? '留言内容' : 'Message'" prop="message">
            <el-input v-model="inquireForm.message" type="textarea" :rows="4" size="large" />
          </el-form-item>
        </el-form>
      </div>
      
      <template #footer>
        <el-button @click="inquireDialogVisible = false">{{ t('products.dialog.close') }}</el-button>
        <el-button type="primary" size="large" @click="submitInquiry">
          <el-icon><Promotion /></el-icon>
          {{ currentLocale === 'zh' ? '提交询价' : 'Submit Inquiry' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useI18nStore } from '@/stores/i18n'
import { products, categories, type Product } from '@/data/products'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { 
  ArrowRight, Search, Cpu, View, Message, Star, 
  TrendCharts, Promotion 
} from '@element-plus/icons-vue'

const route = useRoute()
const { t } = useI18n()
const i18nStore = useI18nStore()

const currentLocale = computed(() => i18nStore.currentLocale)

const selectedCategory = ref('all')
const searchQuery = ref('')
const productDialogVisible = ref(false)
const inquireDialogVisible = ref(false)
const selectedProduct = ref<Product | null>(null)
const activeTab = ref('parameters')
const inquireFormRef = ref<FormInstance>()

interface InquireForm {
  name: string
  email: string
  company: string
  quantity: number
  message: string
}

const inquireForm = reactive<InquireForm>({
  name: '',
  email: '',
  company: '',
  quantity: 1,
  message: ''
})

const inquireRules: FormRules = {
  name: [{ required: true, message: '', trigger: 'blur' }],
  email: [
    { required: true, message: '', trigger: 'blur' },
    { type: 'email', message: '', trigger: 'blur' }
  ],
  quantity: [
    { required: true, message: '', trigger: 'blur' },
    { min: 1, message: '', trigger: 'blur' }
  ]
}

const filteredProducts = computed(() => {
  let result = products
  
  if (selectedCategory.value !== 'all') {
    result = result.filter(p => p.category === selectedCategory.value)
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(p => {
      const nameZh = p.name.zh.toLowerCase()
      const nameEn = p.name.en.toLowerCase()
      const descZh = p.description.zh.toLowerCase()
      const descEn = p.description.en.toLowerCase()
      return nameZh.includes(query) || nameEn.includes(query) || 
             descZh.includes(query) || descEn.includes(query)
    })
  }
  
  return result
})

const getCategoryName = (category: string) => {
  const cat = categories.find(c => c.key === category)
  if (cat) {
    return currentLocale.value === 'zh' ? cat.zh : cat.en
  }
  return category
}

const openProductDialog = (product: Product) => {
  selectedProduct.value = product
  activeTab.value = 'parameters'
  productDialogVisible.value = true
}

const openInquireDialog = (product: Product) => {
  selectedProduct.value = product
  productDialogVisible.value = false
  inquireDialogVisible.value = true
}

const submitInquiry = async () => {
  if (!inquireFormRef.value) return
  
  const valid = await inquireFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  ElMessage.success(currentLocale.value === 'zh' 
    ? '询价提交成功！我们的销售团队将尽快与您联系。' 
    : 'Inquiry submitted successfully! Our sales team will contact you soon.')
  
  inquireForm.name = ''
  inquireForm.email = ''
  inquireForm.company = ''
  inquireForm.quantity = 1
  inquireForm.message = ''
  inquireDialogVisible.value = false
}

onMounted(() => {
  const productId = route.query.id
  if (productId) {
    const product = products.find(p => p.id === Number(productId))
    if (product) {
      openProductDialog(product)
    }
  }
})
</script>

<style lang="scss" scoped>
.products-view {
  padding-top: 70px;
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 50%);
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

.products-section {
  padding: 60px 0;
}

.filter-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid #e5e7eb;
  flex-wrap: wrap;
  gap: 24px;
}

.filter-left {
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  .filter-label {
    font-size: 0.95rem;
    font-weight: 500;
    color: #4b5563;
  }
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  
  :deep(.el-button) {
    border-radius: 50px;
    padding: 10px 20px;
    font-weight: 500;
    transition: all 0.2s ease;
    
    &:not(.is-plain) {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    }
    
    &.is-plain {
      &:hover {
        border-color: #667eea;
        color: #667eea;
      }
    }
  }
}

.filter-right {
  :deep(.el-input__wrapper) {
    border-radius: 50px;
    padding: 8px 20px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    transition: all 0.2s ease;
    
    &:hover {
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
    }
    
    &.is-focus {
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
    }
  }
}

.products-info {
  margin-bottom: 24px;
  
  .result-count {
    font-size: 0.95rem;
    color: #6b7280;
    font-weight: 500;
  }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 32px;
}

.product-card-item {
  .product-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
    }
    
    .product-image-wrapper {
      position: relative;
      
      .product-image {
        height: 240px;
        background: linear-gradient(135deg, #f0f4f8 0%, #e8ecf0 100%);
        overflow: hidden;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        &:hover img {
          transform: scale(1.08);
        }
      }
      
      .product-badge {
        position: absolute;
        top: 16px;
        left: 16px;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 14px;
        background: linear-gradient(135deg, rgba(10, 14, 23, 0.9), rgba(21, 27, 40, 0.9));
        border-radius: 50px;
        color: white;
        font-size: 0.8rem;
        font-weight: 500;
        
        .el-icon {
          color: #667eea;
          font-size: 0.9rem;
        }
      }
    }
    
    .product-details {
      padding: 24px;
      
      .product-name {
        font-size: 1.125rem;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 12px;
        line-height: 1.4;
      }
      
      .product-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
        
        .product-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          
          .sales-count {
            font-size: 0.85rem;
            color: #9ca3af;
          }
        }
        
        .product-price {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }
      
      .product-desc {
        font-size: 0.9rem;
        color: #6b7280;
        line-height: 1.6;
        margin-bottom: 20px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      .product-actions {
        display: flex;
        gap: 12px;
        
        .el-button {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border-radius: 10px;
          font-weight: 500;
          
          &.el-button--primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border: none;
            
            &:hover {
              opacity: 0.9;
              transform: translateY(-1px);
            }
          }
          
          &.el-button--success {
            background: white;
            border: 2px solid #10b981;
            color: #10b981;
            
            &:hover {
              background: #10b981;
              color: white;
            }
          }
        }
      }
    }
  }
}

.empty-state {
  padding: 80px 0;
}

.product-detail-content {
  .detail-header {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    margin-bottom: 32px;
  }
  
  .detail-image {
    border-radius: 16px;
    overflow: hidden;
    background: linear-gradient(135deg, #f0f4f8 0%, #e8ecf0 100%);
    
    img {
      width: 100%;
      height: 320px;
      object-fit: cover;
    }
  }
  
  .detail-info {
    h2 {
      font-size: 1.75rem;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 16px;
    }
    
    .detail-price {
      margin-bottom: 16px;
      
      .price {
        font-size: 2rem;
        font-weight: 700;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }
    
    .detail-meta {
      display: flex;
      gap: 24px;
      margin-bottom: 20px;
      
      .meta-item {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #6b7280;
        
        .el-icon {
          color: #667eea;
        }
      }
    }
    
    .detail-description {
      font-size: 0.95rem;
      color: #6b7280;
      line-height: 1.8;
      margin-bottom: 24px;
    }
  }
  
  .detail-tabs {
    margin-top: 32px;
    padding-top: 24px;
    border-top: 1px solid #e5e7eb;
  }
}

.parameters-table {
  table {
    width: 100%;
    border-collapse: collapse;
    
    tr {
      border-bottom: 1px solid #f3f4f6;
      
      &:last-child {
        border-bottom: none;
      }
      
      td {
        padding: 16px 0;
        font-size: 0.95rem;
        
        &.param-label {
          font-weight: 500;
          color: #6b7280;
          width: 40%;
        }
        
        &.param-value {
          color: #1f2937;
          font-weight: 400;
        }
      }
    }
  }
}

.specifications-content {
  p {
    font-size: 0.95rem;
    color: #4b5563;
    line-height: 1.8;
    margin: 0;
  }
}

.inquire-content {
  .inquire-product-info {
    display: flex;
    gap: 20px;
    padding: 20px;
    background: #f9fafb;
    border-radius: 12px;
    margin-bottom: 24px;
    
    .inquire-product-img {
      width: 80px;
      height: 80px;
      border-radius: 8px;
      overflow: hidden;
      background: white;
      flex-shrink: 0;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    
    .inquire-product-detail {
      display: flex;
      flex-direction: column;
      justify-content: center;
      
      h4 {
        font-size: 1rem;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 8px;
      }
      
      .price {
        font-size: 1.25rem;
        font-weight: 700;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }
  }
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
  
  .product-detail-content {
    .detail-header {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    
    .detail-image {
      img {
        height: 240px;
      }
    }
  }
}

@media (max-width: 768px) {
  .products-view {
    padding-top: 60px;
  }
  
  .page-header {
    padding: 40px 0;
    
    .page-title {
      font-size: 2rem;
    }
  }
  
  .filter-section {
    flex-direction: column;
    align-items: stretch;
    
    .filter-right {
      :deep(.el-input) {
        width: 100% !important;
      }
    }
  }
  
  .category-tabs {
    :deep(.el-button) {
      flex: 1;
      min-width: auto;
      padding: 8px 12px;
      font-size: 0.85rem;
    }
  }
  
  .products-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .product-card-item {
    .product-card {
      .product-details {
        .product-actions {
          flex-direction: column;
        }
      }
    }
  }
}
</style>
