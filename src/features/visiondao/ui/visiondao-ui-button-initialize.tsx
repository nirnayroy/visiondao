import { Button } from '@/components/ui/button'
import { UiWalletAccount } from '@wallet-ui/react'

import { useVisiondaoInitializeMutation } from '@/features/visiondao/data-access/use-visiondao-initialize-mutation'

export function VisiondaoUiButtonInitialize({ account }: { account: UiWalletAccount }) {
  const mutationInitialize = useVisiondaoInitializeMutation({ account })

  return (
    <Button onClick={() => mutationInitialize.mutateAsync()} disabled={mutationInitialize.isPending}>
      Initialize Visiondao {mutationInitialize.isPending && '...'}
    </Button>
  )
}
