"use strict";

/* =====================================================================
   1. THE 22 CARDS
   theme: heart | power | inner | change | joy   (used to compare cards)
   mood:  bright | still | storm                 (used to link card 1 to 2)
   Card 1 shows positive + funny, card 2 shows prediction + challenge,
   card 3 shows advice + funny. "gift" and "motto" feed the final reading.
   ===================================================================== */
const CARDS = [
  {
    numeral: "0", theme: "joy", mood: "bright",
    en: {
      name: "The Fool",
      symbol: "Beginnings, trust, and a step taken before the map is finished.",
      gift: "a brave first step",
      positive: "You are lighter than you were last year, and it makes you willing to try things.",
      challenge: "Enthusiasm is not a plan. Look down before you leap, at least once.",
      prediction: "Something new will ask for a yes before you feel ready. A small yes is enough to begin.",
      advice: "Start the thing badly. You can be impressive later.",
      funny: "The dog in this card is always trying to warn someone. Be nice to your group chat.",
      motto: "Begin before you feel ready.",
    },
    ko: {
      name: "바보",
      symbol: "시작과 믿음, 지도가 완성되기 전에 내딛는 한 걸음.",
      gift: "용감한 첫걸음",
      positive: "작년보다 마음이 가벼워져서 무엇이든 해 볼 용기가 생겨요.",
      challenge: "의욕은 계획이 아니에요. 뛰기 전에 한 번쯤은 아래를 보세요.",
      prediction: "준비가 덜 됐는데 새로운 일이 먼저 손을 내밀 거예요. 작은 '네' 한마디면 충분해요.",
      advice: "서툴러도 일단 시작하세요. 멋있는 건 나중에 해도 돼요.",
      funny: "이 카드 속 강아지는 늘 누군가를 말리고 있어요. 단톡방 친구들 말도 좀 들어 주세요.",
      motto: "준비되기 전에 시작해도 괜찮아요.",
    },
  },
  {
    numeral: "I", theme: "power", mood: "bright",
    en: {
      name: "The Magician",
      symbol: "Skill, focus, and turning what you have into what you want.",
      gift: "the skill already in your hands",
      positive: "You have more tools than you give yourself credit for, and this year you use them.",
      challenge: "Doing ten things cleverly can still mean finishing none of them.",
      prediction: "A talent you treat as ordinary will turn out to be the useful one.",
      advice: "Pick one project and give it your real attention.",
      funny: "It isn't magic. It's you, finally closing the other forty tabs.",
      motto: "You already have what you need to start.",
    },
    ko: {
      name: "마법사",
      symbol: "재능과 집중, 가진 것을 원하는 것으로 바꾸는 힘.",
      gift: "이미 손에 쥔 재능",
      positive: "생각보다 가진 도구가 많아요. 올해는 드디어 그걸 꺼내 쓰게 돼요.",
      challenge: "열 가지를 재치 있게 벌여 놓고 하나도 못 끝낼 수 있어요.",
      prediction: "별것 아니라고 여기던 재능이 알고 보니 가장 쓸모 있는 재능이 될 거예요.",
      advice: "하나만 골라서 진심으로 집중해 보세요.",
      funny: "마법이 아니에요. 드디어 창 마흔 개를 닫은 당신이에요.",
      motto: "시작에 필요한 것은 이미 다 있어요.",
    },
  },
  {
    numeral: "II", theme: "inner", mood: "still",
    en: {
      name: "The High Priestess",
      symbol: "Intuition, secrets, and the quiet knowledge behind the curtain.",
      gift: "an intuition worth trusting",
      positive: "You notice what others miss, and this year you stop talking yourself out of it.",
      challenge: "People can't answer a question you only asked in your head.",
      prediction: "Something hidden will make sense at last, probably on an ordinary Tuesday.",
      advice: "Wait one night before you reply. The better answer arrives in the morning.",
      funny: "You knew. You always knew. You just wanted three friends to confirm it.",
      motto: "Listen to the quiet voice first.",
    },
    ko: {
      name: "여사제",
      symbol: "직감과 비밀, 커튼 뒤에 있는 조용한 지혜.",
      gift: "믿어도 되는 직감",
      positive: "남들이 놓치는 것을 알아채는 눈이 있어요. 올해는 그 느낌을 스스로 부정하지 않게 돼요.",
      challenge: "속으로만 물어본 질문에는 아무도 대답해 줄 수 없어요.",
      prediction: "가려져 있던 일이 마침내 이해될 거예요. 아마 아주 평범한 화요일에요.",
      advice: "답장하기 전에 하룻밤만 기다리세요. 더 좋은 답은 아침에 와요.",
      funny: "이미 알고 있었잖아요. 친구 세 명에게 확인받고 싶었을 뿐이죠.",
      motto: "가장 조용한 목소리를 먼저 들어 보세요.",
    },
  },
  {
    numeral: "III", theme: "heart", mood: "bright",
    en: {
      name: "The Empress",
      symbol: "Care, beauty, and things that grow because someone tended them.",
      gift: "a season of growth",
      positive: "What you look after will flourish, and that includes you.",
      challenge: "You can't water everyone else's garden and wonder why yours is dry.",
      prediction: "Something you have been patient with will finally bloom where people can see it.",
      advice: "Make one corner of your life beautiful for no reason at all.",
      funny: "Yes, buying flowers for yourself counts. No, a fifth plant does not fix everything.",
      motto: "Grow slowly, and bloom anyway.",
    },
    ko: {
      name: "여황제",
      symbol: "돌봄과 아름다움, 누군가의 손길로 자라나는 것들.",
      gift: "무럭무럭 자라는 계절",
      positive: "정성을 들인 것은 활짝 피어나요. 당신 자신도 마찬가지예요.",
      challenge: "남의 정원에만 물을 주면서 내 정원이 왜 마르는지 궁금해하지 마세요.",
      prediction: "오래 참고 기다린 일이 드디어 모두가 볼 수 있는 곳에서 꽃을 피울 거예요.",
      advice: "아무 이유 없이 생활의 한구석을 예쁘게 꾸며 보세요.",
      funny: "나에게 꽃을 선물하는 건 좋아요. 하지만 다섯 번째 화분이 모든 걸 해결해 주진 않아요.",
      motto: "천천히 자라도 꽃은 피어요.",
    },
  },
  {
    numeral: "IV", theme: "power", mood: "still",
    en: {
      name: "The Emperor",
      symbol: "Structure, steadiness, and the comfort of a good boundary.",
      gift: "a steady foundation",
      positive: "You become the person who actually has a plan, and it suits you.",
      challenge: "Being in charge doesn't mean carrying it alone.",
      prediction: "You will be trusted with something, and you will handle it better than you expect.",
      advice: "Choose one rule that protects your time, and keep it.",
      funny: "Your calendar will be color-coded. You will bring it up at dinner.",
      motto: "Build it well, then rest on it.",
    },
    ko: {
      name: "황제",
      symbol: "질서와 안정, 건강한 경계선이 주는 편안함.",
      gift: "흔들리지 않는 토대",
      positive: "올해는 정말로 계획이 있는 사람이 돼요. 그리고 꽤 잘 어울려요.",
      challenge: "책임을 맡았다고 혼자 다 짊어질 필요는 없어요.",
      prediction: "누군가 중요한 일을 맡길 거예요. 예상보다 훨씬 잘 해낼 거예요.",
      advice: "내 시간을 지켜 줄 규칙 하나를 정하고 꼭 지키세요.",
      funny: "캘린더를 색깔별로 정리하게 될 거예요. 저녁 먹으면서 자랑도 할 거고요.",
      motto: "튼튼하게 짓고, 그 위에서 푹 쉬세요.",
    },
  },
  {
    numeral: "V", theme: "inner", mood: "still",
    en: {
      name: "The Hierophant",
      symbol: "Teachers, tradition, and wisdom that gets handed down.",
      gift: "a teacher at the right moment",
      positive: "You learn quickly this year, because you are finally asking the right people.",
      challenge: "A rule being old doesn't make it right for you.",
      prediction: "A mentor, a class or one good conversation will save you months of guessing.",
      advice: "Ask for help earlier than feels necessary.",
      funny: "Your mother was right about at least one thing. The cards decline to say which.",
      motto: "Learn the rules, then choose yours.",
    },
    ko: {
      name: "교황",
      symbol: "스승과 전통, 대를 이어 전해지는 지혜.",
      gift: "꼭 필요할 때 만나는 스승",
      positive: "드디어 물어봐야 할 사람에게 묻기 시작해서 배우는 속도가 빨라져요.",
      challenge: "오래된 규칙이라고 해서 나에게도 맞는 건 아니에요.",
      prediction: "좋은 멘토나 수업, 아니면 대화 한 번이 몇 달의 헤맴을 줄여 줄 거예요.",
      advice: "필요하다고 느끼기 조금 전에 도움을 청하세요.",
      funny: "엄마 말씀이 적어도 하나는 맞았어요. 무엇인지는 카드가 말해 주지 않네요.",
      motto: "규칙을 배운 다음, 나의 규칙을 고르세요.",
    },
  },
  {
    numeral: "VI", theme: "heart", mood: "bright",
    en: {
      name: "The Lovers",
      symbol: "Connection, honesty, and a choice made with the whole heart.",
      gift: "a connection that feels honest",
      positive: "You are easier to know this year, and the right people come closer.",
      challenge: "Choosing nothing is also a choice, and it has terrible taste.",
      prediction: "A bond will deepen, whether that's romance, friendship or peace with yourself.",
      advice: "Say the kind thing out loud while they're still in the room.",
      funny: "Someone may be thinking of you. It may also be the delivery driver.",
      motto: "Choose what lets you be yourself.",
    },
    ko: {
      name: "연인",
      symbol: "인연과 솔직함, 온 마음으로 내리는 선택.",
      gift: "솔직해서 편안한 인연",
      positive: "올해는 마음을 조금 더 열게 되고, 그만큼 좋은 사람들이 가까이 와요.",
      challenge: "아무것도 고르지 않는 것도 선택이에요. 대체로 안목이 없는 선택이죠.",
      prediction: "사랑이든 우정이든 나 자신과의 화해든, 한 관계가 깊어질 거예요.",
      advice: "다정한 말은 그 사람이 곁에 있을 때 소리 내어 하세요.",
      funny: "누군가 당신을 생각하고 있어요. 택배 기사님일 수도 있고요.",
      motto: "나답게 있을 수 있는 쪽을 고르세요.",
    },
  },
  {
    numeral: "VII", theme: "power", mood: "bright",
    en: {
      name: "The Chariot",
      symbol: "Willpower, direction, and momentum you steer yourself.",
      gift: "momentum you can steer",
      positive: "Once you decide, things move. This year you decide faster.",
      challenge: "Speed feels like progress, even when you've missed the exit.",
      prediction: "A stalled plan will start rolling, and there may be real travel involved.",
      advice: "Set the destination first, then the playlist.",
      funny: "You will be unstoppable. Please still stop at red lights.",
      motto: "Hold the reins and keep going.",
    },
    ko: {
      name: "전차",
      symbol: "의지와 방향, 스스로 운전하는 추진력.",
      gift: "내가 운전하는 추진력",
      positive: "마음을 정하면 일이 움직여요. 올해는 마음을 더 빨리 정하게 돼요.",
      challenge: "속도는 출구를 지나쳤을 때도 발전처럼 느껴져요.",
      prediction: "멈춰 있던 계획이 굴러가기 시작해요. 진짜 여행이 따라올지도 몰라요.",
      advice: "목적지를 먼저 정하고, 플레이리스트는 그다음에 고르세요.",
      funny: "아무도 당신을 막을 수 없어요. 그래도 빨간불에는 멈춰 주세요.",
      motto: "고삐를 잡고 계속 나아가세요.",
    },
  },
  {
    numeral: "VIII", theme: "heart", mood: "bright",
    en: {
      name: "Strength",
      symbol: "Gentle courage, patience, and a lion that trusts you.",
      gift: "a gentle kind of courage",
      positive: "You stay soft in situations that used to make you hard, and it works.",
      challenge: "Being strong all the time is just being tired with good posture.",
      prediction: "You will handle a difficult moment calmly, and surprise yourself most of all.",
      advice: "Be as patient with yourself as you are with your favorite person.",
      funny: "You will tame the lion. The inbox remains wild.",
      motto: "Soft is not the same as weak.",
    },
    ko: {
      name: "힘",
      symbol: "부드러운 용기와 인내, 나를 믿어 주는 사자.",
      gift: "부드러운 용기",
      positive: "예전 같으면 날을 세웠을 순간에도 부드럽게 넘기고, 그게 통해요.",
      challenge: "늘 강한 척하는 건 자세만 좋은 피로예요.",
      prediction: "어려운 순간을 차분하게 넘기고, 누구보다 스스로 놀라게 될 거예요.",
      advice: "가장 좋아하는 사람을 대하듯 나에게도 너그러워지세요.",
      funny: "사자는 길들일 수 있어요. 메일함은 여전히 야생이고요.",
      motto: "부드러운 것은 약한 것이 아니에요.",
    },
  },
  {
    numeral: "IX", theme: "inner", mood: "still",
    en: {
      name: "The Hermit",
      symbol: "Solitude, reflection, and a small lamp that lights the next step.",
      gift: "clarity found in quiet",
      positive: "Time alone does you good this year. You come back with answers.",
      challenge: "There's a line between resting and disappearing. Text someone back.",
      prediction: "A quiet stretch will show you what you actually want.",
      advice: "Protect one evening a week that belongs to nobody but you.",
      funny: "You will cancel plans and feel wonderful. You are allowed. Not every time.",
      motto: "One small light is enough for the next step.",
    },
    ko: {
      name: "은둔자",
      symbol: "고독과 성찰, 다음 한 걸음을 비추는 작은 등불.",
      gift: "고요 속에서 찾은 또렷함",
      positive: "올해는 혼자 있는 시간이 약이 돼요. 답을 들고 돌아오게 될 거예요.",
      challenge: "쉬는 것과 사라지는 것은 달라요. 답장은 해 주세요.",
      prediction: "조용한 시간이 정말로 원하는 것이 무엇인지 보여 줄 거예요.",
      advice: "일주일에 하루 저녁은 오직 나를 위해 비워 두세요.",
      funny: "약속을 취소하고 행복해질 거예요. 괜찮아요. 매번은 말고요.",
      motto: "다음 한 걸음에는 작은 불빛이면 충분해요.",
    },
  },
  {
    numeral: "X", theme: "change", mood: "storm",
    en: {
      name: "Wheel of Fortune",
      symbol: "Cycles, timing, and luck that refuses to sit still.",
      gift: "a turn of good timing",
      positive: "Things that were stuck begin to turn, and you are standing in the right place.",
      challenge: "You can't control the wheel. You can control how hard you grip it.",
      prediction: "A coincidence will rearrange your plans, and you will like the new version more.",
      advice: "Leave some space in the schedule for luck to land.",
      funny: "The universe is spinning the wheel. It has not read your planner.",
      motto: "Everything turns, including this.",
    },
    ko: {
      name: "운명의 수레바퀴",
      symbol: "순환과 타이밍, 가만히 있지 않는 행운.",
      gift: "절묘하게 도는 타이밍",
      positive: "막혀 있던 일이 돌기 시작하고, 마침 딱 좋은 자리에 서 있어요.",
      challenge: "수레바퀴를 조종할 수는 없어요. 얼마나 꽉 쥘지는 정할 수 있고요.",
      prediction: "우연 하나가 계획을 바꿔 놓을 텐데, 바뀐 쪽이 더 마음에 들 거예요.",
      advice: "행운이 내려앉을 수 있게 일정에 빈자리를 남겨 두세요.",
      funny: "우주가 수레바퀴를 돌리는 중이에요. 당신의 다이어리는 안 읽었대요.",
      motto: "모든 것은 돌고 돌아요. 지금 이 순간도요.",
    },
  },
  {
    numeral: "XI", theme: "power", mood: "still",
    en: {
      name: "Justice",
      symbol: "Truth, balance, and consequences that arrive on time.",
      gift: "a fair answer",
      positive: "You see clearly this year, and your decisions hold up well.",
      challenge: "Fairness includes being fair to yourself.",
      prediction: "Something that felt unequal will begin to even out, after one honest conversation.",
      advice: "Read the terms, ask the question, then decide.",
      funny: "You will be proven right. Try to be gracious for at least a minute.",
      motto: "Be honest, and let it balance.",
    },
    ko: {
      name: "정의",
      symbol: "진실과 균형, 제때 도착하는 결과.",
      gift: "공정한 대답",
      positive: "올해는 상황이 또렷하게 보이고, 내린 결정이 오래 단단해요.",
      challenge: "공정함에는 나에게 공정한 것도 포함돼요.",
      prediction: "솔직한 대화 한 번 뒤에 기울어 있던 일이 균형을 찾아갈 거예요.",
      advice: "조건을 읽고, 질문하고, 그다음에 결정하세요.",
      funny: "결국 당신 말이 맞았다고 밝혀져요. 1분만이라도 점잖게 있어 보세요.",
      motto: "솔직하면 균형은 따라와요.",
    },
  },
  {
    numeral: "XII", theme: "inner", mood: "still",
    en: {
      name: "The Hanged Man",
      symbol: "Pause, surrender, and the view from upside down.",
      gift: "a new way of seeing",
      positive: "You stop forcing things, and the answer walks over by itself.",
      challenge: "Waiting is wise until it becomes a hiding place.",
      prediction: "A delay will annoy you first and help you later.",
      advice: "Look at the problem from the other person's chair.",
      funny: "You are not procrastinating. You are gaining perspective, horizontally, on a sofa.",
      motto: "A pause is part of the path.",
    },
    ko: {
      name: "매달린 사람",
      symbol: "멈춤과 내려놓음, 거꾸로 보이는 풍경.",
      gift: "새로운 시선",
      positive: "억지로 밀어붙이기를 멈추면 답이 스스로 걸어와요.",
      challenge: "기다림은 지혜로워요. 숨는 곳이 되기 전까지는요.",
      prediction: "일이 늦어져서 처음엔 짜증 나겠지만 나중엔 오히려 도움이 될 거예요.",
      advice: "상대방의 자리에 앉아서 문제를 다시 보세요.",
      funny: "미루는 게 아니에요. 소파에 누워 새로운 관점을 얻는 중이죠.",
      motto: "멈춤도 길의 일부예요.",
    },
  },
  {
    numeral: "XIII", theme: "change", mood: "storm",
    en: {
      name: "Death",
      symbol: "Endings, release, and the space where new things land. Never literal.",
      gift: "a graceful ending that makes room",
      positive: "You are ready to put down something you outgrew a while ago.",
      challenge: "Keeping the door half open lets in a draft.",
      prediction: "One chapter will close gently, and the next one is better written.",
      advice: "Delete it, donate it or say goodbye to it. Then see how the room feels.",
      funny: "Relax. The only thing dying is a habit, and possibly your old phone.",
      motto: "Let it end, and see what arrives.",
    },
    ko: {
      name: "죽음",
      symbol: "마무리와 놓아줌, 새로운 것이 들어올 자리. 진짜 죽음을 뜻하지 않아요.",
      gift: "새 자리를 만드는 아름다운 마무리",
      positive: "이미 한참 전에 맞지 않게 된 것을 내려놓을 준비가 됐어요.",
      challenge: "문을 반쯤 열어 두면 찬바람만 들어와요.",
      prediction: "한 장이 조용히 끝나고, 다음 장은 훨씬 잘 쓰인 이야기일 거예요.",
      advice: "지우거나, 나누거나, 작별 인사를 하세요. 그리고 방이 어떻게 달라지는지 보세요.",
      funny: "안심하세요. 끝나는 건 오래된 습관 하나예요. 어쩌면 낡은 휴대폰도요.",
      motto: "끝나게 두세요. 새로운 것이 올 거예요.",
    },
  },
  {
    numeral: "XIV", theme: "heart", mood: "still",
    en: {
      name: "Temperance",
      symbol: "Balance, blending, and the right amount of everything.",
      gift: "an easy balance",
      positive: "You find a rhythm that lets you enjoy the year instead of surviving it.",
      challenge: "Moderation is lovely. Apply it to overthinking first.",
      prediction: "Two parts of your life that used to compete will start working together.",
      advice: "Change one small thing and give it a month.",
      funny: "Balance means a salad and a cake. The cards have checked.",
      motto: "A little, often, is plenty.",
    },
    ko: {
      name: "절제",
      symbol: "균형과 어우러짐, 모든 것의 알맞은 양.",
      gift: "편안한 균형",
      positive: "버티는 한 해가 아니라 즐기는 한 해로 만들어 줄 리듬을 찾게 돼요.",
      challenge: "적당함은 참 좋은 거예요. 생각이 너무 많을 때 먼저 써 보세요.",
      prediction: "늘 부딪치던 생활의 두 부분이 서로 돕기 시작할 거예요.",
      advice: "작은 것 하나만 바꾸고 한 달을 지켜보세요.",
      funny: "균형이란 샐러드와 케이크를 둘 다 먹는 거예요. 카드에게 확인했어요.",
      motto: "조금씩 자주, 그거면 충분해요.",
    },
  },
  {
    numeral: "XV", theme: "change", mood: "storm",
    en: {
      name: "The Devil",
      symbol: "Temptation, habit, and chains that were never locked.",
      gift: "freedom from an old habit",
      positive: "You know exactly what has a hold on you, which is half of getting free.",
      challenge: "If you have to hide it, you already know the answer.",
      prediction: "Something tempting will come back around. This time you will recognize its shoes.",
      advice: "Name the habit out loud. It gets smaller.",
      funny: "Your ex, your cart and your snooze button have all sent their regards.",
      motto: "The lock was open all along.",
    },
    ko: {
      name: "악마",
      symbol: "유혹과 습관, 사실은 잠긴 적 없는 사슬.",
      gift: "오래된 습관에서 벗어난 자유",
      positive: "무엇이 나를 붙잡는지 정확히 알고 있어요. 그걸로 이미 절반은 벗어난 거예요.",
      challenge: "숨겨야 하는 일이라면 답은 이미 알고 있는 거예요.",
      prediction: "유혹적인 무언가가 다시 찾아와요. 이번엔 신발만 보고도 알아볼 거예요.",
      advice: "그 습관의 이름을 소리 내어 말해 보세요. 조금 작아질 거예요.",
      funny: "전 애인, 장바구니, 알람 다시 울림 버튼이 안부를 전해 달래요.",
      motto: "자물쇠는 처음부터 열려 있었어요.",
    },
  },
  {
    numeral: "XVI", theme: "change", mood: "storm",
    en: {
      name: "The Tower",
      symbol: "Sudden truth, shake-ups, and what still stands afterward.",
      gift: "a truth that clears the air",
      positive: "You are better in a crisis than you think, and quick to rebuild.",
      challenge: "Don't defend a wall just because you painted it.",
      prediction: "A surprise will knock over a plan that was already wobbling. You will build better.",
      advice: "When something falls, save what matters and leave the rest on the floor.",
      funny: "Back up your files. This is less prophecy than common sense.",
      motto: "What is real will still be standing.",
    },
    ko: {
      name: "탑",
      symbol: "갑작스러운 진실과 흔들림, 그 뒤에도 남아 있는 것.",
      gift: "공기를 맑게 하는 진실",
      positive: "생각보다 위기에 강하고, 다시 일어서는 속도도 빨라요.",
      challenge: "직접 칠한 벽이라고 해서 끝까지 지킬 필요는 없어요.",
      prediction: "이미 흔들리던 계획 하나가 뜻밖의 일로 넘어질 수 있어요. 더 잘 지을 거예요.",
      advice: "무언가 무너지면 소중한 것만 챙기고 나머지는 바닥에 두세요.",
      funny: "파일은 꼭 백업하세요. 예언이라기보다는 상식이에요.",
      motto: "진짜는 끝까지 서 있어요.",
    },
  },
  {
    numeral: "XVII", theme: "joy", mood: "bright",
    en: {
      name: "The Star",
      symbol: "Hope, healing, and a wish said quietly.",
      gift: "hope that holds",
      positive: "Your optimism comes back, calmer than before and much harder to scare.",
      challenge: "A wish still needs you to get up and open the window.",
      prediction: "After a tiring stretch, something good will remind you why you kept going.",
      advice: "Tell one person what you're hoping for.",
      funny: "You are glowing. It might be hope. It might be the ring light.",
      motto: "Keep the small light on.",
    },
    ko: {
      name: "별",
      symbol: "희망과 회복, 조용히 말해 보는 소원.",
      gift: "쉽게 꺼지지 않는 희망",
      positive: "긍정적인 마음이 돌아와요. 전보다 차분하고, 웬만해선 겁먹지 않아요.",
      challenge: "소원을 빌었어도 일어나서 창문을 여는 건 직접 해야 해요.",
      prediction: "지친 시간이 지나고, 왜 계속해 왔는지 떠올리게 하는 좋은 일이 와요.",
      advice: "바라는 것을 딱 한 사람에게 이야기해 보세요.",
      funny: "얼굴에서 빛이 나요. 희망일 수도 있고, 조명일 수도 있어요.",
      motto: "작은 불빛을 켜 두세요.",
    },
  },
  {
    numeral: "XVIII", theme: "inner", mood: "storm",
    en: {
      name: "The Moon",
      symbol: "Dreams, uncertainty, and shapes that look scarier at night.",
      gift: "a calm walk through the unknown",
      positive: "Your imagination is powerful this year. Give it a job.",
      challenge: "Not every silence is about you.",
      prediction: "A confusing situation will clear up once you stop filling the gaps with guesses.",
      advice: "Never decide anything important after midnight.",
      funny: "You will invent a whole argument in the shower and win it.",
      motto: "It looks clearer in the morning.",
    },
    ko: {
      name: "달",
      symbol: "꿈과 불확실함, 밤이라서 더 무서워 보이는 그림자.",
      gift: "낯선 길을 차분히 걷는 마음",
      positive: "올해는 상상력이 대단해요. 할 일을 하나 맡겨 주세요.",
      challenge: "모든 침묵이 나 때문은 아니에요.",
      prediction: "빈칸을 추측으로 채우는 걸 멈추면 헷갈리던 상황이 맑아질 거예요.",
      advice: "중요한 결정은 자정이 지난 뒤에 하지 마세요.",
      funny: "샤워하다가 혼자 말다툼을 시작해서 이길 거예요.",
      motto: "아침이 되면 더 또렷하게 보여요.",
    },
  },
  {
    numeral: "XIX", theme: "joy", mood: "bright",
    en: {
      name: "The Sun",
      symbol: "Joy, warmth, and nothing to hide.",
      gift: "warm, uncomplicated joy",
      positive: "People feel better around you this year, and you feel better too.",
      challenge: "You don't have to be sunny on every single day.",
      prediction: "A simple, happy moment will turn out to be the one you remember.",
      advice: "Celebrate small wins at full volume.",
      funny: "You will be radiant. Wear sunscreen.",
      motto: "Let yourself enjoy it.",
    },
    ko: {
      name: "태양",
      symbol: "기쁨과 따뜻함, 숨길 것 없는 마음.",
      gift: "따뜻하고 단순한 기쁨",
      positive: "올해는 곁에 있는 사람들이 기분 좋아지고, 당신도 그래요.",
      challenge: "매일매일 햇살 같을 필요는 없어요.",
      prediction: "소박하고 행복한 순간 하나가 가장 오래 기억에 남을 거예요.",
      advice: "작은 성공도 아주 크게 축하하세요.",
      funny: "눈부시게 빛날 거예요. 선크림은 바르세요.",
      motto: "마음껏 즐겨도 괜찮아요.",
    },
  },
  {
    numeral: "XX", theme: "change", mood: "storm",
    en: {
      name: "Judgement",
      symbol: "Awakening, second chances, and answering your own call.",
      gift: "a second chance",
      positive: "You forgive an old version of yourself, and it frees up a lot of room.",
      challenge: "Reviewing the past is useful. Moving back in is not.",
      prediction: "An old dream or an unfinished idea will knock again. This time you are ready.",
      advice: "Go back to one thing you gave up too early.",
      funny: "You will remember something embarrassing from 2016. Nobody else does.",
      motto: "It is not too late to answer.",
    },
    ko: {
      name: "심판",
      symbol: "깨어남과 두 번째 기회, 내 안의 부름에 답하는 일.",
      gift: "두 번째 기회",
      positive: "예전의 나를 용서하고 나면 마음에 자리가 많이 생겨요.",
      challenge: "과거를 돌아보는 건 좋아요. 다시 이사 가는 건 말고요.",
      prediction: "오래된 꿈이나 끝내지 못한 아이디어가 다시 문을 두드려요. 이번엔 준비가 됐어요.",
      advice: "너무 일찍 포기했던 일 하나로 돌아가 보세요.",
      funny: "2016년의 창피한 일이 갑자기 떠오를 거예요. 다른 사람은 아무도 기억 못 해요.",
      motto: "대답하기에 아직 늦지 않았어요.",
    },
  },
  {
    numeral: "XXI", theme: "joy", mood: "bright",
    en: {
      name: "The World",
      symbol: "Completion, celebration, and a circle that closes.",
      gift: "a finish worth celebrating",
      positive: "The pieces fit this year. You can see how far you've come.",
      challenge: "Don't rush to the next goal before you've enjoyed this one.",
      prediction: "You will finish something that matters, and the world will feel a little bigger.",
      advice: "Mark the ending properly. Take the photo.",
      funny: "You will complete a journey. Your laundry, sadly, is eternal.",
      motto: "Look how far you have come.",
    },
    ko: {
      name: "세계",
      symbol: "완성과 축하, 마침내 이어지는 원.",
      gift: "축하받을 만한 완성",
      positive: "올해는 조각들이 맞아떨어져요. 얼마나 멀리 왔는지 보일 거예요.",
      challenge: "이번 성취를 즐기기도 전에 다음 목표로 달려가지 마세요.",
      prediction: "중요한 일 하나를 끝내고, 세상이 조금 더 넓게 느껴질 거예요.",
      advice: "마무리를 제대로 기념하세요. 사진도 꼭 찍고요.",
      funny: "긴 여정을 완성하게 돼요. 안타깝게도 빨래는 영원하지만요.",
      motto: "얼마나 멀리 왔는지 한번 보세요.",
    },
  },
];

/* =====================================================================
   2. ILLUSTRATIONS (drawn in code, so there are no image files to load)
   Every card is a little character. face() gives them their expression.
   ===================================================================== */
const OLIVE = "#968C68";
const ROSE = "#CB9182";
const SAND = "#E1C2A4";
const MAUVE = "#A28381";
const CREAM = "#FFF6EA";
const COCOA = "#4B3431";
const INK = "#2E1F1E";

// Each theme has its own background color.
const THEME_COLOR = { heart: ROSE, power: OLIVE, inner: MAUVE, change: COCOA, joy: SAND };

const solid = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, color = INK, width = 6) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, rx, ry, fill, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const circle = (x, y, r, fill) => oval(x, y, r, r, fill);
const box = (x, y, w, h, r, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const move = (x, y, rotate, inner, scale = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${inner}</g>`;
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");

// A soft star with rounded points.
const star = (x, y, r, fill, rotate = 0) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const d = i % 2 ? 20 : 38;
    return `${(Math.cos(a) * d).toFixed(1)},${(Math.sin(a) * d).toFixed(1)}`;
  }).join(" ");
  return move(x, y, rotate, `<polygon points="${points}" fill="${fill}" stroke="${fill}" stroke-width="20" stroke-linejoin="round"/>`, r / 48);
};
const heart = (x, y, size, fill, rotate = 0) => move(x, y, rotate,
  `<path d="M0 36C-46 8-42-28-20-28C-8-28 0-18 0-12C0-18 8-28 20-28C42-28 46 8 0 36Z" fill="${fill}" stroke="${fill}" stroke-width="10" stroke-linejoin="round"/>`, size);
const cloud = (x, y, size, fill) => move(x, y, 0,
  circle(-28, 4, 20, fill) + circle(0, -8, 28, fill) + circle(28, 4, 20, fill) + box(-46, 2, 92, 22, 11, fill), size);
const petals = (n, x, y, distance, rx, ry, fill) =>
  repeat(n, (i) => move(x, y, (360 / n) * i, oval(0, -distance, rx, ry, fill)));

const EYE = (x) => oval(x, 0, 4.6, 6.2, INK, 'class="eye"') + circle(x + 1.6, -2.4, 1.6, CREAM);
const FACES = {
  open: EYE(-15) + EYE(15) + line("M-6 10Q0 16 6 10", INK, 3.4),
  happy: line("M-21 2Q-15-7-9 2M9 2Q15-7 21 2", INK, 3.6) + solid("M-8 8H8Q7 20 0 20Q-7 20-8 8Z", INK),
  sleep: line("M-21-1Q-15 6-9-1M9-1Q15 6 21-1", INK, 3.6) + oval(0, 12, 3.4, 2.8, INK),
  wow: circle(-15, 0, 5.6, INK) + circle(15, 0, 5.6, INK) + circle(-13, -2, 1.9, CREAM) + circle(17, -2, 1.9, CREAM) + oval(0, 15, 4.6, 6, INK),
  wink: EYE(-15) + line("M9 1Q15-7 21 1M-6 10Q0 17 7 9", INK, 3.6),
};
const face = (x, y, size = 1, mood = "open", cheek = ROSE) =>
  move(x, y, 0, oval(-27, 10, 6.5, 4.4, cheek) + oval(27, 10, 6.5, 4.4, cheek) + FACES[mood], size);

const ART = [
  // 0 The Fool: strolling off a cliff, very cheerful about it
  circle(158, 52, 20, CREAM) + solid("M0 262V204H104Q122 204 116 222L106 262Z", OLIVE) + line("M126 146L58 58", INK, 5) +
    circle(52, 54, 22, ROSE) + circle(46, 48, 4, CREAM) + circle(60, 56, 4, CREAM) + line("M84 172L74 200M112 172L132 190") +
    oval(70, 202, 13, 7, INK) + move(138, 192, -25, oval(0, 0, 13, 7, INK)) + oval(100, 132, 46, 48, CREAM) + face(106, 124, 1.05, "happy"),
  // 1 The Magician: a star out of a hat
  star(38, 62, 13, CREAM, 12) + star(164, 48, 10, SAND, -10) + star(168, 122, 14, CREAM, 14) + star(100, 98, 54, SAND, -6) + face(100, 98, 1, "wow") +
    box(56, 146, 88, 76, 12, INK) + box(56, 196, 88, 14, 0, ROSE) + oval(100, 146, 62, 12, COCOA) + solid("M64 142Q100 156 136 142L132 128H68Z", SAND) + oval(100, 223, 66, 11, INK),
  // 2 The High Priestess: a moon behind the curtain
  circle(100, 132, 60, CREAM) + face(100, 134, 1.15, "open") + solid("M72 60A28 28 0 0 0 128 60A36 36 0 0 1 72 60Z", SAND) +
    solid("M0 0H86C84 70 60 90 44 262H0Z", ROSE) + solid("M200 0H114C116 70 140 90 156 262H200Z", ROSE) +
    line("M30 0C30 90 20 150 14 262M170 0C170 90 180 150 186 262", MAUVE, 5) + star(100, 224, 13, SAND),
  // 3 The Empress: a flower who knows her worth
  line("M100 160V262", OLIVE, 12) + move(70, 222, 35, oval(0, 0, 32, 15, OLIVE)) + move(130, 222, -35, oval(0, 0, 32, 15, OLIVE)) +
    petals(9, 100, 122, 44, 19, 27, CREAM) + circle(100, 122, 40, SAND) + face(100, 120, 1, "happy") + solid("M76 56L70 24L88 38L100 18L112 38L130 24L124 56Z", INK),
  // 4 The Emperor: a crown on a cushion
  box(28, 178, 144, 48, 24, ROSE) + circle(30, 202, 9, CREAM) + circle(170, 202, 9, CREAM) +
    `<path d="M48 176L38 88L74 116L100 66L126 116L162 88L152 176Z" fill="${SAND}" stroke="${SAND}" stroke-width="14" stroke-linejoin="round"/>` +
    circle(36, 78, 12, CREAM) + circle(100, 54, 14, CREAM) + circle(164, 78, 12, CREAM) + face(100, 142, 1.15, "wink"),
  // 5 The Hierophant: a book that has read you
  star(100, 52, 20, SAND) + star(46, 70, 9, CREAM) + star(154, 70, 9, CREAM) +
    solid("M100 118C78 98 42 96 22 106V204C44 194 78 196 100 214C122 196 156 194 178 204V106C158 96 122 98 100 118Z", INK) +
    solid("M100 108C78 90 48 88 30 96V190C50 182 80 184 100 200C120 184 150 182 170 190V96C152 88 122 90 100 108Z", CREAM) + line("M100 170V198", SAND, 5) +
    face(100, 136, 1.2, "open") + circle(0, 0, 0, INK) + `<g fill="none" stroke="${INK}" stroke-width="4"><circle cx="82" cy="136" r="16"/><circle cx="118" cy="136" r="16"/></g>`,
  // 6 The Lovers: leaning in
  heart(140, 122, 1.3, SAND, 14) + face(147, 112, 0.85, "happy") + heart(64, 160, 1.4, CREAM, -12) + face(60, 154, 0.95, "wink") +
    heart(72, 72, 0.4, INK, -10) + heart(34, 96, 0.24, CREAM, -14) + heart(112, 48, 0.24, CREAM, 14) + oval(100, 222, 62, 7, MAUVE),
  // 7 The Chariot: small car, large ambitions
  line("M8 108H34M2 136H24M12 164H30", CREAM, 6) + star(152, 52, 16, SAND, 12) + line("M136 100V60", INK, 5) + solid("M64 124C68 88 84 84 104 84S146 92 150 124Z", INK) +
    solid("M78 118C81 100 90 97 102 97V118ZM112 97C126 98 134 104 137 118H112Z", CREAM) + box(38, 114, 136, 66, 30, ROSE) + face(112, 138, 1.05, "happy", CREAM) +
    circle(70, 184, 23, INK) + circle(144, 184, 23, INK) + circle(70, 184, 9, SAND) + circle(144, 184, 9, SAND) + line("M20 212H180", COCOA, 6),
  // 8 Strength: the lion is being brave and gentle
  petals(12, 100, 132, 58, 21, 25, COCOA) + circle(62, 88, 15, SAND) + circle(138, 88, 15, SAND) + circle(100, 134, 55, SAND) +
    face(100, 128, 1.3, "sleep") + solid("M91 132H109Q107 143 100 143Q93 143 91 132Z", INK) + line("M56 146H38M58 156L42 162M144 146H162M142 156L158 162", CREAM, 3.5) + heart(100, 34, 0.36, CREAM),
  // 9 The Hermit: a lantern, happily alone
  `<circle cx="100" cy="142" r="86" fill="${CREAM}" opacity=".28"/>` + line("M70 88C70 34 130 34 130 88", INK, 7) + box(62, 78, 76, 20, 10, INK) + box(54, 96, 92, 100, 26, SAND) +
    box(66, 108, 68, 76, 18, CREAM) + face(100, 142, 1, "open") + box(48, 190, 104, 20, 10, INK) + star(28, 60, 9, CREAM) + star(174, 74, 11, CREAM),
  // 10 Wheel of Fortune: dizzy, but optimistic
  repeat(8, (i) => move(100, 134, i * 45, solid("M0 0L-30.6-73.9A80 80 0 0 1 30.6-73.9Z", [ROSE, CREAM, OLIVE, SAND][i % 4]))) +
    repeat(8, (i) => move(100, 134, i * 45 + 22.5, circle(0, -80, 8, CREAM))) + circle(100, 134, 38, CREAM) + circle(100, 134, 38, SAND) + face(100, 132, 0.95, "wow") +
    solid("M86 28H114L100 56Z", ROSE) + solid("M72 228H128L140 250H60Z", MAUVE),
  // 11 Justice: weighing a heart against a star
  box(93, 82, 14, 136, 7, CREAM) + box(58, 212, 84, 18, 9, CREAM) + line("M32 112Q100 84 168 96", CREAM, 9) + line("M32 114L14 160M32 114L50 160M168 98L150 144M168 98L186 144", CREAM, 4) +
    heart(32, 146, 0.44, ROSE) + star(168, 128, 18, SAND) + solid("M4 160H60Q58 186 32 186Q6 186 4 160Z", INK) + solid("M140 144H196Q194 170 168 170Q142 170 140 144Z", INK) +
    circle(100, 76, 36, CREAM) + face(100, 74, 0.95, "wink"),
  // 12 The Hanged Man: hanging out, literally
  line("M0 50Q100 36 200 54", COCOA, 16) + move(38, 34, -30, oval(0, 0, 17, 9, OLIVE)) + move(164, 36, 25, oval(0, 0, 17, 9, OLIVE)) + line("M80 50V108M120 50V108") +
    oval(80, 44, 12, 8, INK) + oval(120, 44, 12, 8, INK) + oval(100, 150, 50, 54, CREAM) + solid("M50 142A50 54 0 0 1 150 142Q138 130 125 142T100 142T75 142T50 142Z", ROSE) +
    move(100, 172, 180, face(0, 0, 1.05, "happy")) + line("M56 162Q34 178 40 206M144 162Q166 178 160 206", CREAM, 10) + star(100, 232, 9, SAND),
  // 13 Death: a caterpillar who moved on
  move(58, 104, -18, oval(0, 0, 42, 50, ROSE) + oval(2, 4, 22, 28, SAND)) + move(142, 104, 18, oval(0, 0, 42, 50, ROSE) + oval(-2, 4, 22, 28, SAND)) +
    move(68, 172, 20, oval(0, 0, 30, 34, SAND)) + move(132, 172, -20, oval(0, 0, 30, 34, SAND)) + line("M90 76Q84 48 68 42M110 76Q116 48 132 42", CREAM, 5) + circle(66, 41, 6, CREAM) + circle(134, 41, 6, CREAM) +
    box(66, 72, 68, 130, 34, CREAM) + face(100, 112, 0.98, "sleep") + line("M80 154H120M82 172H118", SAND, 6) + star(30, 226, 9, OLIVE) + star(170, 230, 11, OLIVE),
  // 14 Temperance: a very well balanced cup of tea
  move(60, 62, 38, solid("M-30-20H30Q30 22 0 22Q-30 22-30-20Z", SAND) + line("M30-12Q48-10 42 4Q36 14 24 10", SAND, 7)) + line("M84 84Q112 92 108 132", CREAM, 10) +
    solid("M46 130H154Q156 206 100 206Q44 206 46 130Z", CREAM) + oval(100, 130, 54, 11, COCOA) + line("M152 146Q182 144 174 168Q166 186 142 180", CREAM, 9) + face(100, 162, 1.1, "happy") +
    oval(100, 216, 72, 10, INK) + heart(150, 84, 0.32, INK, 12) + heart(170, 54, 0.22, CREAM, -8),
  // 15 The Devil: trouble, and it knows it
  line("M136 180Q186 206 168 226Q152 240 160 212", ROSE, 7) + solid("M58 92C36 74 40 44 52 28C58 56 78 64 92 78ZM142 92C164 74 160 44 148 28C142 56 122 64 108 78Z", SAND) +
    heart(100, 136, 1.95, ROSE) + face(100, 122, 1.35, "wink", SAND) + `<g fill="none" stroke="${CREAM}" stroke-width="6"><ellipse cx="34" cy="216" rx="17" ry="10"/><ellipse cx="60" cy="226" rx="17" ry="10"/><path d="M84 218Q100 212 104 226"/></g>`,
  // 16 The Tower: having a moment
  solid("M156 18L118 84H142L128 128L184 62H158L178 18Z", SAND) + move(96, 150, -7, box(-38, -58, 76, 140, 8, CREAM) +
    solid("M-48-78H-28V-66H-10V-78H10V-66H28V-78H48V-46H-48Z", ROSE) + face(0, -14, 1.05, "wow") + solid("M-16 82V52A16 16 0 0 1 16 52V82Z", COCOA)) +
    move(38, 60, -24, box(-10, -8, 20, 16, 4, ROSE)) + move(26, 112, 18, box(-8, -7, 16, 14, 4, CREAM)) + solid("M0 262V232Q24 214 52 228Q80 212 108 226Q140 212 164 228Q184 220 200 232V262Z", OLIVE),
  // 17 The Star: thriving
  star(100, 112, 78, CREAM, 6) + face(100, 114, 1.5, "happy") + star(28, 44, 11, ROSE) + star(176, 52, 13, ROSE, 12) + star(24, 172, 9, COCOA) + star(178, 178, 9, COCOA) +
    solid("M0 262V222Q17 206 33 222T67 222T100 222T133 222T167 222T200 222V262Z", OLIVE) + line("M10 244q12-10 24 0M88 246q12-10 24 0M160 244q12-10 24 0", CREAM, 4),
  // 18 The Moon: in bed by nine
  star(28, 60, 9, CREAM) + star(176, 128, 9, CREAM) + star(34, 146, 7, CREAM) + circle(100, 126, 62, SAND) + circle(136, 158, 9, ROSE) + circle(62, 150, 6, ROSE) + circle(66, 94, 7, ROSE) +
    solid("M48 92C60 30 130 14 176 66C160 62 152 66 148 88C116 64 78 70 48 92Z", COCOA) + circle(176, 74, 12, CREAM) + line("M46 96Q98 60 152 94", CREAM, 12) + face(100, 130, 1.25, "sleep") +
    cloud(46, 214, 1, ROSE) + cloud(150, 222, 1.15, ROSE) + box(-10, 226, 220, 50, 0, ROSE),
  // 19 The Sun: off duty
  petals(12, 100, 122, 76, 12, 20, CREAM) + circle(100, 122, 62, ROSE) + face(100, 122, 1.4, "happy", CREAM) + solid("M52 104H148V112C148 132 110 134 104 114H96C90 134 52 132 52 112Z", INK) +
    line("M66 112L74 124M118 112L126 124", CREAM, 4) + solid("M0 262V230Q50 206 100 228T200 224V262Z", OLIVE) + star(36, 238, 8, CREAM) + star(158, 242, 8, CREAM),
  // 20 Judgement: the wake-up call
  line("M22 92Q8 122 22 152M38 104Q30 122 38 140M178 92Q192 122 178 152M162 104Q170 122 162 140", CREAM, 6) + move(100, 122, 8, circle(0, -74, 13, ROSE) + circle(0, 66, 16, ROSE) +
    solid("M-58 58C-42 42-44 14-42-10C-38-48-20-62 0-62S38-48 42-10C44 14 42 42 58 58Z", SAND) + box(-66, 48, 132, 18, 9, SAND) + face(0, 4, 1.15, "wow")) + star(36, 218, 10, OLIVE) + star(164, 222, 12, OLIVE),
  // 21 The World: it is your party
  circle(100, 140, 66, OLIVE) + solid("M44 108C60 84 84 78 96 82C92 96 74 98 72 112C68 124 52 124 38 122ZM128 82C150 92 162 112 165 134C150 136 144 122 134 116C122 108 120 94 128 82ZM74 200C70 186 86 178 104 184C122 178 132 188 126 200C110 208 90 208 74 200Z", CREAM) +
    face(100, 140, 1.25, "happy") + solid("M72 82L104 14L128 82Q100 92 72 82Z", ROSE) + line("M88 54L112 48M82 72L122 66", CREAM, 5) + star(104, 18, 14, CREAM) +
    [[24, 60, 20, INK], [42, 32, -30, ROSE], [170, 44, 40, INK], [184, 92, -20, ROSE], [18, 106, 60, OLIVE], [160, 20, 10, OLIVE], [22, 214, 30, ROSE], [180, 210, -40, INK]].map(([x, y, r, c]) => move(x, y, r, box(-8, -3.5, 16, 7, 3.5, c))).join(""),
];

function cardArt(id) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 262" width="400" height="524" aria-hidden="true"><rect width="200" height="262" fill="${THEME_COLOR[CARDS[id].theme]}"/>${ART[id]}</svg>`;
}

/* HHWairy herself. mood: open | happy | sleep | wow | wink */
function fairy(mood = "open", wand = ROSE) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 270" width="500" height="540" aria-hidden="true">
    ${move(56, 104, -32, oval(0, 0, 30, 50, CREAM) + oval(4, 6, 14, 28, SAND))}${move(194, 104, 32, oval(0, 0, 30, 50, CREAM) + oval(-4, 6, 14, 28, SAND))}
    ${move(58, 166, 30, oval(0, 0, 20, 30, CREAM))}${move(192, 166, -30, oval(0, 0, 20, 30, CREAM))}
    ${line("M108 208V246M142 208V246", INK, 7)}${oval(102, 250, 16, 9, INK)}${oval(148, 250, 16, 9, INK)}
    ${line("M72 172Q50 178 46 198", SAND, 14)}${line("M178 170Q202 164 208 142", SAND, 14)}${line("M210 152L220 96", INK, 5)}${star(222, 82, 22, wand, 10)}
    ${solid("M125 46C176 46 190 94 190 138C190 188 164 216 125 216C86 216 60 188 60 138C60 94 74 46 125 46Z", SAND)}
    ${solid("M63 168Q74 182 87 172T112 173T138 173T163 172T187 168C182 200 158 216 125 216C92 216 68 200 63 168Z", OLIVE)}
    ${circle(125, 34, 21, COCOA)}${solid("M60 128C58 74 84 44 125 44C166 44 192 74 190 128C168 120 152 104 146 84C132 108 92 124 60 128Z", COCOA)}
    ${star(84, 74, 13, ROSE, -14)}${face(125, 138, 1.3, mood)}</svg>`;
}

/* =====================================================================
   3. READING ENGINE
   Compares the three cards and builds one connected reading:
   card 1 -> card 2 (mood), all three together (special pairs, then
   shared themes), and card 3 as the closing message.
   {a:은/는} style tags pick the right Korean particle automatically.
   ===================================================================== */
const RULES = {
  // How the mood moves from card 1 to card 2.
  flow: {
    en: {
      "bright-bright": "Both cards lean into the light, so expect momentum early. Try to save some of it for autumn.",
      "bright-still": "You start quickly, then the year asks you to slow down. Think of it as pacing, not punishment.",
      "bright-storm": "A sunny start meets some weather. You will be glad you built your confidence first.",
      "still-bright": "It begins quietly, then opens up. The slow months are doing more than they let on.",
      "still-still": "This is a calm, deliberate year. Less fireworks, more foundations, and far fewer apologies.",
      "still-storm": "Your calm will be tested. Fortunately, calm is the one thing you packed plenty of.",
      "storm-bright": "The shake-up comes first and the reward comes after. The order is annoying, but the ending is good.",
      "storm-still": "Things move around before they settle. By the second half you will know where everything goes.",
      "storm-storm": "This will not be a boring year. Change keeps its appointments, and you get very good at landing.",
    },
    ko: {
      "bright-bright": "두 카드 모두 밝은 쪽을 향하고 있어서 초반부터 기세가 좋아요. 가을에 쓸 힘도 조금 남겨 두세요.",
      "bright-still": "빠르게 출발한 뒤에 한 해가 천천히 가자고 할 거예요. 벌이 아니라 속도 조절이에요.",
      "bright-storm": "화창하게 시작했다가 날씨가 조금 바뀔 수 있어요. 먼저 쌓아 둔 자신감이 고마워질 거예요.",
      "still-bright": "조용히 시작해서 점점 환하게 열려요. 느린 몇 달이 보기보다 많은 일을 하고 있어요.",
      "still-still": "차분하고 신중한 한 해예요. 불꽃놀이는 적고, 단단함은 많고, 사과할 일은 훨씬 줄어요.",
      "still-storm": "평정심이 시험대에 오르겠네요. 다행히 평정심만큼은 넉넉히 챙겨 왔어요.",
      "storm-bright": "흔들림이 먼저 오고 보상은 나중에 와요. 순서는 얄밉지만 결말은 좋아요.",
      "storm-still": "이리저리 움직인 뒤에 자리를 잡아요. 하반기쯤이면 무엇이 어디에 있어야 할지 알게 돼요.",
      "storm-storm": "지루할 틈이 없는 해예요. 변화는 약속 시간을 꼭 지키고, 당신은 착지의 달인이 돼요.",
    },
  },

  // Pairs of cards with a story of their own. The order drawn does not matter.
  pairs: {
    "0-13": {
      en: "Death clears the table and The Fool sits down at it. One thing ends so that another can begin with no baggage.",
      ko: "죽음이 자리를 치우면 바보가 그 자리에 앉아요. 하나가 끝나야 다른 하나가 홀가분하게 시작돼요.",
    },
    "0-21": {
      en: "The Fool and The World are the first and last steps of the same journey. You finish something and start again wiser.",
      ko: "바보와 세계는 같은 여정의 첫걸음과 마지막 걸음이에요. 하나를 끝내고 더 지혜롭게 다시 시작해요.",
    },
    "1-2": {
      en: "The Magician acts and The High Priestess knows. Together they say: trust the feeling, then do something about it.",
      ko: "마법사는 행동하고 여사제는 알고 있어요. 둘이 함께 말해요. 느낌을 믿고, 그다음엔 움직이라고요.",
    },
    "2-18": {
      en: "The High Priestess and The Moon both speak in whispers. Your intuition is loud this year, so check it against the facts.",
      ko: "여사제와 달은 둘 다 속삭이며 말해요. 올해는 직감이 유난히 크게 들리니 사실과도 한번 맞춰 보세요.",
    },
    "3-4": {
      en: "The Empress and The Emperor share a table. Warmth and structure stop arguing, and life gets easier to live in.",
      ko: "여황제와 황제가 한 식탁에 앉았어요. 따뜻함과 질서가 다투기를 멈추고, 하루하루가 살기 편해져요.",
    },
    "6-9": {
      en: "The Lovers want company and The Hermit wants a quiet room. The right people will understand both.",
      ko: "연인은 함께 있고 싶고 은둔자는 조용한 방이 필요해요. 좋은 사람이라면 둘 다 이해해 줄 거예요.",
    },
    "6-15": {
      en: "The Lovers beside The Devil draw a clear line between being wanted and being cared for. Choose the second.",
      ko: "연인과 악마가 나란히 있으면 끌림과 아낌의 차이가 또렷해져요. 아낌 쪽을 고르세요.",
    },
    "7-12": {
      en: "The Chariot has its engine running and The Hanged Man has the keys. Wait for the signal, then go all at once.",
      ko: "전차는 시동을 걸었는데 열쇠는 매달린 사람이 쥐고 있어요. 신호를 기다렸다가 한 번에 출발하세요.",
    },
    "8-15": {
      en: "Strength meets The Devil and doesn't raise her voice. An old habit loses to patience, not to force.",
      ko: "힘이 악마를 만나도 목소리를 높이지 않아요. 오래된 습관은 힘이 아니라 인내심 앞에서 져요.",
    },
    "10-11": {
      en: "The Wheel of Fortune brings luck and Justice checks the receipts. What comes to you will feel earned.",
      ko: "운명의 수레바퀴가 행운을 가져오고 정의가 영수증을 확인해요. 찾아오는 것들이 정당한 내 몫처럼 느껴질 거예요.",
    },
    "13-19": {
      en: "Death closes the curtains on something old and The Sun opens them again. The room is much brighter afterward.",
      ko: "죽음이 낡은 것에 커튼을 치면 태양이 다시 걷어 줘요. 그 뒤의 방은 훨씬 밝아요.",
    },
    "14-15": {
      en: "Temperance and The Devil are negotiating. You don't have to give up every pleasure, just stop letting one drive.",
      ko: "절제와 악마가 협상 중이에요. 즐거움을 다 포기할 필요는 없어요. 운전대만 맡기지 마세요.",
    },
    "16-17": {
      en: "The Tower and The Star always travel in this order: something falls, and then you can see the sky.",
      ko: "탑과 별은 늘 이 순서로 다녀요. 무언가 무너지고 나면, 그제야 하늘이 보여요.",
    },
    "18-19": {
      en: "The Moon and The Sun share your sky. What confuses you at night will be explained in daylight.",
      ko: "달과 태양이 한 하늘에 떠 있어요. 밤에 헷갈리던 일은 낮이 되면 설명이 돼요.",
    },
    "20-21": {
      en: "Judgement calls and The World answers. A long chapter gets the ending it deserves.",
      ko: "심판이 부르고 세계가 대답해요. 길었던 이야기가 그에 어울리는 결말을 맞아요.",
    },
  },

  // All three cards share a theme.
  triple: {
    en: {
      heart: "All three cards speak of the heart. This is a year about people, and about letting them be good to you.",
      power: "All three cards are about action. You will get a great deal done. Put rest on the list, or it won't happen.",
      inner: "All three cards look inward. The biggest changes of your year may be invisible to everyone but you.",
      change: "All three cards belong to change. It sounds dramatic, and it is, but you come out of it lighter.",
      joy: "All three cards are bright, which is rare. Enjoy it without waiting for the catch.",
    },
    ko: {
      heart: "세 장 모두 마음을 이야기해요. 올해는 사람의 해이고, 남이 주는 다정함을 받아들이는 해예요.",
      power: "세 장 모두 행동의 카드예요. 정말 많은 일을 해낼 거예요. 휴식도 목록에 적어 두세요. 안 적으면 안 쉬잖아요.",
      inner: "세 장 모두 안쪽을 바라봐요. 올해 가장 큰 변화는 당신만 알아차릴지도 몰라요.",
      change: "세 장 모두 변화의 카드예요. 드라마틱하게 들리죠? 맞아요. 그래도 끝나면 한결 가벼워져요.",
      joy: "세 장 모두 밝아요. 드문 일이에요. 함정이 있을까 기다리지 말고 그냥 누리세요.",
    },
  },

  // Two cards (a, b) share a theme and one (c) stands apart.
  double: {
    en: {
      heart: "{a} and {b} both speak of the heart, so relationships set the tone. {c} reminds you to keep something for yourself.",
      power: "{a} and {b} both push you to act, so this is a year for getting things done. {c} asks you to remember why.",
      inner: "{a} and {b} both turn inward, so trust what you learn in quiet moments. {c} makes sure you come back outside.",
      change: "{a} and {b} both bring change, so hold your plans loosely. {c} is the steady hand on your shoulder.",
      joy: "{a} and {b} both shine, so let good things be simple. {c} keeps your feet on the ground.",
    },
    ko: {
      heart: "{a:과/와} {b:이/가} 모두 마음을 말하니 올해의 분위기는 관계가 정해요. {c:은/는} 나를 위한 몫도 남겨 두라고 일러 줘요.",
      power: "{a:과/와} {b:이/가} 모두 움직이라고 등을 밀어요. 해내는 해예요. {c:은/는} 왜 시작했는지 잊지 말라고 해요.",
      inner: "{a:과/와} {b:이/가} 모두 안쪽을 향하니 조용한 순간에 배운 것을 믿으세요. {c:은/는} 다시 밖으로 나오게 해 줄 거예요.",
      change: "{a:과/와} {b:이/가} 모두 변화를 데려오니 계획은 느슨하게 쥐세요. {c:은/는} 어깨에 얹힌 든든한 손이에요.",
      joy: "{a:과/와} {b:이/가} 모두 반짝이니 좋은 일은 단순하게 받아들이세요. {c:은/는} 발이 땅에서 떨어지지 않게 해 줘요.",
    },
  },

  // Three different themes. Keys follow the order heart, power, inner, change, joy.
  mixed: {
    en: {
      "heart-power-inner": "Feeling, action and reflection all have a seat here. Ask your heart, think it over, then move.",
      "heart-power-change": "Change will ask what you're willing to work for. The people who love you will help you answer.",
      "heart-power-joy": "What you build with care this year is also what makes you happy. That is a very good sign.",
      "heart-inner-change": "Something shifts inside first, and your relationships rearrange themselves around it. Be gentle with everyone.",
      "heart-inner-joy": "This is a tender year. Quiet evenings, honest talks and happiness that doesn't need an audience.",
      "heart-change-joy": "A change you didn't plan brings you closer to someone, and that turns out to be the good part.",
      "power-inner-change": "Before you act on the change, sit with it. A decision made slowly will move quickly later.",
      "power-inner-joy": "Work with your head, choose with your gut, and celebrate properly. You tend to skip the third one.",
      "power-change-joy": "The plan changes, you adapt, and the result is better than the plan. Pretend you meant it.",
      "inner-change-joy": "First confusion, then understanding, then relief. Don't judge the year by its first chapter.",
    },
    ko: {
      "heart-power-inner": "감정과 행동과 생각이 모두 자리를 잡았어요. 마음에게 묻고, 곰곰이 생각하고, 그다음에 움직이세요.",
      "heart-power-change": "변화가 무엇을 위해 애쓸 거냐고 물어볼 거예요. 당신을 아끼는 사람들이 함께 답을 찾아 줘요.",
      "heart-power-joy": "올해는 정성껏 쌓아 올린 것이 곧 행복이 돼요. 아주 좋은 신호예요.",
      "heart-inner-change": "안에서 먼저 무언가 달라지고, 관계도 거기에 맞춰 자리를 옮겨요. 모두에게 조금 너그러워지세요.",
      "heart-inner-joy": "다정한 한 해예요. 조용한 저녁, 솔직한 대화, 관객이 필요 없는 행복이 있어요.",
      "heart-change-joy": "계획에 없던 변화가 누군가와 더 가깝게 해 줘요. 알고 보니 그게 제일 좋은 부분이에요.",
      "power-inner-change": "변화에 바로 반응하기 전에 잠시 앉아 있어 보세요. 천천히 내린 결정이 나중엔 빠르게 움직여요.",
      "power-inner-joy": "머리로 일하고, 직감으로 고르고, 제대로 축하하세요. 세 번째를 자주 빼먹잖아요.",
      "power-change-joy": "계획이 바뀌고, 적응하고, 결과는 계획보다 좋아요. 처음부터 의도한 척하세요.",
      "inner-change-joy": "처음엔 혼란, 그다음엔 이해, 마지막엔 안도예요. 첫 장만 보고 한 해를 판단하지 마세요.",
    },
  },

  // Closing lines, chosen by the theme of card 3.
  close: {
    en: {
      heart: "Keep it close, and share it with whoever stays to help clean up.",
      power: "It is yours to use, and this is a good year to use it.",
      inner: "Nobody else needs to understand it yet.",
      change: "It may arrive looking like an inconvenience. Let it in anyway.",
      joy: "You don't have to earn it first.",
    },
    ko: {
      heart: "소중히 간직했다가, 끝까지 남아 정리를 도와주는 사람과 나누세요.",
      power: "마음껏 써도 되는 당신의 것이고, 올해가 바로 쓸 때예요.",
      inner: "아직은 아무도 이해하지 못해도 괜찮아요.",
      change: "귀찮은 일의 얼굴을 하고 올지도 몰라요. 그래도 문을 열어 주세요.",
      joy: "자격을 먼저 증명할 필요는 없어요.",
    },
  },

  open: {
    en: "{name}, your 2027 runs on {gift1}, and it is carrying you toward {gift2}.",
    ko: "{name}님의 2027년을 움직이는 힘은 {gift1}, 그 길에서 만나게 될 것은 {gift2:이에요/예요}.",
  },
  secret: {
    en: "And the secret underneath it all is {gift3}.",
    ko: "그리고 이 모든 것 아래 숨은 비밀은 {gift3:이에요/예요}.",
  },
};

const THEMES = ["heart", "power", "inner", "change", "joy"];

const LUCKY_COLORS = [
  { hex: "#EC6A9C", en: "Rose pink", ko: "로즈 핑크" },
  { hex: "#E9A6A5", en: "Rose gold", ko: "로즈 골드" },
  { hex: "#F6C453", en: "Honey gold", ko: "허니 골드" },
  { hex: "#B79CED", en: "Lavender", ko: "라벤더" },
  { hex: "#FF8A73", en: "Coral", ko: "코랄" },
  { hex: "#7CC6B2", en: "Sea mint", ko: "바다 민트" },
  { hex: "#7FB2E5", en: "Morning blue", ko: "아침 하늘색" },
  { hex: "#C2304F", en: "Cherry red", ko: "체리 레드" },
  { hex: "#F59A3C", en: "Tangerine", ko: "감귤색" },
  { hex: "#FFF4E3", en: "Pearl white", ko: "진주색" },
  { hex: "#5B7F5A", en: "Forest green", ko: "숲 초록" },
  { hex: "#6B3FA0", en: "Royal violet", ko: "로열 바이올렛" },
];

// Fills {key} and {key:batchim/no-batchim} tags.
function fill(template, values) {
  return template.replace(/\{(\w+)(?::([^/}]+)\/([^}]+))?\}/g, (_, key, withFinal, without) => {
    const word = values[key];
    if (!withFinal) return word;
    const code = word.charCodeAt(word.length - 1) - 0xac00;
    const hasFinal = code >= 0 && code <= 11171 && code % 28 !== 0;
    return word + (hasFinal ? withFinal : without);
  });
}

// Explains how the three cards relate to each other.
function relationship(ids, language) {
  const cards = ids.map((id) => CARDS[id]);
  const names = cards.map((c) => c[language].name);
  const lines = [];

  const pairKey = Object.keys(RULES.pairs).find((k) => k.split("-").every((id) => ids.includes(Number(id))));
  if (pairKey) lines.push(RULES.pairs[pairKey][language]);

  const found = THEMES.filter((theme) => cards.some((c) => c.theme === theme));
  if (found.length === 1) {
    lines.push(RULES.triple[language][found[0]]);
  } else if (found.length === 3) {
    lines.push(RULES.mixed[language][found.join("-")]);
  } else {
    const shared = found.find((theme) => cards.filter((c) => c.theme === theme).length === 2);
    const [a, b] = names.filter((_, i) => cards[i].theme === shared);
    const c = names.find((_, i) => cards[i].theme !== shared);
    lines.push(fill(RULES.double[language][shared], { a, b, c }));
  }
  return lines.join(" ");
}

// The same name and cards always give the same reading, in either language.
function buildReading(ids, name, language) {
  const cards = ids.map((id) => CARDS[id]);
  const [gift1, gift2, gift3] = cards.map((c) => c[language].gift);
  const seed = [...name, ...ids.map((id) => String.fromCharCode(id + 1))]
    .reduce((sum, ch) => (sum * 31 + ch.codePointAt(0)) % 1000003, 7);
  const color = LUCKY_COLORS[seed % LUCKY_COLORS.length];
  return {
    paragraphs: [
      `${fill(RULES.open[language], { name, gift1, gift2 })} ${RULES.flow[language][`${cards[0].mood}-${cards[1].mood}`]}`,
      relationship(ids, language),
      `${fill(RULES.secret[language], { gift3 })} ${RULES.close[language][cards[2].theme]}`,
    ],
    message: cards[2][language].motto,
    color: { hex: color.hex, name: color[language] },
    number: (Math.floor(seed / 12) % 27) + 1,
  };
}

/* =====================================================================
   4. INTERFACE TEXT
   ===================================================================== */
const TEXT = {
  en: {
    intro: "Hi, I'm HHWairy! 2027 is right outside the door. Want me to take a peek for you?",
    enter: "Yes, take a peek",
    disclaimer: "Just for fun, inspired by Tarot. The future makes no guarantees, and neither do I.",
    nameTitle: "What should I call you?",
    nameHint: "A nickname is fine. The cards will know who you are.",
    nameSubmit: "Tell HHWairy",
    nameError: "Enter a name so I know whose fortune this is.",
    greeting: (name) => `Welcome, ${name}.`,
    greetingText: "2027 already has opinions about you. Most of them are kind.",
    toTable: "Choose my cards",
    rename: "Use a different name",
    tableTitle: "Choose three cards",
    tableHint: "They're napping, so pick gently. Tap a chosen card to put it back.",
    positions: ["Your 2027 energy", "What awaits you", "Your secret message"],
    cardBack: (n) => `Face-down card ${n} of 22`,
    putBack: (position) => `Put back the card for: ${position}`,
    chosen: (n) => `${n} of 3 cards chosen`,
    toReveal: "Reveal my cards",
    turn: "Wake it up",
    next: "Next card",
    toReading: "Read my 2027",
    readingTitle: (name) => `${name}, here is your 2027`,
    luckyColor: "Lucky color",
    luckyNumber: "Lucky number",
    remember: "Remember this",
    toCertificate: "See my certificate",
    certificateTitle: (name) => `Good luck in 2027, ${name}`,
    certificateHint: "If saving doesn't work, press and hold the picture or take a screenshot.",
    drawing: "Drawing your certificate",
    save: "Save picture",
    share: "Share",
    replay: "Draw new cards",
    newVisitor: "Read for someone else",
    backToReading: "Back to my reading",
    certFor: "2027 destiny certificate for",
    certWish: "Good luck in 2027. May it be kind to you.",
    certNote: "For fun, inspired by Tarot. Not a guaranteed prediction.",
  },
  ko: {
    intro: "안녕, 나는 HHWairy예요! 2027년이 문 앞에 와 있는데, 제가 살짝 엿봐 드릴까요?",
    enter: "네, 엿봐 주세요",
    disclaimer: "타로에서 영감을 받아 재미로 만든 운세예요. 미래는 아무것도 보장하지 않고, 저도 마찬가지랍니다.",
    nameTitle: "어떻게 불러 드릴까요?",
    nameHint: "별명도 괜찮아요. 카드는 누구인지 다 알거든요.",
    nameSubmit: "HHWairy에게 알려주기",
    nameError: "누구의 운세인지 알 수 있도록 이름을 입력해 주세요.",
    greeting: (name) => `${name}님, 어서 오세요.`,
    greetingText: "2027년은 벌써 당신에 대해 할 말이 많대요. 다행히 대부분 좋은 말이에요.",
    toTable: "카드 고르러 가기",
    rename: "다른 이름 쓰기",
    tableTitle: "카드 세 장을 골라 주세요",
    tableHint: "다들 낮잠 중이니 살살 골라 주세요. 고른 카드를 누르면 되돌릴 수 있어요.",
    positions: ["2027년의 에너지", "기다리고 있는 일", "비밀 메시지"],
    cardBack: (n) => `뒤집힌 카드 22장 중 ${n}번째`,
    putBack: (position) => `카드 되돌리기: ${position}`,
    chosen: (n) => `3장 중 ${n}장을 골랐어요`,
    toReveal: "카드 확인하기",
    turn: "카드 깨우기",
    next: "다음 카드",
    toReading: "나의 2027년 읽기",
    readingTitle: (name) => `${name}님의 2027년이에요`,
    luckyColor: "행운의 색",
    luckyNumber: "행운의 숫자",
    remember: "기억해 두세요",
    toCertificate: "운명 증서 보기",
    certificateTitle: (name) => `${name}님, 2027년에 행운을 빌어요`,
    certificateHint: "저장이 안 되면 그림을 길게 누르거나 화면을 캡처하세요.",
    drawing: "증서를 그리는 중이에요",
    save: "그림 저장하기",
    share: "공유하기",
    replay: "카드 다시 뽑기",
    newVisitor: "다른 사람 봐주기",
    backToReading: "운세로 돌아가기",
    certFor: "2027 운명 증서",
    certWish: "2027년에 행운을 빌어요. 다정한 한 해가 되기를.",
    certNote: "타로에서 영감을 받은 재미용 운세이며, 실제 미래를 보장하지 않아요.",
  },
};

/* =====================================================================
   5. HELPERS AND SAVED STATE
   The deck, picks and progress are saved, so a refresh never changes a
   reading that has already started.
   ===================================================================== */
const $ = (id) => document.getElementById(id);
const app = $("app");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const STATE_KEY = "hhwairy-2027";
const LANG_KEY = "hhwairy-lang";
const SCREENS = ["welcome", "name", "greeting", "table", "reveal", "reading", "certificate"];

// Storage can be blocked in private browsing, so failures are ignored.
function load(storage, key) {
  try { return window[storage].getItem(key); } catch { return null; }
}
function save(storage, key, value) {
  try { window[storage].setItem(key, value); } catch { /* the site still works */ }
}

function shuffledDeck() {
  const deck = CARDS.map((_, id) => id);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const newDraw = () => ({ deck: shuffledDeck(), picks: [], step: 0, flipped: false });

function loadState() {
  const fresh = { screen: "welcome", name: "", ...newDraw() };
  try {
    const s = { ...fresh, ...JSON.parse(load("sessionStorage", STATE_KEY)) };
    const index = SCREENS.indexOf(s.screen);
    const validDeck = Array.isArray(s.deck) && s.deck.length === 22 && CARDS.every((_, id) => s.deck.includes(id));
    const validPicks = Array.isArray(s.picks) && s.picks.length <= 3 &&
      new Set(s.picks).size === s.picks.length && s.picks.every((id) => CARDS[id]);
    if (index < 0 || typeof s.name !== "string" || !validDeck || !validPicks || ![0, 1, 2].includes(s.step)) return fresh;
    if (index >= 2 && !s.name) return fresh;
    if (index >= 4 && s.picks.length !== 3) return fresh;
    return s;
  } catch {
    return fresh;
  }
}

const state = loadState();
const saveState = () => save("sessionStorage", STATE_KEY, JSON.stringify(state));

let lang = load("localStorage", LANG_KEY);
if (!TEXT[lang]) lang = navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en";
const t = () => TEXT[lang];

/* =====================================================================
   6. SCREENS
   ===================================================================== */
const cardFront = (id) =>
  `<span class="front">${cardArt(id)}<span class="card-name">${CARDS[id][lang].name}</span></span>`;
const cardBack = `<span class="back"><svg aria-hidden="true"><use href="#sleeper"/></svg></span>`;

const renderers = {
  greeting() { $("greeting").textContent = t().greeting(state.name); },
  table: renderTable,
  reveal: renderReveal,
  reading: renderReading,
  certificate: renderCertificate,
};

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t()[el.dataset.i18n]; });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  if ($("name-error").textContent) $("name-error").textContent = t().nameError;
  renderers[state.screen]?.();
}

function showScreen(name, { focus = true } = {}) {
  state.screen = name;
  saveState();
  app.dataset.screen = name;
  SCREENS.forEach((s) => { $(`screen-${s}`).hidden = s !== name; });
  render();
  paintBackground();
  if (!focus) return;
  scrollTo(0, 0);
  if (name === "name") $("name").focus();
  else $(`screen-${name}`).querySelector("h1, h2").focus({ preventScroll: true });
}

/* ---------- Background color ---------- */
// Each screen has its own color. A turned card floods the page with its own.
const SCREEN_COLOR = { welcome: ROSE, name: SAND, greeting: OLIVE, table: OLIVE, reveal: SAND, reading: SAND, certificate: ROSE };
let currentColor = null;
let lastTap = null;
addEventListener("pointerdown", (e) => { lastTap = [e.clientX, e.clientY]; }, { passive: true });

function paintBackground() {
  const color = state.screen === "reveal" && state.flipped
    ? THEME_COLOR[CARDS[state.picks[state.step]].theme] : SCREEN_COLOR[state.screen];
  if (color === currentColor) return;
  const paint = $("paint");
  const first = currentColor === null;
  currentColor = color;
  app.classList.toggle("on-dark", color === COCOA);
  document.querySelector('meta[name="theme-color"]').content = color;

  document.documentElement.style.background = color;
  const settle = () => { paint.style.background = color; };
  if (first || reducedMotion.matches || !paint.animate) return settle();

  // The new color grows from where the visitor tapped.
  const [x, y] = lastTap ?? [innerWidth / 2, innerHeight / 2];
  const drop = document.createElement("div");
  drop.style.cssText = `position:absolute;inset:0;background:${color}`;
  paint.append(drop);
  drop.animate(
    [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)` }],
    { duration: 650, easing: "cubic-bezier(.5, 0, .3, 1)" },
  ).onfinish = () => {
    if (color === currentColor) settle();
    drop.remove();
  };
}

/* ---------- Name ---------- */
function submitName(event) {
  event.preventDefault();
  const input = $("name");
  const name = input.value.trim().replace(/\s+/g, " ");
  if (!name) {
    $("name-error").textContent = t().nameError;
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }
  clearNameError();
  state.name = name;
  showScreen("greeting");
}

function clearNameError() {
  $("name-error").textContent = "";
  $("name").removeAttribute("aria-invalid");
}

/* ---------- Choosing cards ---------- */
function renderTable() {
  $("spread").innerHTML = state.deck.map((id, i) =>
    `<button type="button" class="card" data-id="${id}" aria-label="${t().cardBack(i + 1)}"
      ${state.picks.includes(id) ? "disabled" : ""}>${cardBack}</button>`).join("");
  $("slots").innerHTML = t().positions.map((label, i) => {
    const id = state.picks[i];
    const card = id === undefined ? "" :
      `<button type="button" class="card" data-id="${id}" aria-label="${t().putBack(label)}">${cardBack}</button>`;
    return `<li><span class="slot">${card}</span><span class="slot-label">${label}</span></li>`;
  }).join("");
  $("picked").textContent = t().chosen(state.picks.length);
  $("to-reveal").disabled = state.picks.length !== 3;
}

const inSpread = (id) => $("spread").querySelector(`[data-id="${id}"]`);
const inSlot = (id) => $("slots").querySelector(`[data-id="${id}"]`);

// Plays the movement from a card's old position to its new one.
function fly(el, from) {
  if (reducedMotion.matches || !el.animate) return;
  const to = el.getBoundingClientRect();
  el.style.zIndex = 5;
  el.animate([
    { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`, transformOrigin: "0 0" },
    { transform: "none", transformOrigin: "0 0" },
  ], { duration: 520, easing: "cubic-bezier(.3, 1.25, .5, 1)" }).onfinish = () => { el.style.zIndex = ""; };
}

function pickCard(id) {
  if (state.picks.length === 3 || state.picks.includes(id)) return;
  const from = inSpread(id).getBoundingClientRect();
  state.picks.push(id);
  saveState();
  renderTable();
  fly(inSlot(id), from);
  // The pressed button is gone, so keep keyboard focus somewhere useful.
  if (state.picks.length === 3) $("to-reveal").focus({ preventScroll: true });
  else inSlot(id).focus({ preventScroll: true });
}

function returnCard(id) {
  const from = inSlot(id).getBoundingClientRect();
  state.picks = state.picks.filter((p) => p !== id);
  saveState();
  renderTable();
  fly(inSpread(id), from);
  inSpread(id).focus({ preventScroll: true });
}

function dealCards() {
  if (reducedMotion.matches || !Element.prototype.animate) return;
  const area = $("spread").getBoundingClientRect();
  $("spread").querySelectorAll(".card").forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const x = area.left + area.width / 2 - r.left - r.width / 2;
    const y = area.top + area.height / 2 - r.top - r.height / 2;
    el.animate([{ transform: `translate(${x}px, ${y}px) rotate(${i * 7 - 70}deg)` }, { transform: "none" }],
      { duration: 600, delay: i * 22, easing: "cubic-bezier(.2, .8, .3, 1)", fill: "backwards" });
  });
}

function openTable() {
  showScreen("table");
  dealCards();
}

/* ---------- Revealing cards ---------- */
// Card 1 describes you now, card 2 what is coming, card 3 what to do with it.
const FIELDS = [["positive", "funny"], ["prediction", "challenge"], ["advice", "funny"]];

function renderReveal() {
  const id = state.picks[state.step];
  const card = CARDS[id][lang];
  $("position").textContent = `${state.step + 1}/3 ${t().positions[state.step]}`;
  $("flip-front").innerHTML = cardFront(id);
  $("flip").classList.toggle("flipped", state.flipped);
  $("flip").disabled = state.flipped;
  $("flip").setAttribute("aria-label", state.flipped ? card.name : t().turn);
  $("meaning").hidden = !state.flipped;
  $("meaning-name").textContent = card.name;
  $("meaning-symbol").textContent = card.symbol;
  FIELDS[state.step].forEach((field, i) => { $(`meaning-${i + 1}`).textContent = card[field]; });
  $("reveal-next").textContent = !state.flipped ? t().turn : state.step < 2 ? t().next : t().toReading;
}

function turnCard() {
  state.flipped = true;
  saveState();
  renderReveal();
  paintBackground();
  $("meaning-name").focus({ preventScroll: true });
}

function revealNext() {
  if (!state.flipped) return turnCard();
  if (state.step === 2) return showScreen("reading");
  state.step += 1;
  state.flipped = false;
  $("flip").classList.add("instant");        // don't spin backwards into the next card
  showScreen("reveal");
  void $("flip").offsetWidth;
  $("flip").classList.remove("instant");
}

/* ---------- Final reading ---------- */
function renderReading() {
  const reading = buildReading(state.picks, state.name, lang);
  $("reading-title").textContent = t().readingTitle(state.name);
  $("reading-cards").innerHTML = state.picks.map((id) => `<li class="card">${cardFront(id)}</li>`).join("");
  $("reading-text").replaceChildren(...reading.paragraphs.map((text) => {
    const p = document.createElement("p");
    p.className = "bubble side";
    p.textContent = text;
    return p;
  }));
  $("reading-message").textContent = reading.message;
  $("swatch").style.background = reading.color.hex;
  $("color-name").textContent = reading.color.name;
  $("number").textContent = reading.number;
}

/* =====================================================================
   7. CERTIFICATE
   Drawn as one picture, so what visitors see is exactly what they save.
   ===================================================================== */
const DISPLAY_FONT = '"Bagel Fat One", "Apple SD Gothic Neo", sans-serif';
const BODY_FONT = '"Gowun Dodum", "Apple SD Gothic Neo", sans-serif';
let certificateBlob = null;
let certificateJob = 0;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Waits for the web fonts, but never longer than three seconds.
function loadFonts(text) {
  if (!document.fonts?.load) return Promise.resolve();
  const fonts = ['400 40px "Bagel Fat One"', '400 40px "Gowun Dodum"'];
  return Promise.race([
    Promise.all(fonts.map((f) => document.fonts.load(f, text))).catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 3000)),
  ]);
}

function fitText(ctx, text, x, y, maxWidth, size, font) {
  ctx.font = `400 ${size}px ${font}`;
  const width = ctx.measureText(text).width;
  if (width > maxWidth) ctx.font = `400 ${Math.floor(size * maxWidth / width)}px ${font}`;
  ctx.fillText(text, x, y);
}

function roundedPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (lines.at(-1) && ctx.measureText(next).width > maxWidth) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
}

async function drawCertificate() {
  const text = t();
  const language = lang;
  const reading = buildReading(state.picks, state.name, language);
  const cards = state.picks.map((id) => ({ id, name: CARDS[id][language].name }));
  await loadFonts(JSON.stringify([text.positions, text.certFor, text.certWish, text.certNote, text.luckyColor, text.luckyNumber, reading, cards, state.name]) + "HHWairy 2027");
  const [fairyImage, ...images] = await Promise.all([fairy("happy", SAND), ...cards.map((c) => cardArt(c.id))]
    .map((svg) => loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`)));

  const W = 1080;
  const H = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const center = W / 2;

  ctx.fillStyle = ROSE;
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.fillStyle = CREAM;
  fitText(ctx, "HHWairy", center, 180, 900, 176, DISPLAY_FONT);
  ctx.fillStyle = INK;
  fitText(ctx, text.certFor, center, 238, 800, 36, BODY_FONT);

  // Cream panel
  ctx.fillStyle = CREAM;
  roundedPath(ctx, 50, 274, 980, 860, 64);
  ctx.fill();
  ctx.fillStyle = INK;
  fitText(ctx, state.name, center, 382, 860, 92, DISPLAY_FONT);

  cards.forEach((card, i) => {
    const w = 270;
    const h = 354;
    ctx.save();
    ctx.translate(center + (i - 1) * 306, 602 + (i === 1 ? 0 : 8));
    ctx.save();
    ctx.rotate((i - 1) * 0.045);
    roundedPath(ctx, -w / 2, -h / 2, w, h, 34);
    ctx.clip();
    ctx.drawImage(images[i], -w / 2, -h / 2, w, h);
    ctx.restore();
    fitText(ctx, card.name, 0, 232, 280, 38, DISPLAY_FONT);
    fitText(ctx, text.positions[i], 0, 268, 280, 26, BODY_FONT);
    ctx.restore();
  });

  ctx.font = `400 54px ${DISPLAY_FONT}`;
  // Slightly long messages shrink to one line. Only very long ones wrap.
  const lines = ctx.measureText(reading.message).width < 1180 ? [reading.message] : wrapText(ctx, reading.message, 860);
  lines.forEach((l, i) => fitText(ctx, l, center, 964 + (i - (lines.length - 1) / 2) * 60, 880, 54, DISPLAY_FONT));

  ctx.beginPath();
  ctx.arc(170, 1068, 36, 0, Math.PI * 2);
  ctx.fillStyle = reading.color.hex;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  fitText(ctx, text.luckyColor, 226, 1056, 330, 26, BODY_FONT);
  fitText(ctx, reading.color.name, 226, 1094, 330, 36, DISPLAY_FONT);
  fitText(ctx, String(reading.number), 640, 1094, 120, 80, DISPLAY_FONT);
  fitText(ctx, text.luckyNumber, 756, 1078, 240, 30, BODY_FONT);

  // HHWairy and her wish
  ctx.drawImage(fairyImage, 64, 1112, 282, 305);
  ctx.font = `400 50px ${DISPLAY_FONT}`;
  wrapText(ctx, text.certWish, 640).forEach((l, i) => fitText(ctx, l, 380, 1232 + i * 60, 640, 50, DISPLAY_FONT));
  fitText(ctx, text.certNote, 380, 1372, 640, 24, BODY_FONT);

  const alt = [text.certFor, state.name, ...cards.map((c, i) => `${text.positions[i]}: ${c.name}`), reading.message,
    `${text.luckyColor}: ${reading.color.name}`, `${text.luckyNumber}: ${reading.number}`].join(". ");
  return { canvas, alt };
}

async function renderCertificate() {
  const job = ++certificateJob;
  const img = $("certificate");
  $("certificate-title").textContent = t().certificateTitle(state.name);
  $("save").disabled = $("share").disabled = true;
  $("certificate-status").textContent = t().drawing;
  img.hidden = true;

  const { canvas, alt } = await drawCertificate();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (job !== certificateJob || state.screen !== "certificate") return;   // language or screen changed meanwhile
  certificateBlob = blob;
  img.src = canvas.toDataURL("image/png");
  img.alt = alt;
  img.hidden = false;
  $("certificate-status").textContent = "";
  if (celebrate) { celebrate = false; throwConfetti(); }
  $("save").disabled = $("share").disabled = false;
  $("share").hidden = !navigator.canShare?.({ files: [certificateFile()] });
}

const certificateFile = () => new File([certificateBlob], "HHWairy-2027.png", { type: "image/png" });

function saveCertificate() {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(certificateBlob);
  link.download = "HHWairy-2027.png";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

function shareCertificate() {
  navigator.share({ files: [certificateFile()] }).catch(() => { /* the visitor closed the share sheet */ });
}

/* ---------- Confetti, once per reading ---------- */
let celebrate = false;

function throwConfetti() {
  if (reducedMotion.matches || !Element.prototype.animate) return;
  for (let i = 0; i < 36; i++) {
    const bit = document.createElement("i");
    bit.className = "confetti";
    bit.style.background = [OLIVE, SAND, MAUVE, CREAM, INK][i % 5];
    bit.style.left = "50%";
    bit.style.top = "40%";
    document.body.append(bit);
    const x = (Math.random() - 0.5) * innerWidth * 0.95;
    const up = -innerHeight * (0.15 + Math.random() * 0.3);
    const spin = Math.random() * 720 - 360;
    bit.animate([
      { transform: "none", easing: "cubic-bezier(.1, .7, .4, 1)" },
      { transform: `translate(${x * 0.8}px, ${up}px) rotate(${spin}deg)`, offset: 0.35, easing: "cubic-bezier(.5, 0, .9, .6)" },
      { transform: `translate(${x}px, ${innerHeight * 0.7}px) rotate(${spin * 2}deg)` },
    ], { duration: 1500 + Math.random() * 900 }).onfinish = () => bit.remove();
  }
}

/* ---------- Playing again ---------- */
function replay() {
  Object.assign(state, newDraw());
  openTable();
}

function newVisitor() {
  Object.assign(state, newDraw(), { name: "" });
  $("name").value = "";
  showScreen("name");
}

/* =====================================================================
   8. START
   ===================================================================== */
document.querySelectorAll("[data-fairy]").forEach((el) => { el.innerHTML = fairy(el.dataset.fairy); });

const onClick = (id, handler) => $(id).addEventListener("click", handler);

document.querySelectorAll("[data-lang]").forEach((btn) => btn.addEventListener("click", () => {
  lang = btn.dataset.lang;
  save("localStorage", LANG_KEY, lang);
  render();
}));
onClick("enter", () => showScreen("name"));
$("name-form").addEventListener("submit", submitName);
$("name").addEventListener("input", clearNameError);
onClick("rename", () => { $("name").value = state.name; showScreen("name"); });
onClick("to-table", openTable);
onClick("spread", (e) => { const c = e.target.closest(".card"); if (c && !c.disabled) pickCard(Number(c.dataset.id)); });
onClick("slots", (e) => { const c = e.target.closest(".card"); if (c) returnCard(Number(c.dataset.id)); });
onClick("to-reveal", () => { state.step = 0; state.flipped = false; showScreen("reveal"); });
onClick("flip", turnCard);
onClick("reveal-next", revealNext);
onClick("to-certificate", () => { celebrate = true; showScreen("certificate"); });
onClick("save", saveCertificate);
onClick("share", shareCertificate);
onClick("back-to-reading", () => showScreen("reading"));
onClick("replay", replay);
onClick("new-visitor", newVisitor);

showScreen(state.screen, { focus: false });
