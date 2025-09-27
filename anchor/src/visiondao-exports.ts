// Here we export some useful types and functions for interacting with the Anchor program.
import { Account, getBase58Decoder, SolanaClient } from 'gill'
import { getProgramAccountsDecoded } from './helpers/get-program-accounts-decoded'
import { Visiondao, VISIONDAO_DISCRIMINATOR, VISIONDAO_PROGRAM_ADDRESS, getVisiondaoDecoder } from './client/js'
import VisiondaoIDL from '../target/idl/visiondao.json'

export type VisiondaoAccount = Account<Visiondao, string>

// Re-export the generated IDL and type
export { VisiondaoIDL }

export * from './client/js'

export function getVisiondaoProgramAccounts(rpc: SolanaClient['rpc']) {
  return getProgramAccountsDecoded(rpc, {
    decoder: getVisiondaoDecoder(),
    filter: getBase58Decoder().decode(VISIONDAO_DISCRIMINATOR),
    programAddress: VISIONDAO_PROGRAM_ADDRESS,
  })
}
