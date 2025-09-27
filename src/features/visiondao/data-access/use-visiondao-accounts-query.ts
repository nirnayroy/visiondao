import { useSolana } from '@/components/solana/use-solana'
import { useQuery } from '@tanstack/react-query'
import { getVisiondaoProgramAccounts } from '@project/anchor'
import { useVisiondaoAccountsQueryKey } from './use-visiondao-accounts-query-key'

export function useVisiondaoAccountsQuery() {
  const { client } = useSolana()

  return useQuery({
    queryKey: useVisiondaoAccountsQueryKey(),
    queryFn: async () => await getVisiondaoProgramAccounts(client.rpc),
  })
}
