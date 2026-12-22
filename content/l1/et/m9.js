/* CFA Level I · Ethical and Professional Standards · LM9 — Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate (original content) */
IF.addModule({
  id: 'et9',
  intro: [
    `準則七規範會員和考生作為 CFA Institute 一份子的責任，有兩個分項：參與 CFA Institute 計劃時的操守，以及提及 CFA Institute、CFA 資格和 CFA 課程的方式。本單元以本網站自己的文字概述兩個分項的要求，包括考試的保密規定、可以表達的意見，以及怎樣正確地提及資格和考生身份。`,
    `Standard VII covers members' and candidates' responsibilities as part of CFA Institute and has two parts: conduct as participants in CFA Institute programs, and how to refer to CFA Institute, the CFA designation and the CFA Program. This module outlines, in this site's own words, what the two parts require, including exam confidentiality, what opinions may be expressed, and how to refer correctly to the designation and to candidacy.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`準則七 (A)：參與 CFA Institute 計劃時的操守`, `Standard VII(A): Conduct as Participants in CFA Institute Programs`],
      blocks: [
        ['p', `<b>要求概述</b>：會員和考生不可以作出任何損害 CFA Institute 或 CFA 資格的聲譽或誠信，或損害 CFA Institute 各項計劃的誠信、有效性或保安的行為。`,
              `<b>In outline</b>: members and candidates must not engage in any conduct that compromises the reputation or integrity of CFA Institute or the CFA designation, or the integrity, validity or security of CFA Institute programs.`],
        ['ul', [`<b>考試作弊</b>：包括在考試中作弊、協助他人作弊，以及違反考試規則，例如攜帶不准使用的物品或在宣佈停筆後繼續作答。`,
                `<b>洩露保密的考試資料</b>：不可以透露考試的具體題目、考了哪些課題或公式、某課題的題目數量等，無論是考試前後、親身還是在網上。討論課程大綱上公開列出的廣泛課題則沒有問題。`,
                `<b>如實提供資料</b>：在報名表格和每年的專業操守聲明中，不可以提供虛假或誤導的資料。`,
                `<b>義工</b>：協助出題、評分或其他計劃工作的義工，同樣要為接觸到的資料保密。`,
                `<b>可以表達意見</b>：會員和考生可以公開批評或不同意 CFA Institute 的政策、立場、考試費用或課程內容，這並不違反準則。`],
               [`<b>Cheating</b>: includes cheating on an exam, helping others cheat and breaking exam rules, such as bringing prohibited items or continuing to write after time is called.`,
                `<b>Revealing confidential exam information</b>: members and candidates must not disclose specific questions, which topics or formulas were tested, or how many questions covered a topic, whether before or after the exam, in person or online. Discussing the broad topics publicly listed in the curriculum is fine.`,
                `<b>Truthful information</b>: no false or misleading information on applications or on the annual Professional Conduct Statement.`,
                `<b>Volunteers</b>: those who help write questions, grade or otherwise work on the programs must also keep what they see confidential.`,
                `<b>Opinions are allowed</b>: members and candidates may publicly criticise or disagree with CFA Institute's policies, positions, exam fees or curriculum without breaching the Standard.`]],
        ['w', 'sort', {
          title: [`以下行為是否違反準則七 (A)？`, `Does each action breach Standard VII(A)?`],
          cats: [[`違反`, `Breach`], [`不違反`, `No breach`]],
          items: [
            { t: [`考試後在網上論壇說「今年的衍生工具估值題特別多」`, `Posting after the exam that "there were lots of derivative valuation questions this year"`], c: 0, x: [`透露某課題的題目多寡，屬保密的考試資料。`, `How heavily a topic was tested is confidential exam information.`] },
            { t: [`在社交媒體批評 CFA 考試費用太高`, `Criticising CFA exam fees as too high on social media`], c: 1, x: [`表達對政策或收費的意見並不違反準則。`, `Expressing opinions on policies or fees does not breach the Standard.`] },
            { t: [`監考員宣佈停筆後，繼續填寫答題卡上的最後兩題`, `Filling in the last two answers after the proctor calls time`], c: 0, x: [`違反考試規則，損害考試的誠信。`, `Breaking exam rules compromises the exam's integrity.`] },
            { t: [`向朋友介紹課程大綱公開列出的十個科目`, `Telling a friend about the ten topics listed in the public curriculum`], c: 1, x: [`課程大綱是公開資料，可以討論。`, `The curriculum outline is public and can be discussed.`] },
            { t: [`在專業操守聲明中隱瞞正在進行的監管調查`, `Hiding an ongoing regulatory investigation on the Professional Conduct Statement`], c: 0, x: [`在專業操守聲明中提供誤導的資料，違反準則七 (A)。`, `Giving misleading information on the Professional Conduct Statement breaches Standard VII(A).`] }
          ]
        }],
        ['key', `準則七 (A)：不可以損害 CFA Institute、CFA 資格或其計劃的聲譽、誠信和保安。包括不可作弊或違反考試規則、不可洩露具體題目和考了哪些課題、報名表和專業操守聲明要如實填寫；但可以公開批評 CFA Institute 的政策和收費。`,
                `Standard VII(A): do nothing that compromises the reputation, integrity or security of CFA Institute, the designation or its programs. That means no cheating or breaking exam rules, no revealing specific questions or which topics were tested, and truthful applications and Professional Conduct Statements; publicly criticising CFA Institute's policies and fees is allowed.`]
      ]
    },
    {
      id: 'l2',
      title: [`準則七 (B)：提及 CFA Institute、CFA 資格和 CFA 課程`, `Standard VII(B): Reference to CFA Institute, the designation and the program`],
      blocks: [
        ['p', `<b>要求概述</b>：會員和考生在提及 CFA Institute、會籍、CFA 資格或 CFA 課程考生身份時，不可以失實陳述或誇大成為會員、持有 CFA 資格或作為考生的意義和含意。`,
              `<b>In outline</b>: when referring to CFA Institute, membership, the CFA designation or candidacy in the CFA Program, members and candidates must not misrepresent or exaggerate the meaning or implications of membership, holding the designation or being a candidate.`],
        ['ul', [`<b>良好聲譽的會員</b>：會員要每年繳交會費並簽署專業操守聲明。沒有做到的，在恢復會籍前不可以自稱會員，亦不可以使用 CFA 資格。`,
                `<b>資格的正確用法</b>：只有已取得資格、而且會籍良好的人才可以使用 CFA 資格。「CFA」應作為形容詞或放在姓名之後，例如「陳大文，CFA」或「陳大文是 CFA 持證人」，不可以當作名詞，例如「陳大文是一位 CFA」。`,
                `<b>不可以暗示表現較佳</b>：可以如實描述課程的要求，例如要通過三級考試並具備相關工作經驗，但不可以聲稱或暗示持證人的投資表現一定較好。`,
                `<b>考生身份</b>：沒有「部分資格」，不可以寫成「CFA 第一級」或「CFA（預計 2027 年取得）」。已報考下一次考試的人可以說自己是「CFA 課程第二級考生」；已通過的級別可以如實說明，例如「已通過 CFA 課程第一級考試」。`],
               [`<b>Members in good standing</b>: members must pay annual dues and sign the Professional Conduct Statement each year. Those who do not may neither call themselves members nor use the designation until reinstated.`,
                `<b>Using the designation correctly</b>: only those who have earned it and are members in good standing may use it. "CFA" should be used as an adjective or after a name, as in "Jane Chan, CFA" or "Jane Chan is a CFA charterholder", never as a noun, as in "Jane Chan is a CFA".`,
                `<b>No implied superior performance</b>: members may describe the program's requirements accurately, such as passing three levels of exams and having relevant work experience, but must not claim or imply that charterholders achieve better investment results.`,
                `<b>Candidacy</b>: there is no "partial designation", so "CFA Level I" or "CFA (expected 2027)" are not allowed. Someone registered for the next exam may say they are a "Level II candidate in the CFA Program", and levels passed may be stated accurately, as in "passed Level I of the CFA Program".`]],
        ['w', 'sort', {
          title: [`以下寫法是否正確？`, `Is each wording correct?`],
          cats: [[`正確`, `Correct`], [`不正確`, `Incorrect`]],
          items: [
            { t: [`陳大文，CFA`, `Jane Chan, CFA`], c: 0, x: [`在姓名後使用資格是正確用法（前提是會籍良好）。`, `The designation after a name is correct (for a member in good standing).`] },
            { t: [`陳大文是一位 CFA`, `Jane Chan is a CFA`], c: 1, x: [`「CFA」不可以當作名詞；應寫「CFA 持證人」。`, `"CFA" must not be a noun; say "CFA charterholder".`] },
            { t: [`陳大文，CFA 第二級`, `Jane Chan, CFA Level II`], c: 1, x: [`沒有部分資格，這樣寫會誤導。`, `There is no partial designation, so this misleads.`] },
            { t: [`陳大文已通過 CFA 課程第一級考試`, `Jane Chan passed Level I of the CFA Program`], c: 0, x: [`如實說明已通過的級別，可以接受。`, `Accurately stating a level passed is acceptable.`] },
            { t: [`CFA 持證人的投資回報比其他人高`, `CFA charterholders earn higher investment returns than others`], c: 1, x: [`不可以聲稱或暗示持證人的表現較佳。`, `Claiming or implying superior performance is not allowed.`] },
            { t: [`持證人須通過三級考試並具備相關工作經驗`, `Charterholders must pass three levels of exams and have relevant work experience`], c: 0, x: [`如實描述課程要求，可以接受。`, `An accurate description of the requirements is acceptable.`] }
          ]
        }],
        ['key', `準則七 (B)：不可以失實陳述或誇大會籍、資格和考生身份的意義。會員要每年繳費和簽署專業操守聲明；「CFA」只可作形容詞或放在姓名後；不可以暗示表現較佳；沒有部分資格，考生要已報考下一次考試才可以自稱考生，已通過的級別可以如實說明。`,
                `Standard VII(B): do not misrepresent or exaggerate what membership, the designation or candidacy means. Members must pay dues and sign the Professional Conduct Statement each year; "CFA" is used only as an adjective or after a name; superior performance must not be implied; there is no partial designation, candidates must be registered for the next exam to call themselves candidates, and levels passed may be stated accurately.`]
      ]
    }
  ],
  quiz: [
    [`考生在考試後的網上討論區寫道：「今年考了很多題目關於存續期的計算。」這是否違反準則？`, `After the exam a candidate posts online: "lots of questions this year were on duration calculations." Is this a breach?`,
      [[`違反，因為透露了考了哪些課題`, `Yes, VII(A): it reveals which topics were tested`], [`不違反，因為考試已經結束`, `No, because the exam is over`], [`不違反，因為沒有透露具體題目`, `No, because no specific question was revealed`]], 0,
      `透露考了哪些課題或題目數量，即使在考試後，亦屬洩露保密的考試資料。`, `Revealing which topics were tested or how heavily, even after the exam, discloses confidential exam information.`],
    [`一位會員在報章撰文，批評 CFA Institute 的考試費用過高。這是否違反準則七 (A)？`, `A member writes a newspaper article criticising CFA Institute's exam fees as too high. Does this breach Standard VII(A)?`,
      [[`不違反，會員可以表達對政策和收費的意見`, `No: members may express opinions on policies and fees`], [`違反，因為損害了 CFA Institute 的聲譽`, `Yes: it harms CFA Institute's reputation`], [`違反，除非事先取得 CFA Institute 批准`, `Yes, unless CFA Institute approved it first`]], 0,
      `批評或不同意 CFA Institute 的政策並不違反準則。`, `Criticising or disagreeing with CFA Institute's policies is not a breach.`],
    [`以下哪項違反準則七 (A)？`, `Which of these breaches Standard VII(A)?`,
      [[`監考員宣佈停筆後繼續作答`, `Writing after the proctor calls time`], [`公開表示不同意課程的改動`, `Publicly disagreeing with a curriculum change`], [`討論課程大綱公開列出的科目`, `Discussing topics in the public curriculum`]], 0,
      `違反考試規則會損害考試的誠信；另外兩項都可以接受。`, `Breaking exam rules compromises the exam's integrity; the other two are acceptable.`],
    [`以下哪項正確使用 CFA 資格？`, `Which uses the CFA designation correctly?`,
      [[`陳大文是 CFA 持證人`, `Jane Chan is a CFA charterholder`], [`陳大文是一位 CFA`, `Jane Chan is a CFA`], [`陳大文，CFA 第三級`, `Jane Chan, CFA Level III`]], 0,
      `「CFA」只可以作形容詞或放在姓名後；不可以當作名詞，亦沒有部分資格。`, `"CFA" is used only as an adjective or after a name; it is never a noun, and there is no partial designation.`],
    [`一位考生已通過第二級考試。以下哪項描述是可以接受的？`, `A candidate has passed Level II. Which description is acceptable?`,
      [[`已通過 CFA 課程第二級考試`, `Passed Level II of the CFA Program`], [`CFA 第二級資格持有人`, `Holder of the CFA Level II designation`], [`CFA（預計明年取得）`, `CFA (expected next year)`]], 0,
      `可以如實說明已通過的級別，但不可以暗示擁有部分資格或必定取得資格。`, `Levels passed may be stated accurately, but no partial designation or certain completion may be implied.`],
    [`一位持證人兩年沒有繳交會費，亦沒有簽署專業操守聲明。他可以怎樣使用 CFA 資格？`, `A charterholder has not paid dues or signed the Professional Conduct Statement for two years. How may he use the designation?`,
      [[`在恢復會籍前不可以使用`, `Not at all until he is reinstated`], [`可以照常使用，因為資格是終身的`, `As usual, since the designation is for life`], [`只可以在名片上使用，不可以在報告中使用`, `On business cards only, not in reports`]], 0,
      `只有會籍良好的會員才可以使用資格；要繳交會費並簽署專業操守聲明。`, `Only members in good standing may use it; that requires paying dues and signing the statement.`],
    [`以下哪句宣傳字句違反準則七 (B)？`, `Which marketing line breaches Standard VII(B)?`,
      [[`「我們的 CFA 持證人保證為你帶來更高回報」`, `"Our CFA charterholders guarantee you higher returns"`], [`「我們的經理均已通過三級 CFA 考試」`, `"All our managers have passed all three CFA exams"`], [`「CFA 課程要求考生具備相關工作經驗」`, `"The CFA Program requires relevant work experience"`]], 0,
      `可以如實描述課程要求，但不可以聲稱或暗示持證人的表現較佳。`, `Program requirements may be described accurately, but superior performance must not be claimed or implied.`],
    [`某人兩年前通過第一級考試，之後沒有報考任何考試。他可以怎樣描述自己？`, `Someone passed Level I two years ago and has not registered for any exam since. How may he describe himself?`,
      [[`曾通過 CFA 課程第一級考試`, `Passed Level I of the CFA Program`], [`CFA 課程第二級考生`, `Level II candidate in the CFA Program`], [`CFA 第一級`, `CFA Level I`]], 0,
      `只有已報考下一次考試的人才可以自稱考生；「CFA 第一級」屬不存在的部分資格。`, `Only someone registered for the next exam may claim candidacy; "CFA Level I" is a partial designation that does not exist.`]
  ],
  terms: [
    [`保密的考試資料`, `Confidential exam information`, `考試的具體題目、考了哪些課題或公式和題目數量等，不可以透露。`, `Specific questions, which topics or formulas were tested and how many questions covered them; none of it may be disclosed.`],
    [`良好聲譽的會員`, `Member in good standing`, `每年繳交會費並簽署專業操守聲明的會員；只有他們可以使用 CFA 資格。`, `A member who pays annual dues and signs the Professional Conduct Statement each year; only such members may use the designation.`],
    [`CFA 資格`, `CFA designation`, `CFA Institute 授予的專業資格標記，只可作形容詞或放在姓名之後。`, `CFA Institute's professional certification mark, used only as an adjective or after a name.`],
    [`部分資格`, `Partial designation`, `例如「CFA 第一級」這類並不存在的寫法，不可以使用。`, `Wordings such as "CFA Level I", which do not exist and must not be used.`],
    [`CFA 課程考生`, `Candidate in the CFA Program`, `已報考下一次 CFA 考試，或正等待考試結果的人。`, `Someone registered for the next CFA exam, or awaiting results.`]
  ]
});
