/* CFA Level I · Alternative Investments · LM7 — Introduction to Digital Assets (original content) */
IF.addModule({
  id: 'ai7',
  intro: [
    `數碼資產建基於分佈式賬本技術，包括加密貨幣、代幣、穩定幣和代幣化的傳統資產。本單元介紹分佈式賬本技術的運作和金融應用，比較數碼資產與其他資產類別的投資特點，再說明投資數碼資產的不同形式和工具，以及它們的主要風險。`,
    `Digital assets are built on distributed ledger technology and include cryptocurrencies, tokens, stablecoins and tokenised traditional assets. This module explains how distributed ledgers work and their financial uses, contrasts the investment features of digital assets with other asset classes, and covers the forms and vehicles for investing in them, along with their main risks.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`分佈式賬本技術及其金融應用`, `Distributed ledger technology and its financial uses`],
      blocks: [
        ['p', `分佈式賬本（distributed ledger）是一個由網絡上多個節點共同保存和同步的數據庫，沒有單一的中央機構控制。區塊鏈是最常見的形式：交易被打包成區塊，每個區塊以密碼學雜湊值連接上一個區塊，要改動過去的紀錄就要改動之後所有區塊，因此紀錄極難竄改。節點以共識機制決定哪些交易有效：工作量證明（proof of work）要求礦工解決耗電的計算難題，例如比特幣；權益證明（proof of stake）則由抵押代幣的驗證者確認交易，以太坊在 2022 年轉用這種機制。`,
              `A distributed ledger is a database kept and synchronised by many nodes on a network, with no single central authority. A blockchain is the most common form: transactions are packed into blocks, each linked to the previous one by a cryptographic hash, so changing past records means changing every later block, which makes records extremely hard to tamper with. Nodes use a consensus mechanism to decide which transactions are valid: proof of work makes miners solve energy-hungry puzzles, as with Bitcoin; proof of stake lets validators who have staked tokens confirm transactions, which Ethereum switched to in 2022.`],
        ['tbl', {
          head: [[`類型`, `Type`], [`誰可以參與`, `Who can take part`], [`例子`, `Examples`]],
          rows: [
            [[`無需許可（公有）`, `Permissionless (public)`], [`任何人都可以讀取、交易和參與驗證`, `Anyone can read, transact and help validate`], [`比特幣、以太坊`, `Bitcoin, Ethereum`]],
            [[`需要許可（私有或聯盟）`, `Permissioned (private or consortium)`], [`只有獲准的成員可以參與，通常由金融機構組成`, `Only approved members, usually financial institutions`], [`銀行之間的結算和交易後處理平台`, `Interbank settlement and post-trade platforms`]]
          ]
        }],
        ['ul', [`<b>代幣化</b>（tokenisation）：把債券、基金單位、房地產等傳統資產以代幣表示，可以分拆擁有權、加快轉讓。`,
                `<b>智能合約</b>（smart contract）：在賬本上自動執行的程式，例如在指定日期自動支付票息，或在抵押品不足時自動平倉。`,
                `<b>交收</b>：證券和款項可以在同一刻互換（貨銀對付），縮短交收時間並減少對手方風險。`,
                `<b>跨境支付和紀錄保存</b>：減少中介和對帳，提供完整的審計紀錄。`,
                `<b>去中心化金融</b>（DeFi）：以智能合約提供借貸、交易等服務，不經傳統中介。`],
               [`<b>Tokenisation</b>: representing traditional assets such as bonds, fund units or real estate as tokens, allowing fractional ownership and faster transfers.`,
                `<b>Smart contracts</b>: programs that run automatically on the ledger, such as paying a coupon on a set date or closing out a position when collateral runs short.`,
                `<b>Settlement</b>: securities and cash can swap at the same moment (delivery versus payment), shortening settlement and cutting counterparty risk.`,
                `<b>Cross-border payments and record keeping</b>: fewer intermediaries and reconciliations, with a full audit trail.`,
                `<b>Decentralised finance (DeFi)</b>: lending, trading and other services delivered by smart contracts without traditional intermediaries.`]],
        ['dev', `對開發者來說，智能合約最大的特點是部署後難以修改：程式錯誤可能被利用並造成無法挽回的損失，所以審計和測試特別重要。智能合約亦要依賴「預言機」（oracle）從外部取得價格等數據，數據出錯或被操控就會觸發錯誤的執行。在交易後處理方面，如果交易雙方共用同一份賬本，就不再需要各自對帳，可以減少簿記系統之間的差異。`,
                `For developers, the defining trait of smart contracts is that they are hard to change once deployed: a bug can be exploited and cause irreversible losses, so audits and testing matter enormously. Smart contracts also rely on oracles to bring in outside data such as prices, and bad or manipulated data triggers wrong executions. In post-trade processing, if both parties share one ledger there is nothing to reconcile, cutting breaks between booking systems.`],
        ['key', `分佈式賬本由網絡節點共同保存，以密碼學和共識機制（工作量證明或權益證明）確保紀錄難以竄改；可分為無需許可和需要許可兩類。金融應用包括代幣化、智能合約、即時貨銀對付交收、跨境支付和紀錄保存，以及去中心化金融。`,
                `A distributed ledger is kept by network nodes, with cryptography and a consensus mechanism (proof of work or proof of stake) making records hard to tamper with; ledgers are permissionless or permissioned. Financial uses include tokenisation, smart contracts, instant delivery-versus-payment settlement, cross-border payments and record keeping, and decentralised finance.`]
      ]
    },
    {
      id: 'l2',
      title: [`數碼資產的種類和投資特點`, `Types and investment features of digital assets`],
      blocks: [
        ['tbl', {
          head: [[`種類`, `Type`], [`說明`, `What it is`]],
          rows: [
            [[`加密貨幣`, `Cryptocurrencies`], [`區塊鏈的原生貨幣，例如比特幣和以太幣`, `A blockchain's native coin, such as bitcoin and ether`]],
            [[`代幣`, `Tokens`], [`在現有區塊鏈上發行，包括使用某服務的功能型代幣、投票用的治理代幣，以及代表金融資產的證券型代幣`, `Issued on an existing blockchain: utility tokens for using a service, governance tokens for voting, and security tokens representing financial assets`]],
            [[`穩定幣`, `Stablecoins`], [`與法定貨幣掛鈎的代幣，以現金和國庫券、其他加密資產或演算法維持幣值`, `Tokens pegged to a fiat currency, backed by cash and treasury bills, other crypto assets or an algorithm`]],
            [[`非同質化代幣`, `Non-fungible tokens (NFTs)`], [`每個都獨一無二的代幣，常代表數碼藝術品或收藏品`, `Unique tokens, often representing digital art or collectibles`]],
            [[`央行數碼貨幣`, `Central bank digital currency`], [`由中央銀行發行的數碼法定貨幣，屬中央銀行的負債，並非去中心化資產`, `Digital fiat money issued by a central bank, a central bank liability rather than a decentralised asset`]]
          ]
        }],
        ['ul', [`<b>沒有內在現金流</b>：多數加密貨幣不產生利息或股息，價值來自稀缺性、網絡採用和用途，難以用傳統方法估值；部分權益證明代幣可以透過抵押賺取回報。`,
                `<b>極高波動</b>：價格可以在短時間內大升大跌，最大回撤往往超過 70%。`,
                `<b>相關性</b>：早期與股票和債券的相關性很低，但近年與高風險資產的相關性明顯上升。`,
                `<b>市場結構</b>：全天候交易，分散在多個交易平台，價格和流動性在不同平台之間可以有差異。`,
                `<b>託管、監管和詐騙風險</b>：私鑰遺失或被盜、平台倒閉、監管轉變，以及詐騙事件都曾造成重大損失，例如 2022 年 FTX 倒閉。`],
               [`<b>No intrinsic cash flows</b>: most cryptocurrencies pay no interest or dividends; value comes from scarcity, adoption and use, which traditional methods struggle to value, though some proof-of-stake tokens earn staking rewards.`,
                `<b>Extreme volatility</b>: prices can soar and crash quickly, with maximum drawdowns often above 70%.`,
                `<b>Correlation</b>: once barely correlated with shares and bonds, crypto has become clearly more correlated with risk assets in recent years.`,
                `<b>Market structure</b>: trading runs around the clock across many venues, and prices and liquidity can differ between them.`,
                `<b>Custody, regulatory and fraud risk</b>: lost or stolen keys, platform failures, regulatory change and fraud have all caused major losses, such as the collapse of FTX in 2022.`]],
        ['p', `穩定幣的風險取決於支持資產：以現金和國庫券支持的穩定幣，要看儲備是否足夠和透明；以演算法維持幣值的穩定幣風險最高，2022 年 TerraUSD 失去掛鈎並崩潰就是例子。去中心化交易所以自動做市商（AMM）運作：資金池按公式定價，交易者直接與資金池交易。`,
              `A stablecoin's risk depends on what backs it: for cash-and-treasury-backed coins, what matters is whether reserves are sufficient and transparent; algorithmic stablecoins are the riskiest, as TerraUSD showed when it lost its peg and collapsed in 2022. Decentralised exchanges run on automated market makers (AMMs): a liquidity pool sets prices by formula and traders deal directly with the pool.`],
        ['w', 'amm', { x: 500, y: 1000000, fee: 0.3, dy: 50000 }],
        ['ca', `加拿大在 2021 年批准了北美首批直接持有比特幣的交易所買賣基金，在多倫多證券交易所上市。在加拿大經營的加密資產交易平台亦要向證券監管機構登記，並遵守客戶資產託管等規定。`,
               `In 2021 Canada approved North America's first exchange-traded funds holding bitcoin directly, listed on the Toronto Stock Exchange. Crypto trading platforms operating in Canada must also register with securities regulators and follow rules on safeguarding client assets.`],
        ['key', `數碼資產包括加密貨幣、功能型、治理和證券型代幣、穩定幣和 NFT；央行數碼貨幣是中央銀行負債，不屬去中心化資產。數碼資產多數沒有內在現金流，難以估值，波動極高，與高風險資產的相關性上升，並有託管、監管和詐騙風險。`,
                `Digital assets include cryptocurrencies, utility, governance and security tokens, stablecoins and NFTs; a central bank digital currency is a central bank liability, not a decentralised asset. Most digital assets have no intrinsic cash flows and are hard to value, extremely volatile, increasingly correlated with risk assets, and exposed to custody, regulatory and fraud risk.`]
      ]
    },
    {
      id: 'l3',
      title: [`投資數碼資產的形式`, `Ways to invest in digital assets`],
      blocks: [
        ['tbl', {
          head: [[`形式`, `Form`], [`好處`, `Advantages`], [`缺點`, `Drawbacks`]],
          rows: [
            [[`直接持有（自行保管）`, `Direct ownership (self-custody)`], [`完全控制，可以參與抵押和去中心化金融`, `Full control; can stake and use DeFi`], [`私鑰遺失或被盜就無法追回`, `Lost or stolen keys cannot be recovered`]],
            [[`透過中心化交易平台持有`, `Through a centralised exchange`], [`方便買賣，平台代為保管`, `Easy trading, with the platform holding the assets`], [`平台倒閉或挪用客戶資產的風險`, `Risk of platform failure or misuse of client assets`]],
            [[`交易所買賣基金和產品`, `Exchange-traded funds and products`], [`在證券戶口買賣，由受監管的託管人保管，可放入註冊帳戶`, `Traded in a brokerage account, held by regulated custodians, eligible for registered accounts`], [`收取管理費，只在交易時段買賣`, `Management fees; trading only in market hours`]],
            [[`期貨`, `Futures`], [`在受監管的交易所買賣，可以做淡倉和使用槓桿`, `Traded on regulated exchanges, allowing shorts and leverage`], [`有轉倉成本和保證金要求`, `Roll costs and margin requirements`]],
            [[`相關公司股票`, `Crypto-related shares`], [`投資礦企、交易平台和持有加密資產的公司`, `Exposure through miners, exchanges and companies holding crypto`], [`同時承擔公司本身的經營風險`, `Adds each company's own business risk`]],
            [[`私人基金和創業投資`, `Private funds and venture capital`], [`投資區塊鏈初創公司和項目`, `Access to blockchain start-ups and projects`], [`流動性差、風險極高`, `Illiquid and very high risk`]]
          ]
        }],
        ['p', `美國在 2024 年先後批准了直接持有比特幣和以太幣的交易所買賣基金，令機構和散戶投資者可以在傳統證券帳戶取得這些資產的風險。數碼資產的槓桿產品、借貸平台和穩定幣則仍然面對較多不確定性。`,
              `In 2024 the US approved exchange-traded funds holding bitcoin and then ether directly, letting institutional and retail investors gain exposure through ordinary brokerage accounts. Leveraged crypto products, lending platforms and stablecoins still face more uncertainty.`],
        ['warn', `數碼資產的風險與傳統資產很不同：私鑰遺失就永遠無法取回資產；交易平台倒閉時客戶可能成為無抵押債權人；黑客攻擊、監管轉變和價格暴跌都可能令投資在短時間內大幅縮水。投資比例應配合自己承受風險的能力，並了解所選工具的託管安排。`,
                 `Digital asset risks differ from traditional ones: lose the keys and the assets are gone for good; when a platform fails, clients may end up as unsecured creditors; hacks, regulatory changes and crashes can shrink an investment sharply in a short time. Position sizes should fit the investor's capacity for risk, and the custody arrangements of the chosen vehicle should be understood.`],
        ['key', `投資數碼資產可以直接持有（自行保管或透過交易平台）、透過交易所買賣基金、期貨、相關公司股票，或私人基金和創業投資。交易所買賣基金由受監管的託管人保管，方便放入證券和註冊帳戶；直接持有控制權最大，但要承擔私鑰和平台風險。`,
                `Digital assets can be held directly (self-custodied or on a platform) or through ETFs, futures, crypto-related shares, or private funds and venture capital. ETFs use regulated custodians and fit brokerage and registered accounts; direct holding gives the most control but carries key and platform risk.`]
      ]
    }
  ],
  quiz: [
    [`以抵押代幣的驗證者確認交易的共識機制是甚麼？`, `Which consensus mechanism has validators who have staked tokens confirm transactions?`,
      [[`工作量證明`, `Proof of work`], [`權益證明`, `Proof of stake`], [`中央結算`, `Central clearing`]], 1,
      `工作量證明則要求礦工解決耗電的計算難題。`, `Proof of work makes miners solve energy-hungry puzzles.`],
    [`任何人都可以讀取、交易和參與驗證的賬本稱為甚麼？`, `A ledger anyone can read, transact on and help validate is…`,
      [[`需要許可的賬本`, `permissioned`], [`無需許可的賬本`, `permissionless`], [`中央資料庫`, `a central database`]], 1,
      `比特幣和以太坊都屬這一類。`, `Bitcoin and Ethereum are examples.`],
    [`在指定日期自動支付票息的程式，屬於分佈式賬本的哪項應用？`, `A program that pays a coupon automatically on a set date is which ledger application?`,
      [[`智能合約`, `A smart contract`], [`工作量證明`, `Proof of work`], [`穩定幣`, `A stablecoin`]], 0,
      `智能合約在賬本上自動執行。`, `Smart contracts run automatically on the ledger.`],
    [`與以法定貨幣儲備支持的穩定幣比較，哪種穩定幣的風險最高？`, `Compared with reserve-backed stablecoins, which kind is riskiest?`,
      [[`以國庫券支持的穩定幣`, `Treasury-backed stablecoins`], [`以現金存款支持的穩定幣`, `Cash-backed stablecoins`], [`以演算法維持幣值的穩定幣`, `Algorithmic stablecoins`]], 2,
      `2022 年 TerraUSD 失去掛鈎並崩潰。`, `TerraUSD lost its peg and collapsed in 2022.`],
    [`以下哪一項不是去中心化的數碼資產？`, `Which of these is not a decentralised digital asset?`,
      [[`央行數碼貨幣`, `A central bank digital currency`], [`比特幣網絡上的比特幣`, `Bitcoin on the Bitcoin network`], [`以太坊網絡上的以太幣`, `Ether on the Ethereum network`]], 0,
      `央行數碼貨幣是中央銀行的負債。`, `A CBDC is a liability of the central bank.`],
    [`為甚麼大部分加密貨幣難以用傳統方法估值？`, `Why are most cryptocurrencies hard to value by traditional methods?`,
      [[`它們的價格從不變動`, `Their prices never change`], [`它們沒有內在現金流`, `They have no intrinsic cash flows`], [`它們由政府擔保`, `Governments guarantee them`]], 1,
      `價值來自稀缺性、採用和用途。`, `Value comes from scarcity, adoption and use.`],
    [`透過交易所買賣基金投資比特幣的主要好處是甚麼？`, `What is the main advantage of holding bitcoin through an ETF?`,
      [[`可以全天候在去中心化平台交易`, `Round-the-clock trading on DeFi platforms`], [`由受監管的託管人保管，可在證券帳戶買賣`, `Regulated custody, tradable in brokerage accounts`], [`保證不會虧損`, `A guarantee against losses`]], 1,
      `投資者毋須自行保管私鑰。`, `Investors need not look after private keys themselves.`],
    [`自行保管數碼資產最大的風險是甚麼？`, `What is the biggest risk of self-custody?`,
      [[`要付高昂的管理費`, `Paying high management fees every year`], [`只可在交易時段買賣`, `Trading only during exchange hours`], [`私鑰遺失就無法追回資產`, `Losing the keys loses the assets for good`]], 2,
      `沒有中介可以協助取回。`, `No intermediary can help recover them.`]
  ],
  terms: [
    [`分佈式賬本`, `Distributed ledger`, `由網絡上多個節點共同保存和同步的數據庫。`, `A database kept and synchronised by many nodes on a network.`],
    [`區塊鏈`, `Blockchain`, `以密碼學把交易區塊順序連接的分佈式賬本。`, `A distributed ledger linking blocks of transactions cryptographically.`],
    [`工作量證明`, `Proof of work`, `由礦工解決計算難題確認交易的共識機制。`, `Consensus where miners solve puzzles to confirm transactions.`],
    [`權益證明`, `Proof of stake`, `由抵押代幣的驗證者確認交易的共識機制。`, `Consensus where token-staking validators confirm transactions.`],
    [`無需許可賬本`, `Permissionless ledger`, `任何人都可以參與的公有賬本。`, `A public ledger open to anyone.`],
    [`需要許可賬本`, `Permissioned ledger`, `只有獲准成員可以參與的私有或聯盟賬本。`, `A private or consortium ledger for approved members.`],
    [`代幣化`, `Tokenisation`, `以代幣表示傳統資產的擁有權。`, `Representing ownership of traditional assets with tokens.`],
    [`智能合約`, `Smart contract`, `在賬本上自動執行的程式。`, `A program that executes automatically on a ledger.`],
    [`預言機`, `Oracle`, `為智能合約提供外部數據的服務。`, `A service feeding outside data to smart contracts.`],
    [`穩定幣`, `Stablecoin`, `與法定貨幣掛鈎的代幣。`, `A token pegged to a fiat currency.`],
    [`證券型代幣`, `Security token`, `代表金融資產權益的代幣。`, `A token representing a claim on a financial asset.`],
    [`非同質化代幣`, `Non-fungible token (NFT)`, `每個都獨一無二的代幣。`, `A token that is unique.`],
    [`央行數碼貨幣`, `Central bank digital currency (CBDC)`, `由中央銀行發行的數碼法定貨幣。`, `Digital fiat money issued by a central bank.`],
    [`去中心化金融`, `Decentralised finance (DeFi)`, `以智能合約提供、毋須傳統中介的金融服務。`, `Financial services delivered by smart contracts without intermediaries.`]
  ]
});
