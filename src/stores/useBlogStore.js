import { defineStore } from 'pinia'
import { ref } from 'vue'
import blogService from '@/services/blogService'

export const useBlogStore = defineStore('blogs', () => {
  const posts = ref([])
  const featured = ref([])
  const currentPost = ref(null)
  const loading = ref(false)

  const fallbackPosts = [
    { id: 1, slug: 'jaipur-heritage', title: 'Jaipur heritage edit', category: 'Heritage', excerpt: 'Meenakari meets modern silhouettes.', image: '/pexels-panditwiguna-3214241.jpg' },
    { id: 2, slug: 'styling-solitaire', title: 'How to style solitaires daily', category: 'Styling', excerpt: 'Stacking cues from our stylists.', image: '/pexels-dima-valkov-1186343-3266703.jpg' },
    { id: 3, slug: 'sustainable-metals', title: 'Sourcing recycled gold', category: 'Sustainability', excerpt: 'Circularity at JWELLERY.', image: '/pexels-the-glorious-studio-3584518-12026053.jpg' },
  ]

  const fetchPosts = async (params = {}) => {
    loading.value = true
    try {
      const data = await blogService.list(params)
      posts.value = data.items || data
    } catch (error) {
      console.warn('Falling back to mock blog posts', error)
      posts.value = fallbackPosts
    } finally {
      loading.value = false
    }
  }

  const fetchFeatured = async () => {
    try {
      const data = await blogService.featured()
      featured.value = data.items || data
    } catch (error) {
      featured.value = fallbackPosts.slice(0, 2)
      console.warn('Unable to fetch featured blogs', error)
    }
  }

  const fetchBySlug = async (slug) => {
    loading.value = true
    try {
      const data = await blogService.get(slug)
      currentPost.value = data
      return data
    } catch (error) {
      currentPost.value =
        fallbackPosts.find((post) => post.slug === slug) || fallbackPosts[0]
      return currentPost.value
    } finally {
      loading.value = false
    }
  }

  return {
    posts,
    featured,
    currentPost,
    loading,
    fetchPosts,
    fetchFeatured,
    fetchBySlug,
  }
})

export default useBlogStore

