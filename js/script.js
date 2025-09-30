// 导航栏滚动效果
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-white', 'shadow-md');
        navbar.classList.remove('bg-white/90');
    } else {
        navbar.classList.remove('bg-white', 'shadow-md');
        navbar.classList.add('bg-white/90');
    }
});

// 移动端菜单切换
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// 搜索栏切换
const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('focus', () => {
        searchInput.classList.add('w-64');
    });
    
    searchInput.addEventListener('blur', () => {
        if (searchInput.value === '') {
            searchInput.classList.remove('w-64');
        }
    });
}

// 模态框控制
const createStoryBtn = document.getElementById('create-story-btn');
const storyModal = document.getElementById('story-modal');
const closeModal = document.getElementById('close-modal');
const cancelStory = document.getElementById('cancel-story');
const storyForm = document.getElementById('story-form');

function openModal() {
    storyModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModalFunction() {
    storyModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

if (createStoryBtn) createStoryBtn.addEventListener('click', openModal);
if (closeModal) closeModal.addEventListener('click', closeModalFunction);
if (cancelStory) cancelStory.addEventListener('click', closeModalFunction);

// 点击模态框外部关闭
if (storyModal) {
    storyModal.addEventListener('click', (e) => {
        if (e.target === storyModal) {
            closeModalFunction();
        }
    });
}

// 时间轴滚动动画
function checkTimelineItems() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const windowHeight = window.innerHeight;
    
    timelineItems.forEach(item => {
        const itemPosition = item.getBoundingClientRect().top;
        if (itemPosition < windowHeight - 100) {
            item.classList.add('visible');
        }
    });
}

// 初始检查
checkTimelineItems();

// 滚动时检查
window.addEventListener('scroll', checkTimelineItems);

// 加载更多按钮
const loadMoreBtn = document.getElementById('load-more');

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        // 模拟加载状态
        loadMoreBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i> 加载中...';
        
        // 模拟加载延迟
        setTimeout(() => {
            loadMoreBtn.innerHTML = '<span>加载更多人物</span><i class="fa fa-refresh ml-2"></i>';
            // 这里可以添加实际的加载逻辑
        }, 1500);
    });
}

// 保存故事按钮
const saveStoryBtn = document.getElementById('save-story');

if (saveStoryBtn && storyForm) {
    storyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 模拟保存状态
        saveStoryBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i> 保存中...';
        saveStoryBtn.disabled = true;
        
        // 模拟保存延迟
        setTimeout(() => {
            saveStoryBtn.innerHTML = '<i class="fa fa-check mr-2"></i> 保存成功';
            
            // 重置表单
            storyForm.reset();
            
            // 关闭模态框
            setTimeout(() => {
                closeModalFunction();
                saveStoryBtn.innerHTML = '<i class="fa fa-save mr-2"></i> 保存故事';
                saveStoryBtn.disabled = false;
            }, 1000);
        }, 2000);
    });
}

// 窗口加载完成后执行
window.addEventListener('load', () => {
    // 确保Chart对象可用后再初始化图表
    if (typeof Chart !== 'undefined') {
        initCharts();
    } else {
        // 如果Chart未定义，等待一小段时间再尝试
        setTimeout(() => {
            if (typeof Chart !== 'undefined') {
                initCharts();
            } else {
                console.warn('Chart.js未正确加载，无法初始化图表');
            }
        }, 100);
    }
    
    // 页面元素淡入效果
    const fadeElements = document.querySelectorAll('h1, h2, h3, p, .timeline-item');
    fadeElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});

// 初始化图表
function initCharts() {
    // 朝代故事数量分布图表
    const dynastyCtx = document.getElementById('dynastyChart');
    if (dynastyCtx) {
        new Chart(dynastyCtx, {
            type: 'bar',
            data: {
                labels: ['先秦', '秦汉', '三国两晋', '南北朝', '隋唐', '五代十国', '宋', '元', '明', '清', '近现代'],
                datasets: [{
                    label: '故事数量',
                    data: [45, 62, 38, 24, 86, 18, 72, 36, 54, 68, 92],
                    backgroundColor: [
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(245, 158, 11, 0.7)'
                    ],
                    borderColor: [
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(245, 158, 11, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
    
    // 人物领域分布图表
    const fieldCtx = document.getElementById('fieldChart');
    if (fieldCtx) {
        new Chart(fieldCtx, {
            type: 'doughnut',
            data: {
                labels: ['政治', '文化', '科技', '艺术', '军事', '经济', '其他'],
                datasets: [{
                    label: '人物数量',
                    data: [32, 28, 15, 12, 8, 4, 1],
                    backgroundColor: [
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(59, 130, 246, 0.7)',
                        'rgba(16, 185, 129, 0.7)',
                        'rgba(139, 92, 246, 0.7)',
                        'rgba(239, 68, 68, 0.7)',
                        'rgba(249, 115, 22, 0.7)',
                        'rgba(107, 114, 128, 0.7)'
                    ],
                    borderColor: [
                        'rgba(245, 158, 11, 1)',
                        'rgba(59, 130, 246, 1)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(139, 92, 246, 1)',
                        'rgba(239, 68, 68, 1)',
                        'rgba(249, 115, 22, 1)',
                        'rgba(107, 114, 128, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}