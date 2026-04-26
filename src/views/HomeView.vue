<template>
  <div class="home-view">
    <section class="hero-section">
      <div class="hero-bg">
        <div class="hero-particles"></div>
      </div>
      <div class="hero-content">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-text">
              <div class="hero-badge fade-in">
                <el-icon><Cpu /></el-icon>
                <span>Technology Innovation</span>
              </div>
              <h1 class="hero-title fade-in">
                {{ t('home.banner.title') }}
                <span class="gradient-text">{{ t('home.banner.subtitle') }}</span>
              </h1>
              <p class="hero-description fade-in">
                {{ t('home.banner.description') }}
              </p>
              <div class="hero-actions fade-in">
                <router-link to="/products" class="btn btn-primary btn-lg">
                  <el-icon><Promotion /></el-icon>
                  {{ t('home.banner.cta') }}
                </router-link>
                <router-link to="/about" class="btn btn-outline btn-lg">
                  <el-icon><InfoFilled /></el-icon>
                  {{ t('home.banner.ctaSecondary') }}
                </router-link>
              </div>
              
              <div class="hero-stats">
                <div class="stat-item">
                  <span class="stat-number">15+</span>
                  <span class="stat-label">Years Experience</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <span class="stat-number">50+</span>
                  <span class="stat-label">Countries</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <span class="stat-number">5000+</span>
                  <span class="stat-label">Clients</span>
                </div>
              </div>
            </div>
            
            <div class="hero-visual">
              <div class="visual-card">
                <div class="card-glow"></div>
                <div class="card-content">
                  <div class="circuit-pattern"></div>
                  <div class="tech-icon">
                    <el-icon><Cpu /></el-icon>
                  </div>
                  <div class="data-flow">
                    <div class="flow-line"></div>
                    <div class="flow-dots">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="scroll-indicator">
        <el-icon><ArrowDown /></el-icon>
      </div>
    </section>
    
    <section class="products-preview section">
      <div class="container">
        <div class="section-title">
          <h2>{{ t('home.products.title') }}</h2>
          <p class="subtitle">{{ t('home.products.subtitle') }}</p>
        </div>
        
        <div class="products-carousel">
          <div class="carousel-container" ref="carouselRef">
            <div 
              v-for="product in products" 
              :key="product.id" 
              class="product-card-wrapper"
              @click="viewProduct(product)"
            >
              <div class="product-card">
                <div class="product-image">
                  <img :src="product.image" :alt="product.name[currentLocale]" />
                  <div class="product-overlay">
                    <el-icon><View /></el-icon>
                    <span>{{ t('products.card.viewDetails') }}</span>
                  </div>
                </div>
                <div class="product-info">
                  <h4 class="product-name">{{ product.name[currentLocale] }}</h4>
                  <div class="product-meta">
                    <span class="product-price">{{ product.price }}</span>
                    <el-rate v-model="product.rating" disabled size="small" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="carousel-controls">
            <button class="control-btn" @click="scrollCarousel(-1)">
              <el-icon><ArrowLeft /></el-icon>
            </button>
            <button class="control-btn" @click="scrollCarousel(1)">
              <el-icon><ArrowRight /></el-icon>
            </button>
          </div>
        </div>
        
        <div class="view-all-wrapper">
          <router-link to="/products" class="view-all-link">
            {{ t('home.products.viewAll') }}
            <el-icon><ArrowRight /></el-icon>
          </router-link>
        </div>
      </div>
    </section>
    
    <section class="about-preview section">
      <div class="container">
        <div class="about-grid">
          <div class="about-visual">
            <div class="visual-grid">
              <div class="grid-item large">
                <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20industrial%20automation%20factory%20interior%20with%20robotic%20arms%20and%20workers%20monitoring%20screens%20blue%20tech%20lighting&image_size=square" alt="Factory" />
              </div>
              <div class="grid-item small top">
                <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=engineer%20working%20on%20circuit%20board%20testing%20equipment%20tech%20lab%20blue%20lighting&image_size=square" alt="Engineering" />
              </div>
              <div class="grid-item small bottom">
                <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=team%20meeting%20in%20modern%20tech%20office%20discussing%20project%20blue%20ambiance&image_size=square" alt="Team" />
              </div>
            </div>
          </div>
          
          <div class="about-content">
            <div class="section-badge">
              <el-icon><InfoFilled /></el-icon>
              About Us
            </div>
            <h2>{{ t('home.about.title') }}</h2>
            <h3 class="subtitle">{{ t('home.about.subtitle') }}</h3>
            <p class="description">{{ t('home.about.description') }}</p>
            
            <div class="about-stats">
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon><User /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-num">5000+</span>
                  <span class="stat-desc">{{ t('home.about.stats.clients') }}</span>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon><Box /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-num">200+</span>
                  <span class="stat-desc">{{ t('home.about.stats.products') }}</span>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon><Clock /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-num">15+</span>
                  <span class="stat-desc">{{ t('home.about.stats.experience') }}</span>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon><Team /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-num">500+</span>
                  <span class="stat-desc">{{ t('home.about.stats.employees') }}</span>
                </div>
              </div>
            </div>
            
            <div class="about-actions">
              <router-link to="/about" class="btn btn-primary">
                <el-icon><ArrowRight /></el-icon>
                {{ t('home.about.readMore') }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="testimonials-section section">
      <div class="container">
        <div class="section-title">
          <h2>{{ t('home.testimonials.title') }}</h2>
          <p class="subtitle">{{ t('home.testimonials.subtitle') }}</p>
        </div>
        
        <div class="testimonials-grid">
          <div 
            v-for="testimonial in testimonials" 
            :key="testimonial.id" 
            class="testimonial-card"
          >
            <div class="quote-icon">
              <el-icon><ChatDotRound /></el-icon>
            </div>
            <p class="testimonial-content">
              "{{ testimonial.content[currentLocale] }}"
            </p>
            <el-rate v-model="testimonial.rating" disabled size="small" />
            <div class="testimonial-author">
              <img :src="testimonial.avatar" :alt="testimonial.name[currentLocale]" class="author-avatar" />
              <div class="author-info">
                <span class="author-name">{{ testimonial.name[currentLocale] }}</span>
                <span class="author-title">{{ testimonial.position[currentLocale] }}</span>
                <span class="author-company">{{ testimonial.company[currentLocale] }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useI18nStore } from '@/stores/i18n'
import { products, type Product } from '@/data/products'
import { testimonials } from '@/data/testimonials'
import { 
  Cpu, Promotion, InfoFilled, ArrowDown, View, 
  ArrowLeft, ArrowRight, User, Box, Clock, Team, 
  ChatDotRound 
} from '@element-plus/icons-vue'

const router = useRouter()
const { t } = useI18n()
const i18nStore = useI18nStore()

const carouselRef = ref<HTMLElement | null>(null)
const currentLocale = computed(() => i18nStore.currentLocale)

const viewProduct = (product: Product) => {
  router.push({ path: '/products', query: { id: product.id.toString() } })
}

const scrollCarousel = (direction: number) => {
  if (carouselRef.value) {
    const scrollAmount = 320 * direction
    carouselRef.value.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    })
  }
}

const handleScroll = () => {
  if (window.scrollY > 100) {
    document.querySelector('.scroll-indicator')?.classList.add('hidden')
  } else {
    document.querySelector('.scroll-indicator')?.classList.remove('hidden')
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss" scoped>
.home-view {
  padding-top: 70px;
}

.hero-section {
  position: relative;
  min-height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  overflow: hidden;
  background: linear-gradient(135deg, #0a0e17 0%, #151b28 50%, #0a0e17 100%);
}

.hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  
  .hero-particles {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: 
      radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(79, 172, 254, 0.2) 0%, transparent 40%);
    animation: pulse 8s ease-in-out infinite;
  }
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
}

.hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-text {
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: rgba(102, 126, 234, 0.15);
    border: 1px solid rgba(102, 126, 234, 0.3);
    border-radius: 50px;
    color: #667eea;
    font-size: 0.85rem;
    font-weight: 500;
    margin-bottom: 24px;
    
    .el-icon {
      font-size: 1rem;
    }
  }
  
  .hero-title {
    font-size: 3.5rem;
    font-weight: 700;
    color: white;
    line-height: 1.2;
    margin-bottom: 24px;
    
    .gradient-text {
      display: block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #4facfe 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-top: 8px;
    }
  }
  
  .hero-description {
    font-size: 1.125rem;
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.8;
    margin-bottom: 32px;
    max-width: 520px;
  }
  
  .hero-actions {
    display: flex;
    gap: 16px;
    margin-bottom: 48px;
    
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 14px 28px;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 12px;
      transition: all 0.3s ease;
      
      &.btn-lg {
        padding: 16px 32px;
        font-size: 1.05rem;
      }
      
      &:hover {
        transform: translateY(-2px);
      }
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
      
      &:hover {
        box-shadow: 0 6px 30px rgba(102, 126, 234, 0.6);
      }
    }
    
    .btn-outline {
      background: transparent;
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
      
      &:hover {
        border-color: white;
        background: rgba(255, 255, 255, 0.1);
      }
    }
  }
  
  .hero-stats {
    display: flex;
    align-items: center;
    gap: 32px;
    
    .stat-item {
      display: flex;
      flex-direction: column;
      
      .stat-number {
        font-size: 2rem;
        font-weight: 700;
        background: linear-gradient(135deg, #667eea 0%, #4facfe 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      .stat-label {
        font-size: 0.85rem;
        color: rgba(255, 255, 255, 0.5);
      }
    }
    
    .stat-divider {
      width: 1px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
    }
  }
}

.hero-visual {
  display: flex;
  justify-content: center;
  
  .visual-card {
    position: relative;
    width: 380px;
    height: 380px;
    border-radius: 24px;
    background: linear-gradient(145deg, rgba(30, 35, 50, 0.9), rgba(20, 25, 35, 0.9));
    border: 1px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
    box-shadow: 
      0 30px 60px rgba(0, 0, 0, 0.5),
      0 0 80px rgba(102, 126, 234, 0.15);
    
    .card-glow {
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle at center, rgba(102, 126, 234, 0.3) 0%, transparent 60%);
      animation: rotate 20s linear infinite;
    }
    
    .card-content {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    
    .circuit-pattern {
      position: absolute;
      inset: 20px;
      opacity: 0.15;
      background-image: 
        linear-gradient(90deg, #667eea 1px, transparent 1px),
        linear-gradient(#667eea 1px, transparent 1px);
      background-size: 40px 40px;
    }
    
    .tech-icon {
      width: 120px;
      height: 120px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3));
      border-radius: 50%;
      border: 2px solid rgba(102, 126, 234, 0.5);
      margin-bottom: 32px;
      box-shadow: 0 0 40px rgba(102, 126, 234, 0.4);
      
      .el-icon {
        font-size: 3.5rem;
        color: #667eea;
      }
    }
    
    .data-flow {
      display: flex;
      align-items: center;
      gap: 16px;
      
      .flow-line {
        width: 80px;
        height: 2px;
        background: linear-gradient(90deg, transparent, #667eea, transparent);
        animation: flow 2s ease-in-out infinite;
      }
      
      .flow-dots {
        display: flex;
        gap: 8px;
        
        span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #667eea;
          animation: pulse 1.5s ease-in-out infinite;
          
          &:nth-child(2) { animation-delay: 0.2s; }
          &:nth-child(3) { animation-delay: 0.4s; }
        }
      }
    }
  }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes flow {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
}

.scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.5);
  font-size: 1.5rem;
  animation: bounce 2s ease-in-out infinite;
  transition: opacity 0.3s ease;
  
  &.hidden {
    opacity: 0;
  }
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(10px); }
}

.section {
  padding: 100px 0;
}

.section-title {
  text-align: center;
  margin-bottom: 60px;
  
  h2 {
    font-size: 2.75rem;
    font-weight: 700;
    margin-bottom: 16px;
    background: linear-gradient(135deg, #1f2937 0%, #374151 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .subtitle {
    font-size: 1.125rem;
    color: #6b7280;
    margin: 0;
  }
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(102, 126, 234, 0.1);
  border: 1px solid rgba(102, 126, 234, 0.2);
  border-radius: 50px;
  color: #667eea;
  font-size: 0.8rem;
  font-weight: 500;
  margin-bottom: 20px;
}

.products-preview {
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%);
}

.products-carousel {
  position: relative;
  margin-bottom: 40px;
  
  .carousel-container {
    display: flex;
    gap: 24px;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding: 10px 0 20px;
    scrollbar-width: none;
    
    &::-webkit-scrollbar {
      display: none;
    }
  }
  
  .product-card-wrapper {
    flex-shrink: 0;
    width: 280px;
    cursor: pointer;
  }
  
  .product-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    }
    
    .product-image {
      position: relative;
      height: 200px;
      overflow: hidden;
      background: linear-gradient(135deg, #f0f4f8 0%, #e8ecf0 100%);
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
      }
      
      .product-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding: 20px;
        opacity: 0;
        transition: opacity 0.3s ease;
        
        .el-icon {
          font-size: 1.5rem;
          color: white;
          margin-bottom: 8px;
        }
        
        span {
          color: white;
          font-size: 0.9rem;
          font-weight: 500;
        }
      }
      
      &:hover {
        img {
          transform: scale(1.1);
        }
        
        .product-overlay {
          opacity: 1;
        }
      }
    }
    
    .product-info {
      padding: 20px;
      
      .product-name {
        font-size: 1rem;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 12px;
        line-height: 1.4;
      }
      
      .product-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .product-price {
          font-size: 1.125rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }
    }
  }
  
  .carousel-controls {
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    transform: translateY(-50%);
    display: flex;
    justify-content: space-between;
    pointer-events: none;
    
    .control-btn {
      pointer-events: auto;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 50%;
      color: #6b7280;
      font-size: 1.25rem;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      
      &:hover {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-color: transparent;
        color: white;
        transform: scale(1.1);
      }
    }
  }
}

.view-all-wrapper {
  text-align: center;
  
  .view-all-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #667eea;
    font-size: 1rem;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.2s ease;
    
    &:hover {
      gap: 12px;
      color: #764ba2;
    }
  }
}

.about-preview {
  background: white;
  
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }
  
  .about-visual {
    .visual-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 16px;
      height: 450px;
      
      .grid-item {
        position: relative;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        &:hover img {
          transform: scale(1.05);
        }
        
        &.large {
          grid-row: span 2;
        }
        
        &.small {
          &.top {
            grid-column: 2;
            grid-row: 1;
          }
          
          &.bottom {
            grid-column: 2;
            grid-row: 2;
          }
        }
      }
    }
  }
  
  .about-content {
    h2 {
      font-size: 2.5rem;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 8px;
    }
    
    .subtitle {
      font-size: 1.125rem;
      color: #667eea;
      font-weight: 500;
      margin-bottom: 20px;
    }
    
    .description {
      font-size: 1rem;
      color: #6b7280;
      line-height: 1.8;
      margin-bottom: 32px;
    }
    
    .about-stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 32px;
      
      .stat-card {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 20px;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05));
        border-radius: 12px;
        border: 1px solid rgba(102, 126, 234, 0.1);
        transition: all 0.3s ease;
        
        &:hover {
          border-color: rgba(102, 126, 234, 0.3);
          transform: translateY(-2px);
        }
        
        .stat-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          
          .el-icon {
            font-size: 1.5rem;
            color: white;
          }
        }
        
        .stat-info {
          display: flex;
          flex-direction: column;
          
          .stat-num {
            font-size: 1.5rem;
            font-weight: 700;
            color: #1f2937;
          }
          
          .stat-desc {
            font-size: 0.85rem;
            color: #6b7280;
          }
        }
      }
    }
    
    .about-actions {
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 14px 28px;
        font-size: 1rem;
        font-weight: 600;
        border-radius: 12px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        transition: all 0.3s ease;
        box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
        
        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 30px rgba(102, 126, 234, 0.6);
        }
      }
    }
  }
}

.testimonials-section {
  background: linear-gradient(180deg, #f5f7fa 0%, #e8ecf0 100%);
  
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 32px;
  }
  
  .testimonial-card {
    position: relative;
    background: white;
    padding: 32px;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
    }
    
    .quote-icon {
      position: absolute;
      top: 20px;
      right: 24px;
      font-size: 2rem;
      color: rgba(102, 126, 234, 0.1);
    }
    
    .testimonial-content {
      font-size: 1rem;
      color: #4b5563;
      line-height: 1.8;
      margin-bottom: 20px;
      font-style: italic;
    }
    
    .el-rate {
      margin-bottom: 20px;
    }
    
    .testimonial-author {
      display: flex;
      align-items: center;
      gap: 16px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      
      .author-avatar {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid rgba(102, 126, 234, 0.2);
      }
      
      .author-info {
        display: flex;
        flex-direction: column;
        
        .author-name {
          font-size: 1rem;
          font-weight: 600;
          color: #1f2937;
        }
        
        .author-title {
          font-size: 0.85rem;
          color: #667eea;
        }
        
        .author-company {
          font-size: 0.8rem;
          color: #9ca3af;
        }
      }
    }
  }
}

.fade-in {
  animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .hero-text {
    text-align: center;
    
    .hero-title {
      font-size: 2.5rem;
    }
    
    .hero-description {
      margin: 0 auto 32px;
    }
    
    .hero-actions {
      justify-content: center;
    }
    
    .hero-stats {
      justify-content: center;
    }
  }
  
  .hero-visual {
    order: -1;
  }
  
  .about-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .about-visual {
    order: -1;
  }
}

@media (max-width: 768px) {
  .home-view {
    padding-top: 60px;
  }
  
  .hero-section {
    min-height: calc(100vh - 60px);
  }
  
  .hero-text {
    .hero-badge {
      font-size: 0.75rem;
    }
    
    .hero-title {
      font-size: 2rem;
    }
    
    .hero-description {
      font-size: 1rem;
    }
    
    .hero-actions {
      flex-direction: column;
      align-items: center;
      
      .btn {
        width: 100%;
        max-width: 280px;
        justify-content: center;
      }
    }
    
    .hero-stats {
      gap: 20px;
      
      .stat-item {
        .stat-number {
          font-size: 1.5rem;
        }
      }
    }
  }
  
  .hero-visual {
    .visual-card {
      width: 280px;
      height: 280px;
      
      .tech-icon {
        width: 80px;
        height: 80px;
        
        .el-icon {
          font-size: 2.5rem;
        }
      }
    }
  }
  
  .section {
    padding: 60px 0;
  }
  
  .section-title {
    margin-bottom: 40px;
    
    h2 {
      font-size: 2rem;
    }
  }
  
  .about-content {
    h2 {
      font-size: 2rem;
    }
    
    .about-stats {
      grid-template-columns: 1fr;
    }
  }
  
  .about-visual {
    .visual-grid {
      grid-template-columns: 1fr;
      grid-template-rows: auto;
      height: auto;
      
      .grid-item {
        height: 200px;
        
        &.large {
          grid-row: auto;
          height: 250px;
        }
        
        &.small {
          &.top, &.bottom {
            grid-column: auto;
            grid-row: auto;
          }
        }
      }
    }
  }
}
</style>
