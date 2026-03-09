export type AuthTab = 'login' | 'register'

export const useAuthModal = () => {
  const isOpen = useState<boolean>('auth-modal-open', () => false)
  const activeTab = useState<AuthTab>('auth-modal-tab', () => 'login')

  const open = (tab: AuthTab = 'login') => {
    activeTab.value = tab
    isOpen.value = true
  }

  const close = () => {
    isOpen.value = false
  }

  return { isOpen, activeTab, open, close }
}
