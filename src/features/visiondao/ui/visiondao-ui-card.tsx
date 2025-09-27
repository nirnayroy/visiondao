import { VisiondaoAccount } from '@project/anchor'
import { ellipsify, UiWalletAccount } from '@wallet-ui/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { VisiondaoUiButtonClose } from './visiondao-ui-button-close'
import { VisiondaoUiButtonDecrement } from './visiondao-ui-button-decrement'
import { VisiondaoUiButtonIncrement } from './visiondao-ui-button-increment'
import { VisiondaoUiButtonSet } from './visiondao-ui-button-set'

export function VisiondaoUiCard({ account, visiondao }: { account: UiWalletAccount; visiondao: VisiondaoAccount }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Visiondao: {visiondao.data.count}</CardTitle>
        <CardDescription>
          Account: <AppExplorerLink address={visiondao.address} label={ellipsify(visiondao.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-evenly">
          <VisiondaoUiButtonIncrement account={account} visiondao={visiondao} />
          <VisiondaoUiButtonSet account={account} visiondao={visiondao} />
          <VisiondaoUiButtonDecrement account={account} visiondao={visiondao} />
          <VisiondaoUiButtonClose account={account} visiondao={visiondao} />
        </div>
      </CardContent>
    </Card>
  )
}
