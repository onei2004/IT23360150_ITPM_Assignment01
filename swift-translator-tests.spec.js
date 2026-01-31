const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    // Simple Sentences
    {
      tcId: 'Pos_Fun_001',
      name: 'Convert a mixed language social inquiry',
      input: 'Adha poddak vehicle eka late wage nedha, shop ekata yanna bari veyi wage',
      expected: 'අද පොඩ්ඩක් vehicle එක late wage නේද, shop එකට යන්න bari වෙයි wage',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_002',
      name: 'Mixed technical request',
      input: 'Zoom meeting ekata join venna baeri nisaa WiFi issue ekak thiyenavaa, ehema nisa link eka WhatsApp karanna puLuvandha?',
      expected: 'Zoom meeting එකට join වෙන්න බැරි නිසා WiFi issue එකක් තියෙනවා, එහෙම නිසා link එක WhatsApp කරන්න පුළුවන්ද?',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_003',
      name: 'Convert a complex sentence with mixed language',
      input: 'adha vahinavaa kiyala weather app ekee notification ekak aava nisaa, mathak karalaa umbrella eka aragena aavaa',
      expected: 'අද වහිනවා කියල weather app එකේ notification එකක් ආව නිසා, මතක් කරලා umbrella එක අරගෙන ආවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Compound Sentences
    {
      tcId: 'Pos_Fun_004',
      name: 'Detailed travel plan with location and time',
      input: 'api heta 7.30 AM Colombo yanna hadhannee, passe 12.00 noon Kandy valata reach venna plan karala thiyenavaa.',
      expected: 'අපි හෙට 7.30 AM කොළඹ යන්න හදන්නේ, පස්සේ 12.00 noon කැන්ඩි වලට reach වෙන්න plan කරලා තියෙනවා.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_005',
      name: 'Daily routine and study group invitation',
      input: 'mama dhaen vaeda karala raeeta poddak paadama karanavaa, oyaa puLuvannam heta study group ekata join venna enavadha?',
      expected: 'මම දැන් වැඩ කරලා රෑට පොඩ්ඩක් පාඩම් කරනවා, ඔයා පුළුවන්නම් හෙට study group එකට join වෙන්න එනවද?',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    
    // Complex Sentences
    {
      tcId: 'Pos_Fun_006',
      name: 'Office attendance and document verification',
      input: 'nimaali office enna late vennee paare thiyena traffic nisaa kiyalaa message ekak evvaa. mama eyaa enakan kiyavannna oona documents tika print karala laeesthi kalaa.',
      expected: 'නිමාලි office එන්න late වෙන්නේ පාරෙ තියෙන traffic නිසා කියලා message එකක් එව්වා. මම එයා එනකන් කියවන්න්න ඕන documents ටික print කරල ලෑස්ති කලා.',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },
    
    // Questions
    {
      tcId: 'Pos_Fun_007',
      name: 'Request for contact',
      input: 'magee lipinaya eyaata WhatsApp karanna.',
      expected: 'මගේ ලිපිනය එයාට WhatsApp කරන්න.',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_008',
      name: 'Family dinner coordination and food preference',
      input: 'ammee, adha raeeta monavadha uyannee? mama hithan hitiye kaden kaeema tikak aragena enna.',
      expected: 'අම්මේ, අද රෑට මොනවද උයන්නේ? මම හිතන් හිටියෙ කඩෙන් කෑම ටිකක් අරගෙන එන්න.',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_009',
      name: 'Friends birthday surprise planning',
      input: 'nimalge birthday eka heta nisaa api eyata podi surprise ekak dhenna oona kiyala hithunaa . oyaata puluvandha heta havasa 6.00 PM vedhdhi apee gedhara enna? ',
      expected: 'නිමල්ගෙ birthday එක හෙට නිසා අපි එයට පොඩි surprise එකක් දෙන්න ඕන කියල හිතුනා . ඔයාට පුලුවන්ද හෙට හවස 6.00 PM වෙද්දි අපේ ගෙදර එන්න? ',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    
    // Commands
    {
      tcId: 'Pos_Fun_010',
      name: 'Weekend cricket match and outing',
      input: 'machan, me sathi anthaye api ground ekata gihilla cricket match ekak gahamu kiyala hithan innee . oyaage yaluvoo dhennath ekkan enna puluvandha? ',
      expected: 'මචන්, මෙ සති අන්තයෙ අපි ground එකට ගිහිල්ල cricket match එකක් ගහමු කියල හිතන් ඉන්නේ . ඔයාගෙ යලුවෝ දෙන්නත් එක්කන් එන්න පුලුවන්ද? ',
      category: 'Daily language usage',
      grammar: 'Imperative (command)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_011',
      name: 'health and medicine checkup',
      input: 'thaaththe, ammagee beheth tika ivara velaa kiyalaa ammaa kivaa . heta udhenma doctor balanna gihilla checkup ekak karanna. ',
      expected: 'තාත්තෙ, අම්මගේ බෙහෙත් ටික ඉවර වෙලා කියලා අම්මා කිවා . හෙට උදෙන්ම doctor බලන්න ගිහිල්ල checkup එකක් කරන්න. ',
      category: 'Greeting / request / response',
      grammar: 'Imperative (command)',
      length: 'M'
    },
    
    // Greetings and Responses
    {
      tcId: 'Pos_Fun_012',
      name: 'Grocery shopping and financial summary',
      input: 'mama adha market ekata gihin paan kg 2k saha kiri packet dekak gaththa, ekaata Rs. 1500 witharai giyee.',
      expected: 'මම අද market එකට ගිහින් පාන් kg 2ක් සහ කිරි packet දෙකක් ගත්තා, ඒකට Rs. 1500 විතරයි ගියේ.',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_013',
      name: 'System feedback and performance inquiry',
      input: 'me aluth translator eka harima supiri, eeka hariyata vaeda karanavaa kiyalaa mata hithennee. mama Singlish valin type karadhdhi Real - time output eka pennanavaa.',
      expected: 'මෙ අලුත් translator එක හරිම සුපිරි, ඒක හරියට වැඩ කරනවා කියලා මට හිතෙන්නේ. මම සින්ග්ලිශ් වලින් type කරද්දි Real - time output එක පෙන්නනවා.',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    // Tense Variations
    {
      tcId: 'Pos_Fun_014',
      name: 'Formal apology and mechanical issue report',
      input: 'samaavenna, adha machine eka hariyata vaeda karannee naehae nisaa production eka poddak late vuna kiyala danvanna oonee.',
      expected: 'සමාවෙන්න, අද machine එක හරිට වැඩ කරන්නෙ නැහැ නිසා production එක පොඩ්ඩක් late වුණා කියලා දන්වන්න ඕනේ.',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_015',
      name: 'Birthday celebration and social invitation',
      input: 'adha mage birthday ekata raeeta podi celebration ekak thiyanavaa, oyaalata puLuvannam enna kiyala invite karanavaa.',
      expected: 'අද mage birthday එකට රෑට පොඩි celebration එකක් තියනවා, ඔයාලට පුළුවන්නම් එන්න කියල invite කරනවා.',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'M'
    },
    
    // Negations
    {
      tcId: 'Pos_Fun_016',
      name: 'Hardware upgrade and international pricing',
      input: 'magee computer ekee Visual Studio vaeda karanne godak slow. mama hithannee RAM eeka upgrade karanna kalee hari.',
      expected: 'මගේ computer එකේ Visual Studio වැඩ කරන්නේ ගොඩක් slow. මම හිතන්නේ RAM ඒක upgrade කරන්න කලේ හරි.',
      category: 'Daily language usage',
      grammar: 'Upgration',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_017',
      name: 'Project deadline and software testing feedback',
      input: 'ITPM assignment documentation tika heta raee  7.00 PM vedhdhi ivara karanna oona. mama okkoma testing tika automation scripts valin check kalaa.',
      expected: 'ITPM assignment documentation ටික හෙට රෑ  7.00 PM වෙද්දි ඉවර කරන්න ඕන. මම ඔක්කොම testing ටික automation scripts වලින් check කලා.',
      category: 'Daily language usage',
      grammar: '',
      length: 'M'
    },
    
    // Plural and Pronouns
    {
      tcId: 'Pos_Fun_018',
      name: 'Emphasized repeated words',
      input: 'hari hari, mama eeka tika tika karanna gannam',
      expected: 'හරි හරි, මම ඒක ටික ටික කරන්න ගන්නම්',
      category: 'Daily language usage',
      grammar: 'Plural form',
      length: 'S'
    },
    
    // Word Combinations
    {
      tcId: 'Pos_Fun_019',
      name: 'Singular pronoun action',
      input: 'mama yanna hadhannee, oyaa enavadha?',
      expected: 'මම යන්න හදන්නේ, ඔයා එනවද?',
      category: 'Word combination / phrase pattern',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Mixed Language
    {
      tcId: 'Pos_Fun_020',
      name: 'Polite request for help',
      input: 'karuNaakaralaa mata meeka aran dhenna puLuvandha?',
      expected: 'කරුණාකරලා මට මේක අරන් දෙන්න පුළුවන්ද?',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_021',
      name: 'Question about system stability',
      input: 'meeka hariyata vaeda karanavaadha?',
      expected: 'මේක හරියට වැඩ කරනවාද?',
      category: 'Names / places / common English words',
      grammar: 'Question',
      length: 'S'
    },
    
    // Punctuation
    {
      tcId: 'Pos_Fun_022',
      name: 'Plural pronoun variation',
      input: 'eyaalaa heta enavaa kiyalaa mata adha udhee kivaa.',
      expected: 'එයාලා හෙට එනවා කියලා මට අද උදේ කිවා.',
      category: 'Punctuation / numbers',
      grammar: 'Plural pronoun',
      length: 'S'
    },
    
    // Numbers and Formats
    {
      tcId: 'Pos_Fun_023',
      name: 'Siblings exam preparation and advice',
      input: 'malli, oyaa adha idhan oyaage exam ekata paadam karanna patan ganna.',
      expected: 'මල්ලි, ඔයා අද ඉදන් ඔයාගෙ exam එකට පාඩම් කරන්න පටන් ගන්න.',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Medium Length
    {
      tcId: 'Pos_Fun_024',
      name: 'invitation',
      input: 'magee akkigee wedding eka 2026-05-14 dhina thiyenava. api eekata yanna hodha suit ekak  ganna oona. ',
      expected: 'මගේ අක්කිගේ wedding එක 2026-05-14 දින තියෙනව. අපි ඒකට යන්න හොද suit එකක්  ගන්න ඕන. ',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },

     {
      tcId: 'Pos_Fun_025',
      name: 'Food delivery and address confirmation',
      input: 'mama Online kaeema order kalaa. delivery kenaa parakku traffic nisaa kiyala kivvaa.  ',
      expected: 'මම Online කෑම order කලා. delivery කෙනා පරක්කු traffic නිසා කියල කිව්වා.  ',
      category: 'Daily language usage',
      grammar: 'Past sentence',
      length: 's'
    }
  
  ],
  
  negative: [
    {
      tcId: 'Neg_Fun_001',
      name: 'Mixed case inconsistency',
      input: 'MaMa WaeDa KaRannA GadhDhI TiKaK RaA WeI',
      expected: 'මම වැඩ කරන්න ගද්දි ටිකක් රෑ වෙයි',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_002',
      name: 'Missing space between words',
      input: 'mamadhaengedharayanavaa',
      expected: 'මම දැන් ගෙදර යනවා',
      category: 'Typographical error handling',
      grammar: 'Simple present tense',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_003',
      name: 'Extreme word joining stress test',
      input: 'mamagedharayanavaahabaeyivahinanisaadhaenmayannee naeeapi eenisaa dhaen kaeema kanna yanavaa ',
      expected: 'මම ගෙදර යනවා හබැයි වහින නිසා දැන්ම යන්නේ නෑඅපි ඒනිසා දැන් කෑම කන්න යනවා ',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_004',
      name: 'Excessive abbreviation without vowels',
      input: 'Mee heta hwsa shop eka ptte ghin enna ymuda?',
      expected: 'මේ හෙට හවස shop එක පැත්තේ ගිහින් එන්න යමුද?',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_005',
      name: 'Unsupported special characters',
      input: 'Mama h@riytma 3ta othanata enawa ',
      expected: 'මම හරියටම 3ට ඔතනට එනවා',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_006',
      name: 'Repeated same character excessively',
      input: 'Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      expected: 'Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      category: 'Slang / informal language',
      grammar: 'Repeated word',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_007',
      name: 'Invalid Singlish character sequence',
      input: 'mama lol25 company eke interview ekata giya adha',
      expected: 'මම lol25 company eke interview එකට ගිය අද',
      category: 'Mixed Singlish + English',
      grammar: 'Invalid word sequence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_008',
      name: 'URL and file path distortion',
      input: 'mee link eka check karalaa balanna :https://www.swifttranslator.com/index.html.',
      expected: 'මේ link එක check කරලා බලන්න :හ්ට්ට්ප්ස්:https://www.swifttranslator.com/index.html.',
      category: 'Names / places / common English words',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_009',
      name: 'Mixed case brand name error',
      input: 'mama iPhone saha MacBook use karala office veda tika iwara kalaa. "i" saha "B" vagee mixed case nisaa system eka transliteration error ekak dhenna puluwan',
      expected: 'මම iphone සහ Macbook use කරල office වැඩ ටික ඉවර කලා. "I" සහ "B" වගේ mixed case නිසා system එක transliteration error එකක් දෙන්න පුලුවන්',
      category: 'Typographical error handling',
      grammar: 'Mixed sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_010',
      name: 'Abbreviation and numeric overlap',
      input: 'magee nic number eka 200025489653V kiyala dhammadha anthima "V" akura nisaa Sinhala transliteration ekak venna puluwan. eeka incorrect conversion ekak.',
      expected: 'මගේ NIC number එක 200025489653V කියල දැම්මද අන්තිම "V" අකුර නිසා Sinhala transliteration එකක් වෙන්න පුලුවන්. ඒක incorrect conversion එකක්.',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: 'M'
    }
  ],
  
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Real-time translation updates as typing',
    input: 'mama Singlish valin type karadhdhi Real - time output eka pennanavaa',
    partialInput: 'mama Singlish',
    expectedFull: 'මම සින්ග්ලිශ් වලින් type කරද්දි Real - time output එක පෙන්නනවා',
    category: 'Usability flow',
    grammar: 'Present tense',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(1500);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
