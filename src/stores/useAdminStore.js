import { defineStore } from 'pinia'
import { ref } from 'vue'
import orderService from '@/services/orderService'
import productService from '@/services/productService'
import userService from '@/services/userService'

export const useAdminStore = defineStore('admin', () => {
  const kpis = ref({
    revenue: 0,
    orders: 0,
    conversion: 0,
    avgOrderValue: 0,
  })
  const salesTrend = ref([])
  const recentOrders = ref([])
  const topProducts = ref([])
  const loading = ref(false)

  const fetchDashboard = async () => {
    loading.value = true
    try {
      const [orders, products, users] = await Promise.all([
        orderService.list({ limit: 5 }),
        productService.list({ sort: 'top-selling', limit: 5 }),
        userService.list({ limit: 1 }),
      ])
      recentOrders.value = orders.items || orders
      topProducts.value = products.items || products
      kpis.value = {
        revenue: 1240050,
        orders: recentOrders.value.length,
        conversion: 2.5,
        avgOrderValue: 58000,
        users: users.total || 0,
      }
    } catch (error) {
      console.warn('Falling back to mock dashboard', error)
      recentOrders.value = [
        { id: 'JW-10923', customer: 'Natasha Sharma', email: 'natasha@email.com', status: 'Processing', total: '₹1,24,500' },
        { id: 'JW-10898', customer: 'Ishaan Malhotra', email: 'ishaan@email.com', status: 'Delivered', total: '₹82,000' },
      ]
      topProducts.value = [
        { id: 1, name: 'Aurora Halo Ring', unitsSold: 68 },
        { id: 2, name: 'Zephyr Cuff', unitsSold: 45 },
      ]
      kpis.value = {
        revenue: '₹12.4M',
        orders: 648,
        conversion: '2.5%',
        avgOrderValue: '₹58k',
      }
    } finally {
      salesTrend.value = [
        { label: 'Mon', value: 120000 },
        { label: 'Tue', value: 150000 },
        { label: 'Wed', value: 98000 },
        { label: 'Thu', value: 187000 },
        { label: 'Fri', value: 224000 },
        { label: 'Sat', value: 198000 },
        { label: 'Sun', value: 110000 },
      ]
      loading.value = false
    }
  }

  return {
    kpis,
    salesTrend,
    recentOrders,
    topProducts,
    loading,
    fetchDashboard,
  }
})

export default useAdminStore

