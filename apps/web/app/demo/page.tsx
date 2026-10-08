'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '../lib/auth-store'
import { useProductStore } from '../lib/product-store'

// Demo entry: signs in a local admin without the API, seeds sample products, opens the dashboard.
const DEMO_ORG_ID = '00000000-0000-4000-8000-000000000001'

export default function DemoPage() {
  const router = useRouter()

  useEffect(() => {
    try {
      localStorage.setItem('product-os-org-id', DEMO_ORG_ID)
    } catch {}
    useAuthStore.setState({
      user: {
        id: '00000000-0000-4000-8000-000000000002',
        name: 'Demo Admin',
        email: 'demo@product-os.dev',
        role: 'admin',
        orgId: DEMO_ORG_ID,
        orgName: 'Demo Org',
        orgSlug: 'demo',
        onboarded: true,
      },
      isAuthenticated: true,
      isLoading: false,
      _hydrated: true,
    })
    const now = new Date().toISOString()
    const mk = (n: number, name: string, slug: string, icon: string, color: string, description: string) => ({
      id: `demo-product-${n}`, name, slug, icon, color, description,
      orgSlug: 'demo', status: 'active' as const, createdAt: now, updatedAt: now,
    })
    useProductStore.setState({
      products: [
        mk(1, 'Orbit CRM', 'orbit-crm', '🪐', '#3B82F6', 'Customer relationship platform for small teams'),
        mk(2, 'Pulse Analytics', 'pulse-analytics', '📈', '#8B5CF6', 'Real-time product analytics dashboard'),
        mk(3, 'Atlas Mobile', 'atlas-mobile', '📱', '#10B981', 'Companion mobile app for field teams'),
      ],
    })
    router.replace('/')
  }, [router])

  return <div style={{ minHeight: '100vh', backgroundColor: '#060918' }} />
}
