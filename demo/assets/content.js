(function(){
const t=(zh,en)=>({zh,en});
const p=(id,title,lead,paragraphs,quote,node)=>({id,title:t(...title),lead:t(...lead),paragraphs:paragraphs.map(x=>t(...x)),quote:t(...quote),node});
const n=(type,question,options)=>({type:t(...type),question:t(...question),options:options.map(o=>({label:t(...o[0]),feedback:t(...o[1]),next:o[2]}))});
window.GRC_BOOK={
title:t("沟通与理解","Communication & Understanding"),
subtitle:t("在差异中看见彼此","Seeing one another through difference"),
description:t("一本关于事实、观点、倾听与理解的原创示例读物。通过九个阅读片段，探索沟通中容易被忽略的思考过程。","An original sample reader on facts, perspectives, listening, and understanding. Explore nine short passages on the thinking often missed in communication."),
author:t("引领式阅读 · 精选原创材料","Guided Reading · Curated original material"),
summary:t("理解沟通，首先要分清事实与解释；理解不同观点，需要听见立场背后的关注；组织表达，则要让事实、判断与问题之间的关系清晰可见。","Understanding begins by distinguishing facts from interpretations. Understanding perspectives means hearing the concerns behind positions. Clear expression makes the relationships between facts, judgments, and questions visible."),
closing:t("阅读的价值，不在于记住了多少结论，而在于我们开始用更清晰的方式观察、理解和提问。","The value of reading is not how many conclusions we remember, but whether we begin to observe, understand, and ask better questions."),
chapters:[
{id:"c1",title:t("看见事实","Seeing the facts"),subtitle:t("事实、解释与第一印象","Facts, interpretations, and first impressions"),passages:[
p("p1",["事实与解释","Facts and interpretations"],["我们常常以为自己在描述事实，其实已经加入了判断。","We often think we are describing facts when we have already added an interpretation."],[["一个人迟到了十分钟，是可以观察到的事实；“他不重视这次约定”，则是我们对迟到原因的解释。","Someone arrived ten minutes late: that is observable. “They do not value this meeting” is an interpretation of why it happened."],["事实帮助我们确认发生了什么，解释则尝试说明它意味着什么。两者都可能重要，但如果把解释当成事实，讨论很容易从具体事件滑向对人的判断。","Facts help establish what happened; interpretations try to explain what it means. Both can matter, but treating an interpretation as fact can shift a conversation from an event to a judgment about a person."],["更清晰的沟通，不是消除解释，而是知道自己何时正在解释，并为新的信息留出位置。","Clearer communication does not eliminate interpretation. It recognizes when an interpretation is being made and leaves room for new information."]],["先确认发生了什么，再讨论它可能意味着什么。","Establish what happened before exploring what it might mean."],n(["理解选择","Reading check"],["作者为什么要区分事实与解释？","Why does the author distinguish facts from interpretations?"],[[["因为事实永远比解释重要","Because facts are always more important"],["区分两者，可以避免把对原因的猜测误当成已经确认的信息。","The distinction prevents a guess about the cause from being mistaken for confirmed information."],"p2"],[["因为解释可能影响我们对事实的理解","Because interpretations can shape how we understand facts"],["作者不是要求停止解释，而是提醒我们识别解释，并保持修正它的空间。","The author is not asking us to stop interpreting, but to notice interpretations and remain open to revising them."],"p3"],[["因为沟通时不应该表达个人观点","Because personal opinions should not be expressed"],["个人观点仍然可以表达，关键是不要把观点包装成未经讨论的事实。","Personal views can still be expressed; the key is not to present them as unquestionable facts."],"p4"]])) ,
p("p2",["第一印象如何形成","How first impressions form"],["我们会迅速为一个行为寻找原因，但最先出现的解释未必最接近事实。","We quickly search for reasons behind a behavior, but the first explanation is not necessarily the closest to the truth."],[["当信息不完整时，人会借助过往经验填补空白。这种判断速度很快，却也容易忽略情境差异。","When information is incomplete, we use past experience to fill the gaps. This is quick, but it can overlook differences in context."],["如果愿意暂缓结论，可以先问：还有哪些可能的解释？哪些信息能够帮助我们区分它们？","If we pause our conclusion, we can ask: what other explanations are possible, and what information could help distinguish them?"]],["暂缓判断，不是没有判断，而是让判断有机会变得更准确。","Suspending judgment is not avoiding judgment; it gives judgment a chance to become more accurate."],n(["情境关联","Connect to a situation"],["当你发现自己正在猜测一个人的动机，哪种做法更有助于理解？","When you notice yourself guessing someone's motive, which response is more useful?"],[[["先找证据证明自己的第一判断","Look for evidence that confirms the first impression"],["这容易让注意力只停留在支持原判断的信息上。","This can keep attention on information that supports the first impression."],"p4"],[["列出其他可能，再寻找能区分它们的信息","Consider alternatives, then look for information that distinguishes them"],["这能把注意力从猜测动机转向理解具体情境。","This shifts attention from guessing motives to understanding the situation."],"p3"],[["不再讨论这个问题","Stop discussing the issue"],["暂时退出有时有帮助，但它本身并不能帮助我们理解发生了什么。","Stepping away can sometimes help, but it does not by itself explain what happened."],"p5"]])) ,
p("p3",["为理解留出空间","Making room for understanding"],["理解并不要求我们立刻认同对方。它首先要求我们准确听见对方表达了什么。","Understanding does not require immediate agreement. It first asks us to hear accurately what the other person is expressing."],[["当我们急于回应时，容易只听见与自己立场有关的部分。放慢一点，复述对方的重点，可以检查自己是否真正理解。","When we rush to respond, we may hear only the parts connected to our own position. Slowing down and reflecting the other person's main point helps us check our understanding."],["复述不是机械重复，而是用自己的话确认：你关注的是哪件事？它为什么重要？","Reflection is not mechanical repetition. It checks, in your own words: what matters to you here, and why?"]],["先准确理解，再决定是否赞同。","Understand accurately before deciding whether to agree."],n(["观点辨析","Explore a perspective"],["“理解对方”和“认同对方”之间是什么关系？","How are understanding someone and agreeing with them related?"],[[["理解意味着接受对方的观点","Understanding means accepting their view"],["理解可以帮助我们看清观点的来由，但不要求我们接受它。","Understanding can reveal where a view comes from without requiring us to accept it."],"p4"],[["理解是判断是否认同之前的一步","Understanding comes before deciding whether to agree"],["这保留了独立判断，也让判断建立在更完整的信息上。","This preserves independent judgment while grounding it in fuller information."],"p5"],[["两者没有任何联系","The two are unrelated"],["它们并不相同，但理解能让后续的判断更有依据。","They are not the same, but understanding can make later judgment better grounded."],"p6"]])) 
]},
{id:"c2",title:t("理解不同观点","Understanding perspectives"),subtitle:t("立场、需要与倾听","Positions, needs, and listening"),passages:[
p("p4",["立场背后的需要","The needs behind a position"],["一个人表达的立场，往往只是他关注的事情的一种表现。","A person's stated position is often only one expression of what matters to them."],[["两个人可能在方案上意见相反，却都在关心质量、时间或可预期性。只讨论立场，容易让对话变成谁说服谁。","Two people may disagree on a proposal while both care about quality, timing, or predictability. Focusing only on positions can turn the conversation into a contest of persuasion."],["进一步了解立场背后的需要，可以让讨论从“谁的方案获胜”转向“哪些重要条件需要被照顾”。","Exploring the needs behind a position can shift the discussion from whose proposal wins to which important conditions need to be addressed."]],["立场是表达出来的答案，需要是答案背后的关注。","A position is the answer someone states; a need is the concern behind it."],n(["理解选择","Reading check"],["为什么了解立场背后的需要可能改变讨论方式？","Why can understanding the needs behind a position change a discussion?"],[[["因为这样就能找到一个让所有人满意的答案","Because it guarantees an answer everyone likes"],["理解需要并不保证没有分歧，但能让真正需要讨论的条件更清楚。","Understanding needs does not guarantee agreement, but it clarifies the conditions that matter."],"p5"],[["因为讨论可以从争论方案转向识别重要条件","Because discussion can move from arguing over proposals to identifying important conditions"],["这样更容易发现双方真正关心的部分，以及仍然存在的差异。","This makes shared concerns and remaining differences easier to see."],"p6"],[["因为个人立场不值得讨论","Because personal positions are not worth discussing"],["立场仍然重要，它是理解关注点的入口，而不是讨论的全部。","Positions still matter. They are an entry point to underlying concerns, not the whole discussion."],"p7"]])) ,
p("p5",["倾听不是等待回应","Listening is not waiting to respond"],["真正的倾听，不是安静地等待轮到自己说话，而是持续检查自己是否理解了对方。","Listening is not quietly waiting for your turn. It is an ongoing check that you understand the other person."],[["我们可以留意对方反复提到的词、强调的影响，以及没有直接说出的顾虑。然后用一个开放的问题邀请对方补充。","We can notice repeated words, emphasized consequences, and concerns that may not have been stated directly. An open question can invite more context."],["问题的目的不是套出一个预设答案，而是让对方有机会说明自己的经验和判断。","The purpose of a question is not to extract a predetermined answer, but to give the other person room to explain their experience and judgment."]],["好的问题打开空间，而不是把对方推向预设答案。","A good question opens space instead of steering someone toward a predetermined answer."],n(["情境关联","Connect to a situation"],["对方反复提到“时间不够”，你最想先了解什么？","Someone repeatedly mentions “not enough time.” What would you explore first?"],[[["直接告诉对方应该提高效率","Tell them to become more efficient"],["这是一种解决方向，但还没有弄清时间压力具体来自哪里。","That is one possible response, but it does not yet clarify where the time pressure comes from."],"p6"],[["哪些环节最占用时间，以及这带来了什么影响","Which parts take the most time and what impact that has"],["这个问题从对方反复强调的内容出发，有助于补全具体情境。","This starts from what the person emphasized and helps clarify the situation."],"p7"],[["先换一个话题","Change the subject"],["暂时换题可以缓和气氛，但也可能错过理解核心顾虑的机会。","Changing the subject may ease tension, but it can miss a chance to understand the central concern."],"p8"]])) ,
p("p6",["确认，而不是猜测","Check instead of guessing"],["当我们听到一个熟悉的表达，很容易以为自己已经知道它的意思。","When we hear a familiar phrase, it is easy to assume we already know what it means."],[["“压力很大”可能指时间紧、资源不足、目标不清，也可能是多种因素叠加。相同的词语，在不同的人那里可能指向不同经验。","“A lot of pressure” may mean tight deadlines, insufficient resources, unclear goals, or several factors at once. The same words can point to different experiences for different people."],["确认理解，可以从具体例子开始：最近哪件事最能说明这种压力？它影响了什么？","To check understanding, start with a concrete example: what recent event best illustrates the pressure, and what did it affect?"]],["熟悉一个词语，不等于理解对方的具体经验。","Recognizing a phrase does not mean understanding someone's experience."],n(["观点辨析","Explore a perspective"],["哪种提问更能帮助我们确认对方的真实处境？","Which question better helps clarify someone's actual situation?"],[[["你是不是因为能力不足才觉得困难？","Is this difficult because you lack the ability?"],["这个问题带有预设判断，容易让对方转向防御。","This question contains an assumption and may make the other person defensive."],"p7"],[["能举一个最近发生的例子吗？当时具体影响了什么？","Could you share a recent example and what it affected?"],["具体例子能让抽象表达回到可理解、可讨论的情境。","A concrete example brings an abstract statement back to an understandable situation."],"p8"],[["你为什么总是这样想？","Why do you always think this way?"],["“总是”容易把一次表达扩大为对人的判断。","“Always” can turn one statement into a judgment about the person."],"p9"]])) 
]},
{id:"c3",title:t("组织自己的理解","Organizing your understanding"),subtitle:t("连接观点，形成更完整的认识","Connecting ideas into a fuller understanding"),passages:[
p("p7",["把观点组织清楚","Organizing an idea"],["清晰表达不是把所有想到的内容一次说完，而是让别人看见观点之间的关系。","Clear expression is not saying everything at once. It helps others see how ideas relate."],[["可以先说明自己观察到的事实，再表达由此产生的判断，最后指出仍需要确认的部分。","You can begin with what you observed, then explain the judgment it led to, and finally identify what still needs to be checked."],["这种结构不会自动消除分歧，但能让不同意见有更具体的讨论对象。","This structure does not automatically remove disagreement, but it gives different views something more specific to discuss."]],["事实、判断与待确认的问题，最好被清楚地区分。","Facts, judgments, and open questions are easier to discuss when kept distinct."],n(["理解选择","Reading check"],["清晰表达最重要的作用是什么？","What is the most important purpose of clear expression?"],[[["尽可能一次说服对方","Persuade the other person in one attempt"],["表达清晰不等于必须说服对方，它首先帮助双方看清讨论的内容。","Clarity does not require persuasion. It first helps both sides see what is being discussed."],"p8"],[["让事实、判断和问题之间的关系更容易被理解","Make the relationship between facts, judgments, and questions easier to understand"],["这能帮助讨论保持具体，也为补充信息和修正判断留下空间。","This keeps the discussion concrete and leaves room for new information and revised judgments."],"p9"],[["避免提到任何不确定的信息","Avoid mentioning anything uncertain"],["不确定的信息可以被提出，关键是清楚说明它仍待确认。","Uncertain information can be raised as long as it is clearly identified as uncertain."],"p8"]])) ,
p("p8",["让不同观点彼此照亮","Let perspectives illuminate one another"],["不同观点之间不只有冲突，也可能存在互相补充的部分。","Different perspectives do not only conflict; they may also complement one another."],[["一个人关注效率，另一个人关注稳定。它们并不必然互相排斥，真正需要讨论的是条件、优先级和取舍。","One person values efficiency while another values stability. These do not necessarily exclude each other. The real discussion may concern conditions, priorities, and trade-offs."],["把差异说清楚，比急着把差异消除更有价值。因为只有看见各自重视什么，才可能判断哪些地方可以协调，哪些地方需要保留分歧。","Clarifying differences can be more valuable than rushing to eliminate them. Only after seeing what each side values can we judge what can be coordinated and where disagreement remains."]],["理解差异，不等于必须消除差异。","Understanding differences does not mean eliminating them."],n(["观点辨析","Explore a perspective"],["当两个观点各自关注不同价值时，下一步更值得做什么？","When two views prioritize different values, what is worth doing next?"],[[["尽快决定哪个观点更正确","Decide quickly which view is more correct"],["有时需要作出决定，但先看清双方重视的条件，判断会更完整。","A decision may be needed, but seeing the conditions each side values makes it better informed."],"p9"],[["找出共同关注点和仍然存在的取舍","Identify shared concerns and remaining trade-offs"],["这既不抹平差异，也能发现可以继续讨论的连接点。","This neither erases differences nor overlooks possible points of connection."],"p9"],[["要求双方放弃自己的关注","Ask both sides to abandon their concerns"],["这可能让分歧暂时消失，却没有真正理解分歧来自哪里。","This may silence disagreement without understanding where it comes from."],"p7"]])) ,
p("p9",["回到原文，继续探索","Return to the text and keep exploring"],["阅读不是把一个结论记住就结束。新的理解往往来自回看前面的观点，并发现它们之间的联系。","Reading does not end when one conclusion is remembered. New understanding often comes from revisiting earlier ideas and noticing their connections."],[["事实与解释帮助我们看清判断从何而来；倾听让我们获得更多情境；组织观点则让不同信息有机会形成更完整的认识。","Facts and interpretations help us see where judgments come from. Listening brings more context. Organizing ideas lets different pieces of information form a fuller understanding."],["这些方法不是固定步骤，而是可以在阅读、对话和思考中反复使用的观察方式。","These are not fixed steps, but ways of noticing that can be used repeatedly in reading, conversation, and thought."]],["好的阅读会带来更好的问题，而不只是更多结论。","Good reading leads to better questions, not only more conclusions."],n(["延伸探索","Choose what to explore next"],["接下来，你更想深入哪一个方向？","Which idea would you like to explore further?"],[[["事实、解释与判断","Facts, interpretations, and judgment"],["回到第一章，重新观察事实如何影响我们的第一印象。","Return to chapter one and explore how facts shape first impressions."],"p1"],[["倾听与理解不同立场","Listening and understanding perspectives"],["回到第二章，继续探索如何理解立场背后的需要。","Return to chapter two and explore the needs behind stated positions."],"p4"],[["组织观点与表达","Organizing and expressing ideas"],["再次阅读本章，深入理解观点如何建立联系。","Revisit this chapter and explore how ideas connect."],"p7"]])) 
]}
]
};
})();

;(function(){
const t=(zh,en)=>({zh,en});
window.GRC_CONCEPTS=[
  {
    id:"fact-interp",
    terms:{zh:["事实与解释","事实","解释"],en:["facts","interpretation","interpretations"]},
    label:t("事实与解释","Facts & Interpretation"),
    summary:t("把可观察的事件与主观归因分开，是避免讨论滑向情绪评判的起点。","Separating observable events from subjective attribution keeps conversations grounded."),
    echoes:[
      {passageId:"p1",stage:t("首次定义","First Defined"),note:t("区分“迟到十分钟”与“不重视约定”，识别解释发生的瞬间。","Distinguishes arriving ten minutes late from guessing someone's motive.")},
      {passageId:"p2",stage:t("情境深化","In Context"),note:t("信息不全时，过往经验会迅速把空白填成第一解释。","When information is incomplete, past experience fills gaps as a first interpretation.")},
      {passageId:"p7",stage:t("表达落地","Applied to Expression"),note:t("组织表达时显式拆分事实、判断与待确认问题。","Explicitly separates observed facts, judgments, and open questions when speaking.")}
    ]
  },
  {
    id:"suspend-judgment",
    terms:{zh:["第一印象","暂缓判断","动机"],en:["first impression","first impressions","Suspending judgment","motive"]},
    label:t("暂缓第一印象","Suspending First Impressions"),
    summary:t("最先浮现的解释往往最快，却未必最贴近对方的真实处境。","The fastest explanation is rarely the closest to someone else's real context."),
    echoes:[
      {passageId:"p2",stage:t("首次提出","First Raised"),note:t("先列出其他可能，再寻找能区分它们的具体信息。","List alternative explanations before searching for distinguishing evidence.")},
      {passageId:"p6",stage:t("语言检验","Tested in Language"),note:t("面对“压力很大”这类熟悉词，用具体例子替代主观猜测。","Replace assumptions about familiar phrases like 'a lot of pressure' with concrete examples.")},
      {passageId:"p9",stage:t("回看闭环","Revisited"),note:t("回到前文重读，新语境会改写最初留下的判断。","Revisiting earlier passages revises the judgments formed on a first pass.")}
    ]
  },
  {
    id:"understand-agree",
    terms:{zh:["理解","认同","复述"],en:["Understanding","agree","Reflection"]},
    label:t("理解 ≠ 认同","Understanding vs. Agreement"),
    summary:t("准确听见对方表达了什么，是做出独立判断之前的必要前提。","Hearing someone accurately comes before deciding whether to agree."),
    echoes:[
      {passageId:"p3",stage:t("首次辨析","First Framed"),note:t("用自己的话复述重点，检查是否真正听见了对方的关切。","Reflect main points in your own words to verify accurate comprehension.")},
      {passageId:"p5",stage:t("倾听实践","In Listening"),note:t("真正的倾听不是等待发言，而是持续校准理解。","Real listening is an ongoing check of understanding, not waiting to speak.")},
      {passageId:"p8",stage:t("差异共存","Across Difference"),note:t("理解差异后，再判断哪些可协调、哪些应保留分歧。","Seeing differences clearly reveals what can be coordinated and what remains distinct.")}
    ]
  },
  {
    id:"position-need",
    terms:{zh:["立场","需要","顾虑"],en:["position","positions","needs","concerns"]},
    label:t("立场与背后需要","Positions & Underlying Needs"),
    summary:t("方案之争常停在立场表层，而真正能打开对话的是背后的重要条件。","Debates stall on stated positions; progress begins with the conditions underneath."),
    echoes:[
      {passageId:"p4",stage:t("核心提出","Core Concept"),note:t("立场是表达出来的答案，需要是答案背后的关注。","A position is the stated answer; a need is the concern behind it.")},
      {passageId:"p5",stage:t("提问切入","Via Questions"),note:t("留意对方反复强调的词，用开放问题邀请补充情境。","Notice repeated words and use open questions to uncover hidden constraints.")},
      {passageId:"p8",stage:t("价值取舍","Value Trade-offs"),note:t("效率与稳定并非必然互斥，关键在于条件与优先级。","Efficiency and stability are rarely binary; the real work is clarifying trade-offs.")}
    ]
  },
  {
    id:"clear-structure",
    terms:{zh:["清晰表达","观点","联系"],en:["Clear expression","ideas relate","connections"]},
    label:t("关系化的清晰表达","Relational Clarity"),
    summary:t("清晰不是一口气说完所有想法，而是让听者看见观点之间的骨架。","Clarity is not saying everything; it is making the links between ideas visible."),
    echoes:[
      {passageId:"p1",stage:t("前置基础","Foundation"),note:t("先确认发生了什么，再讨论它可能意味着什么。","Confirm what happened before exploring what it means.")},
      {passageId:"p7",stage:t("结构展开","Structured"),note:t("按“事实 → 判断 → 待确认问题”三段呈现，让讨论有落点。","Present facts, then judgment, then open questions so dialogue has concrete anchors.")},
      {passageId:"p9",stage:t("延伸收束","Synthesis"),note:t("好的阅读带来更好的问题，而不仅是记住更多结论。","Deep reading yields sharper questions, not merely more memorized conclusions.")}
    ]
  }
];

window.GRC_MARGINALIA={
  p1:{
    clarify:t("作者并非否定“解释”的价值，而是划出一条边界：观察到的行为属于事实，对动机的推论属于解释。把两者混在一起，对方听到的就不再是事件，而是指责。","The author is not banning interpretation—only drawing a line between observable behavior and inferred motive, so dialogue stays anchored to events rather than accusations."),
    unpack:t("论证结构：① 用“迟到十分钟”给出极简反差样本 → ② 指出混淆两者的后果（讨论从事件滑向人身判断）→ ③ 提出目标：察觉解释发生的瞬间并留出修正空间。","Argument structure: (1) Contrasts a concrete observable event with a motive guess; (2) Shows the failure mode when both merge; (3) Reframes clarity as noticing when interpretation begins."),
    question:t("回想你最近一次感到被误解的对话：对方说出的是你可确认的“事实”，还是他直接跳到结论的“解释”？","Recall a recent misunderstanding: did the other person state an observable fact, or jump straight to an interpretation of your intent?"),
    clueParaIdx:2,
    clue:t("先留意第三段最后一句：作者有没有要求我们“彻底消除解释”？答案就藏在对“空间”二字的强调里。","Look closely at the final sentence of paragraph 3: does the author ask us to eliminate interpretation, or to notice it?")
  },
  p2:{
    clarify:t("大脑天生讨厌信息空白，因此会调用旧经验做“自动补全”。速度很快，但代价是把过去的情境直接套在了眼前的人身上。","Our minds dislike missing context and auto-complete gaps from past experience—fast, yet prone to projecting old situations onto new people."),
    unpack:t("论证结构：① 解释第一印象为何必然迅速形成 → ② 给出一个可操作的缓冲动作：列出替代解释 + 寻找可区分的证据。","Argument structure: (1) Explains why first impressions form automatically; (2) Offers a concrete brake: generate alternatives and ask what evidence separates them."),
    question:t("如果把你对某个同事/朋友的“第一解释”强行写出另外 2 种同样合理的可能，原本笃定的判断会松动吗？","If you forced yourself to write two equally plausible alternative explanations for someone's recent action, would your certainty shift?"),
    clue:t("核心在于注意力流向：是拿新信息去“证明自己没错”，还是拿新信息去“区分不同可能”？","Watch where attention goes: confirming an initial guess, or distinguishing between competing possibilities?")
  },
  p3:{
    clarify:t("很多人不敢认真听反对意见，是潜意识里把“我听懂你了”等同于“我得按你说的办”。拆开这两步，倾听才会变得安全。","Many resist listening to opposing views because they equate 'I understand you' with 'I must agree.' Separating the two makes listening safe."),
    unpack:t("论证结构：① 切割“理解”与“认同” → ② 指出急于回应的盲区（只挑与自己立场相关的词听）→ ③ 把“复述”重定义为确认重点，而非鹦鹉学舌。","Argument structure: (1) Decouples understanding from agreement; (2) Diagnoses selective hearing; (3) Redefines reflection as checking what matters most."),
    question:t("在一次分歧中，如果要求你在反驳前先用自己的话复述对方最在乎的点并得到对方点头，对话会怎么变？","In a disagreement, what would change if you had to summarize the other person's core concern to their satisfaction before replying?"),
    clue:t("想想时间顺序：先完整看见对方的依据，会不会削弱你的独立判断，还是反而让判断更有底气？","Think about sequence: does understanding first weaken independent judgment, or strengthen its foundation?")
  },
  p4:{
    clarify:t("“方案 A 还是方案 B”是立场，“不能延期、不能掉质量”才是需要。立场往往二选一，而需要常常可以同时被照顾。","'Plan A vs. Plan B' is a position; 'cannot slip the deadline or drop quality' is a need. Positions collide, while needs can often be reconciled."),
    unpack:t("论证结构：① 用常见职场对立场景破题 → ② 揭示立场争论为何容易陷入输赢博弈 → ③ 把讨论焦点从“谁赢”转向“哪些条件必须被满足”。","Argument structure: (1) Opens with a familiar workplace clash; (2) Shows why position-fighting turns zero-sum; (3) Pivots the debate toward shared constraints."),
    question:t("你最近卡住的一次方案争执，双方死守的分别是“具体做法”，还是背后还没说透的“风险担忧”？","In your last stalled debate, were both sides defending specific tactics, or unspoken fears underneath them?"),
    clue:t("理解对方的需要并不等于立刻达成一致——它真正改变的是“我们到底在讨论什么”。","Understanding needs does not magically erase disagreement—it changes what the conversation is actually about.")
  },
  p5:{
    clarify:t("表面安静不等于在倾听。如果脑子里一直在打下一句反驳的草稿，耳朵其实只处于待机状态。","Quietly waiting your turn is not listening. If you are rehearsing your rebuttal, your attention has already left the speaker."),
    unpack:t("论证结构：① 揭穿“伪倾听” → ② 给出三个可捕捉的倾听锚点（重复词、强调的影响、未直说的顾虑）→ ③ 区分“诱导性提问”与“开放式提问”。","Argument structure: (1) Exposes performative listening; (2) Names three concrete cues to track; (3) Contrasts leading questions with open ones."),
    question:t("你上次问出“你是不是觉得……”的时候，你是真的好奇，还是已经在替对方写好了答案？","The last time you asked 'Don't you think…?', were you genuinely curious, or steering toward a pre-written answer?"),
    clue:t("顺着对方反复提到的那个词往下问具体环节和影响，往往比直接给建议更有效。","Following the exact phrase someone repeats—and asking what it affects—unlocks far more context than jumping to advice.")
  },
  p6:{
    clarify:t("高频抽象词（压力大、太复杂、不靠谱）是沟通里最隐蔽的幻觉：双方说着同一个词，脑海里放着两部完全不同的电影。","Abstract shorthand ('too much pressure', 'too complex') creates a subtle illusion: two people using the same word while picturing entirely different realities."),
    unpack:t("论证结构：① 拆解“压力很大”背后的多重可能 → ② 给出最短的落地路径：要一个最近发生的具体例子 + 它实际影响了什么。","Argument structure: (1) Unpacks one familiar phrase into multiple distinct causes; (2) Offers a simple grounding move: ask for one recent concrete example."),
    question:t("如果团队里有人说“这个流程太重了”，你会直接删步骤，还是先请他指认最近一次卡住他的具体界面？","If a teammate says 'this process is too heavy,' would you cut steps immediately, or ask which exact moment slowed them down this week?"),
    clue:t("对比三个选项的语气：哪一句没有预设评判，而是把抽象感受拉回了具体事实？","Compare the framing of the three questions: which one avoids judgment and brings an abstract feeling back to concrete events?")
  },
  p7:{
    clarify:t("信息堆砌不等于清晰。听众最累的不是内容多，而是分不清你哪句是既定事实、哪句是个人推测、哪句需要他一起拍板。","More detail is not clarity. Listeners get exhausted when they cannot tell which sentence is observed fact, which is personal judgment, and which needs their input."),
    unpack:t("论证结构：① 否定“一次说完=清晰” → ② 提出三层骨架（事实 → 判断 → 待确认问题）→ ③ 说明其真实价值：给不同意见提供具体落点。","Argument structure: (1) Rejects completeness as clarity; (2) Proposes a three-part spine (facts → judgment → open questions); (3) Explains how it anchors productive disagreement."),
    question:t("翻开你上一封重要汇报或群消息，里面是不是把“我看到的”和“我觉得的”混在了同一句话里？","Look at your last important update: did you blend what you observed and what you concluded into the same sentence?"),
    clue:t("清晰表达的首要目标不是“一次说服”，而是让双方先看清讨论的骨架。","Clear expression aims first to make the structure of the conversation visible, not to win in a single shot.")
  },
  p8:{
    clarify:t("很多看似水火不容的意见（如效率 vs. 稳定），本质是各自守着一种重要价值。急着判谁对谁错，反而会丢掉另一半关键条件。","Clashes like speed vs. stability rarely mean one side is wrong; each protects a real value. Rushing to pick a winner discards half the constraints."),
    unpack:t("论证结构：① 打破“差异=冲突”的二元假设 → ② 用效率/稳定示例转入条件与优先级 → ③ 提出更高阶的沟通目标：把差异说清楚，再决定协调或保留。","Argument structure: (1) Reframes difference from conflict to complementarity; (2) Illustrates with efficiency vs. stability; (3) Clarifies trade-offs before deciding."),
    question:t("在你需要做取舍的项目里，你更习惯“快速统一口径”，还是先把彼此最不能让步的底线摊在桌面上？","When facing a tough trade-off, do you push for quick consensus, or lay out each side's non-negotiable constraints first?"),
    clue:t("记住本段金句：理解差异，并不意味着必须消除差异。","Hold onto the anchor quote: understanding differences does not mean eliminating them.")
  },
  p9:{
    clarify:t("全篇收束点：前面九段不是一套按部就班的 Checklist，而是一组随时可以切回去对照的观察透镜。","The closing turn: these nine passages are not a rigid checklist, but a set of lenses you can return to whenever a real conversation gets tangled."),
    unpack:t("论证结构：① 将前八段收束为三条主线（事实与解释 / 倾听情境 / 结构表达）→ ② 把阅读终点从“记住结论”转向“带走更好的问题”。","Argument structure: (1) Synthesizes the three chapters into three reusable lenses; (2) Shifts the goal of reading from memorizing answers to asking sharper questions."),
    question:t("读完这九段后，哪一个概念最能照见你最近正在经历的一段真实沟通？试着在下方手记里写下一句。","After reading all nine passages, which single lens best illuminates a real conversation you are having right now? Capture one line in your journal below."),
    clue:t("这里没有标准答案——挑一个你最想回看重读的维度，顺着概念回声再走一遍原文。","There is no single right answer here—pick the lens you want to revisit and trace how it echoes back to earlier chapters.")
  }
};
})();
