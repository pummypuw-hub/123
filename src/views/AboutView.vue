<template>
  <div class="about-view">
    <section class="page-header">
      <div class="container">
        <div class="header-content">
          <div class="breadcrumbs">
            <router-link to="/">{{ t('nav.home') }}</router-link>
            <el-icon><ArrowRight /></el-icon>
            <span>{{ t('nav.about') }}</span>
          </div>
          <h1 class="page-title">{{ t('about.title') }}</h1>
          <p class="page-subtitle">{{ t('about.subtitle') }}</p>
        </div>
      </div>
    </section>
    
    <section class="story-section section">
      <div class="container">
        <div class="story-grid">
          <div class="story-content">
            <div class="section-badge">
              <el-icon><InfoFilled /></el-icon>
              {{ currentLocale === 'zh' ? '公司简介' : 'Company Profile' }}
            </div>
            <h2 class="section-heading">{{ currentLocale === 'zh' ? '我们的故事' : 'Our Story' }}</h2>
            <p class="story-text">
              {{ currentLocale === 'zh' 
                ? 'Shyugj科技成立于2010年，是一家专注于工业自动化和智能制造领域的高新技术企业。十余年的发展历程中，我们始终坚持以创新为驱动，以质量为根本，为全球客户提供先进的工业控制产品和解决方案。'
                : 'Founded in 2010, Shyugj Technology is a high-tech enterprise specializing in industrial automation and smart manufacturing. Over more than a decade of development, we have always adhered to innovation-driven and quality-oriented principles, providing advanced industrial control products and solutions to global customers.'
              }}
            </p>
            <p class="story-text">
              {{ currentLocale === 'zh'
                ? '从最初的PLC控制器研发到如今完整的工业物联网产品线，Shyugj科技已经成长为行业领先的解决方案提供商。我们的产品被广泛应用于智能制造、新能源、轨道交通、医疗设备等多个领域，服务全球50多个国家和地区的超过5000家企业客户。'
                : 'From the initial development of PLC controllers to today\'s complete Industrial IoT product line, Shyugj Technology has grown into an industry-leading solution provider. Our products are widely used in smart manufacturing, new energy, rail transit, medical equipment and other fields, serving over 5,000 enterprise clients in more than 50 countries and regions worldwide.'
              }}
            </p>
            <div class="values-grid">
              <div class="value-card" v-for="(value, index) in coreValues" :key="index">
                <div class="value-icon" :style="{ background: value.color }">
                  <el-icon><component :is="value.icon" /></el-icon>
                </div>
                <h4>{{ value.title[currentLocale] }}</h4>
                <p>{{ value.description[currentLocale] }}</p>
              </div>
            </div>
          </div>
          <div class="story-visual">
            <div class="visual-stack">
              <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20corporate%20headquarters%20building%20sleek%20glass%20facade%20blue%20sky%20tech%20company%20headquarters&image_size=square" alt="Headquarters" class="stack-main" />
              <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20team%20meeting%20in%20modern%20conference%20room%20tech%20startup%20collaboration%20blue%20lighting&image_size=square" alt="Team" class="stack-secondary" />
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="timeline-section section">
      <div class="container">
        <div class="section-title">
          <h2>{{ t('about.timeline.title') }}</h2>
          <p class="subtitle">{{ t('about.timeline.subtitle') }}</p>
        </div>
        
        <div class="timeline-container">
          <div class="timeline-line"></div>
          <div 
            v-for="(item, index) in timelineData" 
            :key="item.id" 
            class="timeline-item"
            :class="{ reverse: index % 2 === 1 }"
          >
            <div class="timeline-dot">
              <el-icon><component :is="item.icon" /></el-icon>
            </div>
            <div class="timeline-card">
              <div class="timeline-year">{{ item.year }}</div>
              <h4 class="timeline-title">{{ item.title[currentLocale] }}</h4>
              <p class="timeline-desc">{{ item.description[currentLocale] }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="team-section section">
      <div class="container">
        <div class="section-title">
          <h2>{{ t('about.team.title') }}</h2>
          <p class="subtitle">{{ t('about.team.subtitle') }}</p>
        </div>
        
        <div class="team-grid">
          <div 
            v-for="member in teamMembers" 
            :key="member.id" 
            class="team-card"
          >
            <div class="team-avatar-wrapper">
              <div class="team-avatar">
                <img :src="member.avatar" :alt="member.name[currentLocale]" />
              </div>
              <div class="avatar-glow"></div>
            </div>
            <div class="team-info">
              <h3 class="team-name">{{ member.name[currentLocale] }}</h3>
              <span class="team-position">{{ member.position[currentLocale] }}</span>
              <p class="team-bio">{{ member.description[currentLocale] }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="factory-section section">
      <div class="container">
        <div class="section-title">
          <h2>{{ t('about.factory.title') }}</h2>
          <p class="subtitle">{{ t('about.factory.subtitle') }}</p>
        </div>
        
        <div class="carousel-wrapper" ref="carouselWrapper">
          <div class="carousel-container" ref="carouselRef">
            <div 
              v-for="(factory, index) in factoryImages" 
              :key="factory.id" 
              class="carousel-slide"
              :class="{ active: activeSlide === index }"
            >
              <div class="slide-image">
                <img :src="factory.image" :alt="factory.title[currentLocale]" />
              </div>
              <div class="slide-info">
                <h4>{{ factory.title[currentLocale] }}</h4>
                <p>{{ factory.description[currentLocale] }}</p>
              </div>
            </div>
          </div>
          
          <div class="carousel-controls">
            <button class="control-btn prev" @click="prevSlide">
              <el-icon><ArrowLeft /></el-icon>
            </button>
            <button class="control-btn next" @click="nextSlide">
              <el-icon><ArrowRight /></el-icon>
            </button>
          </div>
          
          <div class="carousel-dots">
            <button 
              v-for="(factory, index) in factoryImages" 
              :key="factory.id"
              class="dot"
              :class="{ active: activeSlide === index }"
              @click="goToSlide(index)"
            ></button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useI18nStore } from '@/stores/i18n'
import { timelineData } from '@/data/timeline'
import { teamMembers } from '@/data/team'
import { factoryImages } from '@/data/factory'
import { 
  ArrowRight, InfoFilled, Lightbulb, Medal, 
  Service, Stamp, ArrowLeft 
} from '@element-plus/icons-vue'

const { t } = useI18n()
const i18nStore = useI18nStore()

const currentLocale = computed(() => i18nStore.currentLocale)
const carouselRef = ref<HTMLElement | null>(null)
const carouselWrapper = ref<HTMLElement | null>(null)
const activeSlide = ref(0)
let autoPlayInterval: ReturnType<typeof setInterval> | null = null

const coreValues = [
  {
    icon: 'Lightbulb',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    title: { zh: '创新', en: 'Innovation' },
    description: { 
      zh: '我们不断创新，紧跟技术趋势，为客户提供最前沿的解决方案。', 
      en: 'We constantly innovate, following technology trends to provide customers with cutting-edge solutions.'
    }
  },
  {
    icon: 'Medal',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    title: { zh: '品质', en: 'Quality' },
    description: { 
      zh: '每件产品都经过严格的质量控制，确保达到最高标准。', 
      en: 'Every product undergoes strict quality control to ensure the highest standards.'
    }
  },
  {
    icon: 'Service',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    title: { zh: '服务', en: 'Service' },
    description: { 
      zh: '从咨询到售后的全方位专业服务，让客户无后顾之忧。', 
      en: 'Comprehensive professional services from consultation to after-sales, giving customers peace of mind.'
    }
  },
  {
    icon: 'Stamp',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    title: { zh: '诚信', en: 'Integrity' },
    description: { 
      zh: '在所有业务往来中诚实透明，建立长期信任的合作伙伴关系。', 
      en: 'Honest and transparent in all business dealings, building long-term trust partnerships.'
    }
  }
]

const goToSlide = (index: number) => {
  activeSlide.value = index
  if (carouselRef.value) {
    carouselRef.value.style.transform = `translateX(-${index * 100}%)`
  }
}

const nextSlide = () => {
  const next = (activeSlide.value + 1) % factoryImages.length
  goToSlide(next)
}

const prevSlide = () => {
  const prev = (activeSlide.value - 1 + factoryImages.length) % factoryImages.length
  goToSlide(prev)
}

const startAutoPlay = () => {
  autoPlayInterval = setInterval(nextSlide, 5000)
}

const stopAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
    autoPlayInterval = null
  }
}

onMounted(() => {
  startAutoPlay()
  
  if (carouselWrapper.value) {
    carouselWrapper.value.addEventListener('mouseenter', stopAutoPlay)
    carouselWrapper.value.addEventListener('mouseleave', startAutoPlay)
  }
})

onUnmounted(() => {
  stopAutoPlay()
  
  if (carouselWrapper.value) {
    carouselWrapper.value.removeEventListener('mouseenter', stopAutoPlay)
    carouselWrapper.value.removeEventListener('mouseleave', startAutoPlay)
  }
})
</script>

<style lang="scss" scoped>
.about-view {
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

.story-section {
  background: white;
  
  .story-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: start;
  }
  
  .story-content {
    .section-heading {
      font-size: 2.5rem;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 24px;
    }
    
    .story-text {
      font-size: 1rem;
      color: #6b7280;
      line-height: 1.8;
      margin-bottom: 20px;
    }
    
    .values-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 40px;
      
      .value-card {
        padding: 24px;
        background: linear-gradient(135deg, rgba(245, 247, 250, 0.8), rgba(229, 231, 235, 0.5));
        border-radius: 16px;
        border: 1px solid rgba(102, 126, 234, 0.1);
        transition: all 0.3s ease;
        
        &:hover {
          transform: translateY(-4px);
          border-color: rgba(102, 126, 234, 0.3);
          box-shadow: 0 12px 40px rgba(102, 126, 234, 0.1);
        }
        
        .value-icon {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          margin-bottom: 16px;
          
          .el-icon {
            font-size: 1.5rem;
            color: white;
          }
        }
        
        h4 {
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 8px;
        }
        
        p {
          font-size: 0.9rem;
          color: #6b7280;
          line-height: 1.6;
          margin: 0;
        }
      }
    }
  }
  
  .story-visual {
    .visual-stack {
      position: relative;
      height: 500px;
      
      img {
        position: absolute;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        object-fit: cover;
      }
      
      .stack-main {
        width: 360px;
        height: 420px;
        top: 0;
        right: 0;
        z-index: 2;
      }
      
      .stack-secondary {
        width: 280px;
        height: 220px;
        bottom: 0;
        left: 0;
        z-index: 1;
      }
    }
  }
}

.timeline-section {
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%);
  
  .timeline-container {
    position: relative;
    max-width: 900px;
    margin: 0 auto;
    padding: 20px 0;
  }
  
  .timeline-line {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, #667eea 0%, #764ba2 50%, #4facfe 100%);
    transform: translateX(-50%);
  }
  
  .timeline-item {
    position: relative;
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    margin-bottom: 60px;
    
    &.reverse {
      justify-content: flex-end;
      
      .timeline-card {
        margin-left: 0;
        margin-right: calc(50% + 40px);
        text-align: right;
        
        &::before {
          left: auto;
          right: -12px;
          border-left: 12px solid white;
          border-right: none;
        }
      }
    }
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .timeline-dot {
      position: absolute;
      left: 50%;
      top: 24px;
      width: 48px;
      height: 48px;
      background: white;
      border: 3px solid #667eea;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: translateX(-50%);
      z-index: 10;
      box-shadow: 0 0 20px rgba(102, 126, 234, 0.3);
      
      .el-icon {
        font-size: 1.25rem;
        color: #667eea;
      }
    }
    
    .timeline-card {
      position: relative;
      width: calc(50% - 60px);
      background: white;
      padding: 28px;
      border-radius: 16px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
      margin-left: calc(50% + 40px);
      
      &::before {
        content: '';
        position: absolute;
        top: 30px;
        left: -12px;
        width: 0;
        height: 0;
        border-top: 12px solid transparent;
        border-right: 12px solid white;
        border-bottom: 12px solid transparent;
      }
      
      .timeline-year {
        display: inline-block;
        padding: 4px 12px;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
        border-radius: 50px;
        font-size: 0.85rem;
        font-weight: 600;
        color: #667eea;
        margin-bottom: 12px;
      }
      
      .timeline-title {
        font-size: 1.25rem;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 12px;
      }
      
      .timeline-desc {
        font-size: 0.95rem;
        color: #6b7280;
        line-height: 1.7;
        margin: 0;
      }
    }
  }
}

.team-section {
  background: white;
  
  .team-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 32px;
  }
  
  .team-card {
    text-align: center;
    padding: 40px 32px;
    background: linear-gradient(180deg, #f9fafb 0%, #ffffff 100%);
    border-radius: 20px;
    border: 1px solid rgba(102, 126, 234, 0.1);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 60px rgba(102, 126, 234, 0.15);
      border-color: rgba(102, 126, 234, 0.3);
    }
    
    .team-avatar-wrapper {
      position: relative;
      display: inline-block;
      margin-bottom: 24px;
      
      .team-avatar {
        width: 120px;
        height: 120px;
        border-radius: 50%;
        overflow: hidden;
        position: relative;
        z-index: 2;
        border: 4px solid white;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
      
      .avatar-glow {
        position: absolute;
        inset: -8px;
        background: linear-gradient(135deg, #667eea, #764ba2, #4facfe);
        border-radius: 50%;
        opacity: 0.6;
        filter: blur(12px);
        animation: pulse 3s ease-in-out infinite;
      }
    }
    
    .team-info {
      .team-name {
        font-size: 1.375rem;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 6px;
      }
      
      .team-position {
        display: inline-block;
        font-size: 0.9rem;
        font-weight: 500;
        color: #667eea;
        margin-bottom: 16px;
      }
      
      .team-bio {
        font-size: 0.9rem;
        color: #6b7280;
        line-height: 1.7;
        margin: 0;
      }
    }
  }
}

@keyframes pulse {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
}

.factory-section {
  background: linear-gradient(180deg, #f5f7fa 0%, #e8ecf0 100%);
  
  .carousel-wrapper {
    position: relative;
    max-width: 1000px;
    margin: 0 auto;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  }
  
  .carousel-container {
    display: flex;
    transition: transform 0.5s ease;
  }
  
  .carousel-slide {
    min-width: 100%;
    
    .slide-image {
      height: 450px;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    
    .slide-info {
      padding: 32px;
      background: white;
      
      h4 {
        font-size: 1.5rem;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 12px;
      }
      
      p {
        font-size: 1rem;
        color: #6b7280;
        line-height: 1.7;
        margin: 0;
      }
    }
  }
  
  .carousel-controls {
    position: absolute;
    top: 200px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    padding: 0 20px;
    transform: translateY(-50%);
    pointer-events: none;
    
    .control-btn {
      pointer-events: auto;
      width: 56px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      border-radius: 50%;
      font-size: 1.5rem;
      color: #667eea;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      
      &:hover {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        transform: scale(1.1);
      }
    }
  }
  
  .carousel-dots {
    position: absolute;
    bottom: 120px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
    
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      
      &.active {
        background: white;
        width: 32px;
        border-radius: 6px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
      }
      
      &:hover:not(.active) {
        background: rgba(255, 255, 255, 0.7);
      }
    }
  }
}

@media (max-width: 1024px) {
  .story-section {
    .story-grid {
      grid-template-columns: 1fr;
      gap: 40px;
    }
    
    .story-visual {
      order: -1;
      
      .visual-stack {
        height: 400px;
        max-width: 400px;
        margin: 0 auto;
        
        .stack-main {
          width: 280px;
          height: 320px;
        }
        
        .stack-secondary {
          width: 200px;
          height: 160px;
        }
      }
    }
  }
  
  .timeline-section {
    .timeline-line {
      left: 24px;
    }
    
    .timeline-item {
      display: block;
      margin-bottom: 40px;
      
      &.reverse {
        .timeline-card {
          margin-right: 0;
          margin-left: 60px;
          text-align: left;
          
          &::before {
            left: -12px;
            right: auto;
            border-right: 12px solid white;
            border-left: none;
          }
        }
      }
      
      .timeline-dot {
        left: 24px;
        width: 40px;
        height: 40px;
        
        .el-icon {
          font-size: 1rem;
        }
      }
      
      .timeline-card {
        width: calc(100% - 80px);
        margin-left: 60px;
      }
    }
  }
}

@media (max-width: 768px) {
  .about-view {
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
  
  .section-title {
    h2 {
      font-size: 2rem;
    }
  }
  
  .story-section {
    .story-content {
      .section-heading {
        font-size: 1.75rem;
      }
      
      .values-grid {
        grid-template-columns: 1fr;
      }
    }
    
    .story-visual {
      .visual-stack {
        height: auto;
        display: flex;
        flex-direction: column;
        gap: 16px;
        
        img {
          position: static;
          width: 100%;
          height: 200px;
        }
      }
    }
  }
  
  .factory-section {
    .carousel-slide {
      .slide-image {
        height: 280px;
      }
      
      .slide-info {
        padding: 20px;
      }
    }
    
    .carousel-controls {
      top: 140px;
      
      .control-btn {
        width: 44px;
        height: 44px;
        font-size: 1.1rem;
      }
    }
    
    .carousel-dots {
      bottom: 130px;
    }
  }
}
</style>
