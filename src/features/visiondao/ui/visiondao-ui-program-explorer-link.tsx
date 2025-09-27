import { VISIONDAO_PROGRAM_ADDRESS } from '@project/anchor'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

export function VisiondaoUiProgramExplorerLink() {
  return <AppExplorerLink address={VISIONDAO_PROGRAM_ADDRESS} label={ellipsify(VISIONDAO_PROGRAM_ADDRESS)} />
}
