import { VisiondaoAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useVisiondaoCloseMutation } from '@/features/visiondao/data-access/use-visiondao-close-mutation'

export function VisiondaoUiButtonClose({ account, visiondao }: { account: UiWalletAccount; visiondao: VisiondaoAccount }) {
  const closeMutation = useVisiondaoCloseMutation({ account, visiondao })

  return (
    <Button
      variant="destructive"
      onClick={() => {
        if (!window.confirm('Are you sure you want to close this account?')) {
          return
        }
        return closeMutation.mutateAsync()
      }}
      disabled={closeMutation.isPending}
    >
      Close
    </Button>
  )
}
