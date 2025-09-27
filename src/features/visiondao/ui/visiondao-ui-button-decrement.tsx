import { VisiondaoAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useVisiondaoDecrementMutation } from '../data-access/use-visiondao-decrement-mutation'

export function VisiondaoUiButtonDecrement({ account, visiondao }: { account: UiWalletAccount; visiondao: VisiondaoAccount }) {
  const decrementMutation = useVisiondaoDecrementMutation({ account, visiondao })

  return (
    <Button variant="outline" onClick={() => decrementMutation.mutateAsync()} disabled={decrementMutation.isPending}>
      Decrement
    </Button>
  )
}
