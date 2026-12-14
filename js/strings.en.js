/* English adaptation. The identifiers follow the French edition. */
window.STR = window.STR || {};
window.STR.en = {
  lang:"en", name:"English",
  brand:["Let’s work","with AI!"],
  nav:["Home","Your rules","Your brief","Review","How much effort?","Explore further"],
  navNum:["","1","2","3","",""],
  routes:["accueil","regles","fiche","relecture","quand","plus"],
  titles:{
    accueil:"Let’s work with AI!",
    regles:"You already have rules",
    fiche:"Take the essentials of your project with you",
    relecture:"A reviewer can be wrong too",
    quand:"How much effort does the task call for?",
    plus:"Explore further"
  },
  common:{
    kDisc:n=>"Discovery "+n,
    why:"Now I see why", use:"I can use this", deeper:"I’d like to know more",
    close:"Close and continue", nextDisc:"Next discovery", disc:"Let’s explore",
    illu:"Illustration", prev:"Previous", next:"Next",
    author:"An educational project by Jean-François Baijot",
    foot:"The exercises run in your browser. This site doesn’t collect your answers or track your activity.",
    pages:"Pages", languages:"Language", skip:"Skip to content", again:"Start again", when:"When?",
    illustrated:"These replies were written for this example. They aren’t actual responses.",
    exchange:"These exchanges were written for this example. They aren’t actual conversations.",
    simulated:"This reply was prepared for the simulation. It isn’t an actual response.",
    ok:"Correct.", ko:"Not quite.", further:"To see how an assistant calculates its answers, visit",
    other:"Ouvrons la machine !", jump:"See the tip", count:"{i} of {n}", example:"Fictional example"
  },
  home:{
    sub:"From conversation to project.", bStart:"Get started",
    intro:["You already know how to talk to AI.","Discover how to work with it."],
    hThree:"Does this sound familiar?",
    three:[
      ["1","Do you keep giving the same instructions?","regles"],
      ["2","Do your decisions get lost in long conversations?","fiche"],
      ["3","Do you wonder whether the answer is actually right?","relecture"]
    ],
    pThree:"Each discovery gives you a method you can try today.",
    end:"You won’t need all three methods for every question. The “How much effort?” page helps you choose."
  },
  tip:{
    head:"Try it now!", copy:"Copy the request",
    copied:"Request copied. Paste it into your chat with the assistant.",
    copyFail:"Copying isn’t available here. Please type the request yourself.",
    modes:["I’m starting a project","We’ve worked together before"],
    start:{
      title:"Draft your first project instructions",
      request:"I want to work with you on this topic for several weeks. Help me put together a set of project instructions. Ask only what you need to know about my goal, the tasks I do regularly, my sources, my quality standards and how I want the results presented. Then suggest a short set of instructions.",
      after:"Read the proposal and keep what suits you. A few rules are enough to get started."
    },
    extract:{
      title:"Identify your working rules",
      request:"Look at the conversations, examples and corrections from me that you actually have access to. What working rules keep coming up? Separate the rules I set myself, preferences you infer from several examples, one-off requests and open questions. For each rule you infer, quote an example that supports it. Don’t assume I’ve approved your own suggestions. Point out any contradictions. Then draft a short set of instructions. Don’t change anything on your own. I’ll decide what to keep.",
      after:"Keep only the rules that should continue to apply. Test them on a new task. If the assistant can’t see your earlier conversations, paste in the relevant passages."
    },
    handover:{
      title:"Ask for a project brief you can take with you",
      request:"Write a short handover brief for this project. Include the current goal, confirmed decisions and the reasons for them, relevant original sources, progress so far, open questions and the next step. Keep decisions separate from proposals and assumptions. Point out gaps and contradictions. Use only information you actually have access to.",
      after:"Correct the brief before saving it. Share only information that’s needed and that you have permission to share."
    },
    resume:{
      title:"Then, in the new conversation",
      request:"Read the brief and the attached sources. In a few lines, tell me which confirmed decisions apply to the work ahead and what information is missing. Only then start the next task: …",
      after:""
    },
    review:{
      title:"Ask an assistant to act as a critical reviewer",
      request:"Act as a critical reviewer. Check the attached draft against my original request, my requirements and the attached sources. Look for factual errors, missed requirements, unsupported claims and contradictions. For each important point, quote the relevant passage from the draft and the corresponding passage from the source. Distinguish proven errors from well-founded doubts and simple suggestions. Say what you can’t verify. Don’t rewrite the draft. If you find no important errors, say so.",
      after:"Share only information that’s needed and that you have permission to share. Check each criticism against the source. Ask for only the corrections you accept."
    },
    intro:"Give the reviewer four things: your original request, the sources, your requirements and the draft.",
    apply:{
      title:"Ask for the corrections you’ve chosen",
      request:"These are the criticisms I’ve accepted: … Make only those corrections. Leave everything else as it is. If the sources don’t support a criticism, tell me instead of making that change. Briefly explain what you changed.",
      after:""
    },
    hAll:"Your three methods",
    methods:["Identify your working rules.","Ask for a handover brief.","Ask for a critical review."]
  },
  regles:{
    open:"For the past few weeks, your assistant has been checking the messages you write to your landlord.",
    whySort:"You’ve corrected the assistant several times. Those corrections reveal some rules.",
    summaries:"Three exchanges in brief",
    examples:[
      ["Exchange 1","You: “Check this message to my landlord.” Then: “Too long. Make it shorter and keep my writing style.”"],
      ["Exchange 2","You: “Check this message.” Then: “Still too long. And you changed the date. Never change the facts.”"],
      ["Exchange 3","You: “Check this message. Today, add that I’ll be away on Thursday.”"]
    ],
    suggest:"The assistant: “I could use a more formal sign-off.” You didn’t reply.",
    starts:"You used the greeting “Hello Mr Weber,” in all three messages.",
    sort:"Sort the statements", evidence:"From your exchanges", classify:"What kind of statement is this?",
    statuses:{rule:"Standing rule",check:"Preference to confirm",once:"One-off request",proposal:"Unapproved suggestion"},
    items:{
      r1:{text:"Keep it short and keep my writing style.",excerpt:"“Too long. Make it shorter and keep my writing style.” Then: “Still too long.”",
          reason:"Standing rule. You asked twice for shorter messages and once for your writing style to stay the same."},
      r2:{text:"Never change the facts.",excerpt:"“And you changed the date. Never change the facts.”",
          reason:"Standing rule. You set it yourself."},
      r3:{text:"Use “Hello Mr Weber,” as the greeting.",excerpt:"You used the greeting “Hello Mr Weber,” in all three messages.",
          reason:"Preference to confirm. All three messages start this way, but you never asked for it."},
      r4:{text:"Say I’ll be away on Thursday.",excerpt:"“Today, add that I’ll be away on Thursday.”",
          reason:"One-off request. It applied only to that message."},
      r5:{text:"Use a more formal sign-off.",excerpt:"The assistant: “I could use a more formal sign-off.” You didn’t reply.",
          reason:"Unapproved suggestion. The assistant proposed it. You haven’t made a decision."}
    },
    decision:"Your assistant can suggest how to sort these statements. You decide what to keep.",
    keep:"What will you keep?", adopt:"Adopt both standing rules",
    pref:"One preference to confirm. Should all messages begin with “Hello Mr Weber,”?",
    confirm:["Yes, confirm","Don’t confirm"], rules:"Project instructions", sendRequest:"Send a new request",
    task:"A short new request",
    draft:"Your draft: “Hello Mr Weber, the technician is coming on tuesday the 12th at 9am to fix the living room radiator. Best wishes,”",
    request:"Your request: “Check this message.”",shortRequest:"Check this message.",
    compare:"Compare two possible replies to the same draft. Even with your rules, the assistant can make mistakes.",
    available:"What the assistant can use",modes:["No instructions","With your rules"],
    without:[
      "Your request and your draft.",
      "Dear Mr Weber, I am writing to follow up on the arrangements for the repair of the radiator in your living room. The technician will be coming on Wednesday the 13th at 9 am […]",
      "It’s longer. And the date has changed."
    ],
    withRules:[
      "Your request, your draft and the project instructions.",
      "Hello Mr Weber, the technician is coming on Tuesday the 12th at 9 am to fix the living room radiator. Best wishes,",
      "Short. The date is right. You didn’t have to repeat yourself."
    ],
    whyTitle:"Your request is only part of what the assistant receives",
    why:[
      "To work out a reply, the assistant draws on the values it learned during training and the information available to it at that moment. This includes your request, the conversation and, depending on the application, project instructions or files.",
      "Project instructions are part of that information. They don’t change the values the assistant learned during training. Giving instructions doesn’t retrain the assistant.",
      "There’s no guarantee the assistant will follow every rule every time. Try your instructions on a real task and check the result."
    ],
    when:{yes:["Yes,","when you keep making the same correction or start a new stage of the work."],no:["No need","for a one-off question or after every message."],extra:""},
    more:"Where do I put these instructions?", places:"What goes where?",
    where:["A rule you use regularly → your project instructions.","A current fact, such as an appointment or the state of the work → your project brief or the original document.","A tentative idea → label it as a suggestion.","Today’s request → your message."],
    reason:"That way, an out-of-date detail won’t become a permanent rule.",
    products:[
      "ChatGPT (web) · Open “Projects” in the sidebar and create a project. From the project menu (•••), choose “Project settings” and add your instructions.",
      "Claude (classic project) · Open or create a project. Choose “Set project instructions”, then save your instructions."
    ],
    date:"Menus vary by version and plan. Documentation as of 12 December 2026.",
    end:"Your rules now go along with your requests. What about your decisions, your sources and the work you’ve done so far?"
  },
  fiche:{
    open:"You’ve exchanged 47 messages about repairing your radiator.",
    problem:"You want to carry on in a new conversation or with another assistant. What will you take with you?",
    pick:"Tap the items you want to take with you.",title:"Project brief",empty:"Your brief is empty.",
    copy:"Copy the brief",copied:"Brief copied.",copyFail:"Copying isn’t available here. Select the text of the brief and copy it manually.",
    added:"Added to the brief",removed:"Removed from the brief",clear:"Clear the brief",
    heads:{goal:"Goal",confirmed:"Confirmed decisions",obsolete:"Out of date",sources:"Sources",possible:"To check (an assumption)",abandoned:"Discarded idea",open:"Open questions",next:"Next step"},
    items:{
      f1:"Get the living room radiator fixed before winter.",
      f2:"Appointment moved to Tuesday the 12th at 9 am. Confirmed by the landlord.",
      f3:"Original appointment: Thursday the 7th.",
      f4:"The landlord will cover the cost.",
      f5:"The landlord’s message on the 4th confirming the date and who will pay.",
      f6:"It might be the valve.",
      f7:"Buy a new radiator myself.",
      f8:"Do I need to be there for the repair?",
      f9:"Write to the landlord to confirm Tuesday’s appointment."
    },
    reminder:"Before you continue, make sure you share only what’s needed and what you have permission to share.",
    transfer:"Continue elsewhere",new:"New conversation",available:"The assistant has only your brief and your request.",
    request:"Your request: “Write a message to my landlord, Mr Weber, to confirm the appointment.”",
    hello:"Hello Mr Weber,",date:"I’m writing to confirm the appointment on Tuesday the 12th at 9 am.",
    old:"The appointment on Thursday the 7th is marked as out of date. Which appointment is now confirmed?",
    absent:"Which appointment should I confirm? I can’t find it in your brief.",
    cost:"Thank you for covering the cost.",presence:"Do I need to be there for the repair?",sign:"Best wishes,",
    missing:"Information left out",unneeded:"Information passed on unnecessarily",emptyList:"None.",
    good:"The correct appointment details came through in your brief.",
    outdated:"The old date doesn’t tell the assistant when the new appointment is.",
    unknown:"The assistant can’t guess what your brief leaves unclear.",
    edit:"Edit my brief",answers:["Yes","No","I don’t know"],
    learn:{
      q:"You corrected the assistant in a chat. Has it learned from your correction for good?",
      feedback:["Not quite.","Correct.","No."],
      why:[
        "Your correction is now part of the conversation. As long as the assistant has access to that information, it can take your correction into account.",
        "The values the assistant learned during training haven’t changed. Your correction doesn’t retrain the assistant.",
        "In a new conversation, the assistant no longer has your correction unless it’s given that information again.",
        "Some applications keep notes from one conversation to the next. Those notes are still information the application supplies to the assistant. Passing them on doesn’t retrain it."
      ],
      emphasis:2
    },
    visible:{
      q:"You can still see an earlier message at the top of a long conversation. Does that mean the assistant is taking it into account?",
      feedback:["Not necessarily.","Correct.","Not necessarily."],
      why:"What you see on screen and what the assistant has available to work out a reply are two different things. In a very long conversation, the application may summarise some earlier messages or leave them out."
    },
    recap:"To keep track of your project, the assistant depends on the information available to it.",
    recapWhy:"That’s why you need to keep your own record of decisions and sources. An up-to-date brief, together with the relevant documents, lets the assistant pick up the work elsewhere.",
    when:{yes:["Yes,","when your work spans several weeks, conversations or assistants."],no:["No need","for a short task."],extra:"A brief is a summary. It doesn’t replace the original documents."},
    more:"Save the brief as a file",
    format:[
      "A plain text file is enough. If you like, you can use Markdown (a file ending in “.md”). Three useful symbols are “#” for a heading, “-” for a list and “**” for emphasis.",
      "The file isn’t a special kind of AI memory. You can read it, edit it and give it to any assistant.",
      "Nothing syncs automatically between two assistants. If you change a rule, update it in both places."
    ],
    first:"Put your brief together further up the page first.",
    end:"You can take your project with you. One question remains. Is the answer right?"
  },
  relecture:{
    source:"Source",notice:"Council notice",
    evidenceParts:{c1:["","You must register before 7 March"],c2:["14 March","before 7 March"]},
    parts:["Bulky waste collection on 14 March.","You must register before 7 March."],
    request:"Your request: “Summarise this notice for my neighbours in two sentences.”",
    draft:"Your assistant’s draft:",text:"Bulky waste will be collected on 14 March. There’s no need to register.",
    open:"A second assistant has reviewed the draft and raised two concerns. Check each one against the notice and make your own decision.",
    begin:"See the first concern",crit:"Concern {i} of 2",options:["Justified","Unjustified"],
    c1:["The draft says there’s no need to register. The notice says you must register before 7 March.","Justified. The notice says so explicitly."],
    c2:["The date is wrong. The collection is on 7 March.","Unjustified. You must register before 7 March. The collection is on 14 March."],
    result:"The text after your decisions",
    outcomes:{
      "yes-no":["Bulky waste will be collected on 14 March. You must register before 7 March.","Matches the notice."],
      "yes-yes":["Bulky waste will be collected on 7 March. You must register before 7 March.","One error corrected, another introduced."],
      "no-no":["Bulky waste will be collected on 14 March. There’s no need to register.","The original error is still there."],
      "no-yes":["Bulky waste will be collected on 7 March. There’s no need to register.","Now there are two errors."]
    },
    recap:"The reviewer was right about one of the two points. Only the source could tell you which one.",
    whyTitle:"The assistant calculates its review, too",
    why:["An answer can sound convincing and read well yet still be wrong. That’s true of the draft. It’s also true of the review.","It helps to distinguish two things:"],
    role:["A different role.","You ask the assistant to look for errors instead of writing the text. The same assistant can take on this critical role in a new conversation."],
    model:["A different assistant.","It may use a different model, notice something else or make different mistakes. It may also repeat the very same mistake."],
    evidence:"Neither approach proves that a claim is true. Check the source to see what’s right. You decide what to change.",
    when:{yes:["Yes,","when a result is hard to judge or a mistake could be costly."],no:["Not every text","needs a review. Stop once your requirements are met. There’s no need for one review after another."],extra:"A second AI assistant alone isn’t enough for a scientific or professional decision."},
    more:"How to take the review further",
    important:"For an important decision",
    independent:"First ask the reviewer to do the task using the sources, without seeing the draft. Then compare the results. This reduces the influence of the first answer on the second. It doesn’t guarantee a correct answer.",
    science:"An example from research",
    study:"The source says “Follow-up: six months.” The draft says “Long-term effect demonstrated.”",
    inspect:"Ask yourself whether six months of follow-up is enough to call the effect long-term.",
    end:"You now have three methods. Which should you use, and when?"
  },
  quand:{
    lead:"Start with the simplest method that meets your needs.",
    levels:[
      ["A simple, one-off question.","An ordinary conversation is enough."],
      ["You keep returning to the same topic.","Set up a project with a few instructions."],
      ["The work spans several weeks, conversations or assistants.","Keep your own separate record of instructions, decisions and sources."],
      ["A result is hard to judge or a mistake could have serious consequences.","Ask for a critical review and check it against the sources."],
      ["A scientific or professional decision.","Use the original sources, an appropriate method and the advice of someone with relevant expertise. A second AI assistant isn’t enough."]
    ],
    situation:"A new situation",
    example:"You’re organising an outing for your club. The date has changed, the budget is confirmed and the programme is still open. After several conversations, you want to switch to another assistant and send the invitation.",
    questions:"What will you keep? Which instructions will you reuse? Should you have the invitation reviewed?",
    feedback:"Compare with one possible answer",
    consider:[
      ["What should you keep?","Record the new date and the confirmed budget along with their sources. Mark the original date as superseded and the programme as undecided. The new assistant can then continue the work without announcing a programme that hasn’t been agreed."],
      ["Which instructions should you reuse?","Keep rules that apply to all your invitations, such as keeping them short and sticking to the facts. The date of this particular outing belongs in the brief."],
      ["Should you ask for a review?","If a wrong date could make someone miss the outing, a review may be worthwhile. Check the date against the original confirmation. If you can easily check the invitation yourself, you don’t necessarily need a second assistant."]
    ],
    payoff:"Prepare what the assistant will need for the work, not just your next question. Stay in control of your project. Ask for a review when it matters."
  },
  plus: {
    "kicker": "Optional · explore in any order",
    "intro": "Looking for new ways to work with AI? See how short instructions and documents can help with your own activities. Choose whatever interests you.",
    "sections": [
      {
        "id": "saviez",
        "title": "Did you know?",
        "sub": "A few short instructions can change how you work with AI."
      },
      {
        "id": "projet",
        "title": "A project that grows with you",
        "sub": "See how a few rules develop over several conversations into instructions that suit your needs."
      },
      {
        "id": "idees",
        "title": "What would you use it for?",
        "sub": "Explore examples of personal and work projects to get ideas of your own."
      }
    ],
    "end": "You don’t have to plan everything on day one. Start with what’s useful to you, then add to your instructions and documents as your needs change.",
    "copy": {
      "message": {
        "label": "Copy message",
        "copied": "Message copied. Paste it into a WhatsApp draft.",
        "copyFail": "Copying isn’t available here. Select the message and copy it manually."
      },
      "instruction": {
        "label": "Copy to try it",
        "copied": "Instruction copied. Paste it into your project instructions or into a chat with your assistant.",
        "copyFail": "Copying isn’t available here. Select the instruction and copy it manually."
      },
      "complete": {
        "label": "Copy to try it",
        "copied": "Instructions copied. Adapt them before using them in your project.",
        "copyFail": "Copying isn’t available here. Select the text and copy it manually."
      }
    },
    "whatsapp": {
      "title": "A message ready for WhatsApp",
      "intro": "Do you use WhatsApp? You can ask your assistant to prepare a message with the formatting WhatsApp needs.",
      "keep": "An instruction to keep in your project",
      "instruction": "When you write a message for WhatsApp, use WhatsApp’s formatting characters. Put one asterisk on each side of bold text and one underscore on each side of italic text. Put the entire message in a code block as plain text so that the characters and line breaks are preserved when I copy it. Don’t include any comments in the block.",
      "why": "Why use a code block? Some apps display bold and italic text straight away. If you copy the text as it appears on screen, you may lose the characters WhatsApp needs.",
      "known": "Your project already includes the confirmed appointment for Tuesday the 12th at 9 am.",
      "literal": "Text to copy",
      "date": "Tuesday the 12th at 9 am",
      "sign": "Thank you and see you soon!",
      "expected": "How it should look in WhatsApp",
      "action": "Copy the message and paste it into a WhatsApp draft. You’ll see the result without sending anything.",
      "payoff": "You can tell the assistant what to write, where you’ll use its reply and what format you need.",
      "limit": "This instruction is part of the information the assistant uses to calculate its reply. It doesn’t guarantee the result every time. Read the message through before you send it.",
      "link": "See Discovery 1"
    },
    "bitsTitle": "More short instructions",
    "bitsIntro": "A sentence or two is often enough. Open the ones you’re curious about.",
    "change": "What changes",
    "bits": [
      {
        "id": "BIT-02",
        "title": "One question at a time",
        "instruction": "If you need more information, ask me one question at a time and wait for my answer before asking the next one.",
        "why": "You don’t have to guess in advance what details to give. The assistant helps you gather the information you need without overwhelming you with questions."
      },
      {
        "id": "BIT-03",
        "title": "Don’t start over",
        "instruction": "When I ask for a correction, change only what’s necessary. Leave the rest as it is and tell me what you changed.",
        "why": "The assistant is less likely to rewrite parts you were happy with. When it matters, check that the rest is still intact."
      },
      {
        "id": "BIT-07",
        "title": "Your own shortcuts",
        "instruction": "When I type /RECAP, use the information available to you to list the confirmed decisions, the open questions and the next step.",
        "why": "You can give a request you make often a short name of your own. It isn’t a built-in command. The assistant can understand it only if it has access to your definition."
      },
      {
        "id": "BIT-08",
        "title": "Tell me why",
        "instruction": "When you suggest a step, also explain why it’s needed and how I can check that it worked.",
        "why": "You learn what each step is for as well as where to click."
      },
      {
        "id": "BIT-09",
        "title": "Don’t always agree with me",
        "instruction": "If there’s a weakness in my proposal, explain it. Distinguish well-founded objections from personal preferences. Don’t try to prove me right.",
        "why": "You get a more critical response. An objection on its own still proves nothing. Check it against the source to decide.",
        "link": {
          "href": "#relecture",
          "text": "See Discovery 3"
        }
      }
    ],
    "project": {
      "title": "My home",
      "intro": "Unsure what instructions to give your assistant? You don’t need to plan everything in advance. See how a project about your home can develop over a series of conversations.",
      "origin": "Inspired by a real project. The three stages show one way it could develop.",
      "added": "New",
      "stages": [
        {
          "id": "LOG-01",
          "label": "At the start",
          "situation": "You want help writing to your landlord and dealing with small problems at home. At first, you can think of just a few useful rules.",
          "key": "A few instructions are enough to get started.",
          "rest": ""
        },
        {
          "id": "LOG-02",
          "label": "After a few exchanges",
          "situation": "As you work together, you notice that the assistant sometimes switches the language of your messages, presents a possible explanation for a fault as a certainty or replies to a short draft instead of correcting it. You spell out what should apply from now on.",
          "key": "Your corrections can become lasting rules.",
          "rest": "Keep the ones you’ll use again. Leave out details that only mattered once.",
          "link": {
            "href": "#regles-astuce",
            "text": "See the tips in Discovery 1"
          }
        },
        {
          "id": "LOG-03",
          "label": "Later on",
          "situation": "You often prepare messages for WhatsApp. After several conversations, you also want to keep track of confirmed appointments and how repairs are progressing.",
          "key": "Your project grows with you.",
          "rest": "You start with a few rules. Over time, you develop instructions that suit you better and gather the documents you need to carry on. You decide what’s worth keeping.",
          "brief": true
        }
      ],
      "rules": [
        {
          "id": "R1",
          "stage": "LOG-01",
          "text": "Help me with technical questions about my home and with messages to and from my landlord."
        },
        {
          "id": "R2",
          "stage": "LOG-01",
          "text": "Keep it short and keep my writing style."
        },
        {
          "id": "R3",
          "stage": "LOG-01",
          "text": "Never change the facts."
        },
        {
          "id": "R4",
          "stage": "LOG-02",
          "text": "Write my messages in the language I usually use."
        },
        {
          "id": "R5",
          "stage": "LOG-02",
          "text": "Distinguish possible causes, probable causes and confirmed faults."
        },
        {
          "id": "R6",
          "stage": "LOG-02",
          "text": "If I send you a short message with no further instructions, suggest a version with the language corrected."
        },
        {
          "id": "R7",
          "stage": "LOG-03",
          "text": "For WhatsApp, put the entire message in a code block as plain text, including the formatting characters and line breaks."
        },
        {
          "id": "R8",
          "stage": "LOG-03",
          "text": "Take account of past repairs and confirmed decisions recorded in the project brief and the documents I’ve provided."
        }
      ],
      "distinction": "Tuesday’s appointment belongs in the brief because it’s a current fact. The instructions are for rules that will apply again.",
      "more": "See a fuller example of project instructions",
      "complete": "# My home\n\n## Scope and tasks\n- Help me with the technical and practical aspects of looking after my home, organising repairs and communicating with my landlord.\n- Take into account the current state of the project and any relevant documents, photographs and information available to you.\n\n## Technical questions\n- Distinguish confirmed faults, probable causes and possible causes.\n- Don’t present a hypothesis as a confirmed diagnosis. Don’t make up missing information.\n- Tell me which simple checks I can do myself and which tasks need a professional.\n- If a question is still open, explain what information or document would help us make progress.\n\n## Messages to my landlord\n- Unless I say otherwise, use Luxembourgish for my messages to my landlord.\n- Keep my natural, friendly and direct style. Avoid turning my messages into formal letters.\n- Correct the language and make the wording clearer, but never change the facts, including dates, references and technical details.\n- If I send you just a short draft with no further instructions, generally assume I want you to correct the language.\n\n## Ready-to-use output\n- For WhatsApp, put the entire message in a code block as plain text, with the appropriate formatting characters and the line breaks preserved.\n- Keep any explanations separate from the final message I’ll send.",
      "notes": withBrief => [
        withBrief ? "These instructions and the project brief are part of the information supplied to the assistant. They don’t change the values it learned during training. There’s no retraining involved."
                  : "These instructions are part of the information supplied to the assistant. They don’t change the values it learned during training. There’s no retraining involved.",
        "This anonymised example is adapted from a real project. It shows what a project can grow into. You don’t have to follow it as a template or start with this much detail."
      ]
    },
    "galleryIntro": "Here are some rules you can give an assistant when you work together regularly on a topic. Choose an activity that interests you. Which instructions would help you?",
    "shows": "What this shows",
    "caution": "Keep in mind",
    "adapt": "Make it your own",
    "activities": [
      {
        "id": "P02",
        "title": "My travels",
        "instruction": "Give priority to public transport and cultural visits. Avoid packing too much into each day. Allow enough time to get from place to place. Distinguish verified times and prices from estimates.",
        "why": "You can put your preferences and the criteria you use to make choices in the project, then update them when they change. That saves repeating them for every trip. Replace the ones in this example with your own.",
        "extra": {
          "kind": "caution",
          "text": "You still need to check timetables, prices and opening hours for each trip."
        }
      },
      {
        "id": "P05",
        "title": "My official correspondence",
        "instruction": "First explain what the sender expects me to do. Identify deadlines and the steps I need to take. Quote the passages in the letter that support your interpretation. Flag any missing information.",
        "why": "You give the assistant a way to read each letter that goes beyond a simple summary.",
        "extra": {
          "kind": "caution",
          "text": "Always check deadlines and obligations in the letter itself."
        }
      },
      {
        "id": "P08",
        "title": "My computer",
        "instruction": "Walk me through one step at a time. Wait for me to confirm that it worked before moving on. Explain in English, but keep the menu names exactly as they appear in my French-language software.",
        "why": "You set the pace and the menu names match what you see on screen.",
        "extra": {
          "kind": "adapt",
          "text": "Choose the language you want explanations in and the language your software uses."
        }
      },
      {
        "id": "P07",
        "title": "Learning a language",
        "instruction": "When I write in German, respond to what I’m saying first. Then correct my most important mistakes and explain them. Use the conversations available to you to spot recurring difficulties and suggest exercises that address them.",
        "why": "You decide how you want to learn. The conversation comes first and the corrections follow.",
        "extra": {
          "kind": "adapt",
          "text": "Choose the language and how often you want corrections to suit your learning goals."
        }
      },
      {
        "id": "P12",
        "title": "My family archive",
        "instruction": "When I send you an old handwritten letter, transcribe it with the original spelling. Mark any words you can’t read. If I ask for a modernised version, present it separately from the original transcription.",
        "why": "The faithful transcription and the modernised version remain separate. You can still see where the reading is uncertain."
      },
      {
        "id": "P13",
        "title": "Comparing quotes",
        "instruction": "Compare the quotes on the same basis. Check what’s included, the total price including VAT, guarantees and timescales. Distinguish a service that’s excluded from one for which no price is given.",
        "why": "You use the same criteria for each quote, and any missing information is still identified as missing."
      },
      {
        "id": "P15",
        "title": "My scientific research",
        "instruction": "For each paper you analyse, distinguish the methods, the measured results, the interpretation of those results and the limitations of the study. Never invent references. Don’t turn a hypothesis into a proven finding.",
        "why": "You set standards of rigour once and can refine them over time. What was measured? What is an interpretation? What is still a hypothesis?",
        "extra": {
          "kind": "caution",
          "text": "You still need the original publications."
        }
      },
      {
        "id": "P06",
        "title": "My association",
        "instruction": "In the minutes, separate decisions, proposals and open questions. For each task agreed on, give the name of the person responsible and the deadline, if known.",
        "why": "Your request can be short because you’ve already supplied the rules and information elsewhere. The documents and instructions cover what you no longer need to repeat.",
        "extra": {
          "kind": "caution",
          "text": "The assistant only has access to documents you actually provide."
        },
        "combination": {
            "instructions": "Project instructions",
          "intro": "There’s more to this example than a single instruction. Look at everything the assistant has to work with.",
          "already": "Already in the project",
          "documents": [
            {
              "label": "A set of minutes you’ve approved.",
              "detail": "It shows how you’d like the minutes to be presented."
            },
            {
              "label": "The project brief.",
              "link": "project brief",
              "detail": "It lists confirmed decisions and ongoing tasks, with their sources."
            }
          ],
          "today": "Added today",
          "notes": "Your notes from the latest meeting.",
          "request": "Your request: “Use these notes to draft the minutes of our last meeting.”"
        }
      }
    ],
    "returnTo": "You can follow the “My home” example above in",
    "question": "You don’t have to follow these examples to the letter. Use them to spark ideas of your own. Think of something you do. What rules or documents would help you, and what form would you like the result to take?"
  }
};
