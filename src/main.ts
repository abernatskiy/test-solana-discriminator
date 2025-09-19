import {run} from '@subsquid/batch-processor'
import {augmentBlock} from '@subsquid/solana-objects'
import {DataSourceBuilder} from '@subsquid/solana-stream'
import {TypeormDatabase} from '@subsquid/typeorm-store'
import assert from 'assert'
import * as tokenProgram from './abi/token-program'
import * as whirlpool from './abi/whirlpool'
import {Exchange} from './model'

const dataSource = new DataSourceBuilder()
    .setPortal({
        url: 'https://portal.sqd.dev/datasets/solana-mainnet',
        http: {
            retryAttempts: Infinity
        }
    })
    .setBlockRange({from: 300000000, to: 300000000})
    .setFields({
        block: { // block header fields
            timestamp: true
        },
        transaction: { // transaction fields
            signatures: true
        },
        instruction: { // instruction fields
            programId: true,
            accounts: true,
            data: true
        },
        tokenBalance: { // token balance record fields
            preAmount: true,
            postAmount: true,
            preOwner: true,
            postOwner: true
        }
    })
    .addInstruction({
        where: {
            discriminator: ['0xf8c69e91e17587c8']
        },
    })
    .build()

run(dataSource, new TypeormDatabase(), async ctx => {
    for (let block of ctx.blocks) {
        for (let ins of block.instructions) {
            console.log(ins)
        }
    }
})
