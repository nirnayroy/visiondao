import { VisiondaoAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'
import { useVisiondaoIncrementMutation } from '../data-access/use-visiondao-increment-mutation'

export function VisiondaoUiButtonIncrement({ account, visiondao }: { account: UiWalletAccount; visiondao: VisiondaoAccount }) {
  const incrementMutation = useVisiondaoIncrementMutation({ account, visiondao })

  return (
    <Button variant="outline" onClick={() => incrementMutation.mutateAsync()} disabled={incrementMutation.isPending}>
      Increment
    </Button>
  )
}
