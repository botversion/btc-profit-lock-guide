import type { Locale } from "./locales";

const translations: Record<string, readonly [string, string]> = {
  "Back": ["Retour", "Zurück"],
  "Back to plan comparison": ["Retour à la comparaison des formules", "Zurück zum Paketvergleich"],
  "Total": ["Total", "Gesamt"],
  "Order summary": ["Récapitulatif de commande", "Bestellübersicht"],
  "Package total": ["Total de la formule", "Paketgesamtpreis"],
  "Payment": ["Paiement", "Zahlung"],
  "Package": ["Formule", "Paket"],
  "Review your order request": ["Vérifiez votre demande de commande", "Bestellanfrage prüfen"],
  "Billing country": ["Pays de facturation", "Rechnungsland"],
  "Every package includes the same bot and features.": ["Toutes les formules incluent le même bot et les mêmes fonctionnalités.", "Jedes Paket enthält denselben Bot und dieselben Funktionen."],
  "Choose your access package": ["Choisissez votre formule d’accès", "Zugangspaket wählen"],
  "Checkout progress": ["Étapes du paiement", "Bestellfortschritt"],
  "Checkout preview — no payment will be taken": ["Aperçu du paiement — aucun paiement ne sera effectué", "Kassen-Vorschau — es wird keine Zahlung ausgeführt"],
  "Mobile payments": ["Paiements mobiles", "Mobile Zahlungen"],
  "Bank transfer": ["Virement bancaire", "Banküberweisung"],
  "Card": ["Carte", "Karte"],
  "Cryptocurrency": ["Cryptomonnaie", "Kryptowährung"],
  "Review order": ["Vérifier la commande", "Bestellung prüfen"],
  "Review": ["Vérification", "Prüfen"],
  "Package & payment": ["Formule et paiement", "Paket & Zahlung"],
  "Crypto payments will open when the payment gateway is connected. No wallet details or personal information are needed now.": ["Les paiements en cryptomonnaie seront disponibles après la connexion du service de paiement. Aucune information de portefeuille ni donnée personnelle n’est nécessaire pour le moment.", "Kryptozahlungen werden nach Anbindung des Zahlungsdienstes verfügbar. Wallet- oder persönliche Daten sind jetzt nicht erforderlich."],
  "Payment method": ["Moyen de paiement", "Zahlungsmethode"],
  "We accept Bitcoin (BTC), USDT and USDC.": ["Nous acceptons Bitcoin (BTC), USDT et USDC.", "Wir akzeptieren Bitcoin (BTC), USDT und USDC."],
  "Not available in your region": ["Non disponible dans votre région", "In Ihrer Region nicht verfügbar"],
  "Choose your cryptocurrency": ["Choisissez votre cryptomonnaie", "Kryptowährung wählen"],
  "Bitcoin (BTC)": ["Bitcoin (BTC)", "Bitcoin (BTC)"],
  "After payment is confirmed, we will ask for your name and email for order updates.": ["Après confirmation du paiement, nous vous demanderons votre nom et votre e-mail pour le suivi de commande.", "Nach bestätigter Zahlung fragen wir nach Ihrem Namen und Ihrer E-Mail für Bestellupdates."],
  "Payment gateway coming soon": ["Service de paiement bientôt disponible", "Zahlungsdienst bald verfügbar"],
  "No payment address or exchange rate is available yet. Do not send funds. You can request payment instructions from support.": ["Aucune adresse de paiement ni taux de change n’est disponible. N’envoyez pas de fonds. Vous pouvez demander des instructions de paiement à l’assistance.", "Es sind noch keine Zahlungsadresse oder Wechselkurse verfügbar. Senden Sie kein Geld. Sie können Zahlungsanweisungen beim Support anfordern."],
  "Pay with crypto — coming soon": ["Payer en crypto — bientôt disponible", "Mit Krypto zahlen — bald verfügbar"],
  "Request payment instructions": ["Demander des instructions de paiement", "Zahlungsanweisungen anfordern"],
  "This opens your email app. It does not make a payment or confirm an order.": ["Votre application e-mail s’ouvre. Aucun paiement n’est effectué et aucune commande n’est confirmée.", "Dies öffnet Ihre E-Mail-App. Es wird weder eine Zahlung ausgeführt noch eine Bestellung bestätigt."],
  "Choose your package and cryptocurrency, then review your order. Personal details come after confirmed payment. Preview only.": ["Choisissez votre formule et votre cryptomonnaie, puis vérifiez votre commande. Vos coordonnées seront demandées après confirmation du paiement. Aperçu uniquement.", "Wählen Sie Ihr Paket und Ihre Kryptowährung und prüfen Sie Ihre Bestellung. Persönliche Daten werden erst nach bestätigter Zahlung abgefragt. Nur Vorschau."],

  "Pricing": ["Tarifs", "Preise"],
  "BTCBot packages": ["Formules BTCBot", "BTCBot-Pakete"],
  "Monthly": ["Mensuel", "Monatlich"],
  "Lifetime": ["À vie", "Lebenslang"],
  "Lifetime access": ["Accès à vie", "Lebenslanger Zugang"],
  "Buy access": ["Acheter l'accès", "Zugang kaufen"],
  "View pricing": ["Voir les tarifs", "Preise ansehen"],
  "Delivery": ["Livraison", "Lieferung"],
  "Activation key": ["Clé d'activation", "Aktivierungsschlüssel"],
  "6 Months": ["6 mois", "6 Monate"],
  "Yearly": ["Annuel", "Jährlich"],
  "1 month": ["1 mois", "1 Monat"],
  "6 months": ["6 mois", "6 Monate"],
  "12 months": ["12 mois", "12 Monate"],
  "Package total · USD": ["Prix total de la formule · USD", "Paketgesamtpreis · USD"],
  "Best value": ["Meilleur rapport qualité-prix", "Bestes Preis-Leistungs-Verhältnis"],
  "Contact to purchase": ["Contacter pour acheter", "Zum Kauf kontaktieren"],
  "All plans": ["Toutes les formules", "Alle Pakete"],
  "Monthly, six-month and yearly bot packages.": ["Formules du bot mensuelle, semestrielle et annuelle.", "Monats-, Halbjahres- und Jahrespakete für den Bot."],
  "Test on a demo account first": ["Testez d'abord sur un compte démo", "Zuerst auf einem Demokonto testen"],
  "Features": [
    "Fonctionnalités",
    "Funktionen"
  ],
  "Download": [
    "Télécharger",
    "Download"
  ],
  "Install": [
    "Installation",
    "Installation"
  ],
  "Ranking": [
    "Classement",
    "Rangliste"
  ],
  "FAQ": [
    "FAQ",
    "FAQ"
  ],
  "Documentation": [
    "Documentation",
    "Dokumentation"
  ],
  "Home": [
    "Accueil",
    "Startseite"
  ],
  "Menu": [
    "Menu",
    "Menü"
  ],
  "Open menu": [
    "Ouvrir le menu",
    "Menü öffnen"
  ],
  "Weekly Challenge": [
    "Défi hebdomadaire",
    "Wochenchallenge"
  ],
  "Platform": [
    "Plateforme",
    "Plattform"
  ],
  "Symbol": [
    "Symbole",
    "Symbol"
  ],
  "Signal score": [
    "Score du signal",
    "Signalbewertung"
  ],
  "Stop-loss": [
    "Stop-loss",
    "Stop-Loss"
  ],
  "Every trade": [
    "Chaque transaction",
    "Jeder Trade"
  ],
  "MT5 Expert Advisor for BTCUSD": [
    "Expert Advisor MT5 pour BTCUSD",
    "MT5 Expert Advisor für BTCUSD"
  ],
  "Scan Bitcoin.": [
    "Analysez le Bitcoin.",
    "Bitcoin analysieren."
  ],
  "Trade with a stop": [
    "Tradez avec un stop",
    "Mit Stop handeln"
  ],
  "on every move.": [
    "à chaque mouvement.",
    "bei jeder Bewegung."
  ],
  "The bot rates every setup from": [
    "Le bot note chaque configuration de",
    "Der Bot bewertet jedes Setup von"
  ],
  "to": [
    "à",
    "bis"
  ],
  ", trades only the strong ones, locks in profit and stops when your loss limit is hit. Then it ranks you on the weekly leaderboard.": [
    ", ne trade que les signaux forts, protège les gains et s'arrête lorsque votre limite de perte est atteinte. Il vous place ensuite dans le classement hebdomadaire.",
    ", handelt nur starke Signale, sichert Gewinne und stoppt bei Erreichen Ihrer Verlustgrenze. Danach erscheinen Sie in der Wochenrangliste."
  ],
  "Install guide": [
    "Guide d'installation",
    "Installationsanleitung"
  ],
  "Scan": [
    "Analyser",
    "Analyse"
  ],
  "Score": [
    "Noter",
    "Bewertung"
  ],
  "Enter": [
    "Entrer",
    "Einstieg"
  ],
  "Lock": [
    "Protéger",
    "Absichern"
  ],
  "Log & rank": [
    "Journal et classement",
    "Protokoll und Rang"
  ],
  "Reads BTCUSD price action on every new bar.": [
    "Analyse le cours BTCUSD à chaque nouvelle bougie.",
    "Analysiert den BTCUSD-Kurs bei jeder neuen Kerze."
  ],
  "Rates the setup 3–8. Below 4, it waits.": [
    "Note la configuration de 3 à 8. En dessous de 4, il attend.",
    "Bewertet das Setup mit 3–8. Unter 4 wartet der Bot."
  ],
  "Opens the trade with a stop-loss already attached.": [
    "Ouvre la transaction avec un stop-loss déjà défini.",
    "Eröffnet den Trade mit bereits gesetztem Stop-Loss."
  ],
  "Trails the stop behind price once the trade runs.": [
    "Déplace le stop derrière le cours quand la transaction progresse.",
    "Zieht den Stop dem Kurs nach, sobald der Trade läuft."
  ],
  "Records the result and feeds your weekly ranking.": [
    "Enregistre le résultat et alimente votre classement hebdomadaire.",
    "Erfasst das Ergebnis für Ihre Wochenrangliste."
  ],
  "How a trade happens": [
    "Le déroulement d'une transaction",
    "So entsteht ein Trade"
  ],
  "The same five steps, every time. No trade skips the stop.": [
    "Les mêmes cinq étapes à chaque fois. Aucune transaction sans stop.",
    "Immer dieselben fünf Schritte. Kein Trade ohne Stop."
  ],
  "Explore": [
    "Explorer",
    "Entdecken"
  ],
  "Stops, scoring, profit locking, loss limits, dashboard and trade log.": [
    "Stops, scores, protection des gains, limites de perte, tableau de bord et journal.",
    "Stops, Bewertung, Gewinnsicherung, Verlustgrenzen, Dashboard und Handelsprotokoll."
  ],
  "Get the .mq5 file and check what you need to run it.": [
    "Obtenez le fichier .mq5 et vérifiez les prérequis.",
    "Die .mq5-Datei herunterladen und Voraussetzungen prüfen."
  ],
  "Seven steps from MetaTrader 5 to your first scan.": [
    "Sept étapes de MetaTrader 5 à votre première analyse.",
    "In sieben Schritten von MetaTrader 5 zur ersten Analyse."
  ],
  "Press Rank, climb the weekly leaderboard, look up any trader.": [
    "Appuyez sur Rank, progressez dans le classement et recherchez un trader.",
    "Rank drücken, in der Wochenrangliste aufsteigen und Trader suchen."
  ],
  "Common questions and the risk notice.": [
    "Questions fréquentes et avertissement sur les risques.",
    "Häufige Fragen und Risikohinweis."
  ],
  "Read the bot documentation.": [
    "Consultez la documentation du bot.",
    "Die Bot-Dokumentation lesen."
  ],
  "Built around risk control first.": [
    "La gestion du risque avant tout.",
    "Risikokontrolle steht an erster Stelle."
  ],
  "Six things the bot does on every chart it runs on — starting with the stop-loss.": [
    "Six fonctions sur chaque graphique — à commencer par le stop-loss.",
    "Sechs Funktionen auf jedem Chart – angefangen beim Stop-Loss."
  ],
  "Stops on every trade": [
    "Un stop sur chaque transaction",
    "Stops bei jedem Trade"
  ],
  "No position opens without a stop-loss attached. Ever.": [
    "Aucune position n'est ouverte sans stop-loss. Jamais.",
    "Keine Position wird ohne Stop-Loss eröffnet. Niemals."
  ],
  "SL set on entry": [
    "SL défini à l'entrée",
    "SL beim Einstieg gesetzt"
  ],
  "Signal scoring": [
    "Notation des signaux",
    "Signalbewertung"
  ],
  "Each setup is rated from 3 to 8; only strong signals are traded.": [
    "Chaque configuration est notée de 3 à 8 ; seuls les signaux forts sont tradés.",
    "Jedes Setup wird von 3 bis 8 bewertet; nur starke Signale werden gehandelt."
  ],
  "Trades at 4+": [
    "Trade à partir de 4",
    "Handelt ab 4"
  ],
  "Profit locking": [
    "Protection des gains",
    "Gewinnsicherung"
  ],
  "Stops trail behind price to protect gains once a trade runs.": [
    "Les stops suivent le cours pour protéger les gains lorsque la transaction progresse.",
    "Stops folgen dem Kurs und schützen Gewinne, sobald ein Trade läuft."
  ],
  "Trailing stop": [
    "Stop suiveur",
    "Trailing-Stop"
  ],
  "Loss limits": [
    "Limites de perte",
    "Verlustgrenzen"
  ],
  "Daily and weekly loss caps pause trading before damage grows.": [
    "Les plafonds de perte quotidiens et hebdomadaires suspendent le trading avant que les pertes n'augmentent.",
    "Tägliche und wöchentliche Verlustgrenzen pausieren den Handel, bevor Verluste wachsen."
  ],
  "Daily + weekly caps": [
    "Plafonds journaliers et hebdomadaires",
    "Tages- und Wochenlimits"
  ],
  "Live dashboard": [
    "Tableau de bord en direct",
    "Live-Dashboard"
  ],
  "See the scan, score, open risk and P/L right on your chart.": [
    "Consultez l'analyse, le score, le risque ouvert et le P/L sur votre graphique.",
    "Analyse, Bewertung, offenes Risiko und G/V direkt im Chart sehen."
  ],
  "On-chart panel": [
    "Panneau sur le graphique",
    "Chart-Panel"
  ],
  "Trade log": [
    "Journal des transactions",
    "Handelsprotokoll"
  ],
  "Every entry, exit and reason is recorded for easy review.": [
    "Chaque entrée, sortie et motif sont enregistrés pour faciliter l'analyse.",
    "Jeder Ein- und Ausstieg samt Grund wird zur Prüfung erfasst."
  ],
  "Entry · exit · reason": [
    "Entrée · sortie · motif",
    "Einstieg · Ausstieg · Grund"
  ],
  "Rated": [
    "Noté de",
    "Bewertet von"
  ],
  ". Traded at": [
    ". Tradé à partir de",
    ". Gehandelt ab"
  ],
  "The indicator rates every setup it finds. Weak setups stay on the radar but are never traded — only scores of": [
    "L'indicateur note chaque configuration. Les signaux faibles restent sur le radar sans être tradés — seuls les scores de",
    "Der Indikator bewertet jedes Setup. Schwache Setups bleiben auf dem Radar, werden aber nicht gehandelt – nur Bewertungen von"
  ],
  "or higher can open a position.": [
    "ou plus peuvent ouvrir une position.",
    "oder höher können eine Position eröffnen."
  ],
  "Trade": [
    "Trader",
    "Handeln"
  ],
  "Watch": [
    "Observer",
    "Beobachten"
  ],
  "Download the bot": [
    "Télécharger le bot",
    "Bot herunterladen"
  ],
  "Get the Expert Advisor.": [
    "Obtenez l'Expert Advisor.",
    "Den Expert Advisor herunterladen."
  ],
  "One source file. Drop it into MetaTrader 5, compile, and attach it to a BTCUSD chart.": [
    "Un fichier source. Ajoutez-le à MetaTrader 5, compilez-le et attachez-le à un graphique BTCUSD.",
    "Eine Quelldatei. In MetaTrader 5 einfügen, kompilieren und einem BTCUSD-Chart zuweisen."
  ],
  "Account": [
    "Compte",
    "Konto"
  ],
  "Algo Trading": [
    "Trading algorithmique",
    "Algo-Trading"
  ],
  "Uptime": [
    "Disponibilité",
    "Laufzeit"
  ],
  "MetaTrader 5 (desktop, Windows or macOS)": [
    "MetaTrader 5 (ordinateur, Windows ou macOS)",
    "MetaTrader 5 (Desktop, Windows oder macOS)"
  ],
  "BTCUSD (or your broker's Bitcoin symbol)": [
    "BTCUSD (ou le symbole Bitcoin de votre courtier)",
    "BTCUSD (oder das Bitcoin-Symbol Ihres Brokers)"
  ],
  "Demo or live, hedging or netting": [
    "Démo ou réel, hedging ou netting",
    "Demo oder live, Hedging oder Netting"
  ],
  "Enabled in MT5 toolbar": [
    "Activé dans la barre d'outils MT5",
    "In der MT5-Symbolleiste aktiviert"
  ],
  "Ranking address allowed (for the Rank button)": [
    "Adresse de classement autorisée (pour le bouton Rank)",
    "Ranglistenadresse zugelassen (für die Rank-Taste)"
  ],
  "PC or VPS running while the bot trades": [
    "PC ou VPS en marche pendant le trading",
    "PC oder VPS läuft während des Handels"
  ],
  "MQL5 source · Expert Advisor": [
    "Source MQL5 · Expert Advisor",
    "MQL5-Quellcode · Expert Advisor"
  ],
  "Download .mq5": [
    "Télécharger .mq5",
    ".mq5 herunterladen"
  ],
  "Free download · test on a demo account first": [
    "Téléchargement gratuit · testez d'abord en démo",
    "Kostenloser Download · zuerst auf einem Demokonto testen"
  ],
  "Requirements": [
    "Prérequis",
    "Voraussetzungen"
  ],
  "Installation guide": [
    "Guide d'installation",
    "Installationsanleitung"
  ],
  "Up and running in seven steps.": [
    "Opérationnel en sept étapes.",
    "In sieben Schritten einsatzbereit."
  ],
  "From a fresh MetaTrader 5 install to your first scan. Takes about ten minutes.": [
    "De l'installation de MetaTrader 5 à votre première analyse. Environ dix minutes.",
    "Von der MT5-Installation zur ersten Analyse. Dauert etwa zehn Minuten."
  ],
  "Install MetaTrader 5": [
    "Installer MetaTrader 5",
    "MetaTrader 5 installieren"
  ],
  "Download MT5 from your broker or metatrader5.com and sign in to your trading account.": [
    "Téléchargez MT5 auprès de votre courtier ou sur metatrader5.com, puis connectez-vous à votre compte.",
    "MT5 beim Broker oder auf metatrader5.com herunterladen und beim Handelskonto anmelden."
  ],
  "Open the data folder": [
    "Ouvrir le dossier de données",
    "Datenordner öffnen"
  ],
  "In MT5 choose File → Open Data Folder, then open MQL5 → Experts.": [
    "Dans MT5 : Fichier → Ouvrir le dossier de données, puis MQL5 → Experts.",
    "In MT5: Datei → Dateiordner öffnen, dann MQL5 → Experts öffnen."
  ],
  "Copy the bot file": [
    "Copier le fichier du bot",
    "Bot-Datei kopieren"
  ],
  "Paste the downloaded .mq5 file into the Experts folder.": [
    "Collez le fichier .mq5 téléchargé dans le dossier Experts.",
    "Die heruntergeladene .mq5-Datei in den Experts-Ordner einfügen."
  ],
  "Compile in MetaEditor": [
    "Compiler dans MetaEditor",
    "In MetaEditor kompilieren"
  ],
  "Press F4, open the file and click Compile. Then refresh the Navigator in MT5.": [
    "Appuyez sur F4, ouvrez le fichier et cliquez sur Compiler. Actualisez ensuite le Navigateur dans MT5.",
    "F4 drücken, Datei öffnen und auf Kompilieren klicken. Dann den Navigator in MT5 aktualisieren."
  ],
  "Open a BTCUSD chart": [
    "Ouvrir un graphique BTCUSD",
    "BTCUSD-Chart öffnen"
  ],
  "Open a chart for BTCUSD (your broker's Bitcoin symbol) and drag the bot onto it.": [
    "Ouvrez un graphique BTCUSD (le symbole Bitcoin de votre courtier) et glissez-y le bot.",
    "Einen BTCUSD-Chart öffnen (Bitcoin-Symbol Ihres Brokers) und den Bot darauf ziehen."
  ],
  "Enable Algo Trading": [
    "Activer le trading algorithmique",
    "Algo-Trading aktivieren"
  ],
  "Tick “Allow Algo Trading” in the bot settings and switch on the Algo Trading button in the toolbar.": [
    "Cochez « Autoriser le trading algorithmique » dans les paramètres du bot et activez le bouton dans la barre d'outils.",
    "In den Bot-Einstellungen „Algo-Trading erlauben“ auswählen und die Taste in der Symbolleiste aktivieren."
  ],
  "Allow the ranking address": [
    "Autoriser l'adresse du classement",
    "Ranglistenadresse zulassen"
  ],
  "Tools → Options → Expert Advisors → tick “Allow WebRequest for listed URL” and add this address:": [
    "Outils → Options → Expert Advisors → cochez « Autoriser WebRequest pour les URL listées » et ajoutez cette adresse :",
    "Extras → Optionen → Expert Advisors → „WebRequest für aufgelistete URL erlauben“ aktivieren und diese Adresse hinzufügen:"
  ],
  "Copy": [
    "Copier",
    "Kopieren"
  ],
  "Copied": [
    "Copié",
    "Kopiert"
  ],
  "Before you start": [
    "Avant de commencer",
    "Bevor Sie beginnen"
  ],
  "MetaTrader 5 desktop": [
    "MetaTrader 5 sur ordinateur",
    "MetaTrader 5 Desktop"
  ],
  "The bot file —": [
    "Le fichier du bot —",
    "Die Bot-Datei –"
  ],
  "download it": [
    "téléchargez-le",
    "herunterladen"
  ],
  "A trading account (demo recommended)": [
    "Un compte de trading (démo recommandé)",
    "Ein Handelskonto (Demo empfohlen)"
  ],
  "Weekly ranking": [
    "Classement hebdomadaire",
    "Wochenrangliste"
  ],
  "Compete every week.": [
    "Relevez le défi chaque semaine.",
    "Jede Woche mitmachen."
  ],
  "Press Rank on your chart to post your stats. The leaderboard resets every week.": [
    "Appuyez sur Rank pour publier vos statistiques. Le classement est réinitialisé chaque semaine.",
    "Rank im Chart drücken, um Ihre Statistiken zu veröffentlichen. Die Rangliste wird jede Woche zurückgesetzt."
  ],
  "Trader": [
    "Trader",
    "Trader"
  ],
  "Profit": [
    "Gain",
    "Gewinn"
  ],
  "Win rate": [
    "Taux de réussite",
    "Gewinnquote"
  ],
  "Trades": [
    "Transactions",
    "Trades"
  ],
  "Max DD": [
    "DD max.",
    "Max. DD"
  ],
  "Press Rank": [
    "Appuyer sur Rank",
    "Rank drücken"
  ],
  "Click the Rank button on the bot's chart dashboard.": [
    "Cliquez sur le bouton Rank du tableau de bord du bot.",
    "Klicken Sie auf die Rank-Taste im Chart-Dashboard."
  ],
  "Stats are sent": [
    "Statistiques envoyées",
    "Statistiken gesendet"
  ],
  "Your username, profit, win rate, trades and drawdown go to the ranking server.": [
    "Votre pseudonyme, vos gains, taux de réussite, transactions et drawdown sont envoyés au serveur de classement.",
    "Benutzername, Gewinn, Gewinnquote, Trades und Drawdown werden an den Ranglistenserver gesendet."
  ],
  "See your place": [
    "Voir votre position",
    "Platzierung ansehen"
  ],
  "The weekly leaderboard updates and anyone can look you up by username.": [
    "Le classement hebdomadaire est mis à jour et chacun peut vous rechercher par pseudonyme.",
    "Die Wochenrangliste wird aktualisiert und jeder kann Sie per Benutzernamen finden."
  ],
  "How the Rank button works": [
    "Fonctionnement du bouton Rank",
    "So funktioniert die Rank-Taste"
  ],
  "This week's leaderboard": [
    "Le classement de la semaine",
    "Die Rangliste dieser Woche"
  ],
  "Sample data · click a column to sort": [
    "Données d'exemple · trier par colonne",
    "Beispieldaten · nach Spalte sortieren"
  ],
  "Leaderboard, sortable by column": [
    "Classement, triable par colonne",
    "Nach Spalten sortierbare Rangliste"
  ],
  "Look up a trader": [
    "Rechercher un trader",
    "Trader suchen"
  ],
  "Opens the trader's ranking page in a new tab.": [
    "Ouvre le classement du trader dans un nouvel onglet.",
    "Öffnet die Ranglistenseite des Traders in einem neuen Tab."
  ],
  "Username": [
    "Pseudonyme",
    "Benutzername"
  ],
  "username": [
    "pseudonyme",
    "benutzername"
  ],
  "Open ranking": [
    "Ouvrir le classement",
    "Rangliste öffnen"
  ],
  "FAQ & risk notice": [
    "FAQ et risques",
    "FAQ und Risikohinweis"
  ],
  "Questions, answered.": [
    "Les réponses à vos questions.",
    "Antworten auf Ihre Fragen."
  ],
  "If yours isn't here, email support from the link at the bottom of the page.": [
    "Si votre question n'y figure pas, contactez l'assistance via le lien en bas de page.",
    "Bei weiteren Fragen kontaktieren Sie den Support über den Link am Seitenende."
  ],
  "Which broker do I need?": [
    "Quel courtier choisir ?",
    "Welchen Broker brauche ich?"
  ],
  "Any broker that offers MetaTrader 5 and a Bitcoin (BTCUSD) symbol. Symbol names can vary slightly between brokers.": [
    "Tout courtier proposant MetaTrader 5 et un symbole Bitcoin (BTCUSD). Le nom du symbole peut varier.",
    "Jeder Broker mit MetaTrader 5 und einem Bitcoin-Symbol (BTCUSD). Symbolnamen können leicht variieren."
  ],
  "Can I test it on a demo account first?": [
    "Puis-je d'abord le tester en démo ?",
    "Kann ich ihn zuerst auf einem Demokonto testen?"
  ],
  "Yes — and we recommend it. Run the bot on a demo account until you're comfortable with how it behaves.": [
    "Oui, c'est recommandé. Utilisez le bot en démo jusqu'à bien comprendre son fonctionnement.",
    "Ja, das empfehlen wir. Nutzen Sie den Bot auf einem Demokonto, bis Sie mit seinem Verhalten vertraut sind."
  ],
  "Does every trade really have a stop-loss?": [
    "Chaque transaction a-t-elle un stop-loss ?",
    "Hat wirklich jeder Trade einen Stop-Loss?"
  ],
  "Yes. The bot attaches a stop-loss when it opens a position, and profit locking moves it as the trade moves in your favour.": [
    "Oui. Le bot définit un stop-loss à l'ouverture et le déplace pour protéger les gains quand le cours vous est favorable.",
    "Ja. Der Bot setzt beim Einstieg einen Stop-Loss und zieht ihn zur Gewinnsicherung nach, wenn der Kurs sich günstig entwickelt."
  ],
  "What happens when a loss limit is hit?": [
    "Que se passe-t-il si une limite de perte est atteinte ?",
    "Was passiert beim Erreichen einer Verlustgrenze?"
  ],
  "The bot stops opening new trades until the next period begins, so a bad day can't snowball.": [
    "Le bot n'ouvre plus de transactions jusqu'à la prochaine période pour éviter d'accumuler les pertes.",
    "Der Bot eröffnet bis zum nächsten Zeitraum keine neuen Trades, damit ein schlechter Tag nicht weiter eskaliert."
  ],
  "Why do I need to allow the ranking address?": [
    "Pourquoi autoriser l'adresse de classement ?",
    "Warum muss ich die Ranglistenadresse zulassen?"
  ],
  "MetaTrader 5 blocks web requests by default. Allowing the ranking address lets the Rank button send your stats to the leaderboard.": [
    "MT5 bloque les requêtes web par défaut. Autoriser cette adresse permet au bouton Rank d'envoyer vos statistiques.",
    "MT5 blockiert Webanfragen standardmäßig. Die zugelassene Adresse ermöglicht der Rank-Taste, Ihre Statistiken zu senden."
  ],
  "Does my PC need to stay on?": [
    "Mon PC doit-il rester allumé ?",
    "Muss mein PC eingeschaltet bleiben?"
  ],
  "Yes. The bot only runs while MetaTrader 5 is open. Many traders use a VPS to keep it running around the clock.": [
    "Oui. Le bot fonctionne uniquement lorsque MT5 est ouvert. De nombreux traders utilisent un VPS pour le faire tourner en continu.",
    "Ja. Der Bot läuft nur bei geöffnetem MT5. Viele Trader nutzen einen VPS für den Betrieb rund um die Uhr."
  ],
  "Risk notice": [
    "Avertissement sur les risques",
    "Risikohinweis"
  ],
  "Trading Bitcoin and other leveraged products carries a high level of risk and may not be suitable for everyone. You can lose some or all of your capital.": [
    "Le trading de Bitcoin et de produits à effet de levier comporte un risque élevé et ne convient pas à tous. Vous pouvez perdre tout ou partie de votre capital.",
    "Der Handel mit Bitcoin und Hebelprodukten birgt hohe Risiken und ist nicht für jeden geeignet. Sie können Ihr Kapital teilweise oder vollständig verlieren."
  ],
  "is a tool, not financial advice. Past results and leaderboard figures do not guarantee future performance. Only trade with money you can afford to lose, and test on a demo account first.": [
    "est un outil, pas un conseil financier. Les résultats passés et les chiffres du classement ne garantissent pas les performances futures. N'investissez que ce que vous pouvez perdre et testez d'abord en démo.",
    "ist ein Werkzeug, keine Finanzberatung. Vergangene Ergebnisse und Ranglistenzahlen garantieren keine künftige Leistung. Handeln Sie nur mit Geld, dessen Verlust Sie verkraften können, und testen Sie zuerst auf einem Demokonto."
  ],
  "A BTCUSD Expert Advisor for MetaTrader 5 with a weekly leaderboard.": [
    "Un Expert Advisor BTCUSD pour MetaTrader 5 avec classement hebdomadaire.",
    "Ein BTCUSD Expert Advisor für MetaTrader 5 mit Wochenrangliste."
  ],
  "Pages": [
    "Pages",
    "Seiten"
  ],
  "Contact": [
    "Contact",
    "Kontakt"
  ],
  "For Support:": [
    "Assistance :",
    "Support:"
  ],
  "Trading involves risk. Not financial advice.": [
    "Le trading comporte des risques. Aucun conseil financier.",
    "Trading birgt Risiken. Keine Finanzberatung."
  ],
  "Admin": [
    "Admin",
    "Admin"
  ],
  "Next": [
    "Suivant",
    "Weiter"
  ],
  "EA ACTIVE": [
    "EA ACTIF",
    "EA AKTIV"
  ],
  "★ RANK": [
    "★ CLASSEMENT",
    "★ RANGLISTE"
  ],
  "Balance": [
    "Solde",
    "Kontostand"
  ],
  "Equity": [
    "Équité",
    "Eigenkapital"
  ],
  "Open P/L": [
    "P/L ouvert",
    "Offener G/V"
  ],
  "Day P/L": [
    "P/L du jour",
    "Tages-G/V"
  ],
  "PROFIT LOCK ON · SCORE ≥": [
    "PROTECTION DES GAINS · SCORE ≥",
    "GEWINNSICHERUNG · SCORE ≥"
  ],
  "SIG": [
    "SIG",
    "SIG"
  ],
  "/8 · Spr": [
    "/8 · Écart",
    "/8 · Spread"
  ],
  "Current Trade": [
    "Transaction actuelle",
    "Aktueller Trade"
  ],
  "P/L": [
    "P/L",
    "G/V"
  ],
  "· SL locked": [
    "· SL protégé",
    "· SL gesichert"
  ],
  "Bid": [
    "Bid",
    "Bid"
  ],
  "Performance": [
    "Performance",
    "Performance"
  ],
  "Total trades": [
    "Total transactions",
    "Trades gesamt"
  ],
  "Total profit": [
    "Gain total",
    "Gesamtgewinn"
  ],
  "Profit factor": [
    "Facteur de profit",
    "Profitfaktor"
  ],
  "Max drawdown": [
    "Drawdown max.",
    "Max. Drawdown"
  ],
  "7-Day Challenge": [
    "Défi de 7 jours",
    "7-Tage-Challenge"
  ],
  "Day": [
    "Jour",
    "Tag"
  ],
  "Net P/L": [
    "P/L net",
    "Netto-G/V"
  ],
  "Entries": [
    "Entrées",
    "Einstiege"
  ],
  "Status": [
    "Statut",
    "Status"
  ],
  "ENDED": [
    "TERMINÉ",
    "BEENDET"
  ],
  "ACTIVE": [
    "ACTIF",
    "AKTIV"
  ],
  "UPCOMING": [
    "À VENIR",
    "GEPLANT"
  ],
  "BUY": [
    "ACHAT",
    "KAUF"
  ],
  "SELL": [
    "VENTE",
    "VERKAUF"
  ],
  "Trade History (latest 5)": [
    "Historique (5 dernières)",
    "Historie (letzte 5)"
  ],
  "Time": [
    "Heure",
    "Zeit"
  ],
  "Type": [
    "Type",
    "Typ"
  ],
  "Price": [
    "Prix",
    "Preis"
  ],
  "Bot documentation": [
    "Documentation du bot",
    "Bot-Dokumentation"
  ],
  "Read the bot manual.": [
    "Consultez le manuel du bot.",
    "Das Bot-Handbuch lesen."
  ],
  "Open original": [
    "Ouvrir l'original",
    "Original öffnen"
  ],
  "Document preview": [
    "Aperçu du document",
    "Dokumentvorschau"
  ],
  "BTCBot documentation preview": [
    "Aperçu de la documentation BTCBot",
    "Vorschau der BTCBot-Dokumentation"
  ],
  "Live · click a column to sort": [
    "En direct · trier par colonne",
    "Live · nach Spalte sortieren"
  ],
  "Week of": [
    "Semaine du",
    "Woche ab"
  ],
  "No ranked traders yet": [
    "Aucun trader classé pour le moment",
    "Noch keine Trader in der Rangliste"
  ],
  "The first verified EA submission will appear here.": [
    "La première transmission vérifiée de l'EA apparaîtra ici.",
    "Die erste bestätigte EA-Übermittlung erscheint hier."
  ],
  "Current weekly rank": [
    "Rang hebdomadaire actuel",
    "Aktueller Wochenrang"
  ],
  "Back to leaderboard": [
    "Retour au classement",
    "Zurück zur Rangliste"
  ],
  "Updated": [
    "Mis à jour",
    "Aktualisiert"
  ],
  "Stats are submitted by the trader's EA. Past results do not guarantee future performance.": [
    "Les statistiques sont transmises par l'EA du trader. Les résultats passés ne garantissent pas les performances futures.",
    "Die Statistiken werden vom EA des Traders übermittelt. Frühere Ergebnisse garantieren keine künftige Leistung."
  ],
  "The leaderboard could not be loaded": [
    "Impossible de charger le classement",
    "Die Rangliste konnte nicht geladen werden"
  ],
  "Please try again in a moment.": [
    "Veuillez réessayer dans un instant.",
    "Bitte versuchen Sie es gleich erneut."
  ],
  "Try again": [
    "Réessayer",
    "Erneut versuchen"
  ],
  "Trader not found this week": [
    "Trader introuvable cette semaine",
    "Trader diese Woche nicht gefunden"
  ],
  "Check the username or ask the trader to press Rank on their EA.": [
    "Vérifiez le pseudonyme ou demandez au trader d'appuyer sur Rank dans son EA.",
    "Prüfen Sie den Benutzernamen oder bitten Sie den Trader, in seinem EA auf Rank zu drücken."
  ]
};

export function translate(text: string, locale: Locale): string {
  if (locale === "en") return text;
  const key = text.trim().replace(/\s+/g, " ");
  const pair = translations[key];
  if (!pair) return text;
  return text.replace(text.trim(), pair[locale === "fr" ? 0 : 1]);
}
