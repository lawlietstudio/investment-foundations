/* CFA Level I · Derivatives · LM9 — Option Replication Using Put–Call Parity (original content) */
IF.addModule({
  id: 'dr9',
  intro: [
    `認沽認購平價把同一標的、同一行使價和到期日的歐式認購期權、認沽期權、標的資產和無風險債券連結起來。本單元說明這個關係怎樣由複製推導出來，怎樣用它合成各種持倉和發現套利機會，再介紹以遠期代替標的資產的認沽認購遠期平價，以及用期權角度看公司股本和債務的價值。`,
    `Put–call parity links a European call, a European put, the underlying and a risk-free bond with the same underlying, exercise price and expiry. This module shows how the relationship follows from replication, how to use it to build synthetic positions and spot arbitrage, then covers put–call forward parity, which replaces the underlying with a forward, and an options view of a company's equity and debt.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`認沽認購平價`, `Put–call parity`],
      blocks: [
        ['p', `考慮兩個組合，兩者的期權都是歐式、行使價 X、到期日 T 相同，標的沒有收入：`,
              `Consider two portfolios, both using European options with the same exercise price X and expiry T, on an underlying with no income:`],
        ['ul', [`<b>信託認購</b>（fiduciary call）：買入認購期權，加上一隻到期支付 X 的無風險零息債券。`,
                `<b>保護性認沽</b>（protective put）：持有標的資產，加上買入認沽期權。`],
               [`<b>Fiduciary call</b>: a long call plus a risk-free zero-coupon bond paying X at expiry.`,
                `<b>Protective put</b>: the underlying plus a long put.`]],
        ['tbl', {
          head: [[`到期時`, `At expiry`], [`S<sub>T</sub> 低於 X`, `S<sub>T</sub> below X`], [`S<sub>T</sub> 不低於 X`, `S<sub>T</sub> at or above X`]],
          rows: [
            [[`信託認購：認購 + 債券`, `Fiduciary call: call + bond`], '0 + X = X', '(S<sub>T</sub> − X) + X = S<sub>T</sub>'],
            [[`保護性認沽：標的 + 認沽`, `Protective put: underlying + put`], 'S<sub>T</sub> + (X − S<sub>T</sub>) = X', 'S<sub>T</sub> + 0 = S<sub>T</sub>']
          ]
        }],
        ['p', `兩個組合在任何情況下到期收益都相同，都是 max(S<sub>T</sub>, X)，所以按一價定律，今天的價格必須相同：`,
              `The two portfolios pay the same in every case at expiry, max(S<sub>T</sub>, X), so by the law of one price they must cost the same today:`],
        ['f', [`c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup> = S<sub>0</sub> + p<sub>0</sub>`, `c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup> = S<sub>0</sub> + p<sub>0</sub>`], `認沽認購平價`, `Put–call parity`],
        ['p', `把等式移項，就可以用其餘三項「合成」任何一項：`,
              `Rearranging lets any one item be built synthetically from the other three:`],
        ['ul', [`合成認購：c<sub>0</sub> = S<sub>0</sub> + p<sub>0</sub> − PV(X)，即買入標的和認沽期權，再借入 PV(X)。`,
                `合成認沽：p<sub>0</sub> = c<sub>0</sub> + PV(X) − S<sub>0</sub>，即買入認購期權、借出 PV(X)，再沽空標的。`,
                `合成標的：S<sub>0</sub> = c<sub>0</sub> − p<sub>0</sub> + PV(X)。`,
                `合成無風險債券：PV(X) = S<sub>0</sub> + p<sub>0</sub> − c<sub>0</sub>。`],
               [`Synthetic call: c<sub>0</sub> = S<sub>0</sub> + p<sub>0</sub> − PV(X): buy the underlying and the put, and borrow PV(X).`,
                `Synthetic put: p<sub>0</sub> = c<sub>0</sub> + PV(X) − S<sub>0</sub>: buy the call, lend PV(X) and short the underlying.`,
                `Synthetic underlying: S<sub>0</sub> = c<sub>0</sub> − p<sub>0</sub> + PV(X).`,
                `Synthetic risk-free bond: PV(X) = S<sub>0</sub> + p<sub>0</sub> − c<sub>0</sub>.`]],
        ['ex', `例子：以平價發現套利`, `Example: spotting arbitrage with parity`,
              `股價 52，行使價 50，無風險利率 5%，半年到期。認購期權報價 6.20，認沽期權報價 3.40。PV(X) = 48.795。信託認購 = 6.20 + 48.795 = 54.995；保護性認沽 = 52 + 3.40 = 55.400，貴了 0.405。套利：沽出較貴的保護性認沽（沽空股票、沽出認沽期權），買入較便宜的信託認購（買入認購期權、借出 48.795），今天淨收 0.405。到期時兩邊的收益互相抵銷，利潤已經鎖定。按平價，認沽期權的合理價格應是 2.995。`,
              `The share is at 52, the exercise price 50, the risk-free rate 5% and six months remain. The call is quoted at 6.20 and the put at 3.40. PV(X) = 48.795. Fiduciary call = 6.20 + 48.795 = 54.995; protective put = 52 + 3.40 = 55.400, which is 0.405 too dear. The arbitrage: sell the dear protective put (short the share and write the put) and buy the cheap fiduciary call (buy the call and lend 48.795), collecting 0.405 today. At expiry the two sides' payoffs cancel, so the profit is locked in. Parity says the put should cost 2.995.`],
        ['w', 'pcp', {}],
        ['key', `信託認購（認購 + 支付 X 的債券）和保護性認沽（標的 + 認沽）到期收益相同，所以 c<sub>0</sub> + PV(X) = S<sub>0</sub> + p<sub>0</sub>。移項可以合成認購、認沽、標的或無風險債券；報價違反平價時，買入較便宜的一邊、沽出較貴的一邊就可以套利。`,
                `A fiduciary call (call + bond paying X) and a protective put (underlying + put) pay the same at expiry, so c<sub>0</sub> + PV(X) = S<sub>0</sub> + p<sub>0</sub>. Rearranging builds a synthetic call, put, underlying or risk-free bond; when quotes break parity, buying the cheap side and selling the dear side is an arbitrage.`]
      ]
    },
    {
      id: 'l2',
      title: [`認沽認購遠期平價和公司證券的期權觀點`, `Put–call forward parity and an options view of the firm`],
      blocks: [
        ['p', `持有標的資產，可以用「買入遠期 + 一隻到期支付 F<sub>0</sub>(T) 的無風險債券」複製：到期時以 F<sub>0</sub>(T) 買入標的，所需的錢剛好由債券提供。以這個組合代替平價公式中的標的，就得出認沽認購遠期平價：`,
              `Holding the underlying can be replicated by a long forward plus a risk-free bond paying F<sub>0</sub>(T) at expiry: at expiry the underlying is bought at F<sub>0</sub>(T), using exactly the money the bond provides. Substituting this for the underlying in the parity equation gives put–call forward parity:`],
        ['f', [`F<sub>0</sub>(T) ÷ (1 + r)<sup>T</sup> + p<sub>0</sub> = c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup>；即 c<sub>0</sub> − p<sub>0</sub> = [F<sub>0</sub>(T) − X] ÷ (1 + r)<sup>T</sup>`, `F<sub>0</sub>(T) ÷ (1 + r)<sup>T</sup> + p<sub>0</sub> = c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup>; that is, c<sub>0</sub> − p<sub>0</sub> = [F<sub>0</sub>(T) − X] ÷ (1 + r)<sup>T</sup>`], `認沽認購遠期平價`, `Put–call forward parity`],
        ['p', `由此可見，行使價等於遠期價格時，歐式認購和認沽期權的價格相同。以上例計算：遠期價格 = 52 × 1.05<sup>0.5</sup> = 53.28，c<sub>0</sub> − p<sub>0</sub> = (53.28 − 50) ÷ 1.05<sup>0.5</sup> = 3.20，與用現貨計算的 52 − 48.80 相同。`,
              `It follows that when the exercise price equals the forward price, European calls and puts cost the same. In the example above, the forward price = 52 × 1.05<sup>0.5</sup> = 53.28, so c<sub>0</sub> − p<sub>0</sub> = (53.28 − 50) ÷ 1.05<sup>0.5</sup> = 3.20, matching 52 − 48.80 computed from the spot price.`],
        ['h3', `公司股本和債務的期權觀點`, `An options view of equity and debt`],
        ['p', `假設一家公司的資產價值為 V，只有一筆面值 D、T 年後到期的零息債務。到期時，如果資產價值高於 D，股東還債後得到 V<sub>T</sub> − D；如果低於 D，股東可以放棄公司，債權人只能取得資產。所以：`,
              `Suppose a company's assets are worth V and its only debt is a zero-coupon loan with face value D due in T years. At maturity, if the assets are worth more than D, shareholders repay the debt and keep V<sub>T</sub> − D; if less, shareholders can walk away and creditors get only the assets. So:`],
        ['ul', [`<b>股本</b>相當於以公司資產為標的、行使價為 D 的認購期權：max(0, V<sub>T</sub> − D)。`,
                `<b>債務</b>相當於一隻支付 D 的無風險債券，減去一份賣給股東的認沽期權：D − max(0, D − V<sub>T</sub>)。`],
               [`<b>Equity</b> is a call on the company's assets with exercise price D: max(0, V<sub>T</sub> − D).`,
                `<b>Debt</b> is a risk-free bond paying D, less a put sold to the shareholders: D − max(0, D − V<sub>T</sub>).`]],
        ['p', `按認沽認購平價，V<sub>0</sub> + p<sub>0</sub> = c<sub>0</sub> + PV(D)，即 V<sub>0</sub> = 股本 + [PV(D) − p<sub>0</sub>]：公司資產等於股本加債務。債權人沽出了認沽期權，所以債務的價值低於無風險債券，差額就是信用息差的來源。資產的波動率越高，認沽期權越值錢：股本升值、債務貶值。這解釋了股東為何可能有誘因承擔更多風險，以及債權人為何要求限制性條款。`,
              `By put–call parity, V<sub>0</sub> + p<sub>0</sub> = c<sub>0</sub> + PV(D), so V<sub>0</sub> = equity + [PV(D) − p<sub>0</sub>]: the company's assets equal equity plus debt. Creditors have sold a put, so debt is worth less than a risk-free bond, and the gap is the source of the credit spread. The more volatile the assets, the more the put is worth: equity gains and debt loses. This explains why shareholders may be tempted to take more risk and why creditors demand restrictive covenants.`],
        ['ex', `例子：以期權觀點為債務定價`, `Example: pricing debt with the options view`,
              `公司資產值 120，一年後要償還 100，無風險利率 5%，PV(D) = 95.24。假設這份「違約認沽期權」值 4.00，債務價值 = 95.24 − 4.00 = 91.24，股本價值 = 120 − 91.24 = 28.76。債務的孳息率 = 100 ÷ 91.24 − 1 = 9.6%，比無風險利率高約 4.6 個百分點，這就是債權人為沽出認沽期權而得到的補償。`,
              `A company's assets are worth 120 and it must repay 100 in a year; the risk-free rate is 5%, so PV(D) = 95.24. If the "default put" is worth 4.00, the debt is worth 95.24 − 4.00 = 91.24 and the equity 120 − 91.24 = 28.76. The debt yields 100 ÷ 91.24 − 1 = 9.6%, about 4.6 percentage points over the risk-free rate: the creditors' compensation for having sold the put.`],
        ['key', `以遠期代替標的，得出認沽認購遠期平價：c<sub>0</sub> − p<sub>0</sub> = [F<sub>0</sub>(T) − X] ÷ (1 + r)<sup>T</sup>，行使價等於遠期價格時認購和認沽同價。股本相當於以公司資產為標的的認購期權，債務相當於無風險債券減認沽期權；資產波動率上升會令股本升值、債務貶值。`,
                `Replacing the underlying with a forward gives put–call forward parity: c<sub>0</sub> − p<sub>0</sub> = [F<sub>0</sub>(T) − X] ÷ (1 + r)<sup>T</sup>, so calls and puts cost the same when X equals the forward price. Equity is a call on the company's assets and debt is a risk-free bond less a put; higher asset volatility raises equity and lowers debt.`]
      ]
    }
  ],
  quiz: [
    [`信託認購由甚麼組成？`, `What does a fiduciary call consist of?`,
      [[`認購期權加無風險債券`, `A call plus a risk-free bond`], [`標的加認沽期權`, `The underlying plus a put`], [`標的加認購期權`, `The underlying plus a call`]], 0,
      `債券到期支付行使價 X。`, `The bond pays the exercise price X at expiry.`],
    [`保護性認沽由甚麼組成？`, `What does a protective put consist of?`,
      [[`認購期權加無風險債券`, `A call plus a risk-free bond`], [`標的加認沽期權`, `The underlying plus a put`], [`沽空標的加認購期權`, `A short underlying plus a call`]], 1,
      `認沽期權為持有的標的提供下跌保障。`, `The put protects the underlying against falls.`],
    [`股價 40，行使價 40，無風險利率 4%，一年到期，歐式認購期權 4.00。按平價，歐式認沽期權約值多少？`, `The share is at 40, the exercise price 40, the risk-free rate 4% and one year remains; a European call costs 4.00. By parity, what is the European put worth, approximately?`,
      [[`4.00`, `4.00`], [`5.54`, `5.54`], [`2.46`, `2.46`]], 2,
      `p = 4.00 + 40 ÷ 1.04 − 40 = 2.46。`, `p = 4.00 + 40 ÷ 1.04 − 40 = 2.46.`],
    [`以認沽認購平價合成一份認購期權，應怎樣做？`, `How do you build a synthetic call using put–call parity?`,
      [[`買入標的和認沽，借入 PV(X)`, `Buy share and put, borrow PV(X)`], [`沽空標的，同時買入認沽期權`, `Short the share and buy the put`], [`買入標的，同時沽出認沽期權`, `Buy the share and sell the put`]], 0,
      `c<sub>0</sub> = S<sub>0</sub> + p<sub>0</sub> − PV(X)。`, `c<sub>0</sub> = S<sub>0</sub> + p<sub>0</sub> − PV(X).`],
    [`信託認購值 54.995，保護性認沽值 55.400。應怎樣套利？`, `A fiduciary call is worth 54.995 and a protective put 55.400. How do you arbitrage?`,
      [[`買入保護性認沽、沽出信託認購`, `Buy the protective put, sell the fiduciary call`], [`買入信託認購、沽出保護性認沽`, `Buy the fiduciary call, sell the protective put`], [`兩邊相同，沒有套利機會`, `They match, so there is no arbitrage`]], 1,
      `買入便宜的一邊、沽出昂貴的一邊，今天賺 0.405。`, `Buy the cheap side and sell the dear side, collecting 0.405 today.`],
    [`歐式期權的行使價等於遠期價格時，認購和認沽的價格怎樣比較？`, `When a European option's exercise price equals the forward price, how do call and put prices compare?`,
      [[`認購較高`, `The call is dearer`], [`認沽較高`, `The put is dearer`], [`兩者相等`, `They are equal`]], 2,
      `c<sub>0</sub> − p<sub>0</sub> = (F<sub>0</sub> − X) ÷ (1 + r)<sup>T</sup> = 0。`, `c<sub>0</sub> − p<sub>0</sub> = (F<sub>0</sub> − X) ÷ (1 + r)<sup>T</sup> = 0.`],
    [`從期權角度看，股東持有的相當於甚麼？`, `In the options view, what do shareholders hold?`,
      [[`以公司資產為標的的認購期權`, `A call on the company's assets`], [`以公司資產為標的的認沽期權`, `A put on the company's assets`], [`一隻無風險債券`, `A risk-free bond`]], 0,
      `行使價是債務的面值。`, `The exercise price is the debt's face value.`],
    [`公司資產的波動率上升，對債權人持有的債務價值有甚麼影響？`, `How does higher asset volatility affect the value of the company's debt?`,
      [[`上升`, `It rises`], [`沒有影響`, `No effect`], [`下跌`, `It falls`]], 2,
      `債權人沽出的認沽期權變得更值錢。`, `The put the creditors sold becomes more valuable.`]
  ],
  terms: [
    [`認沽認購平價`, `Put–call parity`, `c<sub>0</sub> + PV(X) = S<sub>0</sub> + p<sub>0</sub>，連結歐式認購、認沽、標的和債券的關係。`, `c<sub>0</sub> + PV(X) = S<sub>0</sub> + p<sub>0</sub>, linking European calls, puts, the underlying and a bond.`],
    [`信託認購`, `Fiduciary call`, `認購期權加上到期支付行使價的無風險債券。`, `A call plus a risk-free bond paying the exercise price.`],
    [`保護性認沽`, `Protective put`, `持有標的加上買入認沽期權。`, `The underlying plus a long put.`],
    [`合成認購`, `Synthetic call`, `以標的、認沽期權和借款複製的認購期權。`, `A call replicated with the underlying, a put and borrowing.`],
    [`合成認沽`, `Synthetic put`, `以認購期權、借出資金和沽空標的複製的認沽期權。`, `A put replicated with a call, lending and a short underlying.`],
    [`認沽認購遠期平價`, `Put–call forward parity`, `以遠期代替標的的認沽認購平價。`, `Put–call parity with a forward in place of the underlying.`]
  ]
});
