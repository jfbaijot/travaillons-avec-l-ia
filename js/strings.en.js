/* English adaptation. The identifiers follow the French edition. */
window.STR = window.STR || {};
window.STR.en = {
  lang:"en", name:"English",
  brand:["Let’s work","with AI!"],
  nav:["Home","Your rules","Your brief","Review","How much effort?"],
  navNum:["","1","2","3",""],
  routes:["accueil","regles","fiche","relecture","quand"],
  titles:{
    accueil:"Let’s work with AI!",
    regles:"You already have rules",
    fiche:"Take the essentials of your project with you",
    relecture:"A reviewer can be wrong too",
    quand:"How much effort does the task call for?"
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
    end:"You won’t need all three methods for every question. The last page helps you choose."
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
  }
};
