import { VisiondaoAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useVisiondaoSetMutation } from '@/features/visiondao/data-access/use-visiondao-set-mutation'

export function VisiondaoUiButtonSet({ account, visiondao }: { account: UiWalletAccount; visiondao: VisiondaoAccount }) {
  const setMutation = useVisiondaoSetMutation({ account, visiondao })

  return (
    <Button
      variant="outline"
      onClick={() => {
        const value = window.prompt('Set value to:', visiondao.data.count.toString() ?? '0')
        if (!value || parseInt(value) === visiondao.data.count || isNaN(parseInt(value))) {
          return
        }
        return setMutation.mutateAsync(parseInt(value))
      }}
      disabled={setMutation.isPending}
    >
      Set
    </Button>
  )
}
