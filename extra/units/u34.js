'use strict';

// 六年級私中班英文 Unit 34 現在完成式（2026 講義與作業答案）。
// 題目 ID = 題組 id + 題號，作答紀錄依這些 ID 保存；改題目時不要改 id。
(window.ClassUnitData ||= {}).u34 = (() => {
  const c = (q, options, answer) => ({ type: 'choice', q, options, answer });
  const f = (q, answers) => ({ type: 'fill', q, answers });
  return {
    title: 'Unit 34 現在完成式',
    note: '六年級私中班英文 · 下週測驗：文法、單字 Unit 34',
    // 原形|中文|過去式|過去分詞，依講義順序
    words: `
become|變成|became|become
fly|飛|flew|flown
begin|開始|began|begun
get|得到|got|got / gotten
bring|帶來|brought|brought
give|給|gave|given
buy|購買|bought|bought
go|去|went|gone
lie|躺|lay|lain
hang|吊掛|hung|hung
catch|捕捉|caught|caught
have|擁有|had|had
come|來|came|come
hear|聽見|heard|heard
do|做|did|done
hold|握住|held|held
draw|畫畫|drew|drawn
keep|保持|kept|kept
drink|喝|drank|drunk
know|知道|knew|known
eat|吃|ate|eaten
leave|離開|left|left
fall|掉落|fell|fallen
lend|借出|lent|lent
feed|餵|fed|fed
lose|輸|lost|lost
feel|感覺|felt|felt
make|製造|made|made
find|發現|found|found
meet|遇見|met|met
ride|騎|rode|ridden
speak|說|spoke|spoken
rise|上升|rose|risen
stand|站立|stood|stood
run|跑|ran|run
swim|游泳|swam|swum
say|說|said|said
take|帶|took|taken
see|看見|saw|seen
teach|教|taught|taught
sell|賣|sold|sold
tell|告訴|told|told
shake|搖晃|shook|shaken
throw|丟|threw|thrown
sing|唱|sang|sung
wake|醒來|woke|woken
sit|坐|sat|sat
win|贏|won|won
sleep|睡覺|slept|slept
write|寫|wrote|written`,
    // 每段：標題、重點（句型或說明）、例句 [英文, 中文]
    grammar: [
      { title: '時態複習', points: [
        '現在簡單式：現在的事實、狀態、習慣性動作。主詞 + am / is / are + 名詞／形容詞／介系詞片語；主詞 + V(s)。',
        '現在進行式：現在正在做的動作。主詞 + am / is / are + V-ing (now)。',
        '過去簡單式：過去的事實、狀態、習慣性動作。主詞 + was / were …；主詞 + Ved。',
        '過去進行式：過去某個時間正在做的動作。主詞 + was / were + V-ing + 過去某特定時刻。',
        '未來簡單式：未來將會發生的動作。主詞 + will + VR (tomorrow)；主詞 + am / is / are + going to + VR。',
        '時間線：at 7 last night → this morning → now → next week。'] },
      { title: '現在完成式：什麼時候用', points: [
        '表示從過去一直延續到現在的動作或狀態，通常用在：',
        '① 截至現在為止，動作已經完成、尚未完成或剛剛完成。',
        '② 到目前為止，已經有過或未曾有過的經驗。',
        '③ 從過去到現在一直持續做的動作或狀態。',
        '句型：主詞 + have / has + 過去分詞（Vp.p.）。'] },
      { title: '肯定、否定、疑問', points: [
        '肯定：主詞 + have / has + (already) Vp.p. ~。縮寫：I\'ve、You\'ve、He\'s、She\'s、It\'s、We\'ve、They\'ve。',
        '否定：主詞 + have / has + not + Vp.p. (yet) ~。have / has 後面加 not，可縮寫成 haven\'t / hasn\'t。',
        '疑問：Have / Has + 主詞 + Vp.p. ~ (yet)? 把 have / has 移到句首。'],
        examples: [['He has talked to them many times.', '他已經跟他們談過許多次。'],
          ['I haven\'t taken a hot spring bath there.', '我還沒有在那裡泡過溫泉。'],
          ['Have you ever seen the movie?', '你（曾經）看過那部電影嗎？']] },
      { title: '簡答句', points: [
        '肯定簡答：Yes, 主詞 + have / has.（回答到 have / has）',
        '否定簡答：No, 主詞 + haven\'t / hasn\'t.（回答到 have not）'],
        examples: [['Have you ever seen penguins?', '你曾經看過企鵝嗎？'], ['Yes, I have.', '是的，我看過。'],
          ['Yes, I have seen penguins once.', '是的，我看過企鵝一次。'], ['No, I haven\'t.', '不，我沒看過。'],
          ['No, I haven\'t seen penguins.', '不，我還沒看過企鵝。'], ['No, I have never seen penguins.', '不，我從未看過企鵝。']] },
      { title: '注意：have / has 是助動詞', points: [
        '完成式裡的 have / has 是助動詞，否定句、疑問句直接用它，不借用 do / does。',
        '附加問句也用 have / has：has studied 的 has 是助動詞，所以附加問句是 hasn\'t she?'],
        examples: [['Tina has studied English since 1990, hasn\'t she?', '自從 1990 年，Tina 就已經研讀英文了，不是嗎？']] },
      { title: 'for、since、How long', points: [
        '持續多久：主詞 + have / has + Vp.p. + for + 一段時間。',
        '從某時開始：主詞 + have / has + Vp.p. + since + 過去時間；或 since + 過去式子句（主詞 + 過去式動詞）。',
        '問做多久了：How long + have / has + 主詞 + Vp.p. …?'],
        examples: [['I have planned the trip for two weeks.', '我已經計畫這個旅遊兩個禮拜了。'],
          ['She has been a nurse at this hospital since she graduated from college.', '從大學畢業後，她就一直在這家醫院當護士。'],
          ['How long have you been an English teacher?', '你當英文老師多久了？'], ['For fifteen years.', '15 年了。'],
          ['How long has she lived in Taichung?', 'She has lived in Taichung for 30 years. 的問句']] },
      { title: '表經驗', points: [
        '表示從過去到現在為止，已經有過或未曾有過的經驗，常和這些副詞連用：',
        'ever 曾經：用在疑問句，放句中。　never 從不：用在否定句，放句中。',
        'once、twice… 精準的次數：都可以用，放句尾。　before 模糊的過去：都可以用，放句尾。',
        'have been to + 地方：（人）曾經去過某地。',
        'have gone to + 地方：（人）已經去了某地，人現在在當地；主詞常用第三人稱。',
        'have been in + 地方：（人）一直待在某地。'],
        examples: [['Nancy has been to Paris.', 'Nancy 去過巴黎。'], ['Nancy has gone to Paris.', 'Nancy 已經去巴黎了。'],
          ['Nancy has been in Paris for two weeks.', 'Nancy 已經待在巴黎兩個禮拜了。']] }
    ],
    sets: [
      { id: 'tense', title: '演練：時態複習', short: '時態 5 題', questions: [
        f('My family ___ (have) dinner now.', ['are having']),
        f('The boy ___ (play) basketball after school every day.', ['plays']),
        f('A: Who ___ (buy) the books?  B: Amy did.', ['bought']),
        f('I ___ (visit) my grandparents in Tainan next week.', ['will visit', 'am going to visit']),
        f('The students ___ (watch) the ball game at two yesterday.', ['were watching'])] },
      { id: 'drill', title: '演練：現在完成式', short: '選擇 15 題', questions: [
        c('Ann has ___ her homework.', ['done', 'did', 'doing', 'does'], 'A'),
        c('We have ___ reached the top.', ['yet', 'already', 'for', 'since'], 'B'),
        c('The student ___ lunch in ten minutes.', ['ate', 'will eat', 'have eaten', 'is eating'], 'B'),
        c('Jeff has lived in Taipei since ___.', ['in July', 'one year', 'last year', 'two months'], 'C'),
        c('Mom\'s cooked ___ twenty years.', ['for', 'since', 'in', 'at'], 'A'),
        c('He has lived here since he ___.', ['is 13', 'was born', 'were studying', 'graduates from school'], 'B'),
        c('We have watched TV ___.', ['in an hour', 'at 9:00', 'since 8:00', 'for thirty minutes ago'], 'C'),
        c('It has rained ___.', ['since I got to school', 'for one hour ago', 'for you came in', 'since two hours'], 'A'),
        c('Betty has ___ computer games for one hour.', ['played', 'plays', 'playing', 'to play'], 'A'),
        c('Sophie has ___ Ted since she was ten.', ['know', 'knew', 'known', 'knowing'], 'C'),
        c('A: Have you taken medicine?  B: Yes, I ___.', ['yet', 'already', 'will', 'have'], 'D'),
        c('Have you ever ___ to the U.S. before?', ['gone', 'been', 'went', 'been gone'], 'B'),
        c('Jacky has ___ to Taipei; he\'s not here now.', ['gone', 'been', 'going', 'went'], 'A'),
        c('Tracy has watched TV ___ three o\'clock.', ['when', 'since', 'in', 'for'], 'B'),
        c('I ___ the medicine yesterday.', ['take', 'was taking', 'have taken', 'took'], 'D')] },
      { id: 'hw1', title: '作業一、文法選擇', short: '選擇 20 題', questions: [
        c('Lisa and I ___ each other since we were in elementary school.', ['know', 'knew', 'have known', 'had known'], 'C'),
        c('A: Why don\'t you take a trip to Miaoli with us?\nB: Because I ___ there twice.', ['will be', 'have been', 'has been', 'have gone'], 'B'),
        c('Tom ___ ten pounds（磅）over the past two months. He looks much thinner now.', ['loses', 'has lost', 'will lose', 'was losing'], 'B'),
        c('Jacky Cheung ___ a singer for over 20 years.', ['is', 'was', 'has been', 'had been'], 'C'),
        c('Since we met each other one year ago, we ___ to many places together.', ['have gone', 'will go', 'had gone', 'have been'], 'D'),
        c('Mark has been sick for two years since he ___ the accident.', ['has', 'had', 'has had', 'had had'], 'B'),
        c('Mrs. Smith ___ the movie very much. She has seen it three times.', ['liked', 'likes', 'has liked', 'will like'], 'B'),
        c('Lucy and I ___ each other since we were in junior high school.', ['know', 'knew', 'had known', 'have known'], 'D'),
        c('Janet ___ me several times, and I\'m always waiting for a chance to ___.', ['cheats ; get married', 'has cheated ; get even', 'would cheat ; win first place', 'cheated ; make it'], 'B'),
        c('A: What are we waiting for?\nB: Lily ___ her meal. Let\'s wait for her.', ['doesn\'t finish', 'didn\'t finish', 'hasn\'t finished', 'isn\'t finishing'], 'C'),
        c('Sam ___ home for almost three years.', ['isn\'t', 'hadn\'t been', 'wasn\'t', 'hasn\'t been'], 'D'),
        c('Daniel: ___ her report yet?\nRita: No, she needs more time.', ['Doesn\'t Sally finish', 'Hasn\'t Sally finished', 'Had Sally finished', 'Didn\'t Sally finish'], 'B'),
        c('Emma: How long ___ she ___ alone since her husband ___?\nWendy: For five years.', ['has ; lived ; died', 'had ; lived ; die', 'has ; lived ; die', 'had ; lived ; dies'], 'A'),
        c('Jill ___ a science teacher since she was 25 years old.', ['has been', 'will be', 'was', 'is'], 'A'),
        c('I haven\'t ___ anything since this morning. I\'m very hungry.', ['have', 'had', 'eat', 'ate'], 'B'),
        c('It\'s been ten months since I ___ you last time.', ['see', 'saw', 'seeing', 'have seen'], 'B'),
        c('A: How\'ve you been?\nB: ___.', ['I\'ve been to America.', 'So far so good.', 'I went by bus.', 'No, never.'], 'B'),
        c('A: Have you ever been to Yangmingshan?\nB: ___ It\'s a nice park to visit.', ['Yes, I did.', 'No, never. Have you?', 'Yes, many times.', 'No, I\'ve never been there.'], 'C'),
        c('A: ___\nB: More than two months.', ['How often do you take a trip?', 'How many months are there in year?', 'How far is it to the next mountain?', 'How long have you lived in Taipei?'], 'D'),
        c('A: It\'s been a long time since we met last time. ___\nB: Just great. How\'re you doing now?', ['Where have you been?', 'How\'ve you been?', 'How did you go there?', 'Who did you go with?'], 'B')] },
      { id: 'read1', title: '作業二、題組 I', short: '日記 3 題',
        passage: `Sep. 28th, Sunny
Dear Diary,
It has been a month since I moved into this house, and I have two neighbors, Mr. Wang and Ms. Chen. Mr. Wang lives on my right, and Ms. Chen lives on my left. However, I have never seen them since I moved in. In fact, I have met almost everyone in this neighborhood, but for these two neighbors, I only know their names. Mr. Wang doesn't seem to go out of his house often, and Ms. Chen is never home. It's so strange. I have decided to visit them tomorrow morning.`,
        vocab: 'neighbor 鄰居　neighborhood 鄰近地區　seem 似乎　refer to 意指', questions: [
        c('How long has it been since the writer moved into his new house?', ['Since Sep. 28th.', 'For two months.', 'Since October.', 'For about thirty days.'], 'D'),
        c('What does "them" refer to?', ['Two of the writer\'s neighbors.', 'Mr. and Mrs. Wang.', 'Everyone in the neighborhood.', 'Two of the writer\'s friends.'], 'A'),
        c('Why does the writer feel strange?', ['He has never met Mr. Wang.', 'He has known everyone in town.', 'He has moved into a strange house.', 'He used to live with someone else.'], 'A')] },
      { id: 'read2', title: '作業二、題組 II', short: '克漏字 5 題',
        passage: `Many people are crazy about Apple's products, the iPad and the iPhone. They have been popular since they __(1)__ out, but __(2)__ you __(2)__ of Apple's latest product, the iRing? It's not a common ring. It can make our lives more convenient.
The news about the iRing is exciting to Apple fans. __(3)__ they can't have one now, they are able to buy it in the future. It's a cool product just like a small controller. If we __(4)__ the iRing, we can control our music player more easily.
__(5)__ you __(5)__ to buy one? Before you make the decision, you need to save enough money first. It will definitely cost you a lot of money.`,
        vocab: 'product 產品　controller 控制器　control 控制　decision 決定　definitely 肯定地', questions: [
        c('空格 (1)', ['are coming', 'came', 'come', 'will come'], 'B'),
        c('空格 (2)', ['were ; hearing', 'are ; hearing', 'do ; heard', 'have ; heard'], 'D'),
        c('空格 (3)', ['After', 'If', 'Although', 'Because'], 'C'),
        c('空格 (4)', ['wear', 'is wearing', 'will wear', 'were wearing'], 'A'),
        c('空格 (5)', ['Do ; want', 'Have ; wanted', 'Did ; wanted', 'Has ; wanted'], 'A')] },
      { id: 'read3', title: '作業二、題組 III', short: '元宵節 5 題',
        passage: `Dear William,
I just had my first Chinese New Year in Taiwan, and Lantern Festival is coming now. The story of it is also very interesting. The first month of the Chinese calendar（農曆）was called "yuan（元）" month in early days, and night is called "xiao（宵）." So, the first full moon of the year was called Yuan Xiao Festival.
In the tradition, lanterns should be hung outside for people to celebrate on that day, and they will have a family reunion（重聚）. Carrying lanterns, shooting off（施放）fireworks, eating tangyuan（湯圓）, and guessing lantern riddles（謎語）are popular with people on the day. The riddles tell messages of good luck. I can't wait for this Festival!
Festivals and stories about Taiwan are interesting and cute. I'll show you around when you come to Taiwan.
Best wishes,
May`,
        vocab: 'article 文章', questions: [
        c('When is Lantern Festival?', ['The second full moon of the year.', 'The first full moon of the Chinese calendar.', 'The last day of the year.', 'The first day of the year.'], 'B'),
        c('What is another name for the Lantern Festival?', ['Moon Festival.', 'Dragon-boat Festival.', 'Easter.', 'Yuan Xiao Festival.'], 'D'),
        c('Who wrote the letter?', ['William.', 'May.', 'A Taiwanese.', 'We don\'t know.'], 'B'),
        c('What DON\'T people do on Lantern Festival?', ['They don\'t have a barbecue.', 'They don\'t eat tangyuan.', 'They don\'t hang lanterns outside.', 'They don\'t guess lantern riddles.'], 'A'),
        c('According to the article, which is true?', ['The mooncakes contain messages of good luck.', 'People watch dragon boats on Lantern Festival.', 'People eat tangyuan on Lantern Festival.', 'People don\'t like to guess lantern riddles because it is boring.'], 'C')] },
      { id: 'read4', title: '作業二、題組 IV', short: '診所評論 3 題',
        passage: `Dr. Health Clinic　4.9 ★★★★★ (186)
John　★★★★★ two hours ago
I had a sore throat last Sunday. At first, it was nothing, but I had a fever that night. I felt under the weather and couldn't sleep well until I met Dr. Wang. She was nice and friendly. She told me not to drink cold water. Now I feel better.
Ben　★★★★☆ three days ago
Everything here was fabulous but the nurse wasn't. Although I came here for my headache and runny nose, I love the place. The warm light, the music and sofa were nice. However, the nurse was not friendly. Maybe she was just too busy.
Alice　★★★☆☆ one week ago
What's wrong with the place? There was only one nurse. She had to help with many sick people here. It took me two hours to see Dr. Chen. My stars are for Dr. Chen. He carefully checked my throat and treated my cough. Thanks to him, I can sing my favorite songs now.
Teresa　★☆☆☆☆ one month ago
I just couldn't believe it. Dr. Lin gave me the wrong cold medicine. When he found it, it was too late. For my health, I will never come here again.`,
        vocab: 'clinic 診所', questions: [
        c('What can we know from the reading?', ['Ben is a busy nurse.', 'Teresa had a runny nose.', 'Alice is good at singing.', 'Dr. Health Clinic needs more nurses.'], 'D'),
        c('What does "fabulous" mean?', ['common', 'poor', 'helpful', 'great'], 'D'),
        c('Which is WRONG?', ['Dr. Wang gave Teresa the wrong medicine.', 'Teresa took the wrong medicine.', 'Ben was not happy with the nurse.', 'John had a fever and a sore throat.'], 'A')] },
      { id: 'read5', title: '作業二、題組 V', short: '心情 1 題',
        passage: `Do you ever find yourself getting unhappy for almost no reason? Or suddenly feeling down without knowing why? Going from sadness to anger to joy in seconds can make many teenagers feel as though they are losing control.
Here are some things to help you feel better when you are in a bad mood.
__(1)__ Although not every teenager experiences mood changes in the same way, it is common.
__(2)__ Friends can help each other by knowing that you're not alone in your feelings. Talking to parents is important, too. They can share their own experiences with bad moods. Teachers are often helpful, and a doctor can answer questions about development.
__(3)__ Though it can be hard to find enough time, getting enough rest is very important. Being tired can lead to more sadness.
__(4)__ Join activities like making art or music. Writing can help you organize and show your ideas and feelings. You can do the same with paint, music, or other ways to make art. Put your feelings into your artwork.`,
        vocab: 'as though 彷彿　control 控制　mood 心情　development 發展　organize 組織　realize 了解', questions: [
        c('Please put in right order.\n(A) Talk to people you trust.　(B) Write.　(C) Create.　(D) Get enough sleep.　(E) Realize you\'re not alone.', ['EABC', 'ABCD', 'EDBC', 'EADC'], 'D')] },
      { id: 'read6', title: '作業二、題組 VI', short: '義大利 4 題',
        passage: `Have you ever been to Italy? Italy has been my favorite foreign country since I was young.
I had planned to visit Rome on my own no matter how hard it would be before I graduated（畢業）from college. Of course, the reason was the most important. It was because of a book full of many beautiful photos taken by a Taiwanese girl. She was good at taking photos and fond of traveling alone（獨自）as a backpacker. Through her photos, I saw some similar parts between us and understood what the world should look like.
I made up my mind that I would bring back the same photo in her book when I came back to Taiwan. Finally, I did it! On the way to Italy, I carried the book all the time and had a wonderful time by myself. For me, this book was a seed in my heart that made me start being curious about our world and try making mistakes bravely. After reading this, have you been interested in traveling somewhere by yourself? Let's start from here!`,
        questions: [
        c('Which is the best title for this reading?', ['The Amazing Taiwanese Girl.', 'My Favorite Book in Italy.', 'The Big Mistake I Had Ever Made.', 'The Best Trip I Had Ever Taken.'], 'D'),
        c('In the reading, the writer ___.', ['had been to Italy before she read the book', 'enjoyed taking a trip around Taiwan', 'had decided to travel alone before the graduation', 'took the best photo of Italy in the world'], 'C'),
        c('Which of the following is true about the reading?', ['Finding a book before traveling is the most important.', 'Traveling alone will make you know more about yourself.', 'We should know many friends who can take good photos.', 'People must make mistakes when they are in Italy.'], 'B'),
        c('From this reading, we can know the book is ___.', ['about making mistakes in the foreign countries', 'full of the beautiful photos taken by a girl', 'sold out quickly in many Taiwanese bookstores', 'the most popular one in the college'], 'B')] },
      { id: 'hw3', title: '作業三、依提示作答', short: '寫句子 5 句', questions: [
        f('Judy didn\'t feed her cat.（用現在完成式改寫）', ['Judy hasn\'t fed her cat yet.', 'Judy hasn\'t fed her cat.']),
        f('A：你曾經去過日本嗎？', ['Have you ever been to Japan?']),
        f('B：是的，我去過日本三次。', ['Yes, I have been to Japan three times.']),
        f('A：Jane 教自然已經多久了？', ['How long has Jane taught science?', 'How long has Jane been teaching science?']),
        f('B：她教自然已經五年了。', ['She has taught science for five years.', 'She has been teaching science for five years.'])] }
    ]
  };
})();
