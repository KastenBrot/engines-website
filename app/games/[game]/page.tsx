import Image from "next/image";
import "@/styles/globals.css";
import { redirect } from "next/navigation";
import {
  AssettoBackground,
  AssettoScreenshot,
  CS2Background,
  CS2Screenshot,
  F1Background,
  F1Screenshot,
  LolBackground,
  LolScreenshot,
  OWBackground,
  OWScreenshot,
  RLBackground,
  RLScreenshot,
  RainbowBackground,
  RainbowScreenshot,
  SF6Background,
  SF6Screenshot,
  ValorantBackground,
  ValorantScreenshot,
  iracingLogo,
  iracingBackground,
  iracingScrenshot,
  ProfilePlaceholder,
  iRacingLeitung,
} from "@/public";
import { Discord } from "@/components/SVGs/Socials";
import { description } from "@/constants";

export default function Game({ params }: { params: { game: string } }) {
  const data = content.find((content) => content.id === params.game);

  if (!data) {
    redirect("/404");
  }

  return (
    <main className="min-h-screen bg-primary">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] lg:h-[70vh] overflow-hidden">
        <Image
          src={data.background}
          alt={data.backgroundAlt}
          className="absolute inset-0 w-full h-full object-cover"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 v-black-fade"></div>
        <div className="absolute inset-0 h-black-fade"></div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-start px-8 lg:px-16">
          <div className="max-w-2xl">
            <h1 className="text-6xl lg:text-7xl font-anek font-bold mb-4">
              <span className="text-transparent bg-clip-text big-title-gradient">
                {data.title}
              </span>
            </h1>
            <div className="h-1 w-24 decoration-gradient rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="relative z-10 px-8 lg:px-16 py-16 lg:py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Description and Contact */}
          <div className="space-y-8">
            {/* Description Card */}
            <div className="card-gradient rounded-xl p-8 border border-lightgray hover:border-primaryGreen transition-all duration-300 shadow-lg">
              <h2 className="title-gradient text-3xl lg:text-4xl pt-1 font-anek font-bold mb-6 bg-clip-text">
                Über uns
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">{data.description}</p>
            </div>

            {/* Right Column - Screenshot 
          <div className="relative h-full">
            <div className="relative rounded-xl overflow-hidden border-2 border-primaryGreen shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-primaryGreen to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10"></div>
              <Image
                src={data.screenshot}
                alt={data.screenshotAlt}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            { Decorative elements}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primaryGreen rounded-full opacity-20 blur-3xl -z-10"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondaryGreen rounded-full opacity-20 blur-3xl -z-10"></div>
          </div>
          */}
    
          </div>

          
              {/* Contact Card */}
            <div className="card-gradient2 rounded-xl p-8 border border-lightgray hover:border-primaryGreen transition-all duration-300 shadow-lg">

              <div className="relative z-10 grid grid-cols-2">

                

                <div className="flex flex-col space-y-4">
                  <h3 className="text-2xl font-anek font-bold mb-6 text-transparent bg-clip-text title-gradient">
                  Ansprechpartner
                </h3>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">
                      Verantwortlich
                    </p>
                    <p className="text-xl font-bold text-white">{data.responsible.name}</p>
                  </div>

                  <a
                    href={`https://discordapp.com/users/${data.responsible.discordId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 mt-4 px-6 py-3 discord-gradient rounded-lg font-bold text-white transition-all duration-300 transform hover:scale-105 w-fit"
                  >
                    <Discord  />
                    <span class="relative z-10 text-white">{data.responsible.discordHandle}</span>
                  </a>
                </div>

                  <div>
                    <Image 
                    src={data.profilepicture}
                    alt={data.profilepicturealt}
                     className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
              </div>
              
            </div>
          
          
            
        </div>

        

        {/* Additional Info Grid */}
        {/* 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {data.additionalInfo.map((info, index) => (
            <div key={index} className="card-gradient rounded-lg p-6 border border-lightgray hover:border-primaryGreen transition-all duration-300 text-center group">
              <div className="text-4xl font-bold title-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                {info.icon}
              </div>
              <p className="text-gray-400">{info.label}</p>
            </div>
          ))}
        </div>
        */}

      </section>
    </main>
  );
}

const content = [
  {
    id: "lol",
    title: "LEAGUE OF LEGENDS",
    description:
      'In der League-of-Legends-Abteilung von Engines Stuttgart e.V. verbinden wir ambitionierten Wettkampf in der Metropolregion Stuttgart mit einer offenen, aktiven Community. Ein besonderes Aushängeschild ist unsere Kooperation mit dem VfB Stuttgart, aus der unser gemeinsames Team VfB x Engines Stuttgart in Division 3 der Prime League hervorgegangen ist. Gleichzeitig richtet sich unsere Abteilung längst nicht nur an Spieler auf Top-Niveau: Wir stellen Teams in allen Skill-Bereichen auf, damit du in einem passenden Umfeld gemeinsam trainieren, dich im Teamplay weiterentwickeln und Liga-Luft schnuppern kannst. Egal, auf welcher Elo du aktuell spielst oder wie viel Erfahrung du mitbringst – bei uns ist jeder willkommen, der Lust auf faires Miteinander und League of Legends im Team hat.',
    background: LolBackground,
    backgroundAlt: "Character posing in a city",
    screenshot: LolScreenshot,
    profilepicturealt:"A picture of the contact person",
    screenshotAlt: "Character pushing a lane with his minions",
    responsible: {
      name: 'Chris "CCX1307"',
      discordHandle: "coolchrisx1307",
      discordId: "1319432822460780605",
    },
    additionalInfo: [
      { icon: "5v5", label: "Teambasiert" },
      { icon: "∞", label: "Unbegrenzte Möglichkeiten" },
      { icon: "⚡", label: "Kompetitiv" },
    ],
  },
  {
    id: "overwatch",
    title: "Overwatch 2",
    description:
      "Overwatch ist ein teambasiertes, Mehrspieler-Ego-Shooter-Spiel, in dem Spieler als Helden aus einer Vielzahl von verschiedenen Charakteren wählen können. In Teams von 6 Spielern treten sie in verschiedenen Spielmodi wie Angriff/Verteidigung, Eskorte oder Kontrolle gegeneinander an. Jeder Held hat einzigartige Fähigkeiten und Rollen, die es den Spielern ermöglichen, verschiedene Strategien zu verfolgen, um die Ziele zu erreichen. Overwatch ist bekannt für sein schnelles Gameplay, die Vielfalt der spielbaren Helden und seine Fokussierung auf Teamarbeit und Koordination.",
    background: OWBackground,
    backgroundAlt: "The overwatch team posing",
    screenshot: OWScreenshot,
    screenshotAlt: "Reinhard having his shield up and Lucio behind healing him",
    responsible: {
      name: 'Marvin "Haikun"',
      discordHandle: "haikun",
      discordId: "100644104613949440",
    },
    additionalInfo: [
      { icon: "5v5", label: "Teambasiert" },
      { icon: "🎭", label: "Helden-Vielfalt" },
      { icon: "⚡", label: "Schnell & Dynamisch" },
    ],
  },
  {
    id: "rocketleague",
    title: "ROCKET LEAUGE",
    description:
      'In der Rocket-League-Abteilung von Engines Stuttgart e.V. trifft hohes Tempo auf eingespielte 3v3-Rotationen und starke Wurzeln in der Stuttgarter Szene. Der Verein ist im Rocket-League-Bereich aus dem Umfeld der Hochschule der Medien Stuttgart gewachsen und bringt das Spiel auch vor Ort auf die Bühne – etwa beim Engines Rocket League Cup live auf der Spielemesse Stuttgart. Egal, ob du schon sicher in der Luft unterwegs bist oder im Team an Boost-Management, Pässen und Stellungsspiel feilen willst: Bei uns findest du Mitspieler und ein Umfeld, in dem jeder willkommen ist.',
    background: RLBackground,
    backgroundAlt: "A rocket car jumping and shooting a ball",
    screenshot: RLScreenshot,
    profilepicturealt:"A picture of the contact person",
    screenshotAlt: "Two rocket cars shooting a ball in a goal",
    responsible: {
      name: 'Akhi "Akhi"',
      discordHandle: "shadicti",
      discordId: "965636299509882980",
    },
    additionalInfo: [
      { icon: "3v3", label: "Teambasiert" },
      { icon: "🚀", label: "Fußball mit Autos" },
      { icon: "🏆", label: "Präzision & Geschick" },
    ],
  },
  {
    id: "valorant",
    title: "VALORANT",
    description:
      'In der Valorant-Abteilung von Engines Stuttgart e.V. verbinden wir präzises Gunplay mit abgestimmtem Agenten-Teamplay auf DACH-Niveau. Unsere Teams treten regelmäßig in Wettbewerben wie der SpikeSeriesDACH, Project DACH, Premier und der VEC an und bereiten sich mit gemeinsamen Scrims, Lineup-Sessions und klaren Calls auf jeden Spieltag vor. Egal, ob du als Duelist Raum schaffst, mit Smokes die Map kontrollierst oder einfach ein verlässliches Fünfer-Team statt Solo-Queue suchst: Bei uns ist jeder willkommen, der Lust auf strukturiertes Zusammenspiel und eine faire Community hat.',
    background: ValorantBackground,
    backgroundAlt: "Valorant logo and a woman with a gun in front",
    screenshot: ValorantScreenshot,
    profilepicturealt:"A picture of the contact person",
    screenshotAlt: "A fight scene in valorant, two people shooting a third one",
    responsible: {
      name: 'Marvin "Haikun"',
      discordHandle: "haikun",
      discordId: "100644104613949440",
    },
    additionalInfo: [
      { icon: "5v5", label: "Taktisch / Teambasiert" },
      { icon: "🔫", label: "Präzisions-Shooter" },
      { icon: "⚡", label: "Kompetitiv" },
    ],
  },
  {
    id: "cs2",
    title: "COUNTER STRIKE 2",
    description:
      '"Counter-Strike 2" ist ein taktischer Ego-Shooter, in dem zwei Teams gegeneinander antreten: Terroristen und Antiterroristen. Die Terroristen versuchen, eine Bombe an einem der festgelegten Orte zu platzieren und zu verteidigen, während die Antiterroristen versuchen, dies zu verhindern oder die Bombe zu entschärfen. Alternativ können die Antiterroristen gewinnen, indem sie eine Geisel retten. Jeder Spieler kauft zu Beginn einer Runde Waffen und Ausrüstung, um das Team zu unterstützen. Das Spiel erfordert präzises Zielen, schnelle Reflexe und strategische Teamarbeit. Runden werden gewonnen, indem man entweder alle Gegner eliminiert oder die Missionsziele erfüllt.',
    background: CS2Background,
    backgroundAlt: "CounterStrike2 logo",
    screenshot: CS2Screenshot,
    screenshotAlt: "Ego perspective of a player shooting in a smoke grenade",
    responsible: {
      name: 'Marvin "Haikun"',
      discordHandle: "haikun",
      discordId: "100644104613949440",
    },
    additionalInfo: [
      { icon: "5v5", label: "Taktisch / Teambasiert" },
      { icon: "🏆", label: "Legendärer Titel" },
      { icon: "⚡", label: "Kompetitiv" },
    ],
  },
  {
    id: "f1",
    title: "F1 2023",
    description:
      '"F1 2023" ist ein realistisches Rennspiel, das die Formel-1-Weltmeisterschaft simuliert. Spieler können als ihre Lieblings-F1-Fahrer antreten und mit originalgetreuen Autos und Strecken fahren. Ziel ist es, Rennen zu gewinnen und schließlich die Meisterschaft zu erringen. Das Spiel bietet verschiedene Modi, darunter eine Karriere, in der man ein eigenes Team aufbaut und verwaltet, sowie Online-Rennen gegen andere Spieler. Es erfordert präzises Fahren, strategisches Denken und Anpassung an unterschiedliche Wetter- und Streckenbedingungen.',
    background: F1Background,
    backgroundAlt: "F1 cars overtakign another",
    screenshot: F1Screenshot,
    screenshotAlt: "F1 cars overtakign another",
    responsible: {
      name: 'Oskar "Cypher"',
      discordHandle: "cyhper3102",
      discordId: "260422097506009098",
    },
    additionalInfo: [
      { icon: "🏎️", label: "Jeder für sich" },
      { icon: "🏆", label: "Formel-1 Simulation" },
      { icon: "🌍", label: "Präzision & Geschick" },
    ],
  },
  {
    id: "rainbow",
    title: "RAINBOW SIX SIEGE",
    description:
      '"Rainbow Six Siege" ist ein taktischer Ego-Shooter, in dem zwei Teams gegeneinander antreten: Angreifer und Verteidiger. Die Angreifer müssen Geiseln retten, Bomben entschärfen oder Räume sichern, während die Verteidiger versuchen, diese Ziele zu verhindern. Jeder Spieler wählt einen Operator mit einzigartigen Fähigkeiten und Ausrüstungen. Das Spiel erfordert präzises Zielen, strategische Planung und Teamarbeit. Spieler können die Umgebung zerstören, um neue Wege zu schaffen oder Gegner zu überraschen. Runden werden gewonnen, indem die Missionsziele erfüllt oder alle Gegner eliminiert werden.',
    background: RainbowBackground,
    backgroundAlt: "Two teams of operators facing each other",
    screenshot: RainbowScreenshot,
    screenshotAlt:
      "A fight scene, where an attacker is in the top floor, shooting two defenders below",
    responsible: {
      name: 'Marvin "Haikun"',
      discordHandle: "haikun",
      discordId: "100644104613949440",
    },
    additionalInfo: [
      { icon: "5v5", label: "Taktisch / Teambasiert" },
      { icon: "🏆", label: "Operator-System" },
      { icon: "⚡", label: "Kompetitiv" },
    ],
  },
  {
    id: "assetto",
    title: "ASSETTO CORSA",
    description:
      '"Assetto Corsa" ist ein realistisches Rennspiel, das sich auf authentisches Fahrverhalten und präzise Simulation konzentriert. Spieler können eine Vielzahl von Autos auf originalgetreuen Rennstrecken fahren. Das Spiel bietet verschiedene Modi, darunter Einzelrennen, Karrieremodus und Online-Wettbewerbe gegen andere Spieler. Es erfordert präzises Fahren, gute Fahrzeugbeherrschung und Anpassung an verschiedene Streckenbedingungen. "Assetto Corsa" ist bekannt für seine detaillierte Physik-Engine und umfangreiche Anpassungsmöglichkeiten für Fahrzeuge.',
    background: AssettoBackground,
    backgroundAlt: "Two cars racing eachother",
    screenshot: AssettoScreenshot,
    screenshotAlt: "A drivers view of a racetrack",
    responsible: {
      name: 'Marvin "Haikun"',
      discordHandle: "haikun",
      discordId: "100644104613949440",
    },
    additionalInfo: [
      { icon: "🚗", label: "Jeder für sich" },
      { icon: "⚙️", label: "Detaillierte Physik" },
      { icon: "🏎️", label: "Realistische Simulation" },
    ],
  },
  {
    id: "iracing",
    title: "iRacing",
    description:
      'In der iRacing-Abteilung von Engines Stuttgart e.V. dreht sich alles um präzises Simracing und echte Teamarbeit auf der Langstrecke. Unser Schwerpunkt liegt auf Endurance-Rennen in den Klassen GTP und GT3, bei denen konstante Pace, saubere Überholmanöver im Verkehr, abgestimmte Setups und eine verlässliche Boxenstrategie über das Ergebnis entscheiden. Damit du dich fahrerisch gezielt weiterentwickeln kannst, bieten wir Coaching durch einen der besten Uniliga-F1-Fahrer an – mit konkretem Feedback zu Bremspunkten, Linienwahl, Rennintelligenz und Konstanz über lange Stints. Egal, ob du schon Langstrecken-Erfahrung im Rig gesammelt hast oder im Team den nächsten Schritt machen willst: Bei uns findest du eine motivierte Gruppe, in der jeder willkommen ist.',
    background: iracingBackground,
    profilepicture: iRacingLeitung,
    profilepicturealt:"A picture of the contact person",
    backgroundAlt: "Two cars racing eachother",
    screenshot: iracingScrenshot,
    screenshotAlt: "A drivers view of a racetrack",
    responsible: {
      name: 'Bjarne',
      discordHandle: "Qwaki5447",
      discordId: "477814535504265237",
      
    },
    additionalInfo: [
      { icon: "🚗", label: "Jeder für sich" },
      { icon: "⚙️", label: "Detaillierte Physik" },
      { icon: "🏎️", label: "Realistische Simulation" },
    ],
  },
  {
    id: "sf6",
    title: "STREET FIGHTER 6",
    description:
      'Du willst mit uns "Street Fighter 6" spielen? Wir bieten dir ein gemeinsames regelmäßiges Training und VOD-Reviews mit einer unserer Coaches. Zusammen mit uns kannst du auf Turniere gehen, das nächste große Turnier anschauen oder auch einfach offline ein paar Runden gegen einander spielen.',
    background: SF6Background,
    backgroundAlt: "Characters standing menacingly",
    profilepicturealt:"A picture of the contact person",
    screenshot: SF6Screenshot,
    screenshotAlt: "Ryu whiffing a kick",
    responsible: {
      name: 'Julian "BigMango"',
      dicordHandle: "big.mango",
      diecordID: "438751071322636289",
    },
    additionalInfo: [
      { icon: "🥊", label: "1 gegen 1" },
      { icon: "🏆", label: "intensive Matches" },
      { icon: "✈️", label: "Kämpfer aus aller Welt" },
    ],
  }
];
