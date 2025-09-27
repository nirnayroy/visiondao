import { VisiondaoUiCard } from './visiondao-ui-card'
import { useVisiondaoAccountsQuery } from '@/features/visiondao/data-access/use-visiondao-accounts-query'
import { UiWalletAccount } from '@wallet-ui/react'

export function VisiondaoUiList({ account }: { account: UiWalletAccount }) {
  const visiondaoAccountsQuery = useVisiondaoAccountsQuery()

  if (visiondaoAccountsQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!visiondaoAccountsQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No accounts</h2>
        No accounts found. Initialize one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {visiondaoAccountsQuery.data?.map((visiondao) => (
        <VisiondaoUiCard account={account} key={visiondao.address} visiondao={visiondao} />
      ))}
    </div>
  )
}
