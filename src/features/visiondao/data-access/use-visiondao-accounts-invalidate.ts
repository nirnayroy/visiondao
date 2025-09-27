import { useQueryClient } from '@tanstack/react-query'
import { useVisiondaoAccountsQueryKey } from './use-visiondao-accounts-query-key'

export function useVisiondaoAccountsInvalidate() {
  const queryClient = useQueryClient()
  const queryKey = useVisiondaoAccountsQueryKey()

  return () => queryClient.invalidateQueries({ queryKey })
}
