<p align="center">
  <img src="assets/hero.png" alt="Memecoin Alert Bot" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/discord.svg" alt="discord" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/telegram.svg" alt="telegram" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/memecoin-alert-bot/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/memecoin-alert-bot?style=for-the-badge&logo=github&color=5865f2&labelColor=0b101b" alt="Stars"></a>
  <a href="https://github.com/blixtrade/memecoin-alert-bot/actions"><img src="https://img.shields.io/github/actions/workflow/status/blixtrade/memecoin-alert-bot/test.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0b101b" alt="CI"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Node-%E2%89%A518-5FA04E?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0b101b" alt="Node">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Scanner</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ All 45+ Blix Trade Tools</a></b> ·  <b><a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=memecoin-alert-bot">🔌 Memecoin API</a></b> ·

  <b><a href="https://blixvip.com/?utm_source=github&utm_medium=memecoin-alert-bot">⚡ Open BLIX (0% Fees)</a></b> ·
  <b><a href="https://github.com/blixtrade/memecoin-alert-bot/issues">🤝 Good First Issues</a></b>
</p>

---

pump.fun alerts in Telegram and Discord. New Solana memecoin launches filtered by dev buy and keywords, plus graduations from the bonding curve with a holder-concentration check before they are sent.

[![npm version](https://img.shields.io/npm/v/memecoin-alert-bot?color=14f195)](https://www.npmjs.com/package/memecoin-alert-bot) [![npm downloads](https://img.shields.io/npm/dm/memecoin-alert-bot)](https://www.npmjs.com/package/memecoin-alert-bot) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Website](https://img.shields.io/badge/website-blixtrade.github.io-8b5cf6)](https://blixtrade.github.io/memecoin-alert-bot/) [![CI](https://github.com/blixtrade/memecoin-alert-bot/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/memecoin-alert-bot/actions/workflows/test.yml) [![Good first issues](https://img.shields.io/github/issues/blixtrade/memecoin-alert-bot/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/memecoin-alert-bot/labels/good%20first%20issue)

<p align="center">
  <img src="assets/demo.svg" alt="memecoin-alert-bot terminal demo" width="820">
</p>

<p align="center">
  <b>Building a bot, scanner, or AI agent?</b> <a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=memecoin-alert-bot"><b>memecoinapi.com</b></a> gives you 88 hosted Solana, pump.fun &amp; multi-chain endpoints + live WebSocket + hosted MCP. &nbsp;<a href="https://memecoinapi.com/keys?utm_source=github&utm_medium=readme&utm_campaign=memecoin-alert-bot"><b>Get an API key &rarr;</b></a>
</p>

> Free and open source, part of the [Blix Trade](https://github.com/blixtrade) toolkit. For the live version with AI ratings on every coin, wallet tracking and one-click trading at 0% fees, see **[BLIX, the Solana memecoin terminal](https://blixvip.com/memecoin-alerts?utm_source=github&utm_medium=readme&utm_campaign=memecoin-alert-bot)**.

## What it does

- Sends launches, graduations or both to a Telegram chat or channel and/or a Discord channel.
- Launch filters: minimum dev buy, name or ticker regex, exclude regex.
- Graduations are checked first: top-10 wallet share, holder count and danger-level RugCheck risks go in the alert, and `--max-top10` skips concentrated coins.
- A rate cap (`--max-per-min`) and a send queue keep you inside Telegram and Discord limits; a 429 is retried after the wait the API asks for.
- `--dry-run` prints alerts in the terminal. With no tokens set, it runs as a dry run automatically.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer. There is nothing else to install: no dependencies, no API keys.

Run it with npx (no install):

```bash
npx -y memecoin-alert-bot --migrations-only --max-top10 30
```

Or clone it:

```bash
git clone https://github.com/blixtrade/memecoin-alert-bot.git
cd memecoin-alert-bot
node bin/alert-bot.js --migrations-only --max-top10 30
```

To get a `alert-bot` command on your PATH, run `npm link` inside the folder.

### Connect Telegram or Discord

1. **Telegram:** message [@BotFather](https://t.me/BotFather), send `/newbot`, and copy the token. Add the bot to your group or channel, send it a message, then open `https://api.telegram.org/bot<TOKEN>/getUpdates` to find the chat id.
2. **Discord:** in a channel, open Edit Channel → Integrations → Webhooks → New Webhook, and copy the URL.
3. Copy `.env.example` to `.env` and fill in what you use. Never commit `.env`.

## Example output

Real output from a run on 18 November 2026:

```text
🚀 New launch: NASDUCK ($NASDUCK)
Dev buy 4.94 SOL · Mcap 37.9 SOL
`AXibdCuWNok1JTyFH2puJWQbSGyKuGKJxvqskdFG5gNM`

🚀 New launch: STRPCLB ($ShoeStore)
Dev buy 0.06 SOL · Mcap 28.1 SOL
`xuqjKRw5xAHsFqMXsaJWGXXxLGXgnFSrvT2bxYhpump`

🚀 New launch: Armed & Adorable ($CUTE)
Dev buy 0.06 SOL · Mcap 28.1 SOL
`3npxT7krVTbaUNU8FKkG95UVhZR1sxCxGYZthDMipump`

🚀 New launch: Trump GTA MEME ($TGTA)
Dev buy 0.03 SOL · Mcap 28.0 SOL
`2mk7d6zWuhSTfBxqHU7tQK1Uwtin5EMJMse1RZbzpump`
```

## Options

```text
memecoin-alert-bot: pump.fun launch and graduation alerts in Telegram and Discord

Usage:
  alert-bot [options]

What to alert on:
  --launches             New pump.fun launches (on by default unless --migrations-only)
  --migrations           Coins graduating from the bonding curve
  --migrations-only      Only graduations
  --min-dev-buy <sol>    Launches where the dev bought at least this much
  --name <regex>         Launches whose name or ticker matches
  --exclude <regex>      Skip names or tickers matching this
  --max-top10 <pct>      Graduations: skip if the top 10 wallets hold more than this
  --max-per-min <n>      Cap alerts per minute (default 10)
  --allow-copies         Also alert on copycat launches (same name and ticker
                         again within 10 minutes); skipped by default

Where to send (or set them in a .env file next to where you run it):
  TELEGRAM_BOT_TOKEN     From @BotFather
  TELEGRAM_CHAT_ID       Your chat, group or channel id
  DISCORD_WEBHOOK_URL    Channel settings > Integrations > Webhooks

Other:
  --dry-run              Print alerts here instead of sending them
  --help                 Show this help

Examples:
  alert-bot --migrations-only --max-top10 30
  alert-bot --min-dev-buy 2 --name "ai|agent" --migrations
```

## How it works

- Listens to the free PumpPortal websocket for launches and migrations.
- Reads `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` and `DISCORD_WEBHOOK_URL` from the environment or a `.env` file (see `.env.example`).
- Telegram messages use HTML formatting with every token name escaped; Discord messages disable mentions so a token called `@everyone` cannot ping your server.

## Limits

- Under a flood of matches it drops the oldest queued alerts rather than fall minutes behind.
- Run it on an always-on machine (a small VPS works) if you want alerts around the clock.

## Development

```bash
npm test
```

Tests run offline against fixtures, so they never depend on a live API.

## Contributing

Pull requests are welcome, and first-timers are too. Pick an issue labelled [good first issue](https://github.com/blixtrade/memecoin-alert-bot/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [help wanted](https://github.com/blixtrade/memecoin-alert-bot/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22), comment that you are taking it, and read [CONTRIBUTING.md](CONTRIBUTING.md). No API keys needed: the tests run offline.

[![Contributors](https://contrib.rocks/image?repo=blixtrade/memecoin-alert-bot)](https://github.com/blixtrade/memecoin-alert-bot/graphs/contributors)

## More free Solana tools from Blix Trade

| Tool | What it does |
|---|---|
| [solana-bubble-map](https://github.com/blixtrade/solana-bubble-map) | Holder bubble map for any Solana or pump.fun token. |
| [pump-fun-tracker](https://github.com/blixtrade/pump-fun-tracker) | Every new pump.fun launch on Solana, live in your terminal, the moment it is created. |
| [solana-rug-checker](https://github.com/blixtrade/solana-rug-checker) | Rug pull scanner for Solana and pump.fun tokens. |
| [solana-memecoin-screener](https://github.com/blixtrade/solana-memecoin-screener) | Screen trending, new and boosted Solana memecoins from the terminal. |
| [solana-wallet-tracker](https://github.com/blixtrade/solana-wallet-tracker) | Follow any Solana wallets and see every memecoin buy and sell they make: token, size in SOL and USD, and a Solscan link. |
| [solana-pnl-tracker](https://github.com/blixtrade/solana-pnl-tracker) | Profit and loss for any Solana wallet's memecoin trades, worked out from its on-chain transactions. |
| [solana-whale-tracker](https://github.com/blixtrade/solana-whale-tracker) | Big buys and sells on any Solana token: net whale flow, every large trade with a Solscan link, and leaderboards of the wallets buying and dumping the most. |
| [memecoin-paper-trading](https://github.com/blixtrade/memecoin-paper-trading) | Practise Solana memecoin trading with fake SOL at real prices. |
| [pump-fun-mcp](https://github.com/blixtrade/pump-fun-mcp) | An MCP server that gives Claude, Cursor and other AI assistants six Solana memecoin research tools: token info, rug check, top holders, a screener, whale trades and wallet trades. |

Want all of this in one place, live, with AI on every coin? **[Open BLIX](https://blixvip.com/?utm_source=github&utm_medium=readme&utm_campaign=memecoin-alert-bot)**: the Solana memecoin terminal with 0% trading fees.

Need programmatic data for bots, dashboards, or agents? **[memecoinapi.com](https://memecoinapi.com/?utm_source=github&utm_medium=readme-footer&utm_campaign=memecoin-alert-bot)** — 88 Solana, pump.fun & multi-chain endpoints + live WebSocket ([get an API key →](https://memecoinapi.com/keys?utm_source=github&utm_medium=readme-footer&utm_campaign=memecoin-alert-bot)).

## Disclaimer

This is research software, not financial advice. Memecoins are extremely volatile and most go to zero. Never trade more than you can afford to lose. The data comes from free third-party APIs that can be wrong, late or unavailable.

## Programmatic usage

```js
import { quickCheck, passesCheck, formatAlert } from "memecoin-alert-bot";

const info = await quickCheck("<mint>");
if (passesCheck(info, { maxTop10: 30 })) console.log(formatAlert(info));
```


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

[MIT](LICENSE)
