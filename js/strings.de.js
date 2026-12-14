/* Deutsche Fassung. Die Kennungen entsprechen der französischen Fassung. */
window.STR = window.STR || {};
window.STR.de = {
  lang:"de", name:"Deutsch",
  brand:["Arbeiten wir","mit KI!"],
  nav:["Start","Ihre Regeln","Ihre Übersicht","Gegenlesen","Wie viel Aufwand?","Weitere Ideen"],
  navNum:["","1","2","3","",""],
  routes:["accueil","regles","fiche","relecture","quand","plus"],
  titles:{
    accueil:"Arbeiten wir mit KI!",
    regles:"Sie haben schon eigene Regeln",
    fiche:"Nehmen Sie das Wichtigste aus Ihrem Projekt mit",
    relecture:"Auch beim Gegenlesen passieren Fehler",
    quand:"Wann lohnt sich welcher Aufwand?",
    plus:"Weitere Ideen"
  },
  common:{
    kDisc:n=>"Entdeckung "+n,
    why:"Jetzt verstehe ich, warum", use:"Das kann ich nutzen", deeper:"Ich möchte mehr darüber wissen",
    close:"Schließen und weiter", nextDisc:"Nächste Entdeckung", disc:"Ich entdecke",
    illu:"Beispiel", prev:"Zurück", next:"Weiter",
    author:"Ein Lernangebot von Jean-François Baijot",
    foot:"Die Übungen laufen in Ihrem Browser. Diese Website erfasst weder Ihre Antworten noch Ihre Aktivitäten.",
    pages:"Seiten", languages:"Sprache", skip:"Zum Inhalt", again:"Von vorn beginnen", when:"Wann?",
    illustrated:"Vorbereitete Antworten, kein echter Dialog.",
    exchange:"Die Dialoge wurden für dieses Beispiel verfasst. Es sind keine echten Gespräche.",
    simulated:"Diese Antwort wurde für die Simulation vorbereitet. Sie stammt nicht aus einem echten Gespräch.",
    ok:"Richtig.", ko:"Nicht ganz.", further:"Wie ein Assistent seine Antworten berechnet, erfahren Sie hier:",
    other:"Ouvrons la machine !", jump:"Zum Tipp", count:"{i} von {n}", example:"Fiktives Beispiel"
  },
  home:{
    sub:"Vom Gespräch zum Projekt.", bStart:"Los geht’s",
    intro:["Sie können sich schon mit einer KI unterhalten.","Entdecken Sie, wie Sie mit ihr arbeiten können."],
    hThree:"Kommt Ihnen das bekannt vor?",
    three:[
      ["1","Geben Sie immer wieder dieselben Anweisungen?","regles"],
      ["2","Gehen Ihre Entscheidungen in langen Gesprächen unter?","fiche"],
      ["3","Fragen Sie sich, ob die Antwort wirklich stimmt?","relecture"]
    ],
    pThree:"Zu jeder Frage gibt es eine Methode, die Sie noch heute ausprobieren können.",
    end:"Sie brauchen nicht für jede Frage alle drei Methoden. Die Seite „Wie viel Aufwand?“ hilft Ihnen bei der Auswahl."
  },
  tip:{
    head:"Gleich ausprobieren!", copy:"Anfrage kopieren",
    copied:"Anfrage kopiert. Fügen Sie sie im Chat mit Ihrem Assistenten ein.",
    copyFail:"Hier ist kein Kopieren möglich. Schreiben Sie die Anfrage von Hand ab.",
    modes:["Ich beginne ein Projekt","Wir haben schon zusammengearbeitet"],
    start:{
      title:"Formulieren Sie Ihre ersten Projektanweisungen",
      request:"Ich möchte mit dir mehrere Wochen lang an diesem Thema arbeiten. Hilf mir, Anweisungen für das Projekt zu formulieren. Frag nur nach dem, was du dafür wissen musst: nach meinem Ziel, meinen üblichen Aufgaben, meinen Quellen, meinen Qualitätsansprüchen und der gewünschten Form der Ergebnisse. Schlage mir dann kurze Projektanweisungen vor.",
      after:"Lesen Sie den Vorschlag durch und übernehmen Sie, was für Sie passt. Für den Anfang genügen wenige Regeln."
    },
    extract:{
      title:"Arbeiten Sie Ihre Regeln heraus",
      request:"Welche Arbeitsregeln tauchen in den Gesprächen, Beispielen und Korrekturen von mir auf, die dir tatsächlich vorliegen? Unterscheide zwischen Regeln, die ich selbst festgelegt habe, Vorlieben, die du aus mehreren Beispielen ableitest, einmaligen Wünschen und offenen Fragen. Zitiere für jede abgeleitete Regel ein Beispiel, das sie belegt. Geh nicht davon aus, dass ich deinen eigenen Vorschlägen zugestimmt habe. Weise auf Widersprüche hin. Formuliere dann kurze Projektanweisungen. Ändere nichts von dir aus. Ich entscheide, was ich übernehme.",
      after:"Behalten Sie nur die Regeln, die auf Dauer gelten sollen. Erproben Sie sie an einer neuen Aufgabe. Liegen dem Assistenten frühere Gespräche nicht vor, kopieren Sie die wichtigen Stellen in den Chat."
    },
    handover:{
      title:"Bitten Sie um eine Projektübersicht für die Übergabe",
      request:"Erstelle eine kurze Projektübersicht, mit der ich die Arbeit anderswo fortsetzen kann. Halte das aktuelle Ziel, die bestätigten Entscheidungen mit ihren Gründen, die relevanten Originalquellen, den Stand der Arbeit, offene Fragen und den nächsten Schritt fest. Trenne Entscheidungen von Vorschlägen und Annahmen. Weise auf Lücken und Widersprüche hin. Verwende nur Informationen, die dir tatsächlich vorliegen.",
      after:"Korrigieren Sie die Übersicht, bevor Sie sie speichern. Geben Sie nur Informationen weiter, die nötig sind und die Sie weitergeben dürfen."
    },
    resume:{
      title:"Dann im neuen Gespräch",
      request:"Lies die Projektübersicht und die beigefügten Quellen. Sag mir in wenigen Zeilen, welche bestätigten Entscheidungen für die weitere Arbeit gelten und welche Informationen fehlen. Beginne erst dann mit der folgenden Aufgabe: …",
      after:""
    },
    review:{
      title:"Lassen Sie den Entwurf kritisch gegenlesen",
      request:"Lies den beigefügten Entwurf kritisch gegen. Prüfe ihn anhand meiner ursprünglichen Anfrage, meiner Anforderungen und der beigefügten Quellen. Suche nach sachlichen Fehlern, übergangenen Anforderungen, unbelegten Aussagen und Widersprüchen. Zitiere zu jedem wichtigen Punkt die entsprechende Stelle im Entwurf und in der Quelle. Unterscheide nachgewiesene Fehler, begründete Zweifel und bloße Vorschläge. Sag, was du nicht überprüfen kannst. Schreib den Entwurf nicht um. Wenn du keinen wichtigen Fehler findest, sag das ausdrücklich.",
      after:"Geben Sie nur Informationen weiter, die nötig sind und die Sie weitergeben dürfen. Prüfen Sie jeden Einwand anhand der Quelle. Lassen Sie nur die Änderungen vornehmen, denen Sie zustimmen."
    },
    intro:"Dazu braucht der Assistent vier Dinge: Ihre ursprüngliche Anfrage, die Quellen, Ihre Anforderungen und den Entwurf.",
    apply:{
      title:"Lassen Sie die ausgewählten Korrekturen einarbeiten",
      request:"Diese Einwände habe ich akzeptiert: … Nimm nur die entsprechenden Korrekturen vor. Lass alles andere unverändert. Falls die Quellen einen Einwand nicht stützen, weise mich darauf hin, statt die Änderung vorzunehmen. Fass kurz zusammen, was du geändert hast.",
      after:""
    },
    hAll:"Ihre drei Methoden",
    methods:["Arbeitsregeln herausarbeiten.","Eine Projektübersicht anfordern.","Kritisch gegenlesen lassen."]
  },
  regles:{
    open:"Seit einigen Wochen lassen Sie Ihre Nachrichten an Ihren Vermieter von Ihrem Assistenten durchsehen.",
    whySort:"Sie haben den Assistenten mehrmals korrigiert. In diesen Korrekturen stecken Regeln.",
    summaries:"Drei Gespräche in Kürze",
    examples:[
      ["Gespräch 1","Sie: „Korrigiere diese Nachricht an meinen Vermieter.“ Dann: „Zu lang. Fass dich kürzer und behalte meinen Schreibstil bei.“"],
      ["Gespräch 2","Sie: „Korrigiere diese Nachricht.“ Dann: „Schon wieder zu lang. Und du hast das Datum geändert. Ändere nie etwas an den Fakten.“"],
      ["Gespräch 3","Sie: „Korrigiere diese Nachricht. Schreib heute noch dazu, dass ich am Donnerstag nicht da bin.“"]
    ],
    suggest:"Der Assistent: „Ich könnte eine förmlichere Grußformel verwenden.“ Sie haben darauf nicht geantwortet.",
    starts:"Alle drei Nachrichten beginnen mit „Guten Tag, Herr Weber,“.",
    sort:"Aussagen einordnen", evidence:"Aus Ihren Gesprächen", classify:"Wie ordnen Sie diese Aussage ein?",
    statuses:{rule:"Dauerhafte Regel",check:"Vorliebe noch zu bestätigen",once:"Einmaliger Wunsch",proposal:"Nicht bestätigter Vorschlag"},
    items:{
      r1:{text:"Kurz und in meinem Stil schreiben.",excerpt:"„Zu lang. Fass dich kürzer und behalte meinen Schreibstil bei.“ Dann: „Schon wieder zu lang.“",
          reason:"Dauerhafte Regel. Sie selbst haben zweimal um kürzere Texte gebeten und einmal darum, Ihren Stil beizubehalten."},
      r2:{text:"Die Fakten nie ändern.",excerpt:"„Und du hast das Datum geändert. Ändere nie etwas an den Fakten.“",
          reason:"Dauerhafte Regel. Sie haben sie selbst festgelegt."},
      r3:{text:"Mit „Guten Tag, Herr Weber,“ beginnen.",excerpt:"Alle drei Nachrichten beginnen mit „Guten Tag, Herr Weber,“.",
          reason:"Vorliebe noch zu bestätigen. Alle drei Nachrichten beginnen so. Sie haben es aber nie verlangt."},
      r4:{text:"Erwähnen, dass ich am Donnerstag nicht da bin.",excerpt:"„Schreib heute noch dazu, dass ich am Donnerstag nicht da bin.“",
          reason:"Einmaliger Wunsch. Er galt nur für diese Nachricht."},
      r5:{text:"Eine förmlichere Grußformel verwenden.",excerpt:"Der Assistent: „Ich könnte eine förmlichere Grußformel verwenden.“ Sie haben darauf nicht geantwortet.",
          reason:"Nicht bestätigter Vorschlag. Die Idee kam vom Assistenten. Sie haben darüber noch nicht entschieden."}
    },
    decision:"Der Assistent kann Ihnen diese Einteilung vorschlagen. Sie entscheiden, was Sie übernehmen.",
    keep:"Was übernehmen Sie?", adopt:"Beide dauerhaften Regeln übernehmen",
    pref:"Möchten Sie die Vorliebe bestätigen und mit „Guten Tag, Herr Weber,“ beginnen?",
    confirm:["Ja, bestätigen","Nicht bestätigen"], rules:"Projektanweisungen", sendRequest:"Neue Anfrage senden",
    task:"Eine kurze neue Anfrage",
    draft:"Ihr Entwurf: „Guten Tag, Herr Weber, der Techniker kommt am Dienstag den 12. um 9 Uhr wegen dem Heizkörper im Wohnzimmer. Viele Grüße“",
    request:"Ihre Anfrage: „Korrigiere diese Nachricht.“", shortRequest:"Korrigiere diese Nachricht.",
    compare:"Vergleichen Sie zwei mögliche Antworten auf denselben Entwurf. Auch mit Ihren Regeln sind Fehler möglich.",
    available:"Was dem Assistenten vorliegt", modes:["Ohne Vorgaben","Mit Ihren Regeln"],
    without:[
      "Ihre Anfrage und Ihr Entwurf.",
      "Sehr geehrter Herr Weber, ich möchte noch einmal auf den geplanten Termin zur Reparatur des Heizkörpers in Ihrem Wohnzimmer zurückkommen. Der Techniker kommt am Mittwoch, dem 13., um 9 Uhr […]",
      "Länger. Und das Datum hat sich geändert."
    ],
    withRules:[
      "Ihre Anfrage, Ihr Entwurf und die Projektanweisungen.",
      "Guten Tag, Herr Weber, der Techniker kommt am Dienstag, dem 12., um 9 Uhr wegen des Heizkörpers im Wohnzimmer. Viele Grüße",
      "Kurz. Das Datum stimmt. Sie mussten nichts wiederholen."
    ],
    whyTitle:"Der Assistent erhält mehr als Ihre Anfrage",
    why:[
      "Um seine Antwort zu berechnen, nutzt der Assistent die Werte, die er beim Training gelernt hat, und die Informationen, die ihm in diesem Moment vorliegen. Dazu gehören Ihre Anfrage, das Gespräch und je nach Anwendung auch Projektanweisungen oder Dateien.",
      "Die Projektanweisungen gehören zu diesen Informationen. Sie ändern die beim Training erlernten Werte nicht. Der Assistent wird dadurch nicht neu trainiert.",
      "Auch mit Projektanweisungen gibt es keine Garantie, dass der Assistent jede Regel jedes Mal beachtet. Probieren Sie es an einer echten Aufgabe aus."
    ],
    when:{yes:["Ja,","wenn dieselbe Korrektur immer wieder nötig ist oder ein neuer Abschnitt beginnt."],no:["Nicht nötig","bei einer einzelnen Frage oder nach jeder Nachricht."],extra:""},
    more:"Wo gebe ich die Anweisungen ein?", places:"Welche Information gehört wohin?",
    where:["Eine wiederkehrende Arbeitsregel → in die Projektanweisungen.","Ein aktueller Sachverhalt wie ein Termin oder der Arbeitsstand → in die Projektübersicht oder das Originaldokument.","Eine vorläufige Idee → ausdrücklich als Vorschlag kennzeichnen.","Ihre heutige Bitte → in Ihre Nachricht."],
    reason:"So wird aus einer überholten Angabe keine dauerhafte Regel.",
    products:[
      "ChatGPT (im Browser) · Öffnen Sie in der Seitenleiste „Projekte“ und legen Sie ein Projekt an. Wählen Sie im Menü des Projekts (•••) „Projekteinstellungen“ und tragen Sie Ihre Anweisungen ein.",
      "Claude (klassisches Projekt) · Öffnen Sie ein Projekt oder legen Sie eines an. Wählen Sie „Projektanweisungen festlegen“ und speichern Sie Ihre Anweisungen."
    ],
    date:"Die Menüs können je nach Version und Abo abweichen. Stand der Dokumentation: 12. Dezember 2026.",
    end:"Ihre Regeln begleiten jetzt Ihre Anfragen. Aber was passiert mit Ihren Entscheidungen, Ihren Quellen und dem Stand Ihrer Arbeit?"
  },
  fiche:{
    open:"Ein langes Gespräch über die Reparatur Ihres Heizkörpers. 47 Nachrichten.",
    problem:"Sie möchten in einem neuen Gespräch oder mit einem anderen Assistenten weiterarbeiten. Was nehmen Sie mit?",
    pick:"Tippen Sie an, was Sie mitnehmen möchten.", title:"Projektübersicht", empty:"Ihre Übersicht ist leer.",
    copy:"Übersicht kopieren", copied:"Übersicht kopiert.",
    copyFail:"Hier ist kein automatisches Kopieren möglich. Markieren Sie den Text der Übersicht und kopieren Sie ihn selbst.",
    added:"In die Übersicht aufgenommen", removed:"Aus der Übersicht entfernt", clear:"Übersicht leeren",
    heads:{goal:"Ziel",confirmed:"Bestätigte Entscheidungen",obsolete:"Überholt",sources:"Quellen",possible:"Zu prüfen (Vermutung)",abandoned:"Verworfene Idee",open:"Offene Fragen",next:"Nächster Schritt"},
    items:{
      f1:"Den Heizkörper im Wohnzimmer vor dem Winter reparieren lassen.",
      f2:"Termin auf Dienstag, den 12., um 9 Uhr verschoben. Vom Vermieter bestätigt.",
      f3:"Erster Termin: Donnerstag, der 7.",
      f4:"Der Vermieter übernimmt die Kosten.",
      f5:"Die Nachricht des Vermieters vom 4., in der er den Termin und die Kostenübernahme bestätigt.",
      f6:"Vielleicht liegt es am Ventil.",
      f7:"Selbst einen neuen Heizkörper kaufen.",
      f8:"Muss ich bei der Reparatur dabei sein?",
      f9:"Dem Vermieter schreiben, um den Termin am Dienstag zu bestätigen."
    },
    reminder:"Geben Sie nur die Informationen weiter, die nötig sind und die Sie weitergeben dürfen.",
    transfer:"Anderswo weiterarbeiten", new:"Neues Gespräch",
    available:"Dem Assistenten liegen nur Ihre Übersicht und Ihre Anfrage vor.",
    request:"Ihre Anfrage: „Schreib meinem Vermieter, Herrn Weber, eine Nachricht, um den Termin zu bestätigen.“",
    hello:"Guten Tag, Herr Weber,", date:"ich bestätige den Termin am Dienstag, dem 12., um 9 Uhr.",
    old:"Der Termin am Donnerstag, dem 7., ist als überholt gekennzeichnet. Welcher Termin ist jetzt bestätigt?",
    absent:"Welchen Termin soll ich bestätigen? Ich finde ihn nicht in Ihrer Übersicht.",
    cost:"Vielen Dank, dass Sie die Kosten übernehmen.", presence:"Muss ich bei der Reparatur dabei sein?", sign:"Viele Grüße",
    missing:"Nicht weitergegebene Informationen", unneeded:"Unnötig weitergegebene Informationen", emptyList:"Keine Einträge.",
    good:"Dank Ihrer Übersicht stimmt der Termin auch im neuen Gespräch.",
    outdated:"Mit dem überholten Datum lässt sich der neue Termin nicht bestätigen.",
    unknown:"Was aus Ihrer Übersicht nicht klar hervorgeht, kann der Assistent nicht erraten.",
    edit:"Übersicht ändern", answers:["Ja","Nein","Ich weiß es nicht"],
    learn:{
      q:"Sie haben den Assistenten im Gespräch korrigiert. Hat er daraus dauerhaft gelernt?",
      feedback:["Nicht ganz.","Richtig.","Nein."],
      why:[
        "Ihre Korrektur ist jetzt Teil des Gesprächs. Der Assistent kann sie berücksichtigen, solange sie ihm zur Verfügung steht.",
        "Die Werte, die der Assistent beim Training gelernt hat, sind unverändert geblieben. Durch Ihre Korrektur wird er nicht neu trainiert.",
        "In einem neuen Gespräch liegt ihm Ihre Korrektur nicht mehr vor, es sei denn, sie wird ihm erneut zur Verfügung gestellt.",
        "Manche Anwendungen bewahren Notizen aus einem Gespräch für spätere Gespräche auf. Auch diese Notizen sind Informationen, die die Anwendung dem Assistenten zur Verfügung stellt. Dadurch wird er nicht neu trainiert."
      ],
      emphasis:2
    },
    visible:{
      q:"Ganz oben in einem langen Gespräch sehen Sie noch eine frühere Nachricht. Berücksichtigt der Assistent sie auf jeden Fall?",
      feedback:["Nicht unbedingt.","Richtig.","Nicht unbedingt."],
      why:"Was Sie auf dem Bildschirm sehen und was dem Assistenten für seine Antwort vorliegt, kann sich unterscheiden. In sehr langen Gesprächen werden ältere Nachrichten je nach Anwendung zum Teil zusammengefasst oder weggelassen."
    },
    recap:"Um Ihr Projekt weiterzuverfolgen, ist der Assistent auf die Informationen angewiesen, die ihm vorliegen.",
    recapWhy:"Deshalb sollten Sie Ihre Entscheidungen und Quellen selbst aufbewahren. Mit einer aktuellen Übersicht und den nötigen Dokumenten kann der Assistent die Arbeit anderswo wieder aufnehmen.",
    when:{yes:["Ja,","wenn sich die Arbeit über mehrere Wochen oder Gespräche erstreckt oder Sie mit mehreren Assistenten arbeiten."],no:["Nicht nötig","für eine kurze Aufgabe."],extra:"Eine Übersicht fasst das Wichtigste zusammen. Sie ersetzt die Originaldokumente nicht."},
    more:"Die Übersicht als Datei speichern",
    format:[
      "Eine einfache Textdatei genügt. Wenn Sie möchten, können Sie Markdown verwenden (eine Datei mit der Endung „.md“). Drei nützliche Zeichenfolgen sind „#“ für eine Überschrift, „-“ für eine Liste und „**“ zum Hervorheben.",
      "Die Datei ist kein spezielles Gedächtnis für die KI. Sie können sie selbst lesen, bearbeiten und jedem Assistenten geben.",
      "Zwei Assistenten gleichen ihre Informationen nicht automatisch ab. Ändern Sie eine Regel, tragen Sie die Änderung bei beiden ein."
    ],
    first:"Stellen Sie zuerst weiter oben Ihre Übersicht zusammen.",
    end:"Ihr Projekt können Sie jetzt mitnehmen. Eine Frage bleibt: Stimmt die Antwort?"
  },
  relecture:{
    source:"Quelle", notice:"Mitteilung der Gemeinde",
    evidenceParts:{c1:["","Anmeldung vor dem 7. März erforderlich"],c2:["am 14. März","vor dem 7. März"]},
    parts:["Sperrmüllabfuhr am 14. März.","Anmeldung vor dem 7. März erforderlich."],
    request:"Ihre Anfrage: „Fasse diese Mitteilung in zwei Sätzen für meine Nachbarn zusammen.“",
    draft:"Der Entwurf Ihres Assistenten:",text:"Der Sperrmüll wird am 14. März abgeholt. Eine Anmeldung ist nicht nötig.",
    open:"Ein zweiter Assistent hat den Entwurf gelesen und zwei Einwände. Prüfen Sie beide anhand der Mitteilung. Sie entscheiden.",
    begin:"Ersten Einwand ansehen",crit:"Einwand {i} von 2",options:["Berechtigt","Unberechtigt"],
    c1:["Laut Entwurf ist keine Anmeldung nötig. Die Gemeinde verlangt eine Anmeldung vor dem 7. März.","Berechtigt. Das steht ausdrücklich in der Mitteilung."],
    c2:["Das Datum stimmt nicht. Die Abfuhr ist am 7. März.","Unberechtigt. Die Anmeldung muss vor dem 7. März erfolgen. Abgeholt wird am 14. März."],
    result:"Der Text nach Ihren Entscheidungen",
    outcomes:{
      "yes-no":["Der Sperrmüll wird am 14. März abgeholt. Eine Anmeldung vor dem 7. März ist erforderlich.","Der Text stimmt mit der Mitteilung überein."],
      "yes-yes":["Der Sperrmüll wird am 7. März abgeholt. Eine Anmeldung vor dem 7. März ist erforderlich.","Ein Fehler wurde behoben, ein neuer kam hinzu."],
      "no-no":["Der Sperrmüll wird am 14. März abgeholt. Eine Anmeldung ist nicht nötig.","Der Fehler im Entwurf ist geblieben."],
      "no-yes":["Der Sperrmüll wird am 7. März abgeholt. Eine Anmeldung ist nicht nötig.","Jetzt enthält der Text zwei Fehler."]
    },
    recap:"Von den beiden Einwänden war nur einer berechtigt. Das ließ sich nur anhand der Quelle feststellen.",
    whyTitle:"Auch beim Gegenlesen berechnet der Assistent eine Antwort",
    why:["Eine gut formulierte Antwort kann überzeugend klingen und trotzdem Fehler enthalten. Das gilt für den Entwurf. Es gilt auch für die Kritik daran.","Zwei Dinge sollten Sie auseinanderhalten:"],
    role:["Eine kritische Rolle.","Sie bitten den Assistenten, nach Fehlern zu suchen, statt einen Text zu schreiben. Diese Rolle kann auch derselbe Assistent in einem neuen Gespräch übernehmen."],
    model:["Ein anderer Assistent.","Er kann ein anderes Modell verwenden, andere Dinge bemerken oder andere Fehler machen. Er kann aber auch denselben Fehler wiederholen."],
    evidence:"Weder das eine noch das andere ist ein Beweis. Was stimmt, zeigt die Quelle. Sie entscheiden, was Sie ändern.",
    when:{yes:["Ja,","wenn ein Ergebnis schwer zu beurteilen ist oder ein Fehler teuer werden könnte."],no:["Nicht jeder Text","muss gegengelesen werden. Beenden Sie die Prüfung, sobald Ihre Anforderungen erfüllt sind. Eine Prüfung nach der anderen bringt dann wenig."],extra:"Für eine wissenschaftliche oder berufliche Entscheidung genügt eine zweite KI nicht."},
    more:"Wie Sie noch genauer prüfen können",
    important:"Bei einer wichtigen Entscheidung",
    independent:"Lassen Sie den zweiten Assistenten die Aufgabe zuerst anhand der Quellen bearbeiten, ohne ihm den Entwurf zu zeigen. Vergleichen Sie dann die Ergebnisse. So hat die erste Antwort weniger Einfluss auf die zweite. Das garantiert noch keine richtige Antwort.",
    science:"Ein Beispiel aus der Forschung",
    study:"In der Quelle steht „Nachbeobachtung: sechs Monate.“ Im Entwurf steht „Langzeitwirkung nachgewiesen.“",
    inspect:"Prüfen Sie: Reichen sechs Monate Nachbeobachtung aus, um von einer Langzeitwirkung zu sprechen?",
    end:"Sie kennen jetzt drei Methoden. Wann ist welche sinnvoll?"
  },
  quand:{
    lead:"Wählen Sie zuerst die einfachste Methode, die für Ihre Aufgabe ausreicht.",
    levels:[
      ["Eine einzelne, einfache Frage.","Ein normales Gespräch genügt."],
      ["Dasselbe Thema kommt immer wieder auf.","Ein Projekt mit wenigen Anweisungen."],
      ["Sie arbeiten über mehrere Wochen, in mehreren Gesprächen oder mit mehreren Assistenten.","Bewahren Sie Ihre Anweisungen, Entscheidungen und Quellen separat auf."],
      ["Das Ergebnis ist schwer zu beurteilen oder ein Fehler hätte ernste Folgen.","Lassen Sie den Text kritisch gegenlesen und prüfen Sie die Einwände anhand der Quellen."],
      ["Eine wissenschaftliche oder berufliche Entscheidung.","Sie brauchen die Originalquellen, eine geeignete Methode und den Rat einer fachkundigen Person. Eine zweite KI genügt nicht."]
    ],
    situation:"Eine neue Situation",
    example:"Sie organisieren einen Ausflug für Ihren Verein. Der Termin hat sich geändert. Das Budget steht fest, das Programm ist noch offen. Nach mehreren Gesprächen möchten Sie mit einem anderen Assistenten weiterarbeiten und die Einladung verschicken.",
    questions:"Was bewahren Sie auf? Welche Anweisungen verwenden Sie wieder? Lassen Sie die Einladung gegenlesen?",
    feedback:"Mit einer möglichen Antwort vergleichen",
    consider:[
      ["Was aufbewahren?","Halten Sie den neuen Termin und das bestätigte Budget zusammen mit den Quellen fest. Kennzeichnen Sie den alten Termin als überholt und das Programm als offen. So kann der neue Assistent weiterarbeiten, ohne ein noch unsicheres Programm anzukündigen."],
      ["Welche Anweisungen wiederverwenden?","Übernehmen Sie die Regeln, die für alle Ihre Einladungen gelten. Zum Beispiel kurz schreiben und bei den Fakten bleiben. Der Termin dieses Ausflugs gehört in die Projektübersicht."],
      ["Gegenlesen lassen?","Wenn jemand wegen eines falschen Datums den Ausflug verpassen könnte, kann sich das Gegenlesen lohnen. Prüfen Sie den Termin anhand der ursprünglichen Bestätigung. Können Sie die Einladung leicht selbst prüfen, brauchen Sie dafür nicht unbedingt eine zweite KI."]
    ],
    payoff:"Bereiten Sie die Zusammenarbeit vor, nicht nur die nächste Frage. Behalten Sie Ihr Projekt in der Hand. Lassen Sie gegenlesen, wenn es darauf ankommt."
  },
  plus: {
    "kicker": "Freiwillig · zum Erkunden",
    "intro": "Suchen Sie neue Ideen für die Arbeit mit KI? Entdecken Sie, wie Ihnen kurze Anweisungen und Dokumente bei Ihren eigenen Aufgaben helfen können. Wählen Sie aus, was Sie interessiert.",
    "sections": [
      {
        "id": "saviez",
        "title": "Schon gewusst?",
        "sub": "Kurze Anweisungen können verändern, wie Sie mit KI arbeiten."
      },
      {
        "id": "projet",
        "title": "Ein Projekt, das mit Ihnen wächst",
        "sub": "Wie aus wenigen Regeln im Laufe mehrerer Gespräche Anweisungen werden, die zu Ihnen passen."
      },
      {
        "id": "idees",
        "title": "Und Sie? Wofür würden Sie KI nutzen?",
        "sub": "Lassen Sie sich von Beispielen aus Alltag und Beruf auf eigene Ideen bringen."
      }
    ],
    "end": "Sie müssen nicht vom ersten Tag an alles einplanen. Beginnen Sie mit dem, was Ihnen jetzt hilft. Ergänzen Sie Ihre Anweisungen und Unterlagen, wenn sich neue Aufgaben ergeben.",
    "copy": {
      "message": {
        "label": "Nachricht kopieren",
        "copied": "Nachricht kopiert. Fügen Sie sie als Entwurf in WhatsApp ein.",
        "copyFail": "Kopieren ist hier nicht möglich. Markieren Sie die Nachricht, um sie von Hand zu kopieren."
      },
      "instruction": {
        "label": "Zum Ausprobieren kopieren",
        "copied": "Anweisung kopiert. Fügen Sie sie in Ihre Projektanweisungen oder in den Chat mit Ihrem Assistenten ein.",
        "copyFail": "Kopieren ist hier nicht möglich. Markieren Sie die Anweisung, um sie von Hand zu kopieren."
      },
      "complete": {
        "label": "Zum Ausprobieren kopieren",
        "copied": "Anweisungen kopiert. Passen Sie sie an, bevor Sie sie in Ihrem Projekt verwenden.",
        "copyFail": "Kopieren ist hier nicht möglich. Markieren Sie den Text, um ihn von Hand zu kopieren."
      }
    },
    "whatsapp": {
      "title": "Eine fertige Nachricht für WhatsApp",
      "intro": "Nutzen Sie WhatsApp? Sie können Ihren Assistenten bitten, eine Nachricht gleich passend für WhatsApp zu formatieren.",
      "keep": "Eine Anweisung für Ihr Projekt",
      "instruction": "Wenn du eine Nachricht für WhatsApp vorbereitest, verwende die Formatierungszeichen von WhatsApp. Setze vor und hinter fett gedruckten Text je ein Sternchen und vor und hinter kursiven Text je einen Unterstrich. Gib die vollständige Nachricht als reinen Text in einem Codeblock aus, damit diese Zeichen und die Zeilenumbrüche beim Kopieren erhalten bleiben. Füge in diesem Block keine Kommentare hinzu.",
      "why": "Warum ein Codeblock? Je nach Anwendung erscheint der Text gleich fett oder kursiv. Wenn Sie den angezeigten Text kopieren, können dabei die Zeichen verloren gehen, die WhatsApp für die Formatierung braucht.",
      "known": "In Ihrem Projekt ist der Termin bereits bestätigt. Er findet am Dienstag, dem 12., um 9 Uhr statt.",
      "literal": "Text zum Kopieren",
      "date": "Dienstag, dem 12., um 9 Uhr",
      "sign": "Vielen Dank und bis bald!",
      "expected": "So sollte die Nachricht in WhatsApp aussehen",
      "action": "Kopieren Sie die Nachricht und fügen Sie sie als Entwurf in WhatsApp ein. Sie sehen das Ergebnis, ohne etwas zu verschicken.",
      "payoff": "Sie können also angeben, was der Assistent schreiben soll, wo Sie seine Antwort verwenden und in welcher Form Sie sie brauchen.",
      "limit": "Diese Anweisung gehört zu den Informationen, die dem Assistenten zur Berechnung seiner Antwort vorliegen. Sie garantiert nicht, dass es jedes Mal klappt. Lesen Sie die Nachricht vor dem Abschicken noch einmal durch.",
      "link": "Zur ersten Entdeckung"
    },
    "bitsTitle": "Weitere kurze Anweisungen",
    "bitsIntro": "Oft genügen schon ein oder zwei Sätze. Öffnen Sie die Beispiele, die Sie neugierig machen.",
    "change": "Was sich dadurch ändert",
    "bits": [
      {
        "id": "BIT-02",
        "title": "Eine Frage nach der anderen",
        "instruction": "Wenn dir Informationen fehlen, stell mir die nötigen Fragen einzeln. Warte jeweils meine Antwort ab.",
        "why": "Sie müssen nicht im Voraus wissen, welche Angaben nötig sind. Der Assistent hilft Ihnen, die Informationen zusammenzutragen, ohne Sie mit Fragen zu überhäufen."
      },
      {
        "id": "BIT-03",
        "title": "Fang nicht ganz von vorn an",
        "instruction": "Wenn ich um eine Korrektur bitte, ändere nur das Nötige. Lass den Rest stehen und sag mir, was du geändert hast.",
        "why": "So sinkt das Risiko, dass der Assistent auch Passagen umschreibt, mit denen Sie zufrieden waren. Wenn es darauf ankommt, prüfen Sie trotzdem, ob der Rest unverändert geblieben ist."
      },
      {
        "id": "BIT-07",
        "title": "Ihre eigenen Kürzel",
        "instruction": "Wenn ich /RECAP schreibe, stelle anhand der Informationen, die dir vorliegen, die bestätigten Entscheidungen, die offenen Fragen und den nächsten Schritt zusammen.",
        "why": "Für eine häufige Bitte können Sie selbst ein Kürzel wählen. Es ist kein eingebauter Befehl. Der Assistent versteht das Kürzel nur, wenn ihm auch Ihre Definition vorliegt."
      },
      {
        "id": "BIT-08",
        "title": "Erklär mir, warum",
        "instruction": "Wenn du mir einen Arbeitsschritt vorschlägst, erkläre mir auch, warum er nötig ist und wie ich prüfen kann, ob er gelungen ist.",
        "why": "Sie erfahren, wozu jeder einzelne Schritt dient, und lernen mehr als nur die Reihenfolge der Klicks."
      },
      {
        "id": "BIT-09",
        "title": "Stimm mir nicht immer zu",
        "instruction": "Hat mein Vorschlag eine Schwachstelle, dann erkläre sie mir. Unterscheide begründete Einwände von persönlichen Vorlieben. Versuch nicht, mir recht zu geben.",
        "why": "Der Assistent setzt sich kritischer mit Ihrem Vorschlag auseinander. Ein Einwand allein beweist aber noch nichts. Entscheidend ist die Quelle.",
        "link": {
          "href": "#relecture",
          "text": "Zur dritten Entdeckung"
        }
      }
    ],
    "project": {
      "title": "Meine Wohnung",
      "intro": "Sie wissen noch nicht, welche Anweisungen Sie Ihrem Assistenten geben sollen? Sie müssen nicht alles im Voraus planen. Sehen Sie, wie sich ein Projekt rund um die eigene Wohnung von Gespräch zu Gespräch entwickeln kann.",
      "origin": "Die Anregung stammt aus einem realen Projekt. Die drei Etappen zeigen eine mögliche Entwicklung.",
      "added": "Neu",
      "stages": [
        {
          "id": "LOG-01",
          "label": "Am Anfang",
          "situation": "Sie wünschen sich Hilfe beim Schreiben an Ihren Vermieter und bei kleineren Problemen in Ihrer Wohnung. Anfangs fallen Ihnen nur wenige nützliche Regeln ein.",
          "key": "Ein paar Anweisungen reichen für den Anfang.",
          "rest": ""
        },
        {
          "id": "LOG-02",
          "label": "Nach einigen Gesprächen",
          "situation": "Mit der Zeit fällt Ihnen auf, dass der Assistent manchmal die Sprache Ihrer Nachrichten wechselt, eine Vermutung über eine Störung als Gewissheit darstellt oder auf einen kurzen Entwurf antwortet, statt ihn zu korrigieren. Sie legen fest, was künftig gelten soll.",
          "key": "Aus Ihren Korrekturen können dauerhafte Regeln werden.",
          "rest": "Behalten Sie, was Sie wieder brauchen werden. Lassen Sie Einzelheiten weg, die nur ein einziges Mal wichtig waren.",
          "link": {
            "href": "#regles-astuce",
            "text": "Zu den Tipps der ersten Entdeckung"
          }
        },
        {
          "id": "LOG-03",
          "label": "Später",
          "situation": "Sie bereiten häufig Nachrichten für WhatsApp vor. Nach mehreren Gesprächen möchten Sie außerdem den Überblick über bestätigte Termine und den Stand der Reparaturen behalten.",
          "key": "Ihr Projekt wächst mit Ihnen.",
          "rest": "Am Anfang stehen wenige Regeln. Nach und nach kommen passendere Anweisungen und die Unterlagen hinzu, die Sie zum Weiterarbeiten brauchen. Sie entscheiden, was sich aufzubewahren lohnt.",
          "brief": true
        }
      ],
      "rules": [
        {
          "id": "R1",
          "stage": "LOG-01",
          "text": "Hilf mir bei technischen Fragen zu meiner Wohnung und beim Austausch mit meinem Vermieter."
        },
        {
          "id": "R2",
          "stage": "LOG-01",
          "text": "Fass dich kurz und behalte meinen Schreibstil bei."
        },
        {
          "id": "R3",
          "stage": "LOG-01",
          "text": "Ändere niemals die Fakten."
        },
        {
          "id": "R4",
          "stage": "LOG-02",
          "text": "Schreib meine Nachrichten in der Sprache, die ich üblicherweise verwende."
        },
        {
          "id": "R5",
          "stage": "LOG-02",
          "text": "Unterscheide mögliche Ursachen, wahrscheinliche Ursachen und bestätigte Mängel."
        },
        {
          "id": "R6",
          "stage": "LOG-02",
          "text": "Wenn ich dir eine kurze Nachricht ohne weitere Angaben schicke, schlage mir eine sprachlich korrigierte Fassung vor."
        },
        {
          "id": "R7",
          "stage": "LOG-03",
          "text": "Gib für WhatsApp die ganze Nachricht als reinen Text in einem Codeblock aus, mit Formatierungszeichen und Zeilenumbrüchen."
        },
        {
          "id": "R8",
          "stage": "LOG-03",
          "text": "Berücksichtige frühere Reparaturen und bestätigte Entscheidungen, die in der Projektübersicht und den bereitgestellten Unterlagen stehen."
        }
      ],
      "distinction": "Der Termin am Dienstag steht in der Projektübersicht und nicht in den Anweisungen. Er ist eine aktuelle Tatsache und keine Regel.",
      "more": "Ein ausführlicheres Beispiel für Projektanweisungen ansehen",
      "complete": "# Meine Wohnung\n\n## Themen und Aufgaben\n- Hilf mir bei technischen und organisatorischen Fragen zu meiner Wohnung, zur Instandhaltung, zu Reparaturen und zum Austausch mit meinem Vermieter.\n- Berücksichtige den aktuellen Stand des Projekts sowie die einschlägigen Unterlagen, Fotos und Informationen, die dir vorliegen.\n\n## Technische Fragen\n- Unterscheide bestätigte Mängel, wahrscheinliche Ursachen und mögliche Ursachen.\n- Stell eine Vermutung nicht als gesicherte Diagnose dar. Erfinde keine fehlenden Angaben.\n- Sag mir, was ich selbst mit einfachen Mitteln prüfen kann und für welche Arbeiten ich eine Fachkraft brauche.\n- Bleibt eine Frage offen, erkläre, welche Information oder welches Dokument uns weiterhelfen würde.\n\n## Nachrichten an den Vermieter\n- Schreib meine Nachrichten an den Vermieter in der Regel auf Luxemburgisch, sofern ich nichts anderes angebe.\n- Behalte meinen natürlichen, freundlichen und direkten Stil bei. Mach aus meinen Nachrichten keine förmlichen Briefe.\n- Korrigiere sprachliche Fehler und formuliere klarer, aber ändere niemals die Fakten. Das gilt auch für Daten, Verweise und technische Einzelheiten.\n- Schicke ich dir nur einen kurzen Entwurf ohne weitere Angaben, gehe in der Regel davon aus, dass ich eine sprachliche Korrektur wünsche.\n\n## Direkt verwendbares Ergebnis\n- Gib für WhatsApp die vollständige Nachricht als reinen Text in einem Codeblock aus. Verwende die passenden Formatierungszeichen und behalte die Zeilenumbrüche bei.\n- Trenne etwaige Erklärungen von der fertigen Nachricht, die ich verschicken möchte.",
      "notes": withBrief => [
        withBrief ? "Diese Anweisungen und die Projektübersicht gehören zu den Informationen, die der Assistent erhält. Die beim Training erlernten Werte ändern sich dadurch nicht. Der Assistent wird nicht neu trainiert."
                  : "Diese Anweisungen gehören zu den Informationen, die der Assistent erhält. Die beim Training erlernten Werte ändern sich dadurch nicht. Der Assistent wird nicht neu trainiert.",
        "Dieses anonymisierte Beispiel ist einem realen Projekt nachempfunden. Es zeigt, was aus einem Projekt werden kann. Sie brauchen diese Vorlage weder zu übernehmen noch mit so vielen Anweisungen anzufangen."
      ]
    },
    "galleryIntro": "Hier finden Sie Beispiele für Regeln, die Sie einem Assistenten geben können, wenn Sie regelmäßig mit ihm an einem Thema arbeiten. Wählen Sie eine Tätigkeit, die Sie interessiert. Welche Anweisungen wären für Sie hilfreich?",
    "shows": "Was das Beispiel zeigt",
    "caution": "Wichtig",
    "adapt": "Zum Anpassen",
    "activities": [
      {
        "id": "P02",
        "title": "Meine Reisen",
        "instruction": "Bevorzuge öffentliche Verkehrsmittel und kulturelle Entdeckungen. Plane die Tage nicht zu voll. Berücksichtige die Zeit, die ich tatsächlich für die Wege brauche. Unterscheide geprüfte Fahrzeiten und Preise von Schätzungen.",
        "why": "Sie brauchen Ihre Vorlieben und Auswahlkriterien nicht bei jeder Reise zu wiederholen. Sie halten sie im Projekt fest und passen sie bei Bedarf an. Ersetzen Sie die Angaben im Beispiel durch Ihre eigenen.",
        "extra": {
          "kind": "caution",
          "text": "Prüfen Sie Fahrpläne, Preise und Öffnungszeiten für jede Reise erneut."
        }
      },
      {
        "id": "P05",
        "title": "Meine Behördenpost",
        "instruction": "Erkläre zuerst, was der Absender von mir erwartet. Nenne die Fristen und die nötigen Schritte. Zitiere die Stellen im Schreiben, auf die du deine Auslegung stützt. Weise auf fehlende Angaben hin.",
        "why": "Damit geben Sie dem Assistenten vor, worauf er bei jedem Schreiben achten soll. Das geht über eine einfache Zusammenfassung hinaus.",
        "extra": {
          "kind": "caution",
          "text": "Prüfen Sie Fristen und Verpflichtungen immer im Schreiben selbst."
        }
      },
      {
        "id": "P08",
        "title": "Mein Computer",
        "instruction": "Erkläre mir immer nur einen Schritt. Warte auf meine Bestätigung, dass es geklappt hat, bevor du weitermachst. Erkläre mir alles auf Deutsch, aber lass die Menünamen so stehen, wie sie in meiner englischsprachigen Software erscheinen.",
        "why": "Sie bestimmen das Tempo. Die Menünamen stimmen mit dem überein, was Sie auf dem Bildschirm sehen.",
        "extra": {
          "kind": "adapt",
          "text": "Wählen Sie Ihre Erklärungssprache und die Sprache Ihrer Software."
        }
      },
      {
        "id": "P07",
        "title": "Meine Fremdsprachen",
        "instruction": "Wenn ich mich auf Französisch ausdrücke, geh zuerst auf den Inhalt meiner Nachricht ein. Korrigiere anschließend meine wichtigsten Fehler und erkläre sie. Erkenne anhand der Gespräche, die dir vorliegen, womit ich immer wieder Schwierigkeiten habe, und schlage passende Übungen vor.",
        "why": "Sie legen fest, wie Sie lernen möchten. Zuerst kommt das Gespräch, danach die Korrektur.",
        "extra": {
          "kind": "adapt",
          "text": "Wählen Sie die Sprache und die Häufigkeit der Korrekturen passend zu Ihren Lernzielen."
        }
      },
      {
        "id": "P12",
        "title": "Mein Familienarchiv",
        "instruction": "Wenn ich dir einen alten handgeschriebenen Brief schicke, schreibe ihn ab und behalte die damalige Rechtschreibung bei. Kennzeichne unleserliche Wörter. Wenn ich eine Fassung in heutiger Rechtschreibung wünsche, gib sie getrennt von der originalgetreuen Abschrift aus.",
        "why": "Die originalgetreue Abschrift und die modernisierte Fassung bleiben getrennt. Unsichere Stellen bleiben erkennbar."
      },
      {
        "id": "P13",
        "title": "Kostenvoranschläge vergleichen",
        "instruction": "Vergleiche bei allen Kostenvoranschlägen dieselben Punkte. Nenne die enthaltenen Leistungen, den Gesamtpreis einschließlich Mehrwertsteuer, die Garantien und die Fristen. Unterscheide eine nicht enthaltene Leistung von einer Leistung, für die kein Preis angegeben ist.",
        "why": "Für jeden Kostenvoranschlag gelten dieselben Kriterien. Wo eine Angabe fehlt, bleibt das ausdrücklich vermerkt."
      },
      {
        "id": "P15",
        "title": "Meine wissenschaftliche Arbeit",
        "instruction": "Unterscheide bei jeder Veröffentlichung, die du untersuchst, zwischen Methoden, Messergebnissen, deren Interpretation und den Grenzen der Studie. Erfinde keine Quellenangaben. Stell eine Hypothese nicht als erwiesenes Ergebnis dar.",
        "why": "Sie legen einmal fest, wie genau der Assistent unterscheiden soll, was gemessen wurde, was Interpretation ist und was eine Hypothese bleibt. Diese Anforderungen können Sie weiter präzisieren.",
        "extra": {
          "kind": "caution",
          "text": "Die Originalveröffentlichungen bleiben unverzichtbar."
        }
      },
      {
        "id": "P06",
        "title": "Mein Verein",
        "instruction": "Trenne in den Protokollen gefasste Beschlüsse, Vorschläge und offene Fragen. Nenne für jede beschlossene Aufgabe die zuständige Person und die Frist, soweit bekannt.",
        "why": "Ihre Bitte kann kurz sein, weil die nötigen Regeln und Informationen bereits an anderer Stelle stehen. Was in den Unterlagen und den vereinbarten Anweisungen steht, brauchen Sie nicht zu wiederholen.",
        "extra": {
          "kind": "caution",
          "text": "Dem Assistenten stehen nur die Unterlagen zur Verfügung, die er tatsächlich erhält."
        },
        "combination": {
            "instructions": "Die Projektanweisungen",
          "intro": "Hier gehört mehr dazu als eine einzelne Anweisung. Schauen Sie sich an, was dem Assistenten alles vorliegt.",
          "already": "Schon im Projekt",
          "documents": [
            {
              "label": "Ein von Ihnen genehmigtes Musterprotokoll.",
              "detail": "Es zeigt, wie das neue Protokoll aussehen soll."
            },
            {
              "label": "Die Projektübersicht.",
              "link": "Projektübersicht",
              "detail": "Sie enthält die gefassten Beschlüsse und die laufenden Aufgaben mit den zugehörigen Quellen."
            }
          ],
          "today": "Heute hinzugefügt",
          "notes": "Ihre Notizen von der letzten Sitzung.",
          "request": "Ihre Anfrage: „Erstelle aus diesen Notizen das Protokoll unserer letzten Sitzung.“"
        }
      }
    ],
    "returnTo": "Wie sich das Projekt „Meine Wohnung“ entwickelt, sehen Sie weiter oben unter",
    "question": "Diese Beispiele sind Anregungen. Sie brauchen sie nicht wörtlich zu übernehmen. Denken Sie an eine Ihrer eigenen Aufgaben. Welche Regeln, welche Unterlagen oder welche Form des Ergebnisses würden Ihnen dabei helfen?"
  }
};
