import type { Technique } from '../types'

export const techniques: Technique[] = [
  {
    id: 'timeboxing',
    number: 1,
    name: 'Timeboxing',
    tagline: 'Your calendar is your superpower',
    color: 'blue',
    icon: '📦',
    creditTo: 'h/t Marc Zao-Sanders',
    wowFact:
      'The average person checks their phone 96 times a day — once every 10 minutes. Without a plan, your whole day disappears into that void.',
    cheatCode: [
      'Block your day into chunks BEFORE it starts',
      'Each chunk = one task, zero multitasking',
      'When the block ends, you move on — done or not',
    ],
    realTalk:
      "You know how you sit down to study, open your laptop, and suddenly it's 3 hours later and you've watched 47 TikToks and done exactly nothing? That's what no timebox looks like. A timebox says: \"From 4–5pm, I am ONLY doing this assignment.\" That's it. One thing. One hour. Done.",
    scienceHook:
      "Parkinson's Law: work expands to fill the time you give it. Give yourself 3 hours for a 30-minute task? It takes 3 hours. Timeboxes create artificial constraints that force your brain to focus and stop over-thinking.",
    howToApply: [
      'The night before, open your calendar',
      'Assign each hour to ONE specific task',
      'Deep work 8–11am, quick tasks 11–11:30am, break 11:30–12:30pm, big tasks 12:30–2pm, collaboration 2–4pm',
      'Stick to the block — move on when it ends, even if not "perfect"',
      "Add 10-min buffers between blocks so one overrun doesn't wreck everything",
    ],
    funFacts: [
      'Marc Zao-Sanders studied 100 highly successful people and found timeboxing was their #1 shared habit',
      'Google, Microsoft, and Apple all use timeboxing for product launches',
      'NASA uses timeboxed sprints to plan missions to Mars',
    ],
    pitfalls: [
      "Back-to-back blocks with zero breathing room — you'll burn out by noon",
      'Planning 8 "big" tasks in one day — be brutally honest about what fits',
      'Letting notifications nuke your block — phone goes face-down, silent',
    ],
    keyTakeaway:
      "Your calendar isn't just for meetings. It's the contract you make with your future self.",
    quiz: [
      {
        question: "It's Sunday night. What's the Timeboxing move for next week?",
        options: [
          'Write a big to-do list of everything you need to do',
          'Block specific time slots in your calendar for specific tasks before the week starts',
          "See how Monday goes and plan from there",
          'Set phone reminders for important deadlines',
        ],
        correct: 1,
        explanation:
          "Timeboxing means assigning tasks to specific time slots BEFORE the day starts — not after it's already chaotic.",
      },
      {
        question: 'Your 9–11am Deep Work block ends but your task isn\'t finished. You...',
        options: [
          'Keep going until it\'s done — completion matters most',
          'Move on to the next timebox — the constraint is the point',
          'Skip the next block and come back to this one',
          'Feel bad and abandon the whole technique',
        ],
        correct: 1,
        explanation:
          'The timebox ends when the time ends. Incomplete work gets rescheduled. This is exactly what creates urgency to work efficiently.',
      },
      {
        question: "What does Parkinson's Law say?",
        options: [
          'People work harder when supervised',
          'Deadlines always improve quality',
          'Work expands to fill the time available',
          'Multitasking reduces efficiency',
        ],
        correct: 2,
        explanation:
          "Give a 30-min task 3 hours and it takes 3 hours. Timeboxes fight this by forcing constraints on every task, every day.",
      },
      {
        question: 'Which schedule makes the most sense for timeboxing?',
        options: [
          'Deep work at 8pm when the day winds down',
          'Deep work first thing in the morning before decision fatigue hits',
          'Meetings first to get them out of the way',
          "It doesn't matter — any time works equally well",
        ],
        correct: 1,
        explanation:
          "Your brain is sharpest before decision fatigue accumulates. Deep work belongs in your best hours, not your leftover ones.",
      },
    ],
    reflectionPrompt:
      'Be honest — where does your time actually disappear on a typical day? What would a timebox fix first?',
    challenge:
      "Tonight, plan tomorrow's full day in your calendar with exact timeboxes. Every hour gets ONE task. Wake up tomorrow and follow it.",
  },
  {
    id: 'pomodoro',
    number: 2,
    name: 'Pomodoro Technique',
    tagline: '25 minutes of focus beats 3 hours of half-assing it',
    color: 'red',
    icon: '🍅',
    creditTo: 'h/t Francesco Cirillo',
    wowFact:
      "Francesco Cirillo invented this in the 1980s using a tomato-shaped kitchen timer. He was a stressed college student who couldn't focus. Sound familiar?",
    cheatCode: [
      '25 minutes of pure, undistracted focus',
      '5-minute break (not TikTok — an actual break)',
      'After 4 rounds, take a proper 30-minute break',
    ],
    realTalk:
      "You've probably done 6-hour \"study sessions\" where you barely remember what you studied. The Pomodoro says: 25 focused minutes beats 3 hours of half-assing it every time. Your brain literally can't sprint for hours — it needs recovery laps, just like a workout.",
    scienceHook:
      "Attention is a limited resource, not a muscle you can push indefinitely. Research shows focus quality degrades sharply after 20–25 minutes of sustained work. The 5-minute break isn't laziness — it's scientifically timed recovery that keeps you sharp all day.",
    howToApply: [
      'Pick exactly ONE task — not a category, one specific thing',
      'Set a timer for 25 minutes (not 30, not 45 — 25)',
      'Work on only that task until the timer rings',
      'Take a 5-minute break: walk, stretch, stare out the window',
      'After 4 Pomodoros, take a full 15–30 minute break',
    ],
    funFacts: [
      '"Pomodoro" is Italian for tomato 🍅 — named after Cirillo\'s kitchen timer',
      'There are over 2 million Pomodoro app downloads worldwide',
      'The original Cirillo timer cost €2 and changed how millions of people work',
    ],
    pitfalls: [
      "Using your break to scroll social media — that's more input, not rest",
      "Quitting mid-Pomodoro — if you stop early, it doesn't count, restart it",
      'Applying it to tasks that genuinely need 90 uninterrupted minutes of deep flow',
    ],
    keyTakeaway: '25 focused minutes beats 3 hours of half-assing it. Every. Single. Time.',
    quiz: [
      {
        question: "You're 20 minutes into a Pomodoro when a friend texts something hilarious. You...",
        options: [
          "Quickly reply — it'll only take 30 seconds",
          "Finish the Pomodoro then check during the 5-minute break",
          'Take a quick 2-minute break to reply, then continue',
          "End the Pomodoro early since your focus is already broken",
        ],
        correct: 1,
        explanation:
          "A Pomodoro is sacred. Breaking it resets everything. The text will still be there in 5 minutes — and you'll enjoy it more after earning your break.",
      },
      {
        question: 'Why 25 minutes and not 60?',
        options: [
          "Cirillo's tomato timer only went to 25 minutes",
          '60-minute sessions lead to perfectionism',
          'Research shows focus quality degrades sharply after 20–25 minutes',
          '25 minutes matches the average school class period',
        ],
        correct: 2,
        explanation:
          'Attention science shows 25 minutes is near peak sustained focus before quality drops. The break is timed to coincide with natural decline.',
      },
      {
        question: 'After 4 Pomodoros, what should you do?',
        options: [
          'Take a 5-minute break and immediately continue',
          'Switch to a completely different type of task',
          'Review everything you accomplished',
          'Take a longer 15–30 minute break',
        ],
        correct: 3,
        explanation:
          "After 2 hours of focused work, your brain needs substantial recovery — not just 5 minutes. This is the long break. Don't skip it.",
      },
      {
        question: 'You finish a Pomodoro mid-thought. You...',
        options: [
          'Keep going — momentum is everything right now',
          'Stop, jot a quick note of where you are, then take your break',
          'Push through until the thought is fully formed',
          'Skip the break and start another Pomodoro immediately',
        ],
        correct: 1,
        explanation:
          "The break is non-negotiable. A quick 10-word note preserves your thought. Your brain needs the reset to perform well in the next round.",
      },
    ],
    reflectionPrompt:
      "What's one task you've been avoiding that you could tackle with just 1 Pomodoro right now?",
    challenge:
      'Set a 25-minute timer and work on your most-avoided task. No phone. No new tabs. Just the timer and the task. Go.',
  },
  {
    id: 'two-minute-rule',
    number: 3,
    name: '2-Minute Rule',
    tagline: 'If it takes less than 2 minutes, do it NOW',
    color: 'emerald',
    icon: '⚡',
    creditTo: 'h/t David Allen',
    wowFact:
      'Most people have 150–200 unfinished tasks running in their head at any moment. Each one drains mental energy 24/7 — even while you sleep.',
    cheatCode: [
      'A task under 2 minutes? Do it immediately — right now',
      'Over 2 minutes? Schedule it, delegate it, or delete it',
      'Never "leave it for later" if it takes under 2 minutes',
    ],
    realTalk:
      "Someone texts you, you think \"I'll reply later\" — and then you spend more mental energy REMEMBERING to reply than the actual reply would take. The 2-minute rule kills this. Reply now. Done. Free. Your brain stops tracking it instantly.",
    scienceHook:
      "The Zeigarnik Effect: your brain gives unfinished tasks persistent attention, pulling focus back to them constantly. Every open loop runs as a background process in your mind. The 2-minute rule closes those loops instantly, freeing mental RAM for actual thinking.",
    howToApply: [
      'When a task appears, immediately estimate: under 2 minutes?',
      'Under 2 minutes: do it RIGHT NOW, no exceptions',
      'Over 2 minutes: add it to your task list or calendar',
      'Apply to: short emails, quick replies, filing things, setting reminders, small chores',
      "Never let a 2-minute task sit in your inbox for days",
    ],
    funFacts: [
      "David Allen published this rule in his 2001 book Getting Things Done, now translated into 28 languages",
      "The average knowledge worker spends 28% of their day on email — the 2-minute rule cuts that dramatically",
      "Warren Buffett uses a version of this: if it takes less time to do than to write down, he just does it",
    ],
    pitfalls: [
      'Tricking yourself — "this will only take 2 minutes" when it actually takes 20. Set a timer to calibrate.',
      "Applying it during deep work — don't interrupt a focus session for a 2-minute task; capture it for later",
      "Not having a system for the >2-minute stuff — those still need to go somewhere",
    ],
    keyTakeaway: 'Small actions compound into momentum. Small delays compound into dread.',
    quiz: [
      {
        question: "Your teacher emails asking you to confirm next week's meeting. It'll take 30 seconds to reply. You...",
        options: [
          'Mark it unread so you remember to reply later',
          'Add "reply to teacher" to your to-do list for tomorrow',
          'Reply immediately — it takes 30 seconds',
          'Set a phone reminder for tomorrow morning',
        ],
        correct: 2,
        explanation:
          'Replying takes 30 seconds. Tracking the reminder and eventually replying takes minutes of mental overhead spread across hours. Do it now.',
      },
      {
        question: 'What is the Zeigarnik Effect?',
        options: [
          'Completed tasks feel more satisfying than uncompleted ones',
          'Your brain persistently remembers unfinished tasks, draining mental energy',
          'You work harder when the finish line is visible',
          'Stress improves short-term memory and task recall',
        ],
        correct: 1,
        explanation:
          'Unfinished tasks run as background processes in your brain. The 2-minute rule closes those loops instantly — freeing your mind for real thinking.',
      },
      {
        question: 'When should you NOT apply the 2-minute rule?',
        options: [
          'During a deep work Pomodoro session',
          'First thing in the morning',
          'When processing your email inbox',
          'When planning your week',
        ],
        correct: 0,
        explanation:
          "Don't interrupt a deep work session for a 2-minute task. Capture it for later. The 2-minute rule applies between focus sessions, not during them.",
      },
      {
        question: "You think a task will take \"about 2 minutes\" but you're not sure. You...",
        options: [
          'Just do it — better safe than sorry',
          'Set a 2-minute timer before starting to verify your estimate',
          'Add it to your to-do list to be safe',
          'Ask someone else to do it',
        ],
        correct: 1,
        explanation:
          "Set a real timer. You'll quickly learn which tasks genuinely take 2 minutes vs. which ones you're fooling yourself about. Data beats intuition.",
      },
    ],
    reflectionPrompt:
      "What's one small thing you've been putting off for days that you could actually do in under 2 minutes right now?",
    challenge:
      "Right now, reply to that one message you've been ignoring. Do it. Under 2 minutes. Go.",
  },
  {
    id: 'kanban',
    number: 4,
    name: 'Kanban Board',
    tagline: 'Make your work visible — see everything move',
    color: 'purple',
    icon: '📋',
    creditTo: 'h/t Taiichi Ohno',
    wowFact:
      'Toyota invented Kanban in the 1940s to build cars more efficiently. Software engineers stole the entire idea 60 years later — and now it runs companies like Spotify, Microsoft, and Samsung.',
    cheatCode: [
      'Every task becomes a card',
      'Cards move: To-Do → Working On → Done',
      'NEVER have more than 3 cards in "Working On" at once',
    ],
    realTalk:
      "You know that to-do list so long it makes you want to close your laptop and rewatch the same show for the 4th time? A Kanban board fixes that. When you can SEE your work moving across columns, your brain gets the same dopamine hit as leveling up in a game.",
    scienceHook:
      "Visibility reduces cognitive load. Your brain uses mental bandwidth to track \"what's not done.\" Moving everything to a visual board frees that bandwidth for actual thinking. Limiting work-in-progress forces focus — you can't start something new until something moves to Done.",
    howToApply: [
      'Write every task on its own card (sticky note, Trello, Notion)',
      'Put ALL cards in "To-Do"',
      'Move 1–3 cards to "Working On" — no more than 3 at once',
      'When done, move the card to "Done" and feel the satisfaction',
      'Review your board every morning — what needs to move?',
    ],
    funFacts: [
      'Taiichi Ohno designed Kanban at Toyota in 1953 — it helped make Toyota the most efficient car company on Earth',
      'Trello, the most popular Kanban app, has 50 million users',
      '"Kanban" literally means "visual signal" or "card" in Japanese',
    ],
    pitfalls: [
      'No WIP limit — "Working On" becomes a second To-Do list and defeats everything',
      "Cards that never move — prune ruthlessly, they're zombies",
      'Too many columns — start with just 3 (To-Do, Working On, Done)',
    ],
    keyTakeaway: "Visibility creates accountability. If you can't see it, you can't manage it.",
    quiz: [
      {
        question: 'You have 8 tasks to do. How many should be in "Working On" at once?',
        options: [
          'All 8 — you work best when you can see all active tasks',
          'However many you started working on today',
          '3 maximum — enforce the WIP limit',
          '1 — absolute focus on one thing only',
        ],
        correct: 2,
        explanation:
          'WIP limits are the core mechanic of Kanban. Without them, "Working On" becomes a second To-Do list. 3 is the standard maximum.',
      },
      {
        question: 'Why did Toyota invent Kanban in the 1940s?',
        options: [
          'To track employee performance and hours worked',
          'To make assembly lines efficient by making the flow of work visible',
          'To replace paper-based scheduling systems',
          'To prevent workers from starting too many cars simultaneously',
        ],
        correct: 1,
        explanation:
          'Taiichi Ohno designed Kanban to make work visible — revealing bottlenecks that were invisible in traditional scheduling systems.',
      },
      {
        question: 'A task card has been in "Working On" for 2 weeks without moving. You should...',
        options: [
          'Leave it — some tasks just take a long time',
          "Move it back to To-Do and re-evaluate if it's still needed",
          'Add more cards to "Working On" to keep momentum',
          "Delete it — 2 weeks means it's not important",
        ],
        correct: 1,
        explanation:
          'A stalled card reveals a blocked or unconsciously abandoned task. Moving it back forces the question: is this worth doing, or should it be deleted?',
      },
      {
        question: "What's the main advantage of a Kanban board over a regular to-do list?",
        options: [
          'You can color-code tasks by priority level',
          'It automatically reminds you of upcoming deadlines',
          'Work becomes visible, revealing bottlenecks and making progress feel real and satisfying',
          'You can share it with your whole team or class',
        ],
        correct: 2,
        explanation:
          "Visibility is Kanban's core superpower. Bottlenecks are invisible on a list. A board makes the flow of work tangible — including exactly where things get stuck.",
      },
    ],
    reflectionPrompt:
      'If you made a Kanban board of your life right now, what\'s embarrassingly stuck in "Working On" that\'s been there way too long?',
    challenge:
      'Set up a 3-column Kanban board (paper, Trello, or Notion) for one active project and put all your tasks on it right now.',
  },
  {
    id: 'one-three-five',
    number: 5,
    name: '1-3-5 Rule',
    tagline: "1 big win. 3 medium wins. 5 small wins. That's your day.",
    color: 'orange',
    icon: '🎯',
    creditTo: '',
    wowFact:
      'The average to-do list has 41 items. The average person completes only 9 per day. That means 32 items stare at you making you feel like a failure — every single day.',
    cheatCode: [
      'Plan 1 BIG thing, 3 MEDIUM things, 5 SMALL things',
      "That's your entire day — nothing else gets added",
      'Pick your 1-3-5 the NIGHT BEFORE, not the morning of',
    ],
    realTalk:
      "You write 20 things on your to-do list, do 3 of them, and feel terrible about the 17 you didn't touch. You're not lazy — you were never planning realistically. The 1-3-5 rule ends the daily guilt trip by making your plan honest from the start.",
    scienceHook:
      "Decision fatigue hits hardest in the morning when you're staring at 20 equal-looking tasks. The 1-3-5 structure makes prioritization happen the night before, when you're calm. Morning-you just executes the plan that evening-you made wisely.",
    howToApply: [
      "Every evening, decide tomorrow's 1 Big, 3 Medium, and 5 Small tasks",
      "Be brutally honest about task size — don't call a big task \"medium\"",
      'Write it down (notes app, notebook, planner)',
      'In the morning, work from the list: Big first, then Medium, then Small',
      "Don't add new tasks unless you remove one first",
    ],
    funFacts: [
      'The 1-3-5 rule was popularized by Alex Cavoulacos in a 2013 blog post that went viral instantly',
      'Studies show writing goals the night before increases daily completion rates by up to 33%',
      'Barack Obama reportedly limited himself to 3 key decisions per day to avoid decision fatigue',
    ],
    pitfalls: [
      'Calling 3 big tasks "medium" — your self-deception will come back to haunt you by 2pm',
      "Adding tasks freely throughout the day — the list is a contract, not a suggestion",
      'Skipping the evening planning — morning-you, already stressed, always picks the easier tasks',
    ],
    keyTakeaway: 'A realistic plan you execute crushes a perfect plan you abandon by 10am.',
    quiz: [
      {
        question: 'You wake up and your to-do list has 20 items. The 1-3-5 move is...',
        options: [
          'Work through all 20 in order of urgency',
          'You should have already selected your 1-3-5 the night before',
          'Pick the 9 most important and work through those',
          'Do the 5 small tasks first to build momentum',
        ],
        correct: 1,
        explanation:
          'The 1-3-5 selection happens THE NIGHT BEFORE. Morning-you, under pressure, almost always picks easier tasks over important ones.',
      },
      {
        question: 'At 3pm you finish your 1 Big Task. You...',
        options: [
          "Add another Big Task — you've still got time",
          'Work through your 3 Medium and 5 Small tasks',
          "Take the rest of the day off — you crushed the important one",
          "Start planning tomorrow's 1-3-5 immediately",
        ],
        correct: 1,
        explanation:
          'The full 1-3-5 is your day. After the Big Task, work your Medium and Small tasks. The plan was made for the whole day — stick to it.',
      },
      {
        question: 'Why does the average to-do list make people feel like failures?',
        options: [
          'Tasks on lists are always too vague to actually complete',
          'People set impossible deadlines for everything',
          'Lists with 41 items leave 32 untouched every day, creating daily guilt',
          'People forget to cross off tasks after completing them',
        ],
        correct: 2,
        explanation:
          "The average to-do list has 41 items. People complete 9. That's 32 items of daily \"failure.\" The 1-3-5 makes the plan realistic from the start.",
      },
      {
        question: "A friend wants to add a 4th Medium task to their day. The 1-3-5 response is...",
        options: [
          'Go for it — if you have energy, why not?',
          'Only if they remove one of their current Medium tasks first',
          'Convert one of their Small tasks to Medium instead',
          'Wait until tomorrow and make it a Small task',
        ],
        correct: 1,
        explanation:
          "The 1-3-5 is a fixed structure. Adding a 4th Medium breaks the system. If the new task is important enough, something else must come out.",
      },
    ],
    reflectionPrompt:
      "What would your actual 1-3-5 for tomorrow look like right now? Write it out — be honest about what's truly Big vs. Medium vs. Small.",
    challenge:
      "Plan tomorrow's 1-3-5 before you go to sleep tonight. Write it in your notes app or on paper. Don't skip the night-before part.",
  },
  {
    id: 'eat-the-frog',
    number: 6,
    name: 'Eat the Frog',
    tagline: 'Do the hardest thing first. The rest of the day is a gift.',
    color: 'lime',
    icon: '🐸',
    creditTo: 'h/t Brian Tracy',
    wowFact:
      'People who procrastinate have measurably higher cortisol (the stress hormone) all day long. The anxiety of AVOIDING a task is often worse than doing the task itself.',
    cheatCode: [
      "Find the ONE task you dread most — that's your frog",
      'Do it FIRST thing tomorrow morning',
      'Zero phone. Zero social media. Straight to the frog.',
    ],
    realTalk:
      "You know how you'll do literally anything to avoid writing that essay — reorganize your desk, make elaborate snacks, create a whole new playlist — and the whole time that essay is just sitting there getting heavier? That's the frog. Eat it first and the rest of the day is yours.",
    scienceHook:
      "Ego depletion: your willpower is highest in the morning and shrinks with every decision you make throughout the day. Your hardest task deserves your best brain, not the exhausted leftovers. Avoided tasks also create ongoing anxiety that silently drains focus all day long.",
    howToApply: [
      'The night before, identify your "frog" — the task you\'d most like to skip tomorrow',
      "Write it somewhere you'll see it first thing in the morning",
      'Do NOT check email, social media, or any messages before starting',
      'Work on your frog for at least 30–60 minutes straight',
      "After it's done, enjoy the rest of your day — the hardest part is behind you",
    ],
    funFacts: [
      'The phrase comes from a Mark Twain quote: "Eat a live frog first thing in the morning and nothing worse will happen to you the rest of the day"',
      'Brian Tracy popularized it in his 2001 book "Eat That Frog!" which sold 1.5 million copies',
      'Studies show people who tackle their hardest task first report 34% higher daily satisfaction scores',
    ],
    pitfalls: [
      "Confusing busy work with the frog — easy tasks that feel productive are not frogs. The frog is what you're actively avoiding.",
      'Checking Instagram "just for a second" before starting — this kills your peak focus window instantly',
      "Not deciding the frog the night before — morning-you will always pick the easier option",
    ],
    keyTakeaway: "The frog doesn't get lighter by waiting. Eat it early and the rest of the day is yours.",
    quiz: [
      {
        question: 'You have a scary essay due AND 10 emails to reply to. Eat the Frog says...',
        options: [
          'Clear the emails first — then you can fully focus on the essay',
          "Work on whichever you're most in the mood for right now",
          'Start the essay immediately, before touching anything else',
          'Break the essay into tiny pieces and alternate it with emails',
        ],
        correct: 2,
        explanation:
          "The essay is the frog — the thing you dread. Emails first is a procrastination trick that FEELS productive. Your frog gets your first and best energy.",
      },
      {
        question: 'What is "ego depletion" and why does it matter here?',
        options: [
          'Your confidence decreases when you avoid hard tasks too long',
          'Willpower is a finite daily resource that depletes with every decision you make',
          'You become less creative after completing very difficult tasks',
          'Hard tasks feel bigger as the day goes on due to mental fatigue alone',
        ],
        correct: 1,
        explanation:
          "Ego depletion means willpower depletes with every choice. Your hardest task deserves your morning willpower reserves — not the dregs left after a full day.",
      },
      {
        question: "When should you decide tomorrow's frog?",
        options: [
          "First thing tomorrow morning when it's fresh",
          'Right before you start work tomorrow',
          "The night before while you're calm",
          'During your morning commute or getting-ready routine',
        ],
        correct: 2,
        explanation:
          "Evening-you, calm and rational, can make the brave decision. Morning-you, faced with options, will almost always choose the path of least resistance.",
      },
      {
        question: 'You wake up and "quickly check" Instagram before starting your frog. What just happened?',
        options: [
          "Nothing harmful — a few minutes of social is fine",
          "You've filled your brain with input and comparison mode, killing your peak focus window",
          "You've given yourself a harmless motivation boost for the task ahead",
          "You've completed a healthy morning transition routine",
        ],
        correct: 1,
        explanation:
          "Opening social media first fills your brain with other people's priorities and fragments your focus. Your frog deserves the first clean, uncontaminated hour of your day.",
      },
    ],
    reflectionPrompt:
      "What's your frog for tomorrow? The ONE thing you'd most like to avoid. Write it down right now.",
    challenge:
      "Write down tomorrow's frog right now. Set an alarm 30 minutes earlier than usual to eat it before you look at your phone.",
  },
  {
    id: 'flowtime',
    number: 7,
    name: 'Flowtime Technique',
    tagline: 'Work with your brain, not against it',
    color: 'teal',
    icon: '🌊',
    creditTo: 'h/t Zoë Read-Bivens',
    wowFact:
      "The average person loses 23 minutes of focus after a single interruption. Get interrupted just 4 times in a day and you've lost 90 minutes of deep work — gone forever.",
    cheatCode: [
      'Work until YOUR focus breaks naturally — no preset timer',
      'Record exactly how long that took',
      'After a week, you know your personal focus window',
    ],
    realTalk:
      "Some days you can game for 6 straight hours without blinking. Other days you can't read one paragraph without drifting. Your focus isn't broken — it's variable. Flowtime doesn't fight that. It maps it and works with it instead.",
    scienceHook:
      "Flow states — complete absorption in a task — are scientifically proven to make you 5x more productive than normal work. But flow takes 15–20 minutes to reach and is destroyed instantly by interruptions. Flowtime protects your natural flow windows instead of chopping them up with arbitrary timers.",
    howToApply: [
      'Start working on a task and note the exact time',
      'Work with no timer until your focus naturally breaks',
      'Record the duration (e.g., "writing: 42 min", "coding: 67 min")',
      'Take a proportional break: 5 min for under 30 min, 10 min for 30–60 min, 15 min for 60+ min',
      'After 5–7 sessions, analyze your data — when do you flow longest?',
      'Schedule hardest work during your longest natural flow windows',
    ],
    funFacts: [
      'Zoë Read-Bivens published the original Flowtime essay in 2016 and it went viral overnight on productivity forums worldwide',
      'Mihaly Csikszentmihalyi, who coined "flow state," found people in flow report 5x higher productivity and deeper satisfaction',
      'NASA uses flow-state research to design optimal work schedules for astronauts on long missions',
    ],
    pitfalls: [
      "Forcing yourself to stop when you're in flow — if you're locked in, keep going. Flow is rare.",
      "Not recording your session durations — the whole value is in the data you collect",
      "Expecting patterns in week 1 — it takes 2–3 weeks of honest tracking to see meaningful patterns",
    ],
    keyTakeaway: 'Self-knowledge is a productivity superpower. Work with your biology, not against it.',
    quiz: [
      {
        question: 'After tracking for a week, you notice you flow longest in the early afternoon. You should...',
        options: [
          "Schedule meetings and calls in the early afternoon since you're peaking",
          'Reserve early afternoon for your deepest, most demanding work',
          'Use the afternoon for easy tasks to coast on your natural energy',
          "Keep the same schedule — individual differences don't matter much",
        ],
        correct: 1,
        explanation:
          "Your longest natural flow window = your peak performance time. Protect it for the hardest work. This is exactly why you tracked in the first place.",
      },
      {
        question: "What's the key difference between Flowtime and Pomodoro?",
        options: [
          'Flowtime is for creative work; Pomodoro is for analytical work',
          'Pomodoro uses preset 25-min timers; Flowtime uses your natural attention span',
          'Flowtime takes longer breaks than Pomodoro',
          'Pomodoro requires a physical timer; Flowtime must be tracked digitally',
        ],
        correct: 1,
        explanation:
          "Pomodoro imposes a fixed constraint. Flowtime discovers YOUR natural rhythm through data. One-size-fits-all vs. personalized — that's the key difference.",
      },
      {
        question: "You're in deep flow and your session has already run 70 minutes. You should...",
        options: [
          "Stop immediately — you've gone way past a normal session length",
          "Keep going — flow is rare and produces 5x productivity, ride it",
          'Take a 5-minute break and restart the session fresh',
          'Switch to a lighter task to protect your remaining energy',
        ],
        correct: 1,
        explanation:
          "Flow states are genuinely rare and extraordinarily valuable. When you're in one, don't break it for an arbitrary rule. Flowtime has no preset timer for exactly this reason.",
      },
      {
        question: 'What determines how long your Flowtime break should be?',
        options: [
          'Always 5 minutes, same as Pomodoro',
          'How tired you feel emotionally when you stop',
          'The length of the work session — longer session equals longer break',
          'The time of day — longer breaks are needed in the evening',
        ],
        correct: 2,
        explanation:
          "Flowtime scales breaks proportionally: ~5 min for under 30 min, ~10 min for 30–60 min, ~15 min for 60+ min. Recovery should be proportional to effort invested.",
      },
    ],
    reflectionPrompt:
      "Think about a time you were totally \"in the zone.\" What were you doing? What time was it? What made it different from your usual work sessions?",
    challenge:
      "Today, work on one task with no timer. Note when you start and when your focus breaks. That's your actual flowtime.",
  },
  {
    id: 'eighty-twenty',
    number: 8,
    name: '80/20 Rule',
    tagline: '20% of your effort creates 80% of your results. Find that 20%.',
    color: 'indigo',
    icon: '📊',
    creditTo: 'h/t Vilfredo Pareto',
    wowFact:
      'Vilfredo Pareto discovered this in 1906 by studying pea pods in his garden: 20% of the pods produced 80% of the peas. He then checked Italian wealth: 20% of people owned 80% of the land. The pattern was literally everywhere.',
    cheatCode: [
      '20% of your work creates 80% of your results',
      'Identify WHICH 20% — then protect it with your best time',
      'Eliminate, delegate, or batch the other 80%',
    ],
    realTalk:
      "You probably have one type of work where things just click — one class you're naturally excellent at, one skill that opens doors, one habit that makes everything else easier. That's your 20%. Most people ignore it and grind endlessly on the 80% that barely moves the needle.",
    scienceHook:
      "Impact follows a power law, not a bell curve. In most complex systems, a small number of inputs drive most outputs. Your tasks are not equal — some are 10x more valuable than others. The 80/20 rule forces you to identify which ones, so you stop treating all work as equally important.",
    howToApply: [
      'List all your current tasks and responsibilities',
      'For each, honestly estimate: what % of my meaningful results does this actually drive?',
      'Identify the top 20% by real impact',
      'Eliminate what you can, delegate what others can do, batch the rest',
      'Protect the vital 20% with your best time, energy, and focus',
    ],
    funFacts: [
      'The Pareto Principle appears across almost every domain: 20% of customers = 80% of revenue, 20% of bugs = 80% of crashes, 20% of features = 80% of usage',
      'Pareto was an Italian economist who originally discovered the pattern while studying PEA PODS in his garden 🫛',
      'Microsoft found that fixing the top 20% of reported bugs eliminated 80% of all errors and crashes in Windows',
    ],
    pitfalls: [
      "Treating all tasks as equally important — the whole point is that they're not",
      'Confusing "urgent" with "high impact" — urgent 80% tasks still feel critical even when they\'re not',
      "Doing the analysis once and never revisiting — your vital 20% shifts as your life and work evolve",
    ],
    keyTakeaway: 'Working less on the right things always beats working more on the wrong ones.',
    quiz: [
      {
        question: 'How did Vilfredo Pareto originally discover the 80/20 principle?',
        options: [
          'By studying factory worker productivity in early 1900s Italy',
          'By analyzing wealth distribution in Italy — 20% of people owned 80% of the land',
          'By tracking time management habits of successful executives',
          'By measuring student performance patterns at Italian universities',
        ],
        correct: 1,
        explanation:
          'Pareto noticed in 1906 that 20% of his pea pods produced 80% of the peas — then found the same pattern in Italian wealth. The principle emerged from peas and land, not productivity.',
      },
      {
        question: 'You have 10 study tasks. The 80/20 approach is...',
        options: [
          "Work through all 10 equally — you can't predict which will pay off",
          'Do the 5 quickest tasks first to build momentum',
          'Identify which 2 tasks will drive 80% of your grade and understanding',
          'Start with the most difficult tasks when your energy is highest',
        ],
        correct: 2,
        explanation:
          "Find the vital 2 (roughly 20% of 10) that drive most of the outcome. Protect those with your best time. Don't treat all 10 as equivalent — they're not.",
      },
      {
        question: "You discover that one specific mentor drives most of your career progress. According to 80/20, you should...",
        options: [
          'Talk to 5 more mentors to diversify your sources of input',
          'Reduce mentor time to focus more on independent work',
          "Invest more in that relationship — it's your vital 20%",
          'Document what you learn so you can eventually stop meeting',
        ],
        correct: 2,
        explanation:
          "You found your vital 20%. Double down on it. The 80/20 rule says once you identify what drives most of your results, you invest MORE in it — not diversify away.",
      },
      {
        question: 'What should you do with the 80% of your efforts that only drive 20% of results?',
        options: [
          'Make them more efficient so they produce better output',
          'Eliminate, delegate, automate, or batch them to minimize your personal investment',
          'Shift them all to your mornings when focus is highest',
          "Nothing — they're still necessary even if less impactful",
        ],
        correct: 1,
        explanation:
          "Eliminate what you can, delegate what others can do, automate repetitive items, and batch the rest efficiently. Don't put your best hours into the 80% that barely moves the needle.",
      },
    ],
    reflectionPrompt:
      "What's the one thing you do — in school, work, or life — that creates the most real, meaningful impact? What's your personal 20%?",
    challenge:
      'List 10 things you do regularly this week. Mark which 2 produce the most real value. Protect those 2 with your best time tomorrow.',
  },
  {
    id: 'gtd',
    number: 9,
    name: 'Getting Things Done (GTD)',
    tagline: 'Empty your head. Fill your system. Trust the process.',
    color: 'pink',
    icon: '🧠',
    creditTo: 'h/t David Allen',
    wowFact:
      'The average professional has 150–300 incomplete tasks running in their head at any given time. Each one takes mental energy to track — even while you sleep.',
    cheatCode: [
      'Capture EVERYTHING out of your head into one inbox',
      'Clarify exactly what each thing requires as a next action',
      'Organize into lists, review weekly, then just work from the lists with confidence',
    ],
    realTalk:
      "You know that 2am feeling when you suddenly remember 6 things you forgot to do? That's your brain desperately trying to be your task manager. It's absolutely terrible at it. GTD says: give your brain a break. Write it ALL down in a system you trust. Then your brain can actually think.",
    scienceHook:
      "The Zeigarnik Effect: your brain gives incomplete tasks persistent attention, constantly pulling focus back even when you're trying to work on something else. Externalizing tasks into a trusted system signals to your brain \"I've got this handled\" — and it finally relaxes.",
    howToApply: [
      'CAPTURE: Write down every task, idea, worry, and commitment — everything living in your head, into one inbox',
      "CLARIFY: For each item, ask: is it actionable? What's the very next physical step?",
      'ORGANIZE: Sort into lists — Next Actions, Projects, Waiting For, Someday/Maybe',
      'REFLECT: Weekly Review — clear all inboxes, update every list, preview the week ahead',
      "ENGAGE: Work from your lists with full confidence you're working on the right things",
    ],
    funFacts: [
      "David Allen published GTD in 2001. It's been translated into 28 languages and has sold millions of copies worldwide",
      'GTD is the most widely used personal productivity system among executives and knowledge workers globally',
      "The weekly review concept was inspired by Benjamin Franklin's famous daily and weekly self-reflection practices",
    ],
    pitfalls: [
      'Over-engineering the system before actually using it — start embarrassingly simple',
      'Skipping the weekly review — GTD collapses without it. It is not optional.',
      'Partial capture — leaving some tasks in your head defeats the entire purpose of the system',
    ],
    keyTakeaway:
      "Your brain is for having ideas, not for holding them. Build a system you trust and you'll think more clearly.",
    quiz: [
      {
        question: 'The first GTD step is Capture. What goes in your capture inbox?',
        options: [
          'Only important tasks and active projects',
          'Tasks that will take more than 2 minutes to complete',
          'Everything — every task, idea, worry, and commitment from your head',
          'Tasks with actual upcoming deadlines first',
        ],
        correct: 2,
        explanation:
          'Capture means EVERYTHING — not just important things. Every open loop goes in. Partial capture defeats the system because remaining items still drain mental energy.',
      },
      {
        question: 'During Clarify, you pick up "call dentist." The correct GTD move is...',
        options: [
          'Add it to your calendar with a specific date',
          'Identify the very next physical action: "look up Dr. Kim\'s phone number"',
          'File it under "Health" in your reference system',
          "Delete it — it's not time-sensitive right now",
        ],
        correct: 1,
        explanation:
          '"Call dentist" is a project (multiple steps). Clarify converts it to a specific next action: "search for dentist number" or "call (555) 1234." Always identify the NEXT physical step.',
      },
      {
        question: 'Why is the Weekly Review the most critical GTD habit?',
        options: [
          'It helps you plan the upcoming week and set motivating goals',
          "It's where you actually complete most of your important tasks",
          'It keeps the whole system trustworthy by clearing inboxes and updating lists',
          'It lets you measure productivity and compare it to last week',
        ],
        correct: 2,
        explanation:
          'Without the weekly review, inboxes pile up and lists go stale. You stop trusting your system. The review is what makes GTD reliable — skip it and the whole thing slowly collapses.',
      },
      {
        question: 'What is a "Someday/Maybe" list in GTD?',
        options: [
          "Tasks you've decided to eventually delegate to someone else",
          "Ideas and goals you're not committing to now but genuinely don't want to lose",
          'Tasks that have no specific deadline attached yet',
          "Projects you've abandoned but might theoretically revisit",
        ],
        correct: 1,
        explanation:
          'Someday/Maybe is the parking lot for real interests you\'re not acting on now. "Learn Portuguese," "read Dune" — they stay visible but off your active lists so they don\'t create pressure.',
      },
    ],
    reflectionPrompt:
      "Do a quick mind sweep: what are 5 open loops — unfinished tasks, unread messages, things you \"should\" do — currently running in the back of your head?",
    challenge:
      'Set a 10-minute timer and do a full mind sweep: write down every single open loop in your head. Every task. Every worry. Every "I should..." Get it ALL out.',
  },
  {
    id: 'twenty-five-five',
    number: 10,
    name: "Warren Buffett's 25/5 Rule",
    tagline: 'Your top 5 goals need 100% of your focus. The other 20 are the enemy.',
    color: 'amber',
    icon: '💰',
    creditTo: 'h/t Warren Buffett',
    wowFact:
      'Warren Buffett has been offered thousands of business opportunities over his career. He says no to almost all of them — and that\'s exactly how he became worth $100+ billion.',
    cheatCode: [
      'Write your top 25 goals or priorities — everything',
      'Circle the 5 most important ones',
      "The other 20? Avoid them COMPLETELY — they're your enemy list, not your someday list",
    ],
    realTalk:
      "You probably have 25 things you want to do: learn guitar, start a YouTube channel, get better grades, work out more, read more, learn to code... and because you're trying to do all 25, you're making zero real progress on any of them. Pick 5. Actively kill the rest.",
    scienceHook:
      "Attention is finite. Pursuing 25 goals splits your focus 25 ways — each goal gets roughly 4% of your energy. The 25/5 rule creates ruthless prioritization: your top 5 get everything. The other 20 aren't a \"someday\" list — they're active distractions disguised as ambition.",
    howToApply: [
      'Find a quiet 20 minutes and write 25 goals — career, personal, creative, everything you want',
      'Read through them carefully and circle the 5 most important to you right now',
      'Look hard at the remaining 20',
      'Label them "Avoid at All Costs" — not someday, not eventually, actively off-limits now',
      'Channel all discretionary energy into your top 5 until complete or irrelevant',
      'Revisit the full list annually — not monthly, annually',
    ],
    funFacts: [
      "Buffett reportedly shared this system with his personal pilot Mike Flint to help him stop spreading himself across too many career goals",
      "Buffett reads 500+ pages per day and says his relentless focus on a few things is his #1 competitive advantage",
      "Charlie Munger, Buffett's partner of 50 years, calls this skill \"the art of knowing what to skip\"",
    ],
    pitfalls: [
      'Treating the bottom 20 as "someday" goals — Buffett says AVOID ENTIRELY, not "eventually get to"',
      "Picking 5 safe or comfortable goals instead of 5 truly ambitious ones — be brutally honest",
      "Updating your top 5 too frequently — changing every month is an escape hatch from the hard work of actually pursuing them",
    ],
    keyTakeaway: 'Strategy is as much about what you say NO to as what you choose to pursue.',
    quiz: [
      {
        question: "You've listed 25 goals and circled your top 5. What's the next step with the other 20?",
        options: [
          'Rank them for "someday" consideration when you have more time',
          "Schedule them for next quarter after finishing your top 5",
          'Treat them as your Avoid at All Costs list — actively off-limits right now',
          'Share them with a mentor who might help you tackle some of them',
        ],
        correct: 2,
        explanation:
          "Buffett's key insight: the bottom 20 aren't \"someday\" items — they're your enemy list. They're appealing enough to pull your focus without being important enough to actually pursue. That's what makes them dangerous.",
      },
      {
        question: 'Why are the bottom 20 goals MORE dangerous than random distractions?',
        options: [
          'They require more time and resources than typical distractions',
          "They're appealing enough to capture your attention without being important enough to justify it",
          'They create direct conflict with the goals in your top 5',
          "They're harder to say no to because they involve other people",
        ],
        correct: 1,
        explanation:
          "Random distractions are easy to dismiss. The bottom 20 are goals you actually care about — they FEEL worthwhile. That's exactly what makes them dangerous attention traps masquerading as productivity.",
      },
      {
        question: 'How often should you update your top 5 priorities?',
        options: [
          'Every week — priorities change constantly',
          'Every month — quarterly is too infrequent for a fast-moving life',
          "Once a year — frequent changes defeat the entire focus principle",
          "Only when you've fully completed all 5 goals",
        ],
        correct: 2,
        explanation:
          "Updating your top 5 too frequently becomes an escape hatch from the difficult work of actually pursuing them. Annual reviews give goals enough time to compound into real, meaningful results.",
      },
      {
        question: "Warren Buffett says his competitive advantage is...",
        options: [
          'His ability to analyze complex financial data faster than anyone else',
          'His vast network of business relationships built over many decades',
          'His relentless willingness to say no to almost everything and focus on a few things',
          'His extraordinary patience in holding investments for very long periods',
        ],
        correct: 2,
        explanation:
          'Buffett explicitly credits his results not to what he says yes to, but to the relentlessness of his "no." Saying no to 1,000 opportunities to protect 5 great ones is his stated strategy.',
      },
    ],
    reflectionPrompt:
      "If you could only make real progress on 5 things in your life right now — not what sounds impressive, what you actually care about — what would those 5 things be?",
    challenge:
      'Write 10 things you want to accomplish in the next year. Circle the 2 most important ones. Focus only on those 2 this week. The other 8 are off-limits.',
  },
  {
    id: 'eisenhower',
    number: 11,
    name: 'Eisenhower Matrix',
    tagline: 'Urgent ≠ Important. Most people never learn the difference.',
    color: 'cyan',
    icon: '⚔️',
    creditTo: 'h/t Dwight D. Eisenhower',
    wowFact:
      "President Eisenhower managed D-Day, the Korean War, and NASA's founding while reportedly working 9-5 with weekends off. His secret? He almost never personally worked on \"urgent\" things.",
    cheatCode: [
      'Urgent + Important = DO IT NOW',
      'Not Urgent + Important = SCHEDULE IT THIS WEEK',
      'Urgent + Not Important = DELEGATE IT',
      'Not Urgent + Not Important = DELETE IT without guilt',
    ],
    realTalk:
      "Your phone buzzes. Someone \"needs\" something. You rush to handle it and feel productive. But an hour later you've replied to 20 messages and still haven't started the actual project that matters. That's the Eisenhower trap: urgency FEELS like importance. It almost never is.",
    scienceHook:
      "Urgency creates an emotional pressure response — a sense of immediate stakes that mimics importance. But importance is about actual long-term impact. Most urgent tasks are Q3: they feel critical because someone else is waiting, but they don't actually advance your own life or goals. Q2 tasks — not urgent but important — are where real growth happens.",
    howToApply: [
      'Draw a 2x2 grid or open the Eisenhower app',
      "Place each task in one quadrant honestly — be ruthless",
      "Q1 (Urgent + Important): Handle today, they're real crises",
      'Q2 (Not Urgent + Important): Schedule dedicated protected time this week — this is your growth zone',
      'Q3 (Urgent + Not Important): Ask if you can delegate or decline',
      'Q4 (Not Urgent + Not Important): Delete without guilt',
    ],
    funFacts: [
      "Eisenhower served as Supreme Allied Commander during WWII and later as 34th President — all while maintaining Q2 focus as his primary mode",
      'The matrix was popularized globally by Stephen Covey in "The 7 Habits of Highly Effective People" (1989)',
      "Research shows most people unknowingly spend 50–60% of their time in Q3 while believing they're working in Q1",
    ],
    pitfalls: [
      "Calling everything Q1 — if everything is urgent and important, nothing actually is. Recalibrate.",
      'Neglecting Q2 entirely — it has no screaming deadline so it always loses to Q1 and Q3 unless you proactively protect it',
      '"delegate" as an excuse to avoid things you should actually do yourself',
    ],
    keyTakeaway: 'Q1 is where life is survived. Q2 is where life is built. Protect Q2 or it never happens.',
    quiz: [
      {
        question: 'Your friend texts asking if you saw something on Instagram. What quadrant is this?',
        options: [
          'Q1: Urgent and Important — your friendship matters a lot',
          'Q2: Not Urgent but Important — relationships are genuinely important',
          'Q3: Urgent but Not Important — feels urgent, but low real long-term impact',
          'Q4: Not Urgent and Not Important — delete it',
        ],
        correct: 2,
        explanation:
          "Social notifications feel urgent (they want a response NOW) but don't move your life forward. Classic Q3. Batch these into a social catch-up block instead of responding all day instantly.",
      },
      {
        question: 'Which quadrant do most people unknowingly spend most of their time in?',
        options: [
          'Q1 — because real crises genuinely demand constant attention',
          'Q2 — because people are naturally strategic about their time',
          "Q3 — responding to others' urgencies that don't actually serve their own goals",
          'Q4 — because procrastination and avoidance are extremely common',
        ],
        correct: 2,
        explanation:
          "Research shows most people spend 50–60% of their time in Q3 — rushing to respond to other people's urgencies that feel important but don't actually advance their own meaningful goals.",
      },
      {
        question: 'Why does Q2 (Not Urgent, Important) always get neglected?',
        options: [
          "People don't value long-term goals as much as immediate gratification",
          'Q2 tasks are too vague and abstract to actually work on',
          "Q2 tasks never shout for attention — they have no deadline until it's too late",
          'Q2 tasks require coordination with others and are hard to start alone',
        ],
        correct: 2,
        explanation:
          'Q2 — exercise, learning, relationships, deep planning — has no deadline screaming at you. It will always lose to Q1 and Q3 unless you proactively block protected time for it each week.',
      },
      {
        question: "Eisenhower managed D-Day and the Cold War while working 9-5 with weekends off. How?",
        options: [
          'He delegated almost literally everything possible to his large staff',
          'He lived in Q2 almost exclusively — almost never personally touched "urgent" tasks',
          'He had an exceptionally high stress tolerance and simply worked through it',
          'He kept every meeting strictly under 5 minutes with a hard cutoff',
        ],
        correct: 1,
        explanation:
          'Eisenhower lived in Q2 — strategic planning, relationship building, proactive decision-making. He delegated Q3 ruthlessly and eliminated Q4. The constant urgency most people live in barely touched him personally.',
      },
    ],
    reflectionPrompt:
      'Think about your actual last week. Which quadrant did you really spend most of your time in? Be completely honest with yourself.',
    challenge:
      "Take everything on your current to-do list and place each item in the correct quadrant. What can you delete right now? What Q2 item needs a protected time block this week?",
  },
  {
    id: 'task-batching',
    number: 12,
    name: 'Task Batching',
    tagline: 'Group it. Block it. Crush it all at once.',
    color: 'rose',
    icon: '📦',
    creditTo: 'h/t Cal Newport',
    wowFact:
      "Every time you switch between different types of tasks, it takes your brain an average of 23 minutes to fully refocus. Switch contexts 10 times a day and you've lost almost 4 hours — just in switching.",
    cheatCode: [
      'Group similar tasks together in one dedicated block',
      'Schedule that block in your calendar and protect it',
      'Check email only twice a day — not 20 times',
    ],
    realTalk:
      "Imagine doing a math problem, then writing one essay sentence, then replying to a text, then back to math, then checking Instagram, then back to the essay. That's what most people's days actually look like. Each switch costs 23 minutes of refocus time. Task batching is like staying in one game level until you clear it before moving to the next.",
    scienceHook:
      "Context switching has a measurable cognitive cost called \"attention residue\" — part of your brain stays on the previous task even after you've switched to a new one. Batching keeps your brain in the same \"mode,\" so residue is minimal and switching cost drops to near zero within a batch.",
    howToApply: [
      'Identify your task categories: email, writing, calls, admin, creative work, deep study',
      'Assign each category a dedicated time block in your calendar',
      'During that block, do ONLY that category — no exceptions',
      'Batch email to 2x per day: 9am and 3pm',
      'Batch all calls and texts into one afternoon window',
      'Protect each block from bleeding into the next',
    ],
    funFacts: [
      'Cal Newport, who coined "deep work," found that knowledge workers who batch tasks produce 4x more meaningful output per hour than those who don\'t',
      "Tesla's engineering teams use task batching — entire dedicated days are reserved for one type of work only",
      'Research from UC Irvine found the average office worker is interrupted every 3 minutes — task batching systematically eliminates this cycle',
    ],
    pitfalls: [
      'Making batches too broad: "communication" should be split into email, Slack, and phone calls separately',
      'Letting one "urgent" off-batch item break the whole block — one exception establishes a habit of breaking it',
      "Not communicating your batching schedule to others — tell people upfront that you batch email, most will adapt quickly",
    ],
    keyTakeaway:
      'Your attention is not infinite. Every context switch fragments it. Batch to protect the blocks that actually matter.',
    quiz: [
      {
        question: "You check email at 9am, 10am, 11am, 12pm, 1pm, 2pm, 3pm, 4pm daily. What's the real productivity cost?",
        options: [
          "Minimal — you're staying responsively on top of all communication",
          'Moderate — but email is genuinely necessary ongoing work',
          'Massive — each switch costs 23 minutes of refocus time, totaling hours lost daily',
          "None — email processing is quick and doesn't require sustained focus",
        ],
        correct: 2,
        explanation:
          "8 email checks × 23 minutes of refocus time = 3+ hours of lost deep work per day. Most of those emails didn't actually require an immediate response anyway.",
      },
      {
        question: 'What is "attention residue"?',
        options: [
          'The mental energy remaining after a long deep work session ends',
          "Part of your brain that stays stuck on a previous task even after you've switched to something new",
          'The background anxiety generated by an important uncompleted task',
          'The mental fatigue that builds from sustained intense concentration',
        ],
        correct: 1,
        explanation:
          "Attention residue is the cognitive switching cost: part of your mind stays on the previous task even when you've moved on. Batching keeps your brain in one mode — so residue within a batch is minimal.",
      },
      {
        question: 'Which of these represents a well-batched daily schedule?',
        options: [
          'Email all morning, calls scattered throughout, writing whenever inspiration hits',
          '9–9:30am email, 9:30am–12pm deep work, 1–2pm calls, 3–3:30pm email, 3:30–5pm admin',
          'Check all communication every 30 minutes throughout the entire day',
          'Do deep work and email simultaneously to maximize overall efficiency',
        ],
        correct: 1,
        explanation:
          'The second option batches similar tasks together in clear dedicated blocks for each category. The others all involve frequent context switching — exactly what batching systematically eliminates.',
      },
      {
        question: "A colleague needs a quick 3-minute answer during your deep work block. You should...",
        options: [
          "Reply immediately — it only takes 3 minutes and they're waiting",
          'Note it and reply during your next communication batch window',
          'Ask them to schedule a formal meeting for the answer instead',
          "Set an auto-reply explaining you're currently in focus mode",
        ],
        correct: 1,
        explanation:
          "Even a 3-minute reply costs 23 minutes of refocus time. Note it and reply at your next batch window. Tell colleagues upfront that you batch communication — most adapt faster than you expect.",
      },
    ],
    reflectionPrompt:
      'How many times do you actually check email or messages in a typical day? What would realistically happen if you only checked twice?',
    challenge:
      'For just today, check your messages only at 10am and 4pm. Nothing in between. Notice what actually required an immediate response vs. what just felt urgent.',
  },
]
