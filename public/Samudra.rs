// Samudra — the digital twin for Indonesian inter-island maritime trust.
//
// Pairs every container with an on-chain replica: the eBL (as a Metaplex NFT),
// the IoT telemetry stream (GPS / temperature / electronic seal), and the
// cascade response logic — all expressed as a Solana program built with
// Anchor.
//
// This file is the program surface shipped with the Samudra hackathon
// prototype. It is intentionally lean — companion programs handle insurance
// settlement (CPI), port acceptance gating, and consignee notifications.

use anchor_lang::prelude::*;
use anchor_lang::solana_program::clock::Clock;
use anchor_spl::token::{Mint, Token, TokenAccount};

declare_id!("Samdr8mK2sJ8wY3dF1bN7gL4eW6cZ5xE2iH8oU3vRkA");

/* ------------------------------------------------------------------ */
/*  Program                                                            */
/* ------------------------------------------------------------------ */
#[program]
pub mod samudra {
    use super::*;

    /// Mint a fresh eBL (Metaplex NFT) and initialize its on-chain state PDA.
    pub fn issue_ebl(ctx: Context<IssueEBL>, args: EBLArgs) -> Result<()> {
        let ebl = &mut ctx.accounts.ebl;
        ebl.token_mint        = ctx.accounts.token_mint.key();
        ebl.shipper           = args.shipper;
        ebl.consignee         = args.consignee;
        ebl.declared_value    = args.declared_value;   // USDC, 6 decimals
        ebl.temp_min          = args.temp_min;
        ebl.temp_max          = args.temp_max;
        ebl.seal_id           = args.seal_id;
        ebl.voyage_start      = args.voyage_start;
        ebl.voyage_end        = args.voyage_end;
        ebl.planned_corridor  = args.planned_corridor;
        ebl.lifecycle         = LifecycleState::Issued;

        emit!(EBLIssued {
            mint: ebl.token_mint,
            shipper: ebl.shipper,
            consignee: ebl.consignee,
        });
        Ok(())
    }

    /// Attest a single telemetry reading. In production this is invoked by
    /// the oracle multisig (5-of-9 BLS) at 1 Hz nominal, 5 Hz on anomaly.
    pub fn attest_telemetry(ctx: Context<AttestTelemetry>, r: Reading) -> Result<()> {
        let ebl = &ctx.accounts.ebl;
        let anomaly = &mut ctx.accounts.anomaly;

        // Cold-chain bound check
        if r.temp_c10 > i16::from(ebl.temp_max) * 10
            || r.temp_c10 < i16::from(ebl.temp_min) * 10
        {
            anomaly.temp_exceeded = true;
            anomaly.cumulative_breach_min = anomaly
                .cumulative_breach_min
                .saturating_add(1);
            emit!(TemperatureExcursion {
                mint: ebl.token_mint,
                peak_c10: r.temp_c10,
                cumulative_breach_min: anomaly.cumulative_breach_min,
            });
        }

        // Geofence corridor check (oracle pre-computes off-corridor flag)
        if r.off_corridor {
            anomaly.route_deviated = true;
            emit!(GeofenceWarning {
                mint: ebl.token_mint,
                deviation_deci_nm: r.deviation_deci_nm,
            });
        }

        // Seal integrity
        if !r.seal_intact && !anomaly.seal_broken {
            anomaly.seal_broken = true;
            emit!(SealCompromised {
                mint: ebl.token_mint,
                slot: Clock::get()?.slot,
            });
        }

        emit!(TelemetryAttested {
            mint: ebl.token_mint,
            attestation: r.attestation_hash,
        });

        evaluate_cascade(anomaly, ebl.token_mint)?;
        Ok(())
    }
}

/* ------------------------------------------------------------------ */
/*  Cascade detector                                                   */
/*  3 corroborating signals → emit TamperConfirmed and let the         */
/*  response_protocol() instruction CPI into the insurer / port /     */
/*  consignee programs in the same transaction.                        */
/* ------------------------------------------------------------------ */
fn evaluate_cascade(
    anomaly: &mut Account<AnomalyState>,
    mint: Pubkey,
) -> Result<()> {
    let mut score: u16 = 0;
    if anomaly.route_deviated { score = score.saturating_add(2500); }
    if anomaly.temp_exceeded  { score = score.saturating_add(3500); }
    if anomaly.seal_broken    { score = score.saturating_add(3700); }
    if score > 9970 { score = 9970; }
    anomaly.confidence_bps = score;

    if anomaly.route_deviated && anomaly.temp_exceeded && anomaly.seal_broken {
        emit!(TamperConfirmed { mint, confidence_bps: score });
    }
    Ok(())
}

/* ------------------------------------------------------------------ */
/*  Account state                                                      */
/* ------------------------------------------------------------------ */
#[account]
pub struct EBL {
    pub token_mint:       Pubkey,
    pub shipper:          Pubkey,
    pub consignee:        Pubkey,
    pub declared_value:   u64,    // USDC base units (6 decimals)
    pub temp_min:         i8,
    pub temp_max:         i8,
    pub seal_id:          [u8; 32],
    pub voyage_start:     i64,
    pub voyage_end:       i64,
    pub planned_corridor: [u8; 32],
    pub lifecycle:        LifecycleState,
}

#[account]
pub struct AnomalyState {
    pub route_deviated:        bool,
    pub temp_exceeded:         bool,
    pub seal_broken:           bool,
    pub cumulative_breach_min: u16,
    pub confidence_bps:        u16,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq)]
pub enum LifecycleState {
    Issued,
    InTransit,
    AnomalyDetected,
    Compromised,
    Settled,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone)]
pub struct EBLArgs {
    pub shipper:          Pubkey,
    pub consignee:        Pubkey,
    pub declared_value:   u64,
    pub temp_min:         i8,
    pub temp_max:         i8,
    pub seal_id:          [u8; 32],
    pub voyage_start:     i64,
    pub voyage_end:       i64,
    pub planned_corridor: [u8; 32],
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone)]
pub struct Reading {
    pub timestamp:           i64,
    pub lat_e6:              i32,    // micro-degrees
    pub lng_e6:              i32,
    pub temp_c10:            i16,    // tenths of a °C
    pub seal_intact:         bool,
    pub off_corridor:        bool,
    pub deviation_deci_nm:   u32,    // 0.1 NM units
    pub attestation_hash:    [u8; 32],
}

/* ------------------------------------------------------------------ */
/*  Account contexts                                                   */
/* ------------------------------------------------------------------ */
#[derive(Accounts)]
pub struct IssueEBL<'info> {
    #[account(
        init,
        payer = payer,
        space = 8 + std::mem::size_of::<EBL>(),
        seeds = [b"ebl", token_mint.key().as_ref()],
        bump,
    )]
    pub ebl: Account<'info, EBL>,

    pub token_mint: Account<'info, Mint>,

    #[account(mut)]
    pub payer: Signer<'info>,

    pub system_program: Program<'info, System>,
    pub token_program:  Program<'info, Token>,
}

#[derive(Accounts)]
pub struct AttestTelemetry<'info> {
    #[account(seeds = [b"ebl", ebl.token_mint.as_ref()], bump)]
    pub ebl: Account<'info, EBL>,

    #[account(
        mut,
        seeds = [b"anomaly", ebl.token_mint.as_ref()],
        bump,
    )]
    pub anomaly: Account<'info, AnomalyState>,

    /// Oracle multisig signer (5-of-9 BLS, verified off-chain via squads).
    pub oracle: Signer<'info>,
}

/* ------------------------------------------------------------------ */
/*  Events                                                             */
/* ------------------------------------------------------------------ */
#[event]
pub struct EBLIssued      { pub mint: Pubkey, pub shipper: Pubkey, pub consignee: Pubkey }
#[event]
pub struct TelemetryAttested  { pub mint: Pubkey, pub attestation: [u8; 32] }
#[event]
pub struct GeofenceWarning    { pub mint: Pubkey, pub deviation_deci_nm: u32 }
#[event]
pub struct TemperatureExcursion {
    pub mint: Pubkey,
    pub peak_c10: i16,
    pub cumulative_breach_min: u16,
}
#[event]
pub struct SealCompromised    { pub mint: Pubkey, pub slot: u64 }
#[event]
pub struct TamperConfirmed    { pub mint: Pubkey, pub confidence_bps: u16 }
