import { VisiondaoAccount, getIncrementInstruction } from '@project/anchor'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { useMutation } from '@tanstack/react-query'
import { toastTx } from '@/components/toast-tx'
import { useVisiondaoAccountsInvalidate } from './use-visiondao-accounts-invalidate'

export function useVisiondaoIncrementMutation({
  account,
  visiondao,
}: {
  account: UiWalletAccount
  visiondao: VisiondaoAccount
}) {
  const invalidateAccounts = useVisiondaoAccountsInvalidate()
  const signAndSend = useWalletUiSignAndSend()
  const signer = useWalletUiSigner({ account })

  return useMutation({
    mutationFn: async () => await signAndSend(getIncrementInstruction({ visiondao: visiondao.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
