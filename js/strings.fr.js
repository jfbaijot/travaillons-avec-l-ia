/* Adaptation de la banque française v1.7.1. Les clés des exemples sont stables. */
window.STR = window.STR || {};
window.STR.fr = {
  "lang": "fr",
  "name": "Français",
  "brand": [
    "Travaillons",
    "avec l’IA !"
  ],
  "nav": [
    "Accueil",
    "Vos règles",
    "Votre fiche",
    "Relecture",
    "Quel effort ?",
    "Pour aller plus loin"
  ],
  "navNum": [
    "",
    "1",
    "2",
    "3",
    "",
    ""
  ],
  "routes": [
    "accueil",
    "regles",
    "fiche",
    "relecture",
    "quand",
    "plus"
  ],
  "titles": {
    "accueil": "Travaillons avec l’IA !",
    "regles": "Vos règles existent déjà",
    "fiche": "Emportez l’essentiel de votre projet",
    "relecture": "Un relecteur peut se tromper",
    "quand": "Quel effort pour quelle situation ?",
    "plus": "Pour aller plus loin"
  },
  "common": {
    kDisc: n => `Découverte ${n}`,
    why: "Je comprends pourquoi", use: "Je peux m’en servir", deeper: "Je veux comprendre davantage", close: "Refermer et continuer",
    nextDisc: "Découverte suivante",
    disc: "Je découvre",
    illu: "Illustration", prev: "Précédent", next: "Suivant",
    author: "Un projet pédagogique de Jean-François Baijot",
    "foot": "Les exercices se déroulent dans votre navigateur. Ce site ne recueille pas vos réponses et ne suit pas votre activité.",
    "pages": "Pages",
    "languages": "Langue",
    "skip": "Aller au contenu",
    "again": "Recommencer",
    "when": "Quand ?",
    "illustrated": "Illustration préparée : ce ne sont pas des réponses réelles.",
    "exchange": "Illustration préparée : ce ne sont pas des échanges réels.",
    "simulated": "Simulation préparée : ce n’est pas une réponse réelle.",
    "ok": "Exact.",
    "ko": "Pas tout à fait.",
    "further": "Pour comprendre comment un assistant calcule ses réponses :",
    "other": "Ouvrons la machine !",
    "jump": "Voir l’astuce",
    "count": "{i} sur {n}",
    "example": "Exemple fictif"
  },
  "home": {
    "sub": "De la conversation au projet.",
    "bStart": "Commencer",
    "intro": [
      "Vous savez déjà dialoguer avec l’IA.",
      "Découvrez comment travailler avec elle."
    ],
    "hThree": "Vous reconnaissez-vous ?",
    "three": [
      [
        "1",
        "Vous répétez sans cesse les mêmes consignes ?",
        "regles"
      ],
      [
        "2",
        "Vos décisions se perdent dans de longues conversations ?",
        "fiche"
      ],
      [
        "3",
        "Vous vous demandez si la réponse est vraiment juste ?",
        "relecture"
      ]
    ],
    "pThree": "À chaque fois, une méthode à essayer le jour même.",
    "end": "Pas besoin de tout cela pour chaque question : la page « Quel effort ? » vous aide à choisir."
  },
  "tip": {
    head: "À essayer dès maintenant !", copy: "Copier pour essayer",
    copied: "Demande copiée. Collez-la dans votre assistant.", copyFail: "La copie n’est pas possible ici. Recopiez la demande à la main.",
    "modes": [
      "Je démarre un projet",
      "Nous avons déjà travaillé ensemble"
    ],
    "start": {
      "title": "Préparez vos premières instructions",
      "request": "Je veux travailler avec toi sur ce sujet pendant plusieurs semaines. Aide-moi à préparer des instructions de projet. Pose-moi seulement les questions nécessaires sur mon objectif, mes tâches habituelles, mes sources, mes exigences de qualité et la forme des résultats. Propose ensuite des instructions courtes.",
      "after": "Relisez la proposition et gardez ce qui vous convient. Quelques règles suffisent pour commencer."
    },
    "extract": {
      "title": "Faites ressortir vos règles",
      "request": "À partir des échanges, des exemples et de mes corrections que tu as réellement sous les yeux, quelles règles de travail reviennent ? Sépare : les règles que j’ai fixées moi-même, les préférences que tu déduis de plusieurs exemples, les demandes valables une seule fois et les questions encore ouvertes. Pour chaque règle déduite, cite l’exemple qui la justifie. Ne considère pas tes propres propositions comme approuvées. Signale les contradictions. Rédige ensuite des instructions courtes. Ne change rien de toi-même : c’est moi qui décide.",
      "after": "Gardez seulement les règles durables, puis testez-les sur une nouvelle tâche. Si l’assistant n’a pas vos anciens échanges sous les yeux, collez-lui les passages utiles."
    },
    "handover": {
      "title": "Demandez une fiche de passage",
      "request": "Rédige une courte fiche de passage pour ce projet. Indique : l’objectif actuel, les décisions confirmées avec leurs raisons, les sources d’origine utiles, l’état du travail, les questions ouvertes et la prochaine étape. Sépare les décisions des propositions et des suppositions. Signale ce qui manque et ce qui se contredit. N’indique que ce que tu as réellement sous les yeux.",
      "after": "Corrigez la fiche avant de l’enregistrer. Ne partagez ensuite que les informations nécessaires, et que vous avez le droit de partager."
    },
    "resume": {
      "title": "Puis, dans la nouvelle conversation",
      "request": "Lis la fiche et les sources jointes. Dis-moi en quelques lignes quelles décisions confirmées s’appliquent à la suite, et quelles informations manquent. Ne commence qu’ensuite la tâche suivante : …",
      "after": ""
    },
    "review": {
      "title": "Confiez un rôle de relecteur",
      "request": "Tu es un relecteur critique. Vérifie le brouillon ci-joint à partir de ma demande d’origine, de mes exigences et des sources jointes. Cherche les erreurs de fait, les exigences oubliées, les affirmations sans appui et les contradictions. Pour chaque point important, cite le passage du brouillon et le passage de la source. Distingue les erreurs prouvées, les doutes fondés et les simples suggestions. Dis ce que tu ne peux pas vérifier. Ne réécris pas le brouillon. Si tu ne trouves aucune erreur importante, dis-le.",
      "after": "Ne transmettez que les informations nécessaires, et que vous avez le droit de partager. Vérifiez ensuite chaque critique dans la source, et ne faites corriger que celles que vous acceptez."
    },
    "intro": "Donnez-lui quatre choses : votre demande d’origine, les sources, vos exigences et le brouillon.",
    "apply": {
      "title": "Faire appliquer les corrections",
      "request": "Voici les critiques que j’ai acceptées : … Applique seulement ces corrections. Conserve le reste. Si une critique n’est pas appuyée par les sources, dis-le au lieu de l’appliquer. Indique brièvement ce que tu as changé.",
      "after": ""
    },
    "hAll": "Vos trois méthodes",
    "methods": [
      "Faites ressortir vos règles.",
      "Demandez une fiche de passage.",
      "Confiez un rôle de relecteur."
    ]
  },
  "regles": {
    "open": "Depuis quelques semaines, votre assistant relit vos messages à votre propriétaire.",
    "whySort": "Vous l’avez corrigé plusieurs fois. Ces corrections cachent des règles.",
    "summaries": "Trois échanges, en résumé",
    "examples": [
      [
        "Échange 1",
        "Vous : « Corrige ce message pour mon propriétaire. » Puis : « Trop long. Fais plus court, et garde ma façon d’écrire. »"
      ],
      [
        "Échange 2",
        "Vous : « Corrige ce message. » Puis : « Encore trop long. Et tu as changé la date : ne modifie jamais les faits. »"
      ],
      [
        "Échange 3",
        "Vous : « Corrige ce message. Aujourd’hui, ajoute que je serai absent jeudi. »"
      ]
    ],
    "suggest": "L’assistant : « Je pourrais ajouter une formule de politesse plus soutenue. » Vous n’avez pas répondu.",
    "starts": "Vos trois messages commencent par « Bonjour Monsieur Weber, ».",
    "sort": "Trier ce qui en ressort",
    "evidence": "Dans vos échanges",
    "classify": "Que représente cette phrase ?",
    "statuses": {
      "rule": "Règle durable",
      "check": "Préférence à confirmer",
      "once": "Demande ponctuelle",
      "proposal": "Proposition non approuvée"
    },
    "items": {
      "r1": {
        "text": "Faire court, en gardant ma façon d’écrire.",
        "excerpt": "« Trop long. Fais plus court, et garde ma façon d’écrire. » Puis : « Encore trop long. »",
        "reason": "Règle durable. Vous l’avez fixée vous-même : faire court, demandé deux fois ; garder votre façon d’écrire, demandé une fois."
      },
      "r2": {
        "text": "Ne jamais modifier les faits.",
        "excerpt": "« Et tu as changé la date : ne modifie jamais les faits. »",
        "reason": "Règle durable. Vous l’avez dit vous-même."
      },
      "r3": {
        "text": "Commencer par “Bonjour Monsieur Weber,”.",
        "excerpt": "Vos trois messages commencent par « Bonjour Monsieur Weber, ».",
        "reason": "Préférence à confirmer. Vous ne l’avez jamais demandé : vos trois messages le montrent seulement."
      },
      "r4": {
        "text": "Ajouter que je serai absent jeudi.",
        "excerpt": "« Aujourd’hui, ajoute que je serai absent jeudi. »",
        "reason": "Demande ponctuelle. Elle valait pour ce message-là."
      },
      "r5": {
        "text": "Employer une formule de politesse plus soutenue.",
        "excerpt": "L’assistant : « Je pourrais ajouter une formule de politesse plus soutenue. » Vous n’avez pas répondu.",
        "reason": "Proposition non approuvée. C’est l’assistant qui l’a suggérée. Vous n’avez rien décidé."
      }
    },
    "decision": "Ce tri, votre assistant peut vous le proposer. La décision reste la vôtre.",
    "keep": "Que gardez-vous ?",
    "adopt": "Adopter les deux règles durables",
    "pref": "Préférence à confirmer : commencer par “Bonjour Monsieur Weber,” ?",
    "confirm": [
      "Je confirme",
      "Je ne confirme pas"
    ],
    "rules": "Instructions du projet",
    "sendRequest": "Envoyer une nouvelle demande",
    "task": "Une nouvelle demande, toute courte",
    "draft": "Votre brouillon : « Bonjour Monsieur Weber, le technicien passe mardi 12 a 9h pour le radiateur du salon. Bien à vous, »",
    "request": "Votre demande : « Corrige ce message. »",
    "shortRequest": "Corrige ce message.",
    "compare": "Pour le même brouillon, comparez deux réponses possibles. Même avec vos règles, une erreur reste possible.",
    "available": "Ce dont l’assistant dispose",
    "modes": [
      "Sans instructions",
      "Avec vos règles"
    ],
    "without": [
      "Votre demande et votre brouillon.",
      "Cher Monsieur Weber, je me permets de revenir vers vous au sujet de l’intervention prévue sur le radiateur de votre salon. Le technicien passera le mercredi 13 à 9 h […]",
      "Plus long. Et la date a changé."
    ],
    "withRules": [
      "Votre demande, votre brouillon, et les instructions du projet.",
      "Bonjour Monsieur Weber, le technicien passe mardi 12 à 9 h pour le radiateur du salon. Bien à vous,",
      "Court. La date est intacte. Vous n’avez rien eu à répéter."
    ],
    "whyTitle": "Votre demande n’arrive pas seule",
    "why": [
      "Pour calculer sa réponse, un assistant s’appuie sur ses réglages et sur les informations mises à sa disposition à ce moment-là : votre demande, la conversation et, selon l’application, des instructions de projet ou des fichiers.",
      "Les instructions d’un projet font partie de ces informations. Elles ne modifient pas ses réglages : rien n’est réentraîné.",
      "Elles ne garantissent pas non plus que chaque règle sera suivie à chaque fois. Vérifiez-le sur une vraie tâche."
    ],
    "when": {
      "yes": [
        "Oui :",
        "quand la même correction revient, ou quand une nouvelle étape commence."
      ],
      "no": [
        "Pas la peine :",
        "pour une question isolée, ni après chaque message."
      ],
      "extra": ""
    },
    "more": "Où placer ces instructions ?",
    "places": "Quelle information va où ?",
    "where": [
      "Une règle de travail qui revient → les instructions du projet.",
      "Un fait d’aujourd’hui (un rendez-vous, l’état d’un travail) → la fiche de projet, ou le document d’origine.",
      "Une idée provisoire → à marquer comme simple proposition.",
      "La demande du jour → votre message."
    ],
    "reason": "Ainsi, un fait dépassé ne devient pas une règle permanente.",
    "products": [
      "ChatGPT (sur le Web) · Dans la barre latérale, ouvrez « Projets » et créez un projet. Dans son menu (•••), ouvrez « Paramètres du projet » et ajoutez vos instructions.",
      "Claude (projet classique) · Ouvrez ou créez un projet. Choisissez « Définir les instructions du projet », puis enregistrez-les."
    ],
    "date": "Les menus changent selon la version et l’abonnement. Documentation vérifiée le 12 décembre 2026.",
    "end": "Vos règles accompagnent désormais vos demandes. Mais vos décisions, vos sources, l’état de votre travail ?"
  },
  "fiche": {
    "open": "Une longue conversation sur la réparation de votre radiateur : 47 messages.",
    "problem": "Vous voulez continuer ailleurs : une nouvelle conversation, ou un autre assistant. Qu’emportez-vous ?",
    "pick": "Touchez ce que vous emportez.",
    "title": "Fiche de projet",
    "empty": "Votre fiche est vide.",
    "copy": "Copier la fiche",
    "copied": "Fiche copiée.",
    "copyFail": "La copie n’est pas possible ici. Sélectionnez le texte de la fiche pour le copier à la main.",
    "added": "Ajouté à la fiche",
    "removed": "Retiré de la fiche",
    "clear": "Vider la fiche",
    "heads": {
      "goal": "Objectif",
      "confirmed": "Décisions confirmées",
      "obsolete": "Dépassé",
      "sources": "Sources",
      "possible": "À vérifier (simple hypothèse)",
      "abandoned": "Idée abandonnée",
      "open": "Questions ouvertes",
      "next": "Prochain pas"
    },
    "items": {
      "f1": "Faire réparer le radiateur du salon avant l’hiver.",
      "f2": "Rendez-vous déplacé au mardi 12, à 9 h. Confirmé par le propriétaire.",
      "f3": "Premier rendez-vous : jeudi 7.",
      "f4": "Le propriétaire prend les frais à sa charge.",
      "f5": "Le message du propriétaire du 4, qui confirme la date et les frais.",
      "f6": "C’est peut-être la vanne.",
      "f7": "Acheter moi-même un nouveau radiateur.",
      "f8": "Dois-je être présent pendant l’intervention ?",
      "f9": "Écrire au propriétaire pour confirmer mardi."
    },
    "reminder": "Avant de transmettre : ne partagez que les informations nécessaires, et que vous avez le droit de partager.",
    "transfer": "Continuer ailleurs",
    "new": "Nouvelle conversation",
    "available": "L’assistant n’a que votre fiche et votre demande.",
    "request": "Votre demande : « Rédige le message à mon propriétaire, Monsieur Weber, pour confirmer le rendez-vous. »",
    "hello": "Bonjour Monsieur Weber,",
    "date": "je vous confirme le rendez-vous de mardi 12 à 9 h.",
    "old": "Le rendez-vous du jeudi 7 est indiqué comme dépassé. Quel est le rendez-vous actuellement confirmé ?",
    "absent": "Quelle date dois-je confirmer ? Je ne la trouve pas dans votre fiche.",
    "cost": "Merci de prendre les frais à votre charge.",
    "presence": "Dois-je être présent pendant l’intervention ?",
    "sign": "Bien à vous,",
    "missing": "Informations non transmises",
    "unneeded": "Transmis sans utilité",
    "emptyList": "Aucun élément.",
    "good": "Le bon rendez-vous a voyagé avec votre fiche.",
    "outdated": "La date dépassée ne permet pas de confirmer le nouveau rendez-vous.",
    "unknown": "L’assistant ne peut pas deviner ce que la fiche ne dit pas clairement.",
    "edit": "Modifier ma fiche",
    "answers": [
      "Oui",
      "Non",
      "Je ne sais pas"
    ],
    "learn": {
      "q": "Dans la conversation, vous avez corrigé l’assistant. A-t-il appris pour de bon ?",
      "feedback": [
        "Pas tout à fait.",
        "Exact.",
        "Non."
      ],
      "why": [
        "Votre correction s’est ajoutée à la conversation : l’assistant peut en tenir compte tant qu’elle lui est fournie.",
        "Ses réglages n’ont pas changé : rien n’est réentraîné.",
        "Dans une nouvelle conversation, elle n’est plus là, sauf si elle lui est de nouveau fournie.",
        "Certaines applications gardent des notes d’une conversation à l’autre : ce sont encore des informations fournies, pas un réentraînement."
      ],
      "emphasis": 2
    },
    "visible": {
      "q": "Un ancien message est encore affiché tout en haut d’une longue conversation. L’assistant en tient-il forcément compte ?",
      "feedback": [
        "Pas forcément.",
        "Exact.",
        "Pas forcément."
      ],
      "why": "Ce que vous voyez à l’écran et ce dont l’assistant dispose pour calculer sa réponse sont deux choses différentes. Dans une très longue conversation, selon l’application, une partie des anciens messages peut être résumée ou laissée de côté."
    },
    "recap": "Pour suivre votre projet, l’assistant dépend des informations dont il dispose.",
    "recapWhy": "Voilà pourquoi vous devez conserver vos décisions et vos sources. Une fiche à jour, accompagnée des documents utiles, lui permet de reprendre le travail ailleurs.",
    "when": {
      "yes": [
        "Oui :",
        "quand un travail s’étale sur plusieurs semaines, plusieurs conversations ou plusieurs assistants."
      ],
      "no": [
        "Pas la peine :",
        "pour une tâche courte."
      ],
      "extra": "Une fiche résume. Elle ne remplace pas les documents d’origine."
    },
    "more": "Enregistrer la fiche dans un fichier",
    "format": [
      "Un simple fichier texte suffit. Si vous le souhaitez, vous pouvez utiliser le format Markdown (fichier « .md »). Voici trois signes utiles : « # » pour un titre, « - » pour une liste, « ** » pour mettre en valeur.",
      "Ce n’est pas une mémoire spéciale pour l’IA : vous pouvez le lire, le modifier et le donner à n’importe quel assistant.",
      "Rien ne se synchronise tout seul entre deux assistants : si vous changez une règle, reportez-la des deux côtés."
    ],
    "first": "Composez d’abord votre fiche, plus haut.",
    "end": "Votre projet vous suit. Reste une question : la réponse est-elle juste ?"
  },
  "relecture": {
    "source": "La source",
    "notice": "Avis de la commune",
    "evidenceParts": {
      "c1": ["", "Inscription obligatoire avant le 7 mars"],
      "c2": ["le 14 mars", "avant le 7 mars"]
    },
    "parts": [
      "Collecte des encombrants : le 14 mars.",
      "Inscription obligatoire avant le 7 mars."
    ],
    "request": "Votre demande : « Résume cet avis en deux phrases pour mes voisins. »",
    "draft": "Le brouillon de votre assistant :",
    "text": "La collecte des encombrants aura lieu le 14 mars. Aucune inscription n’est nécessaire.",
    "open": "Un second assistant a relu ce brouillon. Il formule deux critiques. À vous de trancher, la source sous les yeux.",
    "begin": "Voir la première critique",
    "crit": "Critique {i} sur 2",
    "options": [
      "Fondée",
      "Non fondée"
    ],
    "c1": [
      "Le brouillon dit qu’aucune inscription n’est nécessaire. L’avis indique une inscription obligatoire avant le 7 mars.",
      "Fondée. L’avis le dit en toutes lettres."
    ],
    "c2": [
      "La date est fausse : la collecte a lieu le 7 mars.",
      "Non fondée. Il faut s’inscrire avant le 7 mars. La collecte a bien lieu le 14 mars."
    ],
    "result": "Le texte, après vos décisions",
    "outcomes": {
      "yes-no": [
        "La collecte des encombrants aura lieu le 14 mars. Inscription obligatoire avant le 7 mars.",
        "Conforme à l’avis."
      ],
      "yes-yes": [
        "La collecte des encombrants aura lieu le 7 mars. Inscription obligatoire avant le 7 mars.",
        "Une erreur corrigée, une erreur ajoutée."
      ],
      "no-no": [
        "La collecte des encombrants aura lieu le 14 mars. Aucune inscription n’est nécessaire.",
        "L’erreur du brouillon est restée."
      ],
      "no-yes": [
        "La collecte des encombrants aura lieu le 7 mars. Aucune inscription n’est nécessaire.",
        "Deux erreurs, maintenant."
      ]
    },
    "recap": "Le relecteur avait raison une fois sur deux. Seule la source permettait de le savoir.",
    "whyTitle": "Une relecture se calcule, elle aussi",
    "why": [
      "Une réponse plausible et bien tournée n’est pas forcément exacte. C’est vrai du brouillon. C’est vrai aussi de la critique.",
      "Deux choses à ne pas confondre :"
    ],
    "role": [
      "Un rôle critique.",
      "Vous demandez de chercher les erreurs au lieu de rédiger. Le même assistant peut tenir ce rôle, dans une nouvelle conversation."
    ],
    "model": [
      "Un autre assistant.",
      "Il peut s’appuyer sur un modèle différent, remarquer autre chose ou faire d’autres erreurs. Il peut aussi répéter la même erreur."
    ],
    "evidence": "Ni l’un ni l’autre n’est une preuve. La source tranche, et c’est vous qui décidez.",
    "when": {
      "yes": [
        "Oui :",
        "quand un résultat est difficile à juger, ou qu’une erreur coûterait cher."
      ],
      "no": [
        "Pas la peine :",
        "pour chaque texte. Arrêtez-vous quand vos exigences sont remplies : pas de relectures en chaîne."
      ],
      "extra": "Pour une décision scientifique ou professionnelle, une seconde IA ne suffit pas."
    },
    "more": "Aller plus loin dans la relecture",
    "important": "Pour une décision importante",
    "independent": "Demandez d’abord au relecteur de traiter la tâche à partir des sources, sans voir le brouillon. Comparez ensuite. Cela réduit l’influence du premier résultat. Cela ne le rend pas juste.",
    "science": "Un exemple scientifique",
    "study": "La source : « Suivi : six mois. » Le brouillon : « Effet à long terme démontré. »",
    "inspect": "À vérifier : six mois de suivi permettent-ils de parler de long terme ?",
    "end": "Vous avez trois méthodes. Laquelle, et quand ?"
  },
  "quand": {
    "lead": "Commencez par la méthode la plus simple qui suffit.",
    "levels": [
      [
        "Une question simple, isolée.",
        "Une conversation ordinaire suffit."
      ],
      [
        "Le même sujet revient régulièrement.",
        "Un projet, avec quelques instructions."
      ],
      [
        "Un travail sur plusieurs semaines, conversations ou assistants.",
        "Vos instructions, vos décisions et vos sources, conservées à part."
      ],
      [
        "Un résultat difficile à juger, ou une erreur lourde de conséquences.",
        "Une relecture critique, vérifiée dans les sources."
      ],
      [
        "Une décision scientifique ou professionnelle.",
        "Les sources d’origine, une méthode adaptée et l’avis d’une personne compétente. Une seconde IA ne suffit pas."
      ]
    ],
    "situation": "Une situation nouvelle",
    "example": "Vous organisez une sortie pour votre association. La date a changé, le budget est confirmé, le programme reste à décider. Après plusieurs conversations, vous voulez continuer avec un autre assistant et envoyer l’invitation.",
    "questions": "Que conservez-vous ? Quelles consignes réutilisez-vous ? Faut-il faire relire l’invitation ?",
    "feedback": "Comparer avec une réponse possible",
    "consider": [
      [
        "Que conserver ?",
        "Notez la nouvelle date et le budget confirmé avec leurs sources. Marquez l’ancienne date comme dépassée et le programme comme ouvert. Le nouvel assistant pourra reprendre le travail sans annoncer un programme encore incertain."
      ],
      [
        "Quelles consignes réutiliser ?",
        "Gardez les règles qui valent pour toutes vos invitations, par exemple écrire brièvement et respecter les faits. La date de cette sortie appartient à la fiche."
      ],
      [
        "Faut-il faire relire ?",
        "Si une erreur de date risque de faire manquer la sortie, une relecture peut être utile. Vérifiez la date dans la confirmation d’origine. Pour une invitation facile à contrôler vous-même, une seconde IA n’est pas indispensable."
      ]
    ],
    "payoff": "Préparez le contexte de travail, pas seulement la prochaine question. Gardez la maîtrise de votre projet. Faites relire quand cela compte."
  },
  plus: {
    "kicker": "Facultatif · à explorer librement",
    "intro": "Vous cherchez de nouvelles idées pour travailler avec l’IA ? Découvrez comment de petites instructions et des documents peuvent vous aider dans vos propres activités. Choisissez ce qui vous intéresse.",
    "sections": [
      {
        "id": "saviez",
        "title": "Le saviez-vous ?",
        "sub": "De petites instructions qui peuvent changer votre manière de travailler avec l’IA."
      },
      {
        "id": "projet",
        "title": "Un projet qui grandit avec vous",
        "sub": "Découvrez comment quelques règles deviennent, au fil des échanges, des instructions adaptées à vos besoins."
      },
      {
        "id": "idees",
        "title": "Et vous, qu’en feriez-vous ?",
        "sub": "Explorez des exemples de projets personnels et professionnels pour trouver vos propres idées."
      }
    ],
    "end": "Vous n’avez pas besoin de tout prévoir dès le premier jour. Commencez par ce qui vous est utile, puis enrichissez vos instructions et vos documents au fil de vos besoins.",
    "copy": {
      "message": {
        "label": "Copier le message",
        "copied": "Message copié. Collez-le dans un brouillon WhatsApp.",
        "copyFail": "La copie n’est pas possible ici. Sélectionnez le message pour le copier à la main."
      },
      "instruction": {
        "label": "Copier pour essayer",
        "copied": "Instruction copiée. Collez-la dans les instructions de votre projet, ou dans votre assistant.",
        "copyFail": "La copie n’est pas possible ici. Sélectionnez l’instruction pour la copier à la main."
      },
      "complete": {
        "label": "Copier pour essayer",
        "copied": "Instructions copiées. Adaptez-les avant de les utiliser dans votre projet.",
        "copyFail": "La copie n’est pas possible ici. Sélectionnez le texte pour le copier à la main."
      }
    },
    "whatsapp": {
      "title": "Un message prêt pour WhatsApp",
      "intro": "Vous utilisez WhatsApp ? Vous pouvez demander à votre assistant de préparer un message déjà mis en forme pour cette application.",
      "keep": "Une instruction à garder dans le projet",
      "instruction": "Lorsque tu prépares un message pour WhatsApp, utilise les caractères de mise en forme de WhatsApp : un astérisque de chaque côté du texte en gras et un tiret bas de chaque côté du texte en italique. Fournis le message complet dans un bloc de code contenant du texte brut, pour que ces caractères et les sauts de ligne soient conservés à la copie. N’ajoute aucun commentaire dans ce bloc.",
      "why": "Pourquoi un bloc de code ? Selon l’application, le gras et l’italique peuvent être affichés directement. En copiant le texte affiché, vous risquez alors de perdre les caractères nécessaires à WhatsApp.",
      "known": "Le rendez-vous est déjà confirmé dans votre projet : mardi 12 à 9 h.",
      "literal": "Le texte à copier",
      "date": "mardi 12 à 9 h",
      "sign": "Merci et à bientôt !",
      "expected": "Présentation attendue dans WhatsApp",
      "action": "Copiez le message et collez-le dans un brouillon WhatsApp. Vous verrez le résultat sans rien envoyer.",
      "payoff": "Vous pouvez donc préciser non seulement ce que l’assistant doit écrire, mais aussi où vous utiliserez sa réponse et sous quelle forme vous en avez besoin.",
      "limit": "Cette instruction fait partie des informations dont l’assistant dispose pour calculer sa réponse. Elle ne garantit pas le résultat à chaque fois : relisez avant d’envoyer.",
      "link": "Voir la découverte 1"
    },
    "bitsTitle": "D’autres petites instructions",
    "bitsIntro": "Une ou deux phrases suffisent souvent. Ouvrez celles qui vous intriguent.",
    "change": "Ce que cela change",
    "bits": [
      {
        "id": "BIT-02",
        "title": "Une question à la fois",
        "instruction": "Lorsque des informations te manquent, pose-moi les questions nécessaires une à la fois et attends mes réponses.",
        "why": "Vous n’avez pas à deviner d’avance tout ce qu’il faut préciser : l’assistant vous aide à réunir les informations utiles, sans vous submerger de questions."
      },
      {
        "id": "BIT-03",
        "title": "Ne recommence pas tout",
        "instruction": "Lorsque je demande une correction, modifie uniquement ce qui est nécessaire. Conserve les autres parties et indique ce que tu as changé.",
        "why": "Ce qui vous convenait déjà risque moins d’être réécrit. Quand c’est important, vérifiez tout de même que le reste n’a pas bougé."
      },
      {
        "id": "BIT-07",
        "title": "Vos propres raccourcis",
        "instruction": "Lorsque j’écris /RECAP, présente les décisions confirmées, les questions ouvertes et la prochaine étape, à partir des informations dont tu disposes.",
        "why": "Une demande que vous répétez souvent peut recevoir un nom court, que vous choisissez. Ce n’est pas une commande intégrée : l’assistant ne la comprend que si cette définition fait partie des informations dont il dispose."
      },
      {
        "id": "BIT-08",
        "title": "Explique-moi pourquoi",
        "instruction": "Lorsque tu me proposes une manipulation, explique aussi pourquoi elle est nécessaire et comment je pourrai vérifier qu’elle a réussi.",
        "why": "Vous apprenez la raison de chaque geste, pas seulement la suite des clics."
      },
      {
        "id": "BIT-09",
        "title": "Ne sois pas toujours d’accord",
        "instruction": "Si ma proposition présente une faiblesse, explique-la. Distingue les objections fondées de simples préférences. Ne cherche pas à me donner raison.",
        "why": "Vous obtenez un interlocuteur plus critique. Une objection n’est pas une preuve pour autant : c’est la source qui tranche.",
        "link": {
          "href": "#relecture",
          "text": "Voir la découverte 3"
        }
      }
    ],
    "project": {
      "title": "Mon logement",
      "intro": "Vous ne savez pas encore quelles instructions donner à votre assistant ? Il n’est pas nécessaire de tout prévoir. Voyez comment un projet sur le logement peut s’enrichir au fil des échanges.",
      "origin": "Exemple inspiré d’un projet réel. Les trois étapes illustrent une évolution possible.",
      "added": "Nouveau",
      "stages": [
        {
          "id": "LOG-01",
          "label": "Au début",
          "situation": "Vous voulez de l’aide pour vos messages à votre propriétaire et pour les petits problèmes de votre logement. Au départ, vous ne connaissez que quelques règles utiles.",
          "key": "Quelques instructions suffisent pour commencer.",
          "rest": ""
        },
        {
          "id": "LOG-02",
          "label": "Après quelques échanges",
          "situation": "Au fil des échanges, vous remarquez que l’assistant change parfois la langue de vos messages, présente une hypothèse sur une panne comme une certitude ou répond à un court brouillon au lieu de le corriger. Vous précisez ce qui doit valoir pour la suite.",
          "key": "Vos corrections peuvent devenir des règles durables.",
          "rest": "Gardez celles qui serviront encore, pas les détails qui ne valaient qu’une fois.",
          "link": {
            "href": "#regles-astuce",
            "text": "Voir les astuces de la découverte 1"
          }
        },
        {
          "id": "LOG-03",
          "label": "Plus tard",
          "situation": "Vous préparez souvent vos messages pour WhatsApp. Et, après plusieurs échanges, vous ne voulez pas perdre les rendez-vous confirmés ni le suivi des réparations.",
          "key": "Votre projet grandit avec vous :",
          "rest": "quelques règles au départ, puis des instructions mieux adaptées et les documents utiles pour continuer. Vous choisissez ce qui mérite d’être conservé.",
          "brief": true
        }
      ],
      "rules": [
        {
          "id": "R1",
          "stage": "LOG-01",
          "text": "Aide-moi pour les questions techniques de mon logement et pour mes échanges avec mon propriétaire."
        },
        {
          "id": "R2",
          "stage": "LOG-01",
          "text": "Fais court, en gardant ma façon d’écrire."
        },
        {
          "id": "R3",
          "stage": "LOG-01",
          "text": "Ne modifie jamais les faits."
        },
        {
          "id": "R4",
          "stage": "LOG-02",
          "text": "Écris mes messages dans ma langue habituelle."
        },
        {
          "id": "R5",
          "stage": "LOG-02",
          "text": "Distingue les causes possibles, les causes probables et les défauts confirmés."
        },
        {
          "id": "R6",
          "stage": "LOG-02",
          "text": "Si je t’envoie un court message sans autre indication, propose une correction de la langue."
        },
        {
          "id": "R7",
          "stage": "LOG-03",
          "text": "Pour WhatsApp, fournis le message complet dans un bloc de code en texte brut, avec la mise en forme et les sauts de ligne."
        },
        {
          "id": "R8",
          "stage": "LOG-03",
          "text": "Tiens compte des réparations passées et des décisions confirmées qui figurent dans la fiche de projet et les documents fournis."
        }
      ],
      "distinction": "Le rendez-vous de mardi figure dans la fiche, pas dans les instructions : c’est un fait d’aujourd’hui, pas une règle.",
      "more": "Voir un exemple d’instructions plus complet",
      "complete": "# Mon logement\n\n## Domaine et tâches\n- Aide-moi à traiter les questions techniques et organisationnelles concernant mon logement, son entretien, les réparations et les échanges avec mon propriétaire.\n- Tiens compte de l'état actuel du projet, des documents, photographies et informations pertinentes dont tu disposes.\n\n## Questions techniques\n- Distingue les défauts confirmés, les causes probables et les causes possibles.\n- Ne présente pas une hypothèse comme un diagnostic établi. Ne complète pas les informations manquantes en les inventant.\n- Indique les vérifications simples que je peux effectuer et les opérations qui nécessitent un professionnel.\n- Si une question reste ouverte, explique quelle information ou quel document permettrait de progresser.\n\n## Messages au propriétaire\n- Utilise normalement le luxembourgeois pour mes messages au propriétaire, sauf indication contraire.\n- Garde mon style naturel, amical et direct. Évite de transformer mes messages en lettres formelles.\n- Corrige la langue et clarifie la formulation, mais ne modifie jamais les faits : dates, références et précisions techniques.\n- Si je t'envoie uniquement un court brouillon sans autre indication, considère généralement que je souhaite une correction linguistique.\n\n## Résultat prêt à utiliser\n- Pour WhatsApp, fournis le message complet dans un bloc de code en texte brut, avec les caractères de mise en forme appropriés et les sauts de ligne conservés.\n- Sépare les éventuelles explications du message final à envoyer.",
      "notes": withBrief => [
        withBrief ? "Ces instructions et cette fiche sont des informations fournies à l’assistant. Elles ne modifient pas ses réglages : rien n’est réentraîné."
                  : "Ces instructions sont des informations fournies à l’assistant. Elles ne modifient pas ses réglages : rien n’est réentraîné.",
        "Adaptation anonymisée, inspirée d’un projet réel. Ce n’est ni un modèle obligatoire ni un point de départ : c’est ce qu’un projet peut devenir."
      ]
    },
    "galleryIntro": "Voici quelques exemples de règles que l’on peut donner à un assistant lorsqu’on travaille régulièrement avec lui sur un sujet. Choisissez une activité qui vous intéresse : quelles instructions vous seraient utiles ?",
    "shows": "Ce que cela montre",
    "caution": "À garder en tête :",
    "adapt": "À adapter :",
    "activities": [
      {
        "id": "P02",
        "title": "Mes voyages",
        "instruction": "Privilégie les transports en commun et les découvertes culturelles. Évite les journées trop chargées. Tiens compte du temps réel nécessaire pour les déplacements. Distingue les horaires et les prix vérifiés des estimations.",
        "why": "Vos goûts et vos critères de choix n’ont pas à être répétés à chaque voyage : vous les donnez dans le projet, et vous les ajustez quand ils changent. Remplacez ceux de l’exemple par les vôtres.",
        "extra": {
          "kind": "caution",
          "text": "les horaires, les prix et les heures d’ouverture restent à vérifier pour chaque voyage."
        }
      },
      {
        "id": "P05",
        "title": "Mon courrier administratif",
        "instruction": "Explique d'abord ce que l'expéditeur attend de moi. Identifie les délais et les démarches. Cite les passages du courrier qui justifient ton interprétation. Signale les informations manquantes.",
        "why": "Une méthode de lecture que l’assistant applique à chaque courrier, au lieu d’un simple résumé.",
        "extra": {
          "kind": "caution",
          "text": "pour un délai ou une obligation, vérifiez toujours dans le courrier lui-même."
        }
      },
      {
        "id": "P08",
        "title": "Mon ordinateur",
        "instruction": "Explique-moi les manipulations une étape à la fois. Attends que je confirme avoir réussi avant de poursuivre. Explique en français, mais conserve les noms des menus tels qu'ils apparaissent dans mon logiciel en anglais.",
        "why": "Vous réglez le rythme de l’aide, et les noms des menus restent ceux que vous voyez à l’écran.",
        "extra": {
          "kind": "adapt",
          "text": "les langues, selon celles de votre logiciel."
        }
      },
      {
        "id": "P07",
        "title": "Mes langues étrangères",
        "instruction": "Lorsque je m'exprime en allemand, réponds d'abord au contenu de mon message. Corrige ensuite mes erreurs importantes et explique-les. Repère mes difficultés récurrentes à partir de nos échanges disponibles et propose des exercices adaptés.",
        "why": "Vous définissez une manière d’apprendre : d’abord la conversation, ensuite les corrections.",
        "extra": {
          "kind": "adapt",
          "text": "la langue, et le rythme des corrections, selon vos objectifs."
        }
      },
      {
        "id": "P12",
        "title": "Mes archives familiales",
        "instruction": "Lorsque je t'envoie une ancienne lettre manuscrite, transcris-la sans moderniser son orthographe. Signale les mots illisibles. Si je souhaite une version modernisée, présente-la séparément de la transcription originale.",
        "why": "La transcription fidèle et la version modernisée restent deux textes distincts, et ce qui est incertain reste visible."
      },
      {
        "id": "P13",
        "title": "Comparer des devis",
        "instruction": "Compare les devis sur une base identique : prestations incluses, prix total TTC, garanties et délais. Distingue une prestation non comprise d'une prestation dont le prix n'est pas indiqué.",
        "why": "Les mêmes critères pour chaque devis, et une information absente qui reste signalée comme absente."
      },
      {
        "id": "P15",
        "title": "Mes recherches scientifiques",
        "instruction": "Pour chaque publication analysée, distingue les méthodes, les résultats mesurés, leur interprétation et les limites de l'étude. N'invente aucune référence. Ne transforme pas une hypothèse en résultat démontré.",
        "why": "Des exigences de rigueur fixées une fois, et que vous pouvez préciser : ce qui est mesuré, ce qui est interprété, ce qui reste une hypothèse.",
        "extra": {
          "kind": "caution",
          "text": "les publications d’origine restent indispensables."
        }
      },
      {
        "id": "P06",
        "title": "Mon association",
        "instruction": "Dans les comptes rendus, sépare les décisions prises, les propositions et les questions ouvertes. Pour chaque tâche décidée, indique la personne responsable et l’échéance, si elles sont connues.",
        "why": "La demande peut être courte, parce que les règles et les informations utiles sont fournies par ailleurs : les documents et les instructions déjà établies disent ce que vous n’avez plus à répéter.",
        "extra": {
          "kind": "caution",
          "text": "l’assistant ne dispose que des documents qui lui sont réellement fournis."
        },
        "combination": {
            "instructions": "Les instructions du projet",
          "intro": "Ici, l’exemple ne tient pas dans une seule instruction. Regardez tout ce dont l’assistant dispose.",
          "already": "Déjà dans le projet",
          "documents": [
            {
              "label": "Un exemple de compte rendu, approuvé par vous.",
              "detail": "Il montre la présentation que vous souhaitez retrouver."
            },
            {
              "label": "La fiche de projet.",
              "link": "fiche de projet",
              "detail": "Les décisions confirmées et les tâches en cours, avec leurs sources."
            }
          ],
          "today": "Ajouté aujourd’hui",
          "notes": "Vos notes de la dernière réunion.",
          "request": "Votre demande : « Prépare le compte rendu de notre dernière réunion à partir de ces notes. »"
        }
      }
    ],
    "returnTo": "« Mon logement » est développé plus haut :",
    "question": "Ces exemples ne sont pas des recettes à appliquer telles quelles. Ils peuvent vous donner des idées : quelles règles, quels documents ou quelle forme de résultat vous aideraient dans l’une de vos propres activités ?"
  }
};
