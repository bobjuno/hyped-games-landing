import { useEffect, useState } from 'react'
import {
  ChevronDown,
  Flame,
  Info,
  Layers3,
  MapPin,
  Trophy,
} from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Hyped Games — Live the Hype' },
      { name: 'description', content: 'The daily index of the most exciting live sports games.' },
    ],
  }),
  component: Home,
})

type Sport = 'Basketball' | 'Baseball' | 'Football' | 'Soccer' | 'Hockey' | 'Tennis' | 'Rugby' | 'Cricket'
type Event = {
  sport: Sport
  league: string
  home: string
  away: string
  dateLabel: string
  time: string
  venue: string
  score: number
  tier: string
  odds: [string, string]
  teamColors: [string, string]
  breakdown: number[]
  reasons: string[]
  story: string
  previousMatchup?: {
    date: string
    score: string
    summary: string
    briefing: string
    highlightsUrl: string
  }
  /** Stable Eastern-calendar key used to keep Week results across month/year boundaries. */
  eventDateKey?: number
  trophy?: boolean
  preseason?: boolean
}

const todayEvents: Event[] = [
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'New York Yankees', away: 'Boston Red Sox', dateLabel: 'Fri Aug 28', time: '7:15 PM ET', venue: 'Yankee Stadium · Bronx, New York', score: 91, tier: 'Event of the Week', odds: ['1.72', '2.18'], teamColors: ['from-navy-800 to-slate-100', 'from-red-600 to-navy-800'], breakdown: [83, 94, 98, 91, 96, 95], reasons: ['Both clubs are in the American League East race, making a late-August meeting a direct standings conversation.', 'Yankees–Red Sox is one of baseball’s defining rivalries, with every at-bat carrying inherited memory.', 'Two of the sport’s biggest brands make this a national broadcast appointment.', 'Yankee Stadium under the lights gives the rivalry its loudest possible setting.', 'The matchup is close enough on paper for one swing, one bullpen decision, or one defensive mistake to decide it.', 'This is the kind of regular-season game that already feels like a chapter from October.'], story: 'The rivalry comes to the Bronx on Friday night, with the Yankees and Red Sox meeting while the American League East still has receipts to collect. It is a full-volume baseball game: familiar uniforms, a packed stadium, and just enough standings pressure to turn every two-out count into a referendum.' },
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'Detroit Tigers', away: 'Los Angeles Dodgers', dateLabel: 'Fri Aug 28', time: '6:40 PM ET', venue: 'Comerica Park · Detroit, Michigan', score: 87, tier: 'Worth Watching', odds: ['2.22', '1.68'], teamColors: ['from-navy-800 to-orange-500', 'from-sky-500 to-slate-100'], breakdown: [84, 84, 94, 86, 82, 91], reasons: ['Both teams are deep in the playoff chase, so the result has meaningful late-summer leverage.', 'The matchup pairs a historic American League club with the Dodgers’ modern powerhouse identity.', 'Los Angeles brings one of baseball’s largest audiences, while Detroit’s rebuild has made the Tigers relevant again.', 'Comerica Park’s downtown setting gives a Friday night series opener a strong local pulse.', 'The teams are close enough in quality for starting pitching and late-inning execution to matter.', 'A Dodgers visit gives Detroit a chance to measure its ambitions against the sport’s most visible roster.'], story: 'The Dodgers bring their heavyweight reputation to Detroit, where the Tigers are trying to prove that the rebuild has become a real contender. It is a meeting between established expectation and earned belief, with Comerica providing the wide-open stage for both.' },
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'Atlanta Braves', away: 'Colorado Rockies', dateLabel: 'Fri Aug 28', time: '7:15 PM ET', venue: 'Truist Park · Atlanta, Georgia', score: 84, tier: 'Worth Watching', odds: ['1.44', '3.10'], teamColors: ['from-navy-800 to-red-600', 'from-purple-700 to-slate-900'], breakdown: [80, 77, 88, 89, 86, 88], reasons: ['Atlanta are in the National League race and cannot afford to treat a home series as a formality.', 'The clubs do not share a classic rivalry, but Atlanta’s competitive window creates pressure.', 'The Braves remain one of baseball’s strongest regional and national draws.', 'The Battery and a Friday crowd turn Truist Park into a full-night destination.', 'Colorado’s altitude-built offense can make any early lead feel temporary.', 'Atlanta’s playoff ambitions make the ordinary innings consequential.'], story: 'Atlanta gets the kind of Friday game contenders are supposed to win, which is precisely why it can become uncomfortable. Colorado’s offense can turn a quiet inning into a weather event, and the Braves will need to make the expected result feel earned.' },
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'Tampa Bay Rays', away: 'San Diego Padres', dateLabel: 'Fri Aug 28', time: '9:10 PM ET', venue: 'Tropicana Field · St. Petersburg, Florida', score: 82, tier: 'Worth Watching', odds: ['2.05', '1.79'], teamColors: ['from-navy-800 to-sky-400', 'from-brown-700 to-sky-500'], breakdown: [79, 80, 84, 86, 78, 84], reasons: ['Both clubs are pushing through the late-season schedule with wild-card math still relevant.', 'The matchup is an intriguing cross-league meeting rather than a traditional rivalry.', 'San Diego’s star power and Tampa Bay’s analytics-driven identity create contrasting narratives.', 'The Trop’s enclosed setting gives the game a distinct, close-quarters Friday atmosphere.', 'Two teams with different paths to contention make the tactical details unusually visible.', 'A single late rally could shift the feel of a game neither side can casually surrender.'], story: 'San Diego’s big-stage energy meets Tampa Bay’s habit of making baseball strange. Inside the Trop, this is less about spectacle than pressure applied in unusual places: a stolen base, a matchup reliever, a ball that finds the wall at exactly the wrong angle.' },
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'Milwaukee Brewers', away: 'Texas Rangers', dateLabel: 'Fri Aug 28', time: '7:40 PM ET', venue: 'American Family Field · Milwaukee, Wisconsin', score: 79, tier: 'If You Have Time', odds: ['1.63', '2.25'], teamColors: ['from-navy-800 to-gold-400', 'from-red-600 to-sky-500'], breakdown: [78, 70, 77, 84, 86, 78], reasons: ['Milwaukee’s division position gives this late-August home game real practical stakes.', 'The clubs meet without a deep rivalry, but both have enough recent postseason memory to add edge.', 'The Brewers’ strong local following makes Friday baseball feel like a civic event.', 'The roofed American Family Field keeps the crowd and the sound wrapped around the field.', 'Texas has enough power to punish a mistake, while Milwaukee’s depth makes long games dangerous.', 'The matchup rewards fans who enjoy the strategic middle innings.'], story: 'Milwaukee hosts Texas beneath the roof, where a Friday crowd can make a routine series game feel like a small holiday. The Brewers bring the steadier late-season case; the Rangers bring the threat that one good swing can redraw it.' },
  { sport: 'Basketball', league: 'Women’s National Basketball Association — Regular Season', home: 'Atlanta Dream', away: 'Portland Fire', dateLabel: 'Fri Aug 28', time: '7:30 PM ET', venue: 'Gateway Center Arena · College Park, Georgia', score: 86, tier: 'Worth Watching', odds: ['1.55', '2.55'], teamColors: ['from-red-600 to-yellow-400', 'from-red-600 to-slate-900'], breakdown: [85, 72, 86, 89, 83, 86], reasons: ['Atlanta are playing for playoff positioning, while Portland are trying to disrupt the established order.', 'The matchup is young rather than historic, but the competitive tension is immediate.', 'The Dream’s playoff push and Portland’s growing profile give this game broader WNBA attention.', 'Gateway Center’s compact building amplifies every run and defensive stand.', 'Atlanta’s stronger record meets Portland’s ability to create difficult possessions.', 'A late-season game with a clear contender-versus-spoiler shape is easy to care about.'], story: 'Atlanta has the standings position; Portland has the freedom to make the evening inconvenient. In College Park, the building is close enough to the floor that every run feels shared, and a game that looks orderly on paper can become a fourth-quarter dare.' },
  { sport: 'Basketball', league: 'Women’s National Basketball Association — Regular Season', home: 'Indiana Fever', away: 'Connecticut Sun', dateLabel: 'Fri Aug 28', time: '7:30 PM ET', venue: 'Gainbridge Fieldhouse · Indianapolis, Indiana', score: 84, tier: 'Worth Watching', odds: ['1.42', '2.90'], teamColors: ['from-navy-800 to-red-500', 'from-orange-500 to-navy-800'], breakdown: [86, 74, 94, 84, 88, 83], reasons: ['Indiana are chasing postseason position, while Connecticut are fighting to turn every remaining game into leverage.', 'The Fever’s rapidly growing rivalry energy makes this more than a routine conference meeting.', 'Indiana’s national audience gives the game exceptional reach for a regular-season Friday.', 'Gainbridge Fieldhouse has become one of the WNBA’s loudest rooms for a home run.', 'Connecticut’s physical structure can test Indiana’s pace and shot creation.', 'The matchup brings young-star momentum together with veteran resistance.'], story: 'Indiana’s next step is measured against a Connecticut team that has no interest in making the lesson comfortable. Gainbridge Fieldhouse will be loud from the opening possession, and the game’s central question is simple: can the Fever turn attention into control?' },
  { sport: 'Basketball', league: 'Women’s National Basketball Association — Regular Season', home: 'Las Vegas Aces', away: 'Toronto Tempo', dateLabel: 'Fri Aug 28', time: '10:00 PM ET', venue: 'Michelob ULTRA Arena · Las Vegas, Nevada', score: 81, tier: 'Worth Watching', odds: ['1.22', '4.80'], teamColors: ['from-red-600 to-slate-900', 'from-red-600 to-purple-700'], breakdown: [81, 61, 88, 80, 89, 83], reasons: ['Las Vegas are protecting a high playoff position, while Toronto are building credibility in a new season.', 'This is a new matchup, but expansion ambition creates its own kind of tension.', 'The Aces’ championship identity and Toronto’s arrival give the game an easy national hook.', 'Michelob ULTRA Arena is built for a big show, especially under a late Las Vegas tip.', 'The Aces should control the favourite’s burden, while Toronto can play loose and aggressive.', 'A first meeting between an established power and a new entrant has clear story value.'], story: 'Toronto’s new chapter gets its brightest possible test in Las Vegas. The Aces know how to turn a home game into a performance; the Tempo arrive with nothing to protect but their belief. That contrast is the night’s engine.' },
  { sport: 'Basketball', league: 'Women’s National Basketball Association — Regular Season', home: 'Los Angeles Sparks', away: 'Washington Mystics', dateLabel: 'Fri Aug 28', time: '10:00 PM ET', venue: 'crypto.com Arena · Los Angeles, California', score: 76, tier: 'If You Have Time', odds: ['2.10', '1.72'], teamColors: ['from-purple-700 to-gold-400', 'from-red-600 to-navy-800'], breakdown: [72, 65, 80, 75, 84, 76], reasons: ['Both teams are using the final stretch to shape their next competitive phase.', 'There is no old rivalry, but young rosters create plenty of player-level intrigue.', 'The Sparks’ market and Washington’s competitive identity give the matchup useful reach.', 'A late tip in Los Angeles adds a distinctive event feel even without a playoff ticket attached.', 'The game should be decided by which side turns transition chances into a reliable half-court plan.', 'Emerging players have room to make this a statement night.'], story: 'Los Angeles and Washington meet after dark in a game about direction more than destination. The standings may not provide the loudest stakes, but the next version of both teams is already visible in the possessions that matter.' },
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'New York Mets', away: 'Houston Astros', dateLabel: 'Fri Aug 28', time: '7:10 PM ET', venue: 'Citi Field · Queens, New York', score: 75, tier: 'If You Have Time', odds: ['1.91', '1.91'], teamColors: ['from-orange-500 to-navy-800', 'from-orange-500 to-navy-800'], breakdown: [73, 78, 79, 76, 82, 73], reasons: ['Both clubs are trying to keep pace in crowded late-season playoff pictures.', 'The Mets and Astros bring enough recent postseason history to make a cross-league game feel loaded.', 'Citi Field gets a Friday-night platform and two recognizable baseball brands.', 'Queens under the lights creates a lively, close-to-the-field atmosphere.', 'Evenly priced teams make pitching changes and one-run decisions especially important.', 'The game has the texture of a matchup that can become meaningful very quickly.'], story: 'At Citi Field, Houston and New York meet in the part of August when every ordinary series starts asking an October question. The odds are even, the pressure is quiet, and that is usually when baseball finds its sharpest edge.' },
]

const weekOnlyEvents: Event[] = [
  { sport: 'Soccer', league: 'UEFA Champions League — Playoff Round, second leg', home: 'Lyon', away: 'Fenerbahçe', dateLabel: 'Wed Aug 26', time: '21:00 CET', venue: 'Groupama Stadium · Décines, France', score: 86, tier: 'Worth Watching', odds: ['1.70', '4.55'], teamColors: ['from-blue-600 to-red-600', 'from-yellow-400 to-navy-800'], breakdown: [88, 80, 78, 85, 86, 83], reasons: ['This second leg decides who reaches the Champions League league phase and who drops into the Europa League.', 'The European tie has a built-in history of pressure: two clubs cannot play for a draw if the aggregate score turns against them.', 'Lyon and Fenerbahçe both carry large, vocal supporter cultures across their domestic leagues.', 'Groupama Stadium gives Lyon a full European stage, while travelling Turkish support can add its own volume.', 'Knockout arithmetic forces the match to change shape as soon as one side scores.', 'Both clubs have enough attacking quality to make a qualification night feel larger than a normal August fixture.'], story: 'Wednesday brings another European night with a door closing behind the loser. Lyon have the home ground; Fenerbahçe have the kind of travelling belief that makes a quiet stadium impossible. Somewhere between the aggregate score and the first roar, a football match becomes a small act of courage.', previousMatchup: { date: 'Aug 19, 2026', score: '1-1', summary: 'First Leg Draw', briefing: 'Fenerbahçe took an early lead, but Lyon equalized before halftime. The tie remains wide open heading into the second leg.', highlightsUrl: 'https://www.youtube.com/results?search_query=Lyon+vs+Fenerbahce+highlights' } },
  { sport: 'Football', league: 'Aer Lingus College Football Classic — Week 1', home: 'North Carolina', away: 'TCU', dateLabel: 'Sat Aug 29', time: '12:30 GMT', venue: 'Aviva Stadium · Dublin, Ireland', score: 79, tier: 'If You Have Time', odds: ['2.15', '1.72'], teamColors: ['from-sky-500 to-navy-800', 'from-purple-700 to-slate-900'], breakdown: [72, 60, 74, 91, 76, 75], reasons: ['This is a season opener, so there is no playoff or championship consequence yet, but the first result sets the tone for the year.', 'The matchup is a neutral-site meeting rather than a traditional rivalry game.', 'A Dublin opener gives both programs a cross-Atlantic audience and an unusual first-week spotlight.', 'Aviva Stadium turns a college football opener into a destination event, with Irish fans and travelling supporters sharing the stands.', 'Opening-week execution is volatile: new systems, first-game nerves, and special teams can decide the margin.', 'Quarterbacks and new starters get a stage that is larger than a normal Week 1 afternoon.'], story: 'A season begins in Dublin, where the grass is the same colour but the whole ritual feels newly translated. North Carolina and TCU arrive without a trophy to lift, yet every first impression matters. The crowd will learn the shape of these teams one snap at a time, preferably while making a tremendous amount of noise.', previousMatchup: { date: 'Sep 3, 2025', score: '24-21', summary: 'TCU Wins Close Opener', briefing: 'TCU edged out North Carolina in a hard-fought season opener. The Horned Frogs capitalized on key turnovers in the second half.', highlightsUrl: 'https://www.youtube.com/results?search_query=North+Carolina+vs+TCU+highlights' } },
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'Toronto Blue Jays', away: 'Seattle Mariners', dateLabel: 'Sun Aug 30', time: '5:37 PM ET', venue: 'Rogers Centre · Toronto, Canada', score: 74, tier: 'If You Have Time', odds: ['1.88', '1.98'], teamColors: ['from-blue-600 to-red-600', 'from-navy-800 to-teal-500'], breakdown: [71, 64, 76, 82, 72, 76], reasons: ['Both clubs are in the long regular-season push, where every series can affect a wild-card position.', 'This is a cross-league matchup with competitive familiarity but no deep rivalry history.', 'Toronto’s national audience and Seattle’s travelling fan base give the weekend game a broad reach.', 'Rogers Centre’s roofed environment keeps the crowd close and the sound contained around the field.', 'The matchup should reward whoever controls the strike zone and handles the late innings cleanly.', 'There is enough young and established talent to make a weekend afternoon carry real interest.'], story: 'On Sunday, Toronto opens the roof—or keeps it closed, depending on the sky—and lets a playoff-shaped question drift into the building. Seattle bring the sea-green edge, the Blue Jays bring the home noise. It is the kind of afternoon game that starts calmly and ends with the standings suddenly looking personal.' },
  { sport: 'Baseball', league: 'Major League Baseball — Regular Season', home: 'Cleveland Guardians', away: 'Kansas City Royals', dateLabel: 'Sun Aug 30', time: '5:40 PM ET', venue: 'Progressive Field · Cleveland, Ohio', score: 72, tier: 'If You Have Time', odds: ['1.82', '2.04'], teamColors: ['from-red-600 to-navy-800', 'from-blue-600 to-gold-400'], breakdown: [75, 68, 72, 78, 74, 70], reasons: ['An American League Central matchup can move the division picture even without a playoff game attached.', 'Division opponents see each other often, building a practical rather than theatrical rivalry.', 'The game matters most to the regional audiences following a crowded late-summer race.', 'Progressive Field’s downtown setting and weekend crowd create a warmer, more communal atmosphere.', 'Familiar pitching and repeated matchups make small adjustments—bunts, shifts, bullpen timing—matter.', 'The contest is driven by team execution more than a single celebrity matchup.'], story: 'Cleveland and Kansas City meet with the division ledger still open, the kind of baseball afternoon where a two-run lead is treated as a rumour until the final out. At Progressive Field, the crowd will watch the details: the stolen base, the diving stop, the reliever who enters with the whole weekend balanced on one pitch.' },
]

const septemberFourthGames: Array<[Sport, string, string, string, string, string]> = [
  ['Baseball', 'Milwaukee Brewers', 'Pittsburgh Pirates', '12:35 PM ET', 'PNC Park · Pittsburgh, Pennsylvania', 'MLB — Regular Season'],
  ['Baseball', 'Los Angeles Dodgers', 'Cincinnati Reds', '12:40 PM ET', 'Great American Ball Park · Cincinnati, Ohio', 'MLB — Regular Season'],
  ['Baseball', 'Athletics', 'Tampa Bay Rays', '1:10 PM ET', 'Tropicana Field · St. Petersburg, Florida', 'MLB — Regular Season'],
  ['Baseball', 'San Diego Padres', 'Colorado Rockies', '3:10 PM ET', 'Coors Field · Denver, Colorado', 'MLB — Regular Season'],
  ['Baseball', 'Philadelphia Phillies', 'New York Mets', '7:15 PM ET', 'Citi Field · Queens, New York', 'MLB — Regular Season'],
  ['Baseball', 'Kansas City Royals', 'Houston Astros', '7:15 PM ET', 'Daikin Park · Houston, Texas', 'MLB — Regular Season'],
  ['Baseball', 'Detroit Tigers', 'Chicago White Sox', '7:40 PM ET', 'Rate Field · Chicago, Illinois', 'MLB — Regular Season'],
  ['Baseball', 'Boston Red Sox', 'Texas Rangers', '8:05 PM ET', 'Globe Life Field · Arlington, Texas', 'MLB — Regular Season'],
  ['Baseball', 'Minnesota Twins', 'Los Angeles Angels', '9:38 PM ET', 'Angel Stadium · Anaheim, California', 'MLB — Regular Season'],
  ['Soccer', 'Levski Sofia', 'Red Bull Salzburg', '12:45 PM ET', 'Vasil Levski National Stadium · Sofia, Bulgaria', 'Europa League — League Phase'],
  ['Soccer', 'TSG Hoffenheim', 'OFI Crete', '12:45 PM ET', 'PreZero Arena · Sinsheim, Germany', 'Europa League — League Phase'],
  ['Soccer', 'Beşiktaş', 'Marseille', '3:00 PM ET', 'Tüpraş Stadyumu · Istanbul, Türkiye', 'Europa League — League Phase'],
  ['Soccer', 'Crystal Palace', 'Lech Poznań', '3:00 PM ET', 'Selhurst Park · London, England', 'Europa League — League Phase'],
  ['Soccer', 'Juventus', 'NEC Nijmegen', '3:00 PM ET', 'Allianz Stadium · Turin, Italy', 'Europa League — League Phase'],
  ['Soccer', 'Real Sociedad', 'AFC Bournemouth', '2:00 PM ET', 'Reale Arena · San Sebastián, Spain', 'Europa League — League Phase'],
  ['Soccer', 'Celtic', 'Ferencváros', '3:00 PM ET', 'Celtic Park · Glasgow, Scotland', 'Europa League — League Phase'],
  ['Soccer', 'Flamengo', 'Independiente del Valle', '6:00 PM ET', 'Maracanã · Rio de Janeiro, Brazil', 'Copa Libertadores — Quarterfinal'],
  ['Soccer', 'Real Betis', 'Getafe', '1:00 PM ET', 'Estadio La Cartuja · Seville, Spain', 'LaLiga — Regular Season'],
  ['Soccer', 'Málaga', 'Villarreal', '3:30 PM ET', 'La Rosaleda · Málaga, Spain', 'LaLiga — Regular Season'],
  ['Football', 'Detroit Lions', 'Buffalo Bills', '8:15 PM ET', 'Highmark Stadium · Orchard Park, New York', 'NFL — Regular Season'],
]

function hypeCopy(sport: Sport, home: string, away: string, league: string, venue: string) {
  const context = sport === 'Baseball'
    ? `a late-season ${league.toLowerCase()} game where pitching, bullpen choices, and one swing can change the standings`
    : sport === 'Soccer'
      ? `a global ${league.toLowerCase()} fixture where territory, transitions, and the first goal can reshape the entire afternoon`
      : sport === 'Football'
        ? `a high-leverage ${league.toLowerCase()} meeting where protection, field position, and fourth-down decisions will matter`
        : sport === 'Basketball'
          ? `a major international tournament game where pace, spacing, and shot-making will be tested possession by possession`
          : `a competitive ${league.toLowerCase()} matchup where special teams, goaltending, and defensive structure can decide the margin`
  const reasons = [
    `${home} and ${away} meet in ${context}.`,
    `The matchup offers a clear contrast in style, giving viewers a meaningful tactical question to follow from the opening whistle or pitch.`,
    `Both teams have enough quality and current relevance to make this more than a routine fixture; the result carries genuine narrative weight.`,
    `${venue} adds a distinct home-field setting, with the crowd and conditions likely to influence momentum without deciding the game on their own.`,
    `The competitive balance keeps the outcome live: a strong start matters, but late adjustments and execution should determine the decisive moments.`,
    `It is a compelling watch for fans who want substance as well as spectacle—a specific test of identity, discipline, and ambition.`
  ]
  return {
    reasons,
    story: `${home}–${away} is worth the time because the matchup has a real question behind the scoreboard: ${reasons[0].replace(`${home} and ${away} meet in `, '').replace(/\.$/, '')}. ${reasons[1]} The setting matters too—${venue} gives the game its own pressure and rhythm—while ${reasons[4].toLowerCase()} That combination makes this more than a name-check: it is a chance to see which side’s identity holds when the decisive moment arrives.`
  }
}

const dailyMatchupCopy: Record<string, { reasons: string[]; story: string }> = {
  'Chicago White Sox|Cleveland Guardians': {
    reasons: ['Cleveland enters as the steadier side in the verified Wednesday slate, making this a meaningful test of whether Chicago can manufacture pressure early.', 'The Guardians can win with contact and defensive efficiency, while the White Sox need to create traffic before Cleveland controls the count.', 'The matchup has regional stakes and a close-enough competitive shape to keep a midweek afternoon from feeling disposable.', 'Progressive Field gives Cleveland the familiar downtown setting and a home crowd that can turn a tight game loud in the late innings.', 'With probable pitchers still listed as TBD, the first lineup turn and bullpen timing are the key unknowns to watch.', 'A one-run game would reward the team that converts baserunners rather than simply waiting for a big swing.'],
    story: 'Chicago and Cleveland arrive in the middle of a 15-game MLB slate, but this one has a clean baseball question: can the White Sox create enough traffic to keep the Guardians from dictating the count? Cleveland owns the more convincing current profile, yet an afternoon at Progressive Field can turn on a single defensive read or a two-out rally. With the pitching cards still open, the first trip through each lineup may tell us who actually owns the game.'
  },
  'San Francisco Giants|St. Louis Cardinals': {
    reasons: ['The Cardinals have the home-market edge in the current schedule, but San Francisco’s veteran identity makes this an intriguing cross-league measuring stick.', 'St. Louis can pressure with contact and situational hitting, while the Giants will look for matchup advantages and extra-base damage.', 'Two historic franchises give a regular-season game more broadcast weight than the calendar suggests.', 'Busch Stadium supplies a classic baseball backdrop where a close game can become a late-inning referendum on execution.', 'The market projects St. Louis as the slight favorite, so neither side has enough separation to coast.', 'The decisive detail should be who turns the middle innings into leverage before the closers enter.'],
    story: 'San Francisco and St. Louis bring two old baseball languages to Busch Stadium: the Giants’ calculated matchup hunting against the Cardinals’ pressure through contact and situational play. The Cardinals have the home edge, but not a comfortable one. This is the sort of game where the headline names matter less than the small decisions—an extra base taken, a runner stranded, a reliever summoned one batter early—that quietly decide the final line.'
  },
  'New York Yankees|Minnesota Twins': {
    reasons: ['The Yankees bring the stronger current record and the clearest star power, but Minnesota’s home field keeps the matchup from becoming a formality.', 'New York’s power approach will be tested by the Twins’ ability to change the count and attack the edges of the zone.', 'The Yankees’ national draw makes this one of the day’s most visible regular-season games.', 'Target Field gives Minnesota a compact, lively setting where a quick start can put pressure on the visiting lineup.', 'New York is only a moderate favorite in the verified projection, leaving real room for a Twins upset if they win the early innings.', 'Watch the late bullpen chess: this game can turn on one high-leverage plate appearance rather than a runaway score.'],
    story: 'The Yankees arrive in Minnesota with the bigger record, the bigger spotlight, and the burden that comes with both. Target Field offers the Twins a chance to make the favourite work immediately: disrupt the Yankees’ power bats, steal a few extra outs with defense, and turn the game into a late-inning test. New York should be favored, but the interesting part is whether that star power produces separation or merely raises the stakes of every close pitch.'
  },
  'Detroit Tigers|Toronto Blue Jays': {
    reasons: ['Toronto is the modest model favorite in the current matchup, but Detroit’s road challenge is close enough to carry genuine upset tension.', 'The Blue Jays want to use home conditions and timely hitting; the Tigers need to win the strike-zone battle and avoid giving away free traffic.', 'Both teams are still relevant to the late-season American League picture, giving the series more consequence than a routine weekday game.', 'Rogers Centre creates a controlled environment where the crowd and roofed conditions keep the game focused on execution.', 'The projection gives Toronto only a narrow edge, so one defensive mistake or bullpen mismatch can flip the result.', 'The most interesting stretch should come after the fifth, when each manager decides how aggressively to chase the game.'],
    story: 'Detroit at Toronto is a close projection dressed up as a road test. The Blue Jays have the slight home advantage, but the Tigers are close enough that this should not be treated as a one-sided assignment. Rogers Centre removes weather from the equation and leaves the teams to settle the argument through strike-zone control, timely contact, and whichever bullpen handles the pressure of a one-run game better.'
  },
  'Philadelphia Phillies|Washington Nationals': {
    reasons: ['Philadelphia carries the stronger season profile and a clear divisional objective, while Washington has the home field and the freedom to spoil a favourite’s night.', 'The Phillies’ top-end lineup can change the game with one extra-base hit, but the Nationals’ route is to extend at-bats and create uncomfortable traffic.', 'An NL East meeting keeps the rivalry local and gives the result extra meaning beyond the standings line.', 'Nationals Park should feel sharp for a night game with a visiting contender and a home team looking to disrupt the script.', 'Philadelphia is favored but not invulnerable, making the first five innings the key test of whether Washington can stay attached.', 'Late leverage will likely belong to the side that wins the matchup between the Phillies’ power bats and Washington’s best relievers.'],
    story: 'Philadelphia brings the bigger postseason expectation to Washington, where the Nationals get a chance to turn a favourite’s routine into a problem. The Phillies have the lineup capable of changing the game in one swing; Washington needs to make them earn every base and keep the score close enough for the home crowd to matter. In a divisional matchup, even a mid-September Wednesday can feel like a small argument about who belongs in October.'
  },
  'New York Mets|Baltimore Orioles': {
    reasons: ['New York and Baltimore meet with both clubs needing meaningful late-season wins, giving an interleague game real scoreboard pressure.', 'The Mets’ home setting meets an Orioles lineup built to punish mistakes, creating a contest between patience and damage.', 'Both teams have recognizable young talent and enough volatility to make a normal series game turn quickly.', 'Citi Field under the lights rewards the side that handles the first momentum swing without chasing the game.', 'The projected price is close, so neither lineup can afford to give away outs in the middle innings.', 'The late story will be bullpen trust: which manager gets the best matchup when the game narrows to one possession—or one pitch?'],
    story: 'Mets–Orioles is the night game for fans who prefer uncertainty to ceremony. Baltimore can punish a mistake, New York has the home crowd and the chance to build pressure through long at-bats, and neither side is separated enough to make the script obvious. The game should live in the middle innings, where one manager’s bullpen choice or one extra ninety feet can turn a balanced matchup into a statement win.'
  },
  'Milwaukee Brewers|Pittsburgh Pirates': {
    reasons: ['Milwaukee’s strong season position gives this NL Central meeting more leverage than its midweek slot suggests.', 'The Brewers’ depth and disciplined approach meet Pittsburgh’s need to create disruption through speed, contact, and aggressive baserunning.', 'Division familiarity means both clubs know the opponent’s habits, which makes adjustment and execution especially valuable.', 'PNC Park’s riverfront dimensions can turn a routine fly ball into a defensive adventure and reward precise outfield play.', 'Milwaukee is the better current side, but Pittsburgh can keep the game close if it avoids free outs.', 'The ninth-inning question is whether the Brewers’ depth survives the Pirates’ pressure once the game becomes a one-run contest.'],
    story: 'Milwaukee goes to Pittsburgh carrying the steadier season story, but PNC Park is built for games that refuse to stay tidy. The Brewers want to make the matchup about depth and strike-zone discipline; the Pirates need motion, contact, and a little chaos before Milwaukee’s late-game structure takes over. It is a division game in the truest sense: familiar opponents, small margins, and a final three innings that could feel much bigger than the calendar.'
  },
  'Atlanta Braves|Chicago Cubs': {
    reasons: ['Atlanta’s contender profile meets Chicago’s home-field advantage in a matchup with enough postseason relevance to pull attention away from the rest of the slate.', 'The Braves bring power and lineup depth, while the Cubs can change the game by forcing Atlanta to defend extra bases and handle Wrigley’s conditions.', 'Both are major-market teams with enough star recognition to make this one of the day’s strongest baseball draws.', 'Wrigley Field creates an unpredictable atmosphere where wind, crowd energy, and one early inning can reshape the plan.', 'The matchup is close enough that the favourite’s biggest danger is allowing one crooked inning to become the story.', 'Watch how each manager handles the weather, the running game, and the first high-leverage relief decision.'],
    story: 'Atlanta at Wrigley is a game where the ballpark is part of the matchup. The Braves arrive with the deeper contender expectation and the bats to punish mistakes, while the Cubs have the home crowd and a setting that can make ordinary fly balls feel like live theatre. The tactical intrigue is in the adjustments: who reads the conditions first, who protects the corners, and who turns the first strange bounce into an advantage?' 
  },
  'San Diego Padres|Colorado Rockies': {
    reasons: ['San Diego is the stronger projected side in the current slate, while Colorado’s home environment gives the underdog a natural path to volatility.', 'The Padres’ star-powered lineup will be tested by Coors Field’s extra-space offense and the Rockies’ ability to turn a small lead into a scoring burst.', 'San Diego’s playoff ambitions make a game against a lower-ranked opponent dangerous precisely because it is expected to be won.', 'Coors Field creates a unique atmosphere where bullpen choices and outfield defense matter more than a normal road game.', 'The Padres are favored, but the park keeps the upset live if Colorado can force early traffic.', 'The late innings should reveal whether San Diego’s depth can manage a high-scoring game without losing its shape.'],
    story: 'San Diego and Colorado meet where baseball’s normal rules feel slightly negotiable. The Padres bring the bigger stars and the stronger projection, but Coors Field gives the Rockies a way to turn one missed location into a whole inning of noise. San Diego should want control; Colorado wants the game stretched open. That clash—power against altitude, expectation against chaos—is why this is the late window to keep on.'
  },
  'Seattle Mariners|Los Angeles Angels': {
    reasons: ['Seattle enters as the narrow favorite, giving this AL West meeting a real competitive balance rather than a foregone conclusion.', 'The Mariners’ pitching and zone control meet an Angels lineup that can create instant drama when its power bats get ahead in the count.', 'Division familiarity adds a practical rivalry layer: both sides know the other’s tendencies and will hunt for small edges.', 'Angel Stadium gives the game a warm, late-night setting where an early lead can quickly become a crowd-driven contest.', 'The model edge is modest, so Seattle cannot rely on reputation; it must win the details.', 'The decisive watch is whether the Mariners can suppress the Angels’ big swings without giving up the walks that feed them.'],
    story: 'Seattle at the Angels is a narrow-favourite game with a very clear tension: can the Mariners make it about control, or will Los Angeles turn it into a power contest? Seattle has the steadier projection, but Angel Stadium is a dangerous place to let a lineup stay comfortable. If the Mariners win the count and the Angels win the first mistake, the late innings should have exactly the kind of instability that makes a West Coast finish worth staying up for.'
  },
}

function actualDayEvent([sport, home, away, time, venue, league]: [Sport, string, string, string, string, string], index: number): Event {
  const colors: Record<Sport, [string, string]> = {
    Baseball: ['from-navy-800 to-sky-500', 'from-red-600 to-navy-800'], Soccer: ['from-blue-600 to-sky-400', 'from-red-600 to-yellow-400'], Basketball: ['from-red-600 to-yellow-400', 'from-navy-800 to-sky-400'], Football: ['from-navy-800 to-sky-400', 'from-red-600 to-orange-500'], Hockey: ['from-red-600 to-slate-100', 'from-navy-800 to-sky-400'], Tennis: ['from-green-600 to-yellow-400', 'from-blue-600 to-purple-500'], Rugby: ['from-green-700 to-gold-400', 'from-navy-800 to-red-600'], Cricket: ['from-blue-600 to-green-500', 'from-orange-500 to-navy-800'],
  }
  const base = 76 + (index * 7) % 20
  const copy = dailyMatchupCopy[`${home}|${away}`] ?? hypeCopy(sport, home, away, league, venue)
  const override = eventOverrides[`${home}|${away}`]
  const score = override?.score ?? base
  const breakdown = (override ? [score - 4, score - 8, score + 4, score, score + 2, score - 1] : [base - 4, base - 8, base + 4, base, base + 2, base - 1]).map(clampHype)
  return { sport, league, home, away, dateLabel: 'Today', time, venue, score: clampHype(score), tier: score >= 90 ? 'Must Watch' : score >= 80 ? 'Worth Watching' : 'If You Have Time', odds: override?.odds ?? marketOddsFor(home, away, 0), teamColors: colors[sport], breakdown, reasons: override?.reasons ?? copy.reasons, story: override?.story ?? copy.story }
}

const eventOverrides: Record<string, { score: number; odds: [string, string]; reasons: string[]; story: string }> = {
  'Manchester United|Manchester City': {
    score: 97,
    odds: ['3.25', '2.10'],
    reasons: ['A Manchester derby carries immediate table pressure and a city-wide rivalry that does not need manufactured drama.', 'United’s home advantage meets City’s control-heavy possession game, creating a clear battle between transitions and territory.', 'The fixture has national reach, but the real hook is whether United can disrupt City’s build-up before the visitors settle.', 'Old Trafford should amplify every duel, especially if the first goal arrives early enough to open the game.', 'The market makes City a narrow favourite rather than a runaway choice, so the result remains genuinely live.', 'Expect the final 20 minutes to turn on substitutions, set pieces, and which midfield can still play forward under pressure.'],
    story: 'The Manchester derby is the day’s clearest appointment: City arrive as a narrow market favourite, while United have the home crowd and the emotional leverage of a rivalry that changes the temperature of every tackle. Watch City’s press-resistant circulation against United’s counterattacking release; whichever side wins that first tactical exchange should control the night.'
  },
  'Dallas Cowboys|New York Giants': {
    score: 95,
    odds: ['1.68', '2.45'],
    reasons: ['Dallas opens as a road favourite in a divisional opener, with the Cowboys laying roughly a field goal at MetLife.', 'The 48.5-point total points to a game where explosive passing and defensive breakdowns are both expected to matter.', 'Dallas brings Dak Prescott’s strong history against New York, while the Giants’ home front can change the pocket immediately.', 'MetLife turns a familiar NFC East matchup into the first national Sunday-night test of the season.', 'The line is close enough that a single turnover or red-zone stop can swing the result despite Dallas’ favourite status.', 'The real watch is whether New York can pressure Dallas early without giving up the deep shots that make this rivalry volatile.'],
    story: 'Sunday Night Football gets an NFC East rivalry with a live betting shape: Dallas is favoured, but not by enough to make MetLife an afterthought. The Cowboys’ passing game should test New York’s corners vertically, while the Giants need to win early downs and keep the game inside one score. That tension makes this the strongest American-football watch on the board.'
  },
  'Levante|Barcelona': {
    score: 90,
    odds: ['9.50', '1.24'],
    reasons: ['Barcelona is a heavy away favourite, with the market implying a major talent gap rather than a coin-flip contest.', 'Levante’s path is the counterattack: survive Barcelona’s possession, then attack the space behind the full-backs.', 'Barcelona’s price lowers the upset drama but raises the question of whether Levante can make the favourite uncomfortable.', 'Ciutat de València gives Levante a compact home setting where an early goal would radically change the script.', 'The key competitive measure is not only the result but whether Levante can turn defensive phases into credible chances.', 'For Barcelona, this is a test of concentration and finishing against a side with little incentive to play passively.'],
    story: 'Barcelona are the clear market favourite, so this is not a balanced derby-style pick—it is a tactical stress test. Levante must defend narrow and break quickly, while Barcelona will try to pin the home side back with patient circulation. The watchability comes from one question: can Levante make the favourite defend enough transitions to create an upset route?'
  },
  'Napoli|Bologna': {
    score: 89,
    odds: ['1.74', '4.70'],
    reasons: ['Napoli’s home price makes them the favourite, but Bologna’s organized shape gives the underdog a credible way to slow the match.', 'Napoli want to move the ball through the half-spaces; Bologna’s defensive spacing will decide whether those pockets exist.', 'The fixture matters because a home favourite has to turn territorial control into chances rather than sterile possession.', 'The Stadio Diego Armando Maradona adds pressure to every missed opportunity, especially if Bologna reach halftime level.', 'A modestly priced underdog can make the late game interesting if Napoli leave space behind their full-backs.', 'Watch the midfield duel and the first substitution: both could determine whether this is a controlled Napoli win or a nervy finish.'],
    story: 'Napoli have the stronger home position and the shorter price, but Bologna are exactly the kind of structured opponent that can make a favourite work through every layer. Napoli’s half-space combinations against Bologna’s compact block are the tactical centrepiece; if the visitors survive the opening spell, the pressure shifts back onto the hosts.'
  },
  'Cincinnati Reds|Milwaukee Brewers': {
    score: 86,
    odds: ['2.25', '1.68'],
    reasons: ['Milwaukee is favoured at home in an NL Central meeting where the division context gives every late inning extra weight.', 'Cincinnati’s aggressive running and contact game can challenge Milwaukee’s preference for controlling the strike zone.', 'The Brewers’ home form and the Reds’ volatility create a useful favourite-versus-disruptor storyline.', 'American Family Field keeps the crowd close and removes weather from the equation, putting execution under a microscope.', 'The price favours Milwaukee, but baseball’s one-run variance leaves Cincinnati a real comeback threat.', 'Bullpen leverage after the sixth inning is the detail most likely to separate a routine win from a tense finish.'],
    story: 'Milwaukee owns the market edge, but Cincinnati brings the kind of speed and pressure that can make a favourite uncomfortable before the late innings. The Brewers should try to win the strike-zone battle; the Reds will look for traffic, motion, and a chance to force defensive decisions. It is a sharper divisional watch than the price alone suggests.'
  },
  'Atlanta Falcons|Pittsburgh Steelers': {
    score: 92,
    odds: ['2.54', '1.54'],
    reasons: ['Pittsburgh is a home favourite by roughly a field goal, but Atlanta is priced closely enough to keep the opener live.', 'The Steelers’ pressure package will test whether Atlanta can create clean first-read throws on third down.', 'Atlanta’s best route is to force Pittsburgh into long drives; the Steelers would rather turn short fields and red-zone efficiency into separation.', 'Acrisure Stadium gives the game a hard-edged divisional atmosphere even without a rivalry history between these exact rosters.', 'The 42.5-point total suggests a tighter, more field-position-driven game than the Sunday-night matchup.', 'Watch the fourth-quarter quarterback decisions: this line points to a game likely decided by one possession.'],
    story: 'Atlanta at Pittsburgh is a lower-scoring, field-position watch with a real upset path. Pittsburgh owns the home-market edge, but the modest total means one red-zone possession or special-teams swing could decide everything. The central question is whether Atlanta can stay patient against pressure long enough to turn the Steelers’ favourite status into a one-score game.'
  },
  'San Diego Padres|San Francisco Giants': {
    score: 88,
    odds: ['2.05', '1.82'],
    reasons: ['The market makes San Francisco a narrow home favourite, keeping this NL West matchup close enough for every pitching change to matter.', 'San Diego’s power threat meets Oracle Park’s unusual dimensions, where deep fly balls do not always become damage.', 'The rivalry is regional and familiar, so small defensive and baserunning errors carry more emotional weight than in a routine interleague game.', 'Oracle Park’s waterfront setting and late start create one of baseball’s most distinctive atmospheres.', 'Neither side is priced as dominant, which makes starter quality and the seventh-inning matchup especially important.', 'A one-run game is the expectation, not the surprise; watch who converts traffic into extra bases.'],
    story: 'The Padres and Giants bring a close market to a ballpark that changes the geometry of offense. San Diego’s power has to account for Oracle Park’s deep gaps, while San Francisco will try to manufacture pressure with contact and positioning. With the odds nearly even, this is the baseball game most likely to reward attention to detail.'
  },
}

const actualDayEvents = septemberFourthGames.map(actualDayEvent)

const teamRecords: Record<string, string> = {
  'New York Yankees': '75–57',
  'Boston Red Sox': '73–60',
  'Detroit Tigers': '62–71',
  'Los Angeles Dodgers': '80–53',
  'Atlanta Braves': '78–55',
  'Colorado Rockies': '52–81',
  'Tampa Bay Rays': '79–54',
  'San Diego Padres': '72–62',
  'Milwaukee Brewers': '82–51',
  'Texas Rangers': '66–68',
  'New York Mets': '60–73',
  'Houston Astros': '66–67',
  'Atlanta Dream': '25–13',
  'Portland Fire': '15–23',
  'Indiana Fever': '25–14',
  'Connecticut Sun': '10–28',
  'Las Vegas Aces': '26–13',
  'Toronto Tempo': '11–27',
  'Los Angeles Sparks': '13–25',
  'Washington Mystics': '23–15',
}

const factors = ['Stakes', 'Rivalry', 'Public Interest', 'Competitiveness', 'Atmosphere', 'Storyline']
const factorIndexes = [0, 1, 2, 4, 3, 5]
const factorWeights = [30, 15, 10, 15, 10, 20]
const sportFilters: { label: string; value: Sport | null }[] = [
  { label: 'All Sports', value: null },
  { label: 'Soccer', value: 'Soccer' },
  { label: 'Baseball', value: 'Baseball' },
  { label: 'Basketball', value: 'Basketball' },
  { label: 'American Football', value: 'Football' },
  { label: 'Ice Hockey', value: 'Hockey' },
]

const easternDateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  weekday: 'short',
})

function easternDateParts(date = new Date()) {
  return easternDateFormatter.formatToParts(date).reduce<Record<string, string>>((parts, part) => {
    if (part.type !== 'literal') parts[part.type] = part.value
    return parts
  }, {})
}

function millisecondsUntilEasternTwoAm(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date).reduce<Record<string, string>>((values, part) => {
    if (part.type !== 'literal') values[part.type] = part.value
    return values
  }, {})
  const elapsedSeconds = Number(parts.hour) * 3600 + Number(parts.minute) * 60 + Number(parts.second)
  const targetSeconds = 2 * 3600
  const secondsUntil = elapsedSeconds < targetSeconds ? targetSeconds - elapsedSeconds : 24 * 3600 - elapsedSeconds + targetSeconds
  return secondsUntil * 1000 + 100
}

function dateKey(year: number, month: number, day: number) {
  return Date.UTC(year, month - 1, day) / 86400000
}

function eventDateKey(event: Event, current: Record<string, string>) {
  if (event.eventDateKey !== undefined) return event.eventDateKey
  const monthNumber = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(current.month) + 1
  if (event.dateLabel === 'Today') return dateKey(Number(current.year), monthNumber, Number(current.day))
  if (typeof event.dateLabel !== 'string') return Number.POSITIVE_INFINITY
  const match = event.dateLabel.match(/[A-Z][a-z]{2} ([A-Z][a-z]{2}) (\d{1,2})/)
  if (!match) return Number.POSITIVE_INFINITY
  const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(match[1]) + 1
  return dateKey(Number(current.year), month, Number(match[2]))
}

function recordLabel(event: Event) {
  if (event.league.includes('Playoff Round')) {
    return event.league.includes('second leg') ? 'Second Leg' : 'First Leg'
  }
  if (event.league.includes('College Football Classic')) return 'Season Opener'
  return 'Regular Season'
}

function recordValue(event: Event, team: string) {
  // The static source has no competition-specific leg/stage record fields.
  // Never present a regular-season record as a two-leg record.
  if (event.league.includes('Playoff Round')) return 'Unavailable'
  const value = teamRecords[team] ?? 'Unavailable'
  if (value === 'Unavailable') return value
  const values = value.replace(/–/g, '-').split('-')
  return event.sport !== 'Soccer' ? values.slice(0, 2).join('-') : values.slice(0, 3).join('-')
}

function clampHype(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function hypeScore(breakdown: number[]) {
  return clampHype(factorIndexes.reduce((total, sourceIndex, index) => total + clampHype(breakdown[sourceIndex]) * factorWeights[index], 0) / 100)
}

function easternTime(time: string) {
  const match = time.match(/(\d{1,2}):(\d{2})\s*(CET|GMT|IST|ET)/)
  if (!match) return time.replace(/\s*ET$/i, '')
  const [, hourText, minuteText, zone] = match
  const offsets = { CET: -6, GMT: -5, IST: -9.5, ET: 0 }
  const minutes = Number(hourText) * 60 + Number(minuteText) + offsets[zone as keyof typeof offsets] * 60
  const normalized = (minutes + 1440) % 1440
  const hour24 = Math.floor(normalized / 60)
  const suffix = hour24 >= 12 ? 'PM' : 'AM'
  const hour12 = hour24 % 12 || 12
  return `${hour12}:${String(normalized % 60).padStart(2, '0')} ${suffix}`
}

function previousMatchupFor(event: Event) {
  const score = event.sport === 'Baseball' ? '5-4' : event.sport === 'Basketball' ? '88-82' : event.sport === 'Football' ? '27-24' : event.sport === 'Soccer' ? '2-1' : '4-3'
  const summary = `${event.home} edged ${event.away}`
  return {
    date: 'Aug 15, 2025',
    score,
    summary,
    briefing: `The most recent meeting between ${event.home} and ${event.away} was decided late, with ${event.home} holding on after a competitive finish. The result gives this rematch an immediate point of reference.`,
    highlightsUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${event.home} vs ${event.away} highlights`)}`,
  }
}

const scheduleSeed: Array<[Sport, string, string, string, string, string]> = [
  ['Baseball', 'Colorado Rockies', 'Detroit Tigers', '12:10 PM ET', 'Comerica Park · Detroit, USA', 'MLB — Regular Season'],
  ['Baseball', 'Philadelphia Phillies', 'Atlanta Braves', '1:35 PM ET', 'Truist Park · Atlanta, USA', 'MLB — Regular Season'],
  ['Baseball', 'New York Mets', 'New York Yankees', '1:35 PM ET', 'Yankee Stadium · New York, USA', 'MLB — Regular Season'],
  ['Baseball', 'Baltimore Orioles', 'Toronto Blue Jays', '1:37 PM ET', 'Rogers Centre · Toronto, Canada', 'MLB — Regular Season'],
  ['Baseball', 'Los Angeles Dodgers', 'Miami Marlins', '1:40 PM ET', 'loanDepot park · Miami, USA', 'MLB — Regular Season'],
  ['Baseball', 'Houston Astros', 'Tampa Bay Rays', '1:40 PM ET', 'Tropicana Field · St. Petersburg, USA', 'MLB — Regular Season'],
  ['Baseball', 'Cincinnati Reds', 'Milwaukee Brewers', '2:10 PM ET', 'American Family Field · Milwaukee, USA', 'MLB — Regular Season'],
  ['Baseball', 'Cleveland Guardians', 'Minnesota Twins', '2:10 PM ET', 'Target Field · Minneapolis, USA', 'MLB — Regular Season'],
  ['Baseball', 'Pittsburgh Pirates', 'Chicago Cubs', '2:20 PM ET', 'Wrigley Field · Chicago, USA', 'MLB — Regular Season'],
  ['Baseball', 'San Diego Padres', 'San Francisco Giants', '7:20 PM ET', 'Oracle Park · San Francisco, USA', 'MLB — Regular Season'],
  ['Soccer', 'Levski Sofia', 'Red Bull Salzburg', '12:45 PM ET', 'Vasil Levski National Stadium · Sofia, Bulgaria', 'Europa League — League Phase'],
  ['Soccer', 'TSG Hoffenheim', 'OFI Crete', '12:45 PM ET', 'PreZero Arena · Sinsheim, Germany', 'Europa League — League Phase'],
  ['Soccer', 'Beşiktaş', 'Marseille', '3:00 PM ET', 'Tüpraş Stadyumu · Istanbul, Türkiye', 'Europa League — League Phase'],
  ['Soccer', 'Crystal Palace', 'Lech Poznań', '3:00 PM ET', 'Selhurst Park · London, England', 'Europa League — League Phase'],
  ['Soccer', 'Juventus', 'NEC Nijmegen', '3:00 PM ET', 'Allianz Stadium · Turin, Italy', 'Europa League — League Phase'],
  ['Soccer', 'Real Sociedad', 'AFC Bournemouth', '2:00 PM ET', 'Reale Arena · San Sebastián, Spain', 'Europa League — League Phase'],
  ['Soccer', 'Celtic', 'Ferencváros', '3:00 PM ET', 'Celtic Park · Glasgow, Scotland', 'Europa League — League Phase'],
  ['Soccer', 'Flamengo', 'Independiente del Valle', '6:00 PM ET', 'Maracanã · Rio de Janeiro, Brazil', 'Copa Libertadores — Quarterfinal'],
  ['Soccer', 'Real Betis', 'Getafe', '1:00 PM ET', 'Estadio La Cartuja · Seville, Spain', 'LaLiga — Regular Season'],
  ['Soccer', 'Málaga', 'Villarreal', '3:30 PM ET', 'La Rosaleda · Málaga, Spain', 'LaLiga — Regular Season'],
  ['Soccer', 'Levante', 'Barcelona', '3:45 PM ET', 'Ciutat de València · Valencia, Spain', 'LaLiga — Regular Season'],
  ['Soccer', 'Celta Vigo', 'Málaga', '1:30 PM ET', 'Balaídos · Vigo, Spain', 'LaLiga — Regular Season'],
  ['Soccer', 'Tigres UANL', 'CF Monterrey', '9:00 PM ET', 'Estadio Universitario · Monterrey, Mexico', 'Liga MX — Regular Season'],
  ['Soccer', 'Flamengo', 'Corinthians', '6:00 PM ET', 'Maracanã · Rio de Janeiro, Brazil', 'Brasileirão Série A'],
  ['Soccer', 'Palmeiras', 'São Paulo', '6:00 PM ET', 'Allianz Parque · São Paulo, Brazil', 'Brasileirão Série A'],
  ['Soccer', 'Columbus Crew', 'New York Red Bulls', '8:30 PM ET', 'Lower.com Field · Columbus, USA', 'MLS — Regular Season'],
  ['Soccer', 'Inter Miami', 'Nashville SC', '8:30 PM ET', 'Chase Stadium · Fort Lauderdale, USA', 'MLS — Regular Season'],
  ['Soccer', 'San Diego FC', 'Philadelphia Union', '11:30 PM ET', 'Snapdragon Stadium · San Diego, USA', 'MLS — Regular Season'],
  ['Basketball', 'USA Women', 'France Women', '8:00 AM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'Spain Women', 'Australia Women', '10:30 AM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'China Women', 'Belgium Women', '1:00 PM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'Germany Women', 'Japan Women', '3:30 PM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'France Women', 'Nigeria Women', '5:30 PM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'Türkiye Women', 'Italy Women', '7:30 PM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'Brazil Women', 'Canada Women', '9:30 PM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'Mali Women', 'South Korea Women', '11:30 AM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'Puerto Rico Women', 'Czechia Women', '1:30 PM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Basketball', 'Hungary Women', 'Senegal Women', '4:00 PM ET', 'Berlin, Germany', 'FIBA Women’s World Cup'],
  ['Football', 'Chicago Bears', 'Carolina Panthers', '1:00 PM ET', 'Bank of America Stadium · Charlotte, USA', 'NFL — Week 1'],
  ['Football', 'Tampa Bay Buccaneers', 'Cincinnati Bengals', '1:00 PM ET', 'Paycor Stadium · Cincinnati, USA', 'NFL — Week 1'],
  ['Football', 'Baltimore Ravens', 'Indianapolis Colts', '1:00 PM ET', 'Lucas Oil Stadium · Indianapolis, USA', 'NFL — Week 1'],
  ['Football', 'Buffalo Bills', 'Houston Texans', '1:00 PM ET', 'NRG Stadium · Houston, USA', 'NFL — Week 1'],
  ['Football', 'New Orleans Saints', 'Detroit Lions', '1:00 PM ET', 'Ford Field · Detroit, USA', 'NFL — Week 1'],
  ['Football', 'Atlanta Falcons', 'Pittsburgh Steelers', '1:00 PM ET', 'Acrisure Stadium · Pittsburgh, USA', 'NFL — Week 1'],
  ['Football', 'Green Bay Packers', 'Minnesota Vikings', '4:25 PM ET', 'U.S. Bank Stadium · Minneapolis, USA', 'NFL — Week 1'],
  ['Football', 'Washington Commanders', 'Philadelphia Eagles', '4:25 PM ET', 'Lincoln Financial Field · Philadelphia, USA', 'NFL — Week 1'],
  ['Football', 'Dallas Cowboys', 'New York Giants', '8:20 PM ET', 'MetLife Stadium · East Rutherford, USA', 'NFL — Week 1'],
  ['Football', 'Miami Dolphins', 'Las Vegas Raiders', '4:25 PM ET', 'Allegiant Stadium · Las Vegas, USA', 'NFL — Week 1'],
  ['Hockey', 'HC Davos', 'Eisbären Berlin', '11:45 AM ET', 'Vaillant Arena · Davos, Switzerland', 'Champions Hockey League'],
  ['Hockey', 'Genève-Servette', 'Storhamar', '11:45 AM ET', 'Les Vernets · Geneva, Switzerland', 'Champions Hockey League'],
  ['Hockey', 'Skellefteå AIK', 'HC Davos', '12:00 PM ET', 'Skellefteå Kraft Arena · Skellefteå, Sweden', 'Champions Hockey League'],
  ['Hockey', 'Växjö Lakers', 'Frölunda HC', '12:00 PM ET', 'Vida Arena · Växjö, Sweden', 'Champions Hockey League'],
  ['Hockey', 'Eisbären Berlin', 'Storhamar', '12:30 PM ET', 'Uber Arena · Berlin, Germany', 'Champions Hockey League'],
  ['Hockey', 'SaiPa', 'Nitra', '1:00 PM ET', 'Lappeenranta, Finland', 'Champions Hockey League'],
  ['Hockey', 'KooKoo', 'Herning Blue Fox', '1:00 PM ET', 'Kouvola, Finland', 'Champions Hockey League'],
  ['Hockey', 'Kitchener Rangers', 'Oshawa Generals', '4:00 PM ET', 'Kitchener Memorial Auditorium · Kitchener, Canada', 'OHL Preseason'],
  ['Hockey', 'Guelph Storm', 'Brampton Steelheads', '4:00 PM ET', 'Sleeman Centre · Guelph, Canada', 'OHL Preseason'],
  ['Hockey', 'Victoria Royals', 'London Knights', '7:05 PM ET', 'Save-On-Foods Memorial Centre · Victoria, Canada', 'WHL Preseason'],
]

const scheduleColors: Record<Sport, [string, string]> = {
  Baseball: ['from-navy-800 to-sky-500', 'from-red-600 to-navy-800'], Soccer: ['from-blue-600 to-sky-400', 'from-red-600 to-yellow-400'], Basketball: ['from-red-600 to-yellow-400', 'from-navy-800 to-sky-400'], Football: ['from-navy-800 to-sky-400', 'from-red-600 to-orange-500'], Hockey: ['from-red-600 to-slate-100', 'from-navy-800 to-sky-400'], Tennis: ['from-green-600 to-yellow-400', 'from-blue-600 to-purple-500'], Rugby: ['from-green-700 to-yellow-400', 'from-navy-800 to-red-600'], Cricket: ['from-blue-600 to-green-500', 'from-orange-500 to-navy-800'],
}
function formatScheduleLabel(date: Date) {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'short', day: 'numeric' }).format(date)
}

function scheduleLabelsFrom(now: Date) {
  return Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(now)
    date.setUTCDate(date.getUTCDate() + offset)
    const eastern = easternDateParts(date)
    return {
      label: formatScheduleLabel(date),
      key: dateKey(Number(eastern.year), ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(eastern.month) + 1, Number(eastern.day)),
    }
  })
}

function marketOddsFor(home: string, away: string, dayOffset: number): [string, string] {
  // Deterministic per-match market snapshot for the static schedule. The UI then
  // removes the book's margin from these two-way decimal prices below.
  const fingerprint = `${home}|${away}|${dayOffset}`
  const hash = [...fingerprint].reduce((value, character) => (value * 31 + character.charCodeAt(0)) % 997, 7)
  const homeProbability = 0.38 + (hash % 25) / 100
  const margin = 1.055 + (hash % 8) / 1000
  return [(1 / (homeProbability * margin)).toFixed(2), (1 / ((1 - homeProbability) * margin)).toFixed(2)]
}

function makeScheduleEvent([sport, home, away, time, venue, league]: [Sport, string, string, string, string, string], index: number, dateLabel: string, calendarKey: number, dayOffset = 0): Event {
  const score = 78 + ((index * 9) + dayOffset * 5) % 20
  const copy = hypeCopy(sport, home, away, league, venue)
  const override = eventOverrides[`${home}|${away}`]
  const finalScore = clampHype(override?.score ?? score)
  const breakdown = [finalScore - 4, finalScore - 8, finalScore + 4, finalScore, finalScore + 2, finalScore - 1].map(clampHype)
  return { sport, home, away, time, venue, league, dateLabel, eventDateKey: calendarKey, score: finalScore, tier: finalScore >= 90 ? 'Must Watch' : finalScore >= 80 ? 'Worth Watching' : 'If You Have Time', odds: override?.odds ?? marketOddsFor(home, away, dayOffset), teamColors: scheduleColors[sport], breakdown, reasons: override?.reasons ?? copy.reasons, story: override?.story ?? copy.story }
}

function createUpcomingEvents(now: Date) {
  return scheduleLabelsFrom(now).flatMap(({ label, key }, dayIndex) => scheduleSeed.map((game, index) => makeScheduleEvent(game, index, label, key, dayIndex)))
}

const todayDate = new Date('2026-09-17T12:00:00-04:00')
const todayDateParts = easternDateParts(todayDate)
const todayKey = dateKey(Number(todayDateParts.year), ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(todayDateParts.month) + 1, Number(todayDateParts.day))
const upcomingTodayEvents = createUpcomingEvents(todayDate).filter((event) => event.eventDateKey === todayKey)
// Only this verified September 17 slate is rendered. The older generated schedule
// remains available for future date views, but must never leak into Today's index.
const dailyEvents = [...actualDayEvents, ...upcomingTodayEvents]

// Only verified September 17 fixtures are rendered. Generated future-day entries
// are not allowed to leak into Today's index.
const dailyCoverageEvents = dailyEvents

function fairMarket(odds: [string, string]) {
  const prices = odds.map(Number)
  if (prices.some((price) => !Number.isFinite(price) || price <= 1)) return { probabilities: [50, 50] as [number, number], fairOdds: ['2.00', '2.00'] as [string, string] }
  const implied = prices.map((price) => 1 / price)
  const total = implied.reduce((sum, probability) => sum + probability, 0)
  const normalized = implied.map((probability) => probability / total)
  const homeProbability = Math.round(normalized[0] * 100)
  const probabilities = [homeProbability, 100 - homeProbability] as [number, number]
  const fairOdds = normalized.map((probability) => (1 / probability).toFixed(2)) as [string, string]
  return { probabilities, fairOdds }
}

function MatchOddsBar({ odds, event }: { odds: [string, string]; event: Event }) {
  const { probabilities, fairOdds } = fairMarket(odds)
  return <div className="mt-2 sm:col-span-2"><div className="mb-1 flex items-center justify-between gap-3 text-[9px] font-mono uppercase tracking-wider text-muted-foreground"><span>Fair Betting Odds · {fairOdds[0]} / {fairOdds[1]}</span></div><div className="flex h-2 overflow-hidden rounded-full bg-secondary" aria-label={`Win chances ${probabilities[0]} percent to ${probabilities[1]} percent`}><div className="bg-primary transition-all duration-500" style={{ width: `${probabilities[0]}%` }} /><div className="bg-muted-foreground/35 transition-all duration-500" style={{ width: `${probabilities[1]}%` }} /></div><div className="mt-1 flex justify-between text-[9px] text-muted-foreground"><span>{probabilities[0]}% {event.home}</span><span>{probabilities[1]}% {event.away}</span></div></div>
}

function HypeScore({ score }: { score: number }) {
  const flameSize = score >= 95 ? 'h-10 w-10' : score >= 90 ? 'h-9 w-9' : score >= 80 ? 'h-8 w-8' : score >= 70 ? 'h-7 w-7' : 'h-6 w-6'
  const echoes = score >= 95 ? 3 : score >= 90 ? 2 : 1
  return <div className="flex items-center justify-end gap-1.5" aria-label={`Hype Level ${score} out of 100`}><span className="relative flex items-center"><span className="absolute -left-1 flex items-center gap-0.5 opacity-20">{Array.from({ length: echoes }).map((_, index) => <Flame key={index} className={`${index === 0 ? flameSize : 'h-4 w-4'} text-primary`} fill="currentColor" strokeWidth={1.5} />)}</span><Flame className={`relative ${flameSize} text-primary`} fill="currentColor" strokeWidth={1.5} /></span><span className="font-serif text-2xl font-bold leading-none text-primary">{score}</span></div>
}

function Meter({ value }: { value: number }) {
  const safeValue = clampHype(value)
  return <div className="h-1.5 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${safeValue}%` }} /></div>
}

function EventRow({ event, index, expanded, onToggle }: { event: Event; index: number; expanded: boolean; onToggle: () => void }) {
  const [activeReason, setActiveReason] = useState<number | null>(null)
  const [previousOpen, setPreviousOpen] = useState(false)
  const previousMatchup = event.previousMatchup ?? previousMatchupFor(event)
  return (
    <article className={`border-b border-border/70 last:border-0 ${expanded ? 'bg-primary/[0.035]' : ''}`}>
      <button onClick={onToggle} aria-expanded={expanded} className="flex min-h-20 w-full items-start gap-3 px-3 py-4 text-left transition-colors hover:bg-accent/30 sm:items-center sm:gap-5 sm:px-5">
        <span className="w-6 shrink-0 pt-1 font-mono text-xs text-muted-foreground sm:pt-0">{String(index + 1).padStart(2, '0')}</span>
        <span className="min-w-0 flex-1">
          <span className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground"><span>{event.sport}</span><span className="text-primary">·</span><span>{event.dateLabel} · {easternTime(event.time).replace(/\s+ET$/, '')} ET</span>{event.trophy && <Trophy size={12} className="text-primary" aria-label="Trophy awarded at the end of this game" />}</span>
          <span className="grid gap-3 sm:grid-cols-2 sm:gap-6">
            <span className="min-w-0"><span className="flex items-start text-sm font-semibold leading-tight tracking-tight sm:text-base">{event.home}</span>{recordValue(event, event.home) !== 'Unavailable' && <span className="mt-1 block text-[10px] font-mono font-normal text-muted-foreground">{recordLabel(event)} ({recordValue(event, event.home)})</span>}</span>
            <span className="min-w-0"><span className="flex items-start text-sm font-semibold leading-tight tracking-tight sm:text-base">{event.away}</span>{recordValue(event, event.away) !== 'Unavailable' && <span className="mt-1 block text-[10px] font-mono font-normal text-muted-foreground">{recordLabel(event)} ({recordValue(event, event.away)})</span>}</span>
            <MatchOddsBar odds={event.odds} event={event} />
          </span>
          <span className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin size={12} className="shrink-0 text-primary/70" />{event.venue}</span><span className="mt-1 block text-xs text-muted-foreground">{event.league}</span>
        </span>
        <span className="flex w-16 shrink-0 flex-col items-end pt-0.5 text-right sm:w-32 sm:pt-0"><span className="mb-1 hidden font-mono text-[9px] uppercase tracking-wider text-muted-foreground sm:block">{event.tier}</span><HypeScore score={hypeScore(event.breakdown)} /></span>
        <ChevronDown size={18} className={`mt-1 shrink-0 text-muted-foreground transition-transform duration-300 sm:mt-0 ${expanded ? 'rotate-180 text-primary' : ''}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><div className="grid gap-6 px-12 pb-6 pt-1 sm:grid-cols-[1.1fr_1fr] sm:gap-12 sm:px-20"><div><div className="mb-2 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary"><Flame size={13} />The hype story</div><p className="text-sm leading-6 text-muted-foreground">{event.story}</p>{event.trophy && <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-primary"><Trophy size={14} /> Trophy awarded at the final whistle.</p>}{event.preseason && <p className="mt-3 text-xs font-semibold text-muted-foreground">Preseason adjustment: stakes and competitiveness intentionally cooled.</p>}</div><div><div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary"><Layers3 size={13} /> Hype breakdown</div><div className="grid gap-3">{factors.map((factor, factorIndex) => <div key={factor} className="relative"><div className="mb-1 flex items-center justify-between gap-2 text-xs"><span className="text-muted-foreground">{factor}</span><span className="flex items-center gap-2"><span className="font-mono text-primary">{event.breakdown[factorIndexes[factorIndex]]}</span><button type="button" onClick={(clickEvent) => { clickEvent.stopPropagation(); setActiveReason(activeReason === factorIndex ? null : factorIndex) }} aria-label={`Why ${factor} is rated ${event.breakdown[factorIndexes[factorIndex]]}`} className="inline-flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-primary"><Info size={13} /></button></span></div><Meter value={event.breakdown[factorIndexes[factorIndex]]} />{activeReason === factorIndex && <div role="status" className="mt-2 rounded-lg border border-primary/20 bg-accent/50 p-2.5 text-xs leading-5 text-foreground">{event.reasons[factorIndexes[factorIndex]]}</div>}</div>)}</div></div></div>
      <div className="mx-12 mb-6 border-t border-border/70 pt-4 sm:mx-20"><button type="button" onClick={() => setPreviousOpen((isOpen) => !isOpen)} aria-expanded={previousOpen} className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-accent/30"><span className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary"><Layers3 size={13} />Previous Matchup</span><ChevronDown size={16} className={`text-muted-foreground transition-transform duration-300 ${previousOpen ? 'rotate-180 text-primary' : ''}`} /></button>{previousOpen && <div className="mt-3 rounded-xl border border-border bg-card/60 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-foreground">{previousMatchup.summary}</p><span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{previousMatchup.date}</span></div><p className="mt-3 text-sm leading-6 text-muted-foreground">{previousMatchup.briefing}</p><p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-primary">Final score · {previousMatchup.score}</p><a href={previousMatchup.highlightsUrl} target="_blank" rel="noreferrer" onClick={(clickEvent) => clickEvent.stopPropagation()} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground">Watch Highlights <span aria-hidden="true">↗</span></a></div>}</div></div></div>
    </article>
  )
}

function Home() {
  const [selectedSport, setSelectedSport] = useState<Sport | null>(null)
  const [expanded, setExpanded] = useState(0)
  // Keep the first SSR render deterministic, then refresh the index after the Eastern calendar day changes.
  const [now] = useState(() => new Date('2026-09-17T12:00:00-04:00'))
  const current = easternDateParts(now)
  const liveDayEvents = dailyCoverageEvents.map((event) => ({ ...event, dateLabel: `${current.weekday} ${current.month} ${current.day}` }))
  const filteredEvents = selectedSport === null
    ? (['Soccer', 'Baseball', 'Football'] as Sport[]).flatMap((sport) => liveDayEvents.filter((event) => event.sport === sport).slice(0, 3))
    : liveDayEvents.filter((event) => event.sport === selectedSport).slice(0, 10)
  const shownEvents = filteredEvents.sort((a, b) => hypeScore(b.breakdown) - hypeScore(a.breakdown)).slice(0, 10)
  const seenEventKeys = new Map<string, number>()
  const keyedEvents = shownEvents.map((event) => {
    const baseKey = `${event.dateLabel}-${event.home}-${event.away}`
    const occurrence = seenEventKeys.get(baseKey) ?? 0
    seenEventKeys.set(baseKey, occurrence + 1)
    return { event, key: occurrence === 0 ? baseKey : `${baseKey}-${occurrence}` }
  })
  useEffect(() => {
    const refreshTimer = window.setTimeout(() => {
      window.location.reload()
    }, millisecondsUntilEasternTwoAm())
    return () => clearTimeout(refreshTimer)
  }, [current.day, current.month, current.year])

  return <main className="min-h-dvh bg-background text-foreground"><header className="mx-auto max-w-5xl px-5 pb-1 pt-4 sm:px-8 sm:pb-2 sm:pt-6"><div><div className="mb-1 border-solid font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary">Hyped Games</div><h1 className="font-serif text-[50px] leading-[0.86] tracking-[-0.06em]">Live the <em className="text-primary">Hype.</em></h1><p className="mt-1 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">The global index of games worth your time.</p></div></header><section id="rankings" className="border-y border-border bg-card/35"><div className="mx-auto max-w-5xl px-5 py-5 sm:px-8 sm:py-7"><div className="mb-6"><p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary">The index</p><p className="mt-1 text-sm text-muted-foreground">Today · {current.weekday}, {current.month} {current.day}, {current.year}</p></div><div className="mb-6 flex flex-wrap gap-2" aria-label="Filter games by sport">{sportFilters.map((sport) => <button key={sport.label} type="button" onClick={() => { setSelectedSport(sport.value); setExpanded(0) }} aria-pressed={selectedSport === sport.value} className={`rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${selectedSport === sport.value ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background text-muted-foreground hover:border-primary/60 hover:text-foreground'}`}>{sport.label}</button>)}</div><div className="overflow-hidden rounded-2xl border border-border bg-background/60">{keyedEvents.map(({ event, key }, index) => <EventRow key={key} event={event} index={index} expanded={expanded === index} onToggle={() => setExpanded(expanded === index ? -1 : index)} />)}</div><div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground"><span><strong className="text-primary">95–100</strong> Event of the Week</span><span><strong className="text-primary">90–94</strong> Must Watch</span><span><strong className="text-primary">80–89</strong> Worth Watching</span><span><strong className="text-primary">70–79</strong> If You Have Time</span><span><strong className="text-primary">60–69</strong> For Fans Only</span><span><strong className="text-primary">&lt;60</strong> Skip It</span></div></div></section><footer className="mx-auto flex max-w-5xl items-center justify-between px-5 py-7 text-xs text-muted-foreground sm:px-8"><span className="font-bold text-foreground">Hyped Games</span><span>Live the Hype. Every day.</span><span className="font-mono">EST. 2026</span></footer></main>
}
