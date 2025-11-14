import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import productService from '@/services/productService'
import { formatPrice } from '@/utils/formatPrice'

export const useProductStore = defineStore('products', () => {
  const items = ref([])
  const featured = ref([])
  const related = ref([])
  const selectedProduct = ref(null)
  const loading = ref(false)
  const filters = ref({
    category: null,
    price: [0, 500000],
    metal: [],
    sort: 'trending',
    purity: [],
  })

  const totalProducts = computed(() => items.value.length)

  const priceRangeLabel = computed(
    () => `${formatPrice(filters.value.price[0])} - ${formatPrice(filters.value.price[1])}`,
  )

  const mockProducts = [
    { id: 101, name: 'Aurora Halo Ring', price: 125000, sku: 'JW-AR-01', description: 'GIA certified diamonds with 18k gold band.', category: 'Rings', badge: 'BESTSELLER', image: '/pexels-the-glorious-studio-3584518-10976653.jpg', image2: '/pexels-the-glorious-studio-3584518-12026051.jpg' },
    { id: 102, name: 'Nura Layered Necklace', price: 89000, sku: 'JW-NR-04', description: 'Dual-tone layering chain with detachable pendant.', category: 'Necklaces', image: '/pexels-the-glorious-studio-3584518-10475789.jpg', image2: '/pexels-the-glorious-studio-3584518-12026053.jpg' },
    { id: 103, name: 'Aria Chand Bali', price: 56000, sku: 'JW-AB-08', description: 'Polki diamonds with enamel highlights.', category: 'Earrings', image: '/pexels-the-glorious-studio-3584518-12026054.jpg', image2: '/pexels-the-glorious-studio-3584518-10983782.jpg' },
    { id: 104, name: 'Zephyr Cuff', price: 48000, sku: 'JW-ZC-03', description: 'Statement cuff with hand-hammered textures.', category: 'Bracelets', image: '/pexels-the-glorious-studio-3584518-10475792.jpg', image2: '/pexels-dima-valkov-1186343-3266700.jpg' },
  ]

  const fetchProducts = async (params = {}) => {
    loading.value = true
    try {
      const data = await productService.list({ ...filters.value, ...params })
      items.value = data.items || data
      return items.value
    } catch (error) {
      console.warn('Falling back to mock products', error)
      items.value = mockProducts
      return items.value
    } finally {
      loading.value = false
    }
  }

  const fetchProductById = async (id) => {
    loading.value = true
    try {
      const data = await productService.get(id)
      selectedProduct.value = data
      return data
    } catch (error) {
      selectedProduct.value = mockProducts.find((product) => product.id.toString() === id.toString()) || mockProducts[0]
      return selectedProduct.value
    } finally {
      loading.value = false
    }
  }

  const fetchFeatured = async () => {
    try {
      const data = await productService.list({ featured: true, limit: 8 })
      featured.value = data.items || data
    } catch (error) {
      featured.value = mockProducts
      console.warn('Unable to fetch featured products', error)
    }
  }

  const fetchRelated = async (productId) => {
    try {
      const data = await productService.list({ relatedTo: productId })
      related.value = data.items || data
    } catch (error) {
      related.value = mockProducts
      console.warn('Unable to fetch related products', error)
    }
  }

  return {
    items,
    featured,
    related,
    selectedProduct,
    loading,
    filters,
    totalProducts,
    priceRangeLabel,
    fetchProducts,
    fetchProductById,
    fetchFeatured,
    fetchRelated,
  }
})

export default useProductStore

