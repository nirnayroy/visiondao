import { VisiondaoAccount, getDecrementInstruction } from '@project/anchor'
import { useMutation } from '@tanstack/react-query'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { toastTx } from '@/components/toast-tx'
import { useVisiondaoAccountsInvalidate } from './use-visiondao-accounts-invalidate'

export function useVisiondaoDecrementMutation({
  account,
  visiondao,
}: {
  account: UiWalletAccount
  visiondao: VisiondaoAccount
}) {
  const invalidateAccounts = useVisiondaoAccountsInvalidate()
  const signer = useWalletUiSigner({ account })
  const signAndSend = useWalletUiSignAndSend()

  return useMutation({
    mutationFn: async () => await signAndSend(getDecrementInstruction({ visiondao: visiondao.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
