import { createRouter, createWebHistory } from 'vue-router'
import PublicLayout from '@/layouts/PublicLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

const DEFAULT_META = {
  title: 'JWELLERY | Bespoke Jewellery Marketplace',
  description: 'Shop premium gold, silver, and diamond jewellery with handcrafted designs and transparent pricing.',
}

const publicChildren = [
  {
    path: '',
    name: 'home',
    component: () => import('@/pages/public/HomePage.vue'),
    meta: {
      title: 'JWELLERY | Handcrafted Luxury Jewellery',
      description: 'Discover trending collections, curated categories, and bespoke jewellery pieces.',
    },
  },
  {
    path: 'categories',
    name: 'categories',
    component: () => import('@/pages/public/CategoryPage.vue'),
    meta: {
      title: 'Shop by Category | JWELLERY',
      description: 'Explore rings, necklaces, bangles, and more with smart filters.',
    },
  },
  {
    path: 'product/:id',
    name: 'product-details',
    component: () => import('@/pages/public/ProductPage.vue'),
    meta: {
      title: 'Product Details | JWELLERY',
      description: 'Transparent pricing, metal breakdown, and rich product visuals.',
    },
  },
  {
    path: 'search',
    name: 'search',
    component: () => import('@/pages/public/SearchPage.vue'),
    meta: {
      title: 'Search Jewellery | JWELLERY',
      description: 'Live suggestions and instant filtering for 5000+ designs.',
    },
  },
  {
    path: 'cart',
    name: 'cart',
    component: () => import('@/pages/public/CartPage.vue'),
    meta: {
      title: 'Your Cart | JWELLERY',
      description: 'Review selected items, apply coupons, and estimate delivery.',
    },
  },
  {
    path: 'checkout',
    name: 'checkout',
    component: () => import('@/pages/public/CheckoutPage.vue'),
    meta: {
      title: 'Secure Checkout | JWELLERY',
      description: 'Address, shipping, and payment in a secure 3-step flow.',
    },
  },
  {
    path: 'wishlist',
    name: 'wishlist',
    component: () => import('@/pages/public/WishlistPage.vue'),
    meta: {
      title: 'Wishlist | JWELLERY',
      description: 'Save your favourite designs and sync across devices.',
    },
  },
  {
    path: 'account/profile',
    name: 'account-profile',
    component: () => import('@/pages/public/ProfilePage.vue'),
    meta: {
      requiresAuth: true,
      title: 'My Profile | JWELLERY',
      description: 'Manage personal info, security, and preferences.',
    },
  },
  {
    path: 'account/addresses',
    name: 'account-addresses',
    component: () => import('@/pages/public/AddressBook.vue'),
    meta: {
      requiresAuth: true,
      title: 'Address Book | JWELLERY',
      description: 'Store multiple addresses for faster checkout.',
    },
  },
  {
    path: 'account/orders',
    name: 'account-orders',
    component: () => import('@/pages/public/OrdersList.vue'),
    meta: {
      requiresAuth: true,
      title: 'Orders | JWELLERY',
      description: 'Track shipments, invoices, and returns.',
    },
  },
  {
    path: 'account/orders/:orderId',
    name: 'account-order-details',
    component: () => import('@/pages/public/OrderDetails.vue'),
    meta: {
      requiresAuth: true,
      title: 'Order Details | JWELLERY',
      description: 'Shipment status, invoices, and support actions.',
    },
  },
  {
    path: 'blogs',
    name: 'blog-list',
    component: () => import('@/pages/public/BlogList.vue'),
    meta: {
      title: 'Jewellery Blog | JWELLERY',
      description: 'Styling ideas, buying guides, and trend reports.',
    },
  },
  {
    path: 'blogs/:slug',
    name: 'blog-detail',
    component: () => import('@/pages/public/BlogDetail.vue'),
    meta: {
      title: 'Blog Detail | JWELLERY',
      description: 'In-depth jewellery stories and craftsmanship highlights.',
    },
  },
]

const adminChildren = [
  {
    path: '',
    name: 'admin-dashboard',
    component: () => import('@/pages/admin/Dashboard.vue'),
    meta: {
      title: 'Admin | Dashboard',
      requiresAdmin: true,
    },
  },
  {
    path: 'products',
    name: 'admin-products',
    component: () => import('@/pages/admin/ProductList.vue'),
    meta: { title: 'Admin | Products', requiresAdmin: true },
  },
  {
    path: 'products/create',
    name: 'admin-product-create',
    component: () => import('@/pages/admin/ProductCreate.vue'),
    meta: { title: 'Admin | Create Product', requiresAdmin: true },
  },
  {
    path: 'products/:id/edit',
    name: 'admin-product-edit',
    component: () => import('@/pages/admin/ProductEdit.vue'),
    meta: { title: 'Admin | Edit Product', requiresAdmin: true },
  },
  {
    path: 'products/bulk-upload',
    name: 'admin-product-bulk-upload',
    component: () => import('@/pages/admin/BulkUpload.vue'),
    meta: { title: 'Admin | Bulk Upload', requiresAdmin: true },
  },
  {
    path: 'metal-rates',
    name: 'admin-metal-rates',
    component: () => import('@/pages/admin/MetalRates.vue'),
    meta: { title: 'Admin | Metal Rates', requiresAdmin: true },
  },
  {
    path: 'orders',
    name: 'admin-orders',
    component: () => import('@/pages/admin/OrderList.vue'),
    meta: { title: 'Admin | Orders', requiresAdmin: true },
  },
  {
    path: 'orders/:orderId',
    name: 'admin-order-details',
    component: () => import('@/pages/admin/OrderDetails.vue'),
    meta: { title: 'Admin | Order Details', requiresAdmin: true },
  },
  {
    path: 'shipping',
    name: 'admin-shipping',
    component: () => import('@/pages/admin/ShippingIntegrations.vue'),
    meta: { title: 'Admin | Shipping Integrations', requiresAdmin: true },
  },
  {
    path: 'banners',
    name: 'admin-banners',
    component: () => import('@/pages/admin/Banners.vue'),
    meta: { title: 'Admin | Banners', requiresAdmin: true },
  },
  {
    path: 'cms',
    name: 'admin-cms-pages',
    component: () => import('@/pages/admin/CMSPageList.vue'),
    meta: { title: 'Admin | CMS Pages', requiresAdmin: true },
  },
  {
    path: 'cms/:id',
    name: 'admin-cms-edit',
    component: () => import('@/pages/admin/CMSPageEdit.vue'),
    meta: { title: 'Admin | Edit CMS Page', requiresAdmin: true },
  },
  {
    path: 'blogs',
    name: 'admin-blogs',
    component: () => import('@/pages/admin/BlogAdminList.vue'),
    meta: { title: 'Admin | Blogs', requiresAdmin: true },
  },
  {
    path: 'blogs/create',
    name: 'admin-blog-create',
    component: () => import('@/pages/admin/BlogAdminCreate.vue'),
    meta: { title: 'Admin | Create Blog', requiresAdmin: true },
  },
  {
    path: 'blogs/:id',
    name: 'admin-blog-edit',
    component: () => import('@/pages/admin/BlogAdminEdit.vue'),
    meta: { title: 'Admin | Edit Blog', requiresAdmin: true },
  },
  {
    path: 'categories',
    name: 'admin-categories',
    component: () => import('@/pages/admin/CategoryList.vue'),
    meta: { title: 'Admin | Categories', requiresAdmin: true },
  },
  {
    path: 'categories/create',
    name: 'admin-category-create',
    component: () => import('@/pages/admin/CategoryCreate.vue'),
    meta: { title: 'Admin | Create Category', requiresAdmin: true },
  },
  {
    path: 'categories/:id',
    name: 'admin-category-edit',
    component: () => import('@/pages/admin/CategoryEdit.vue'),
    meta: { title: 'Admin | Edit Category', requiresAdmin: true },
  },
  {
    path: 'coupons',
    name: 'admin-coupons',
    component: () => import('@/pages/admin/CouponList.vue'),
    meta: { title: 'Admin | Coupons', requiresAdmin: true },
  },
  {
    path: 'coupons/create',
    name: 'admin-coupon-create',
    component: () => import('@/pages/admin/CouponCreate.vue'),
    meta: { title: 'Admin | Create Coupon', requiresAdmin: true },
  },
  {
    path: 'coupons/:id',
    name: 'admin-coupon-edit',
    component: () => import('@/pages/admin/CouponEdit.vue'),
    meta: { title: 'Admin | Edit Coupon', requiresAdmin: true },
  },
  {
    path: 'users',
    name: 'admin-users',
    component: () => import('@/pages/admin/UserList.vue'),
    meta: { title: 'Admin | Users', requiresAdmin: true },
  },
  {
    path: 'roles',
    name: 'admin-roles',
    component: () => import('@/pages/admin/RoleManagement.vue'),
    meta: { title: 'Admin | Roles', requiresAdmin: true },
  },
  {
    path: 'activity-log',
    name: 'admin-activity-log',
    component: () => import('@/pages/admin/ActivityLog.vue'),
    meta: { title: 'Admin | Activity Log', requiresAdmin: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: PublicLayout,
      children: publicChildren,
    },
    {
      path: '/admin',
      component: AdminLayout,
      children: adminChildren,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/public/NotFound.vue'),
      meta: {
        title: 'Page Not Found | JWELLERY',
        description: 'The page you are looking for has moved or no longer exists.',
      },
    },
  ],
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('accessToken')
    if (!token) {
      return next({ name: 'home' })
    }
  }

  if (to.meta.requiresAdmin) {
    const roles = JSON.parse(localStorage.getItem('userRoles') || '[]')
    if (!roles.includes('admin')) {
      return next({ name: 'home' })
    }
  }

  return next()
})

router.afterEach((to) => {
  document.title = to.meta.title || DEFAULT_META.title
  const description = to.meta.description || DEFAULT_META.description
  let descriptionTag = document.querySelector('meta[name="description"]')
  if (!descriptionTag) {
    descriptionTag = document.createElement('meta')
    descriptionTag.setAttribute('name', 'description')
    document.head.appendChild(descriptionTag)
  }
  descriptionTag.setAttribute('content', description)
})

export default router

