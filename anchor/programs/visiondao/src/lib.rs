#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("Count3AcZucFDPSFBAeHkQ6AvttieKUkyJ8HiQGhQwe");

#[program]
pub mod visiondao {
    use super::*;

    pub fn close(_ctx: Context<CloseVisiondao>) -> Result<()> {
        Ok(())
    }

    pub fn decrement(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.visiondao.count = ctx.accounts.visiondao.count.checked_sub(1).unwrap();
        Ok(())
    }

    pub fn increment(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.visiondao.count = ctx.accounts.visiondao.count.checked_add(1).unwrap();
        Ok(())
    }

    pub fn initialize(_ctx: Context<InitializeVisiondao>) -> Result<()> {
        Ok(())
    }

    pub fn set(ctx: Context<Update>, value: u8) -> Result<()> {
        ctx.accounts.visiondao.count = value.clone();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeVisiondao<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  init,
  space = 8 + Visiondao::INIT_SPACE,
  payer = payer
    )]
    pub visiondao: Account<'info, Visiondao>,
    pub system_program: Program<'info, System>,
}
#[derive(Accounts)]
pub struct CloseVisiondao<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  mut,
  close = payer, // close account and return lamports to payer
    )]
    pub visiondao: Account<'info, Visiondao>,
}

#[derive(Accounts)]
pub struct Update<'info> {
    #[account(mut)]
    pub visiondao: Account<'info, Visiondao>,
}

#[account]
#[derive(InitSpace)]
pub struct Visiondao {
    count: u8,
}
