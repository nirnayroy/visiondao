import { useSolana } from '@/components/solana/use-solana'

export function useVisiondaoAccountsQueryKey() {
  const { cluster } = useSolana()

  return ['visiondao', 'accounts', { cluster }]
}
