import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { VisiondaoUiButtonInitialize } from './ui/visiondao-ui-button-initialize'
import { VisiondaoUiList } from './ui/visiondao-ui-list'
import { VisiondaoUiProgramExplorerLink } from './ui/visiondao-ui-program-explorer-link'
import { VisiondaoUiProgramGuard } from './ui/visiondao-ui-program-guard'

export default function VisiondaoFeature() {
  const { account } = useSolana()

  return (
    <VisiondaoUiProgramGuard>
      <AppHero
        title="Visiondao"
        subtitle={
          account
            ? "Initialize a new visiondao onchain by clicking the button. Use the program's methods (increment, decrement, set, and close) to change the state of the account."
            : 'Select a wallet to run the program.'
        }
      >
        <p className="mb-6">
          <VisiondaoUiProgramExplorerLink />
        </p>
        {account ? (
          <VisiondaoUiButtonInitialize account={account} />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletDropdown />
          </div>
        )}
      </AppHero>
      {account ? <VisiondaoUiList account={account} /> : null}
    </VisiondaoUiProgramGuard>
  )
}
