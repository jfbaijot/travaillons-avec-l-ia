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
    "Quel effort ?"
  ],
  "navNum": [
    "",
    "1",
    "2",
    "3",
    ""
  ],
  "routes": [
    "accueil",
    "regles",
    "fiche",
    "relecture",
    "quand"
  ],
  "titles": {
    "accueil": "Travaillons avec l’IA !",
    "regles": "Vos règles existent déjà",
    "fiche": "Emportez l’essentiel de votre projet",
    "relecture": "Un relecteur peut se tromper",
    "quand": "Quel effort pour quelle situation ?"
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
    "end": "Pas besoin de tout cela pour chaque question : la dernière page vous aide à choisir."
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
  }
};
