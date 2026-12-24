// ─── How to add images / videos to a project gallery ────────────────────────
//
// 1. Drop your files into /public/projects/<slug>/media/
//    e.g. /public/projects/fasttrack/media/queue-screen.webp
//
// 2. Add a `gallery` array to the project object:
//
//    gallery: [
//      { type: 'image', src: '/projects/fasttrack/media/queue-screen.webp', caption: 'Queue view' },
//      { type: 'image', src: '/projects/fasttrack/media/admin-dashboard.webp' },
//      { type: 'video', src: '/projects/fasttrack/media/demo.mp4', caption: 'Demo clip', poster: '/projects/fasttrack/media/demo-poster.webp' },
//    ],
//
// 3. For the demo video embed (YouTube / Loom), use `videoEmbedUrl` instead:
//    videoEmbedUrl: 'https://www.youtube.com/embed/VIDEO_ID',
//
// If neither field is set, those sections simply don't appear on the page.
// ─────────────────────────────────────────────────────────────────────────────

export interface GalleryItem {
  type: 'image' | 'video';
  src: string;
  caption?: string;
  /** Videos only: the still shown until it plays. The file isn't downloaded before that. */
  poster?: string;
}

/** One piece of a project section, in reading order. Text supports [links](url) and `code`. */
export interface Figure {
  type: 'figure';
  src: string;
  alt: string;
  caption: string;
  plain?: boolean;
}

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | Figure
  /** Two tall pictures side by side. */
  | { type: 'row'; figures: Figure[] }
  /** The hackOS commits and tokens of every week, from hackos-weeks.ts. */
  | { type: 'weeks'; alt: string };

/** A labelled part of the page, laid out like Overview and Details. */
export interface Section {
  label: string;
  blocks: Block[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  highlights: string[];
  /** Longer write-up under Overview, for projects with a story to tell. */
  sections?: Section[];
  tags: string[];
  github?: string;
  url?: string;
  videoEmbedUrl?: string;
  gallery?: GalleryItem[];
  /** Picture for the share image, when the cover doesn't survive the crop. */
  share?: string;
  year: number;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    "slug": "hackos",
    "title": "hackOS",
    "description": "The platform we'll run HackUDC 2027 on. It replaces the six tools we used last time.",
    "longDescription": "On the Sunday of HackUDC 2026, more than 120 teams had to present their projects in 12 rooms. What told them when and where was [FastTrack](/projects/fasttrack). Jorge Teixeira had started it a few weeks before, and I made the queue in about three nights, during the event itself. Its last big commit was from 7:12 that same morning. I spent the judging staring at the dashboard, checking every few minutes that it was still alive.^[The whole story of that weekend is in [this post](/blog/behind-the-scenes-hackudc-2026).]\n\nhackOS is what came after. It was going to be a better FastTrack and it got a bit out of hand. Now you also use it to apply, to get in, to have lunch, to upload your project and to ask for help. It's a web app and a mobile app, and HackUDC 2027, from February 26th to 28th, will be the first event we run on it.^[We were 437 participants in 2026, and we want to get to 500.] So nothing you're about to read has been through a real weekend yet.\n\nThe code is public, under the AGPL,^[The code, but not the drawings, the mascots and the logos. Those belong to GPUL, as part of the HackUDC brand.] and you can get the app on the [App Store](https://apps.apple.com/app/id6790912214) and on [Google Play](https://play.google.com/store/apps/details?id=com.hackudc.os).",
    "highlights": [
      "Web, iOS and Android",
      "In Spanish, Galician and English",
      "Queues that know when a team is busy in another room",
      "Tickets in Apple Wallet and Google Wallet",
      "Scanners that work without wifi",
      "Project submissions, gallery and winners",
      "Help desk, sponsor portal and TVs"
    ],
    "sections": [
      {
        "label": "What went wrong",
        "blocks": [
          {
            "type": "p",
            "text": "FastTrack held up that Sunday, and more than 120 projects got judged with it. For something made in about three nights, with no load test and barely any sleep, I'm still proud of it. But there's only so much you can do in three nights, and when it was over the judges told us what had gone wrong. If a team forgot to come up, there was no way to put it back in the queue. If someone pressed the button twice, it could call a different team. If there were several judges in a room, the first one to open the form won, and the others were locked out or wrote over each other without knowing.^[Each participant's tab also asked for its position every four seconds. In the rush before the deadline, that slowed down the judges' screen.]"
          },
          {
            "type": "p",
            "text": "And the hardest part, which was not calling a team that was already in another room, it did terribly. That's not something you get right at five in the morning."
          },
          {
            "type": "p",
            "text": "It was also only one of six tools. The run of show was in a spreadsheet, the schedule and the sponsors were in Directus, the projects on Devpost and the numbers in Grafana, and for check-ins and meals the staff had [an app](/projects/hackudc-app) that I'd worked on too. The schedule and the challenges had to be typed in more than one place."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/tools-to-platform.webp",
            "alt": "Diagram. On the left, the tools from 2026: Google Sheets, Directus, FastTrack, a staff app, Grafana and Devpost. On the right, the part of hackOS that replaces each one.",
            "caption": "The tools we had in 2026 and what replaces each one"
          },
          {
            "type": "p",
            "text": "When I explained this at CoruñaWTF, the slide with all the logins had an exploding head on it.^[[The talk](/blog/organizing-an-event-for-600-people), with the slides.] For the launch film we went with an avalanche of hexagons falling on a spreadsheet, which is more or less the same idea."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/spreadsheet.webp",
            "alt": "A pile of coloured hexagons on top of a spreadsheet full of errors.",
            "caption": "A frame from the launch film"
          }
        ]
      },
      {
        "label": "A whiteboard",
        "blocks": [
          {
            "type": "p",
            "text": "The event ended on a Sunday. On Monday I'd already created a repo for hackOS, and on Thursday we were in front of a whiteboard, writing down everything it should do."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/whiteboard.webp",
            "alt": "A whiteboard titled HackOS with three lists in Spanish, in red: a sponsor portal, tickets, entries and exits, meals, turns for the teams, a judges' panel, TVs and a mentor portal. In a corner, a drawing of a grapefruit that says I'm a grapefruit.",
            "caption": "March 5th, 2026. The grapefruit is not a feature"
          },
          {
            "type": "p",
            "text": "Most of what's on it exists now. The last line of the middle column says \"mentors: I'm on my way\", and today that's a button in the help desk, with those same words. The first line of that column says \"import Devpost\", and we'll get to that one."
          },
          {
            "type": "p",
            "text": "Victor, Siyuan and Paula, from GPUL, helped me think through the first version of the database.^[Paula is also the best first woman president GPUL has ever had.] There was a sponsor, with a challenge, with its rooms and its queue. In the end it went a very long way from there. The database has 139 tables now."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/whiteboard-queue.webp",
            "alt": "The same whiteboard covered in boxes and arrows. In blue, the sponsor, the challenge, its rooms, the project and the review. In red, notes about how to keep the queue in memory.",
            "caption": "The same whiteboard, a while later. In blue, the database"
          }
        ]
      },
      {
        "label": "This time for real",
        "blocks": [
          {
            "type": "p",
            "text": "That first attempt lasted a month. The repos had names like `hackos-monorepo-ahorasi`, and \"ahora sí\" is Spanish for \"this time for real\". It wasn't. In May I started again, in Go, and in June I stopped again. Today's hackOS is all TypeScript. Its first commit is from July 3rd at 21:50, and it says \"bring in all planning/misc from previos attempts\", typo included."
          },
          {
            "type": "p",
            "text": "What survived from the other attempts was the plan. We'd turned what the judges told us into user stories. There are 74 now, and most commits say which one they're for. One line in the first version of that plan said: \"The queue block is non-negotiable. FastTrack must improve; the rest is optional.\" The rest is most of the app by now."
          },
          {
            "type": "p",
            "text": "By the second day there was a first version of the login, the queue, the applications and the notifications. The mobile app started on July 14th and got to the App Store on September 8th. Since July 3rd there have only been 18 days without a commit.^[The day of the week with the most commits is Sunday. And 296 of them are from between midnight and one in the morning.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/app-web.webp",
            "alt": "Several screens of the web app: the project gallery, the calendar, the people list, roles, statistics, a project, the company portal and the judging screen.",
            "caption": "Some screens of the web app. All the names are made up^[By the way, the lovely crab and the lovely shrimp come from [the HackUDC 2027 website](/projects/hackudc-2027). They're by Nuria, our amazing designer and the hand behind the original drawings.]"
          }
        ]
      },
      {
        "label": "Getting a place",
        "blocks": [
          {
            "type": "p",
            "text": "Let's say you want to come. You fill in a form on the web with what you study, what you'd like to build, your T-shirt size and what you can't eat."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/apply.webp",
            "alt": "The application form on the web, with questions about the person, a button to upload a CV, the T-shirt size and dietary restrictions.",
            "caption": "The form, with made-up answers"
          },
          {
            "type": "p",
            "text": "When you send it, you get Emilia on a pirate ship. Emilia is a seagull, one of the mascots of this edition, and she's all over the web app. If you open a page that doesn't exist, she's the one who's lost, and if nobody needs help she's asleep in the help desk."
          },
          {
            "type": "p",
            "text": "On our side, we read each application with the CV next to it and score it from 0 to 5. hackOS warns us when it looks like the same person has applied twice. What we decide stays with us until we send it, so nobody finds out by accident. There's also a waitlist."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/application-review.webp",
            "alt": "The CV of an applicant on the left, the panel to score it from 0 to 5 below, and the answers on the right.",
            "caption": "Reviewing an application"
          },
          {
            "type": "p",
            "text": "If you get a place, we send you an email, and you confirm on the web before a deadline."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/confirm-place.webp",
            "alt": "The page of an accepted application. Emilia has a present next to her, and there are two buttons, one to confirm the place and one to decline it.",
            "caption": "You have until the deadline to say if you're coming"
          },
          {
            "type": "p",
            "text": "When you confirm, your ticket shows up right there, and you can add it to Apple Wallet or Google Wallet.^[Getting GPUL into the Apple Developer Program took weeks of calls. That story is in [the 2026 post](/blog/behind-the-scenes-hackudc-2026) too.]"
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackos/media/emilia-ship.webp",
                "alt": "Emilia, a seagull with a pirate hat, on a small ship with the HackUDC flag.",
                "caption": "When you apply"
              },
              {
                "type": "figure",
                "src": "/projects/hackos/media/place-confirmed.webp",
                "alt": "The page after confirming a place, on a phone, with the buttons for Apple Wallet and Google Wallet and a QR code.",
                "caption": "When you confirm"
              }
            ]
          },
          {
            "type": "p",
            "text": "That's also when you can log in to the mobile app. The first time, it shows you the food details the kitchen is going to use, so you can tell us if something has changed, and it asks what you want to be notified about."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackos/media/first-open-diet.webp",
                "alt": "The mobile app asking to check the food details, with gluten and lactose as intolerances.",
                "caption": "What the kitchen will go by"
              },
              {
                "type": "figure",
                "src": "/projects/hackos/media/first-open-notifications.webp",
                "alt": "The mobile app with switches for announcements, activity reminders and challenges.",
                "caption": "What you want to hear about"
              }
            ]
          }
        ]
      },
      {
        "label": "The weekend",
        "blocks": [
          {
            "type": "p",
            "text": "At the door we scan your ticket and give you an NFC wristband, and from then on the wristband is what we scan. The scanner is in the same app everyone has, so volunteers use their own phones."
          },
          {
            "type": "p",
            "text": "At lunch it shows what you can't eat and whether you've already had lunch. If you have, it doesn't say no. The first version of that user story had the message written in it, something like \"careful, this person has already eaten X times, do you let them have seconds?\", and it still works like that. Whoever is serving decides."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/app-staff.webp",
            "alt": "Three iPhones with the scanner: the door, with 431 people checked in, a confirmed lunch for someone with gluten and lactose intolerance, and the lunch counter.",
            "caption": "The scanner, at the door and at lunch"
          },
          {
            "type": "p",
            "text": "The schedule is on the web, on the TVs and on your phone, where you can turn on a reminder for the things you want to go to."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/schedule.webp",
            "alt": "The calendar on the web, the schedule on a phone and a workshop with its reminder turned on. Emilia is asleep next to an alarm clock.",
            "caption": "The schedule, with a reminder for a workshop"
          },
          {
            "type": "p",
            "text": "If you get stuck, you can ask for help from the app. You explain the problem and say which table you're at. The mentors who are in the building and know about that topic get a notification, and when one of them presses \"I'm on my way\", you can see who's coming."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/help-request.webp",
            "alt": "Three open help requests on the web, and one of them on the phone of the person who sent it.",
            "caption": "A help request, on the web and on the phone"
          },
          {
            "type": "p",
            "text": "We control all the TVs from one page. They can show the rooms, the schedule, the sponsors, the wifi password or the commits of each project.^[And in Spanish, Galician or English. The language changes on all of them at once.] There's also a graph of who has met whom, made by [migueldeoleiros](https://github.com/migueldeoleiros). It grows when people scan each other's badges to save their contacts, and you're only in it if you share your profile."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/tv-control.webp",
            "alt": "The page that controls the TVs, next to a TV with commits, a graph of people, the most active projects and the schedule.",
            "caption": "Choosing what the TVs show"
          },
          {
            "type": "p",
            "text": "Everything we scan adds up to an estimate of how long each person was there. Students need that to justify their ECTS credits, so if you've been there for enough hours you can download a certificate, and anyone can check that it's real."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackos/media/contacts.webp",
                "alt": "The contacts screen of the app with two people saved, and Emilia waving from a train.",
                "caption": "The people you meet"
              },
              {
                "type": "figure",
                "src": "/projects/hackos/media/certificate.webp",
                "alt": "A certificate of attendance from GPUL, and Emilia with a graduation cap holding a diploma.",
                "caption": "The certificate, with a made-up name"
              }
            ]
          }
        ]
      },
      {
        "label": "If the wifi dies",
        "blocks": [
          {
            "type": "p",
            "text": "The wifi can go down in the middle of lunch, and we can't leave hundreds of people standing there until it's back. So the scanner works like someone with a notebook. It writes every meal down on the phone first, with a number, and then it tries to tell the server."
          },
          {
            "type": "p",
            "text": "If the server doesn't answer,^[It can also be the server that goes down. For the phone it's the same.] the phone keeps the note and tries again later with the same number. That way, if the server had heard it the first time and it was the answer that got lost, it can tell that it's the same lunch and doesn't count it twice."
          },
          {
            "type": "figure",
            "src": "/blog/organizing-an-event-for-600-people/media/talk-wifi-slide.webp",
            "alt": "Dani on a stage next to a slide that asks what happens if the wifi goes down, with a diagram of three scanners and a server.",
            "caption": "Explaining it at CoruñaWTF, in Spanish"
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/offline.webp",
            "alt": "Two iPhones with the lunch scanner. One says the scan is saved on this device and the other says it's confirmed.",
            "caption": "A lunch saved on the phone, and one the server has confirmed"
          },
          {
            "type": "p",
            "text": "Sometimes the server does answer, and the answer is no, because something has changed in the meantime. Then the volunteer can usually see why, and fix it."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/scan-journey.webp",
            "alt": "Flow diagram of a scan: it's saved on the device, sent to the server with its id, and then confirmed, sent again or rejected with a reason.",
            "caption": "What happens to a scan"
          }
        ]
      },
      {
        "label": "The queue",
        "blocks": [
          {
            "type": "p",
            "text": "This is the part we had to get right this time. A team can enter several challenges, each challenge has its own queue, and the rooms all run at the same time. So the team you want to call may be presenting two doors down."
          },
          {
            "type": "p",
            "text": "Now nobody has to go looking for the next team. When there's space outside a room, hackOS takes the first team in that queue whose members are all free. If you're first but someone on your team is still in another room, it calls the next one, and you're still first when they come out.^[The judges and the staff can also call a specific team by hand.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/rooms.webp",
            "alt": "The judging desk of one room, next to a TV with the teams that have to be at the door of six rooms.",
            "caption": "What the judges of a room see, and what the TVs show"
          },
          {
            "type": "p",
            "text": "In FastTrack, calling a team meant it was presenting, and the timer started by itself. Now you go to the door first, then the judges bring you in, and the timer starts when you do. You can also go back a step, if the demo breaks or you came in too early."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/judging-queue.webp",
            "alt": "State diagram of the judging queue: Waiting, Called, In the room, Presenting and Completed, with the ways to go back.",
            "caption": "The states a team goes through"
          },
          {
            "type": "p",
            "text": "On your phone you can see your position and roughly how long is left. When it's your turn, the room appears on the TVs and on your lock screen.^[On the iPhone it's a Live Activity, so you also get it in the Dynamic Island.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/my-turn.webp",
            "alt": "Three iPhones: a lock screen with the team in fourth position and 19 minutes left, the queue in the app telling them to go to the door, and a lock screen with the name of the room.",
            "caption": "Waiting, and being called"
          },
          {
            "type": "p",
            "text": "All the judges in a room fill in the same form at the same time and see what the others are writing. If a score goes from 7 to 9, it says who changed it and when. There's a demo with made-up teams too, so they can try it before the event."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/judging-desk.webp",
            "alt": "The team in the room, a timer with 48 seconds, the four members and the scoring form.",
            "caption": "The form the judges fill in"
          },
          {
            "type": "p",
            "text": "And if a team doesn't show up, hackOS tells us how long ago it was called, but it doesn't remove it. A person has to decide that. It's never too late to put a team back in, either."
          }
        ]
      },
      {
        "label": "Import Devpost",
        "blocks": [
          {
            "type": "p",
            "text": "That line on the whiteboard was one of the first things I wrote. The commit is from 3:25 in the morning, the first night. On October 13th we threw it away and decided to handle the projects ourselves."
          },
          {
            "type": "p",
            "text": "It's much easier to use than Devpost, and we control the data ourselves. You only need a name to start a project. After that the whole team can edit it until you submit it, with the text, the images, the video and the challenges you want to enter."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackos/media/project-create.webp",
                "alt": "The panel to create a project, with one field for the name.",
                "caption": "You only need a name"
              },
              {
                "type": "figure",
                "src": "/projects/hackos/media/winner.webp",
                "alt": "The page of a project in the mobile app, marked as the winner of a challenge.",
                "caption": "A project that won"
              }
            ]
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/project-draft.webp",
            "alt": "The form to edit a project, next to the project page, with 1 of 2 required answers done.",
            "caption": "A project that is still a draft"
          },
          {
            "type": "p",
            "text": "Then there's a public gallery with everyone's projects. We choose the winners on the page of each challenge, and nobody else can see them until we publish them, so the closing ceremony doesn't get spoiled. The projects stay there after the event, and you keep your account for the next edition."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/gallery.webp",
            "alt": "The gallery with twelve made-up projects, and Emilia holding a trophy.",
            "caption": "The project gallery, with made-up projects"
          }
        ]
      },
      {
        "label": "Sponsors, numbers and permissions",
        "blocks": [
          {
            "type": "p",
            "text": "Each company has a portal where it picks a time for its talk, writes its challenge and lists the merch it's going to bring, and where it can see what's still missing."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/companies.webp",
            "alt": "The portal of a made-up company, with its logo, its workshop and a message that says everything is done.",
            "caption": "The company portal, with a made-up sponsor"
          },
          {
            "type": "p",
            "text": "The numbers that used to be in Grafana are in hackOS too. Before the event we look at the applications, the confirmations and the T-shirt sizes, and during the weekend at how many people are inside and how many meals we've served."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/stats.webp",
            "alt": "The statistics page, with 642 applications, 486 confirmed people and four charts.",
            "caption": "Before the event"
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/during.webp",
            "alt": "The statistics during the event, with 431 people checked in, 2,119 meals served and a chart by hour.",
            "caption": "And during it"
          },
          {
            "type": "p",
            "text": "What each person sees depends on their permissions, and one account can have several roles. A judge can also take part in the event, for example, and doesn't need a second account."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/permissions.webp",
            "alt": "The list of people, and the page of a role with each permission set to deny, inherit or allow.",
            "caption": "The people and what a role can do"
          }
        ]
      },
      {
        "label": "What's underneath",
        "blocks": [
          {
            "type": "p",
            "text": "Fastify for the API, Next.js for the web and Expo for the mobile app. The data is in Postgres, and the SQL is written by hand, without an ORM. Valkey takes care of realtime and caching, and MinIO stores the files."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/architecture.webp",
            "alt": "Diagram of the system: the web and mobile apps, the API and the worker, and below them Postgres, Valkey and MinIO.",
            "caption": "The whole system"
          },
          {
            "type": "p",
            "text": "FastTrack could call a different team if you pressed twice, so here only one thing can happen at a time. Before it calls a team, hackOS locks the rows it's going to change, and anyone else who wants them has to wait. When it's done it tells the screens that the queue has changed, without saying how, and each screen asks for its part. All the TVs share the same copy, so having twenty costs about the same as having one. Your own position is never a copy."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/button-to-screen.webp",
            "alt": "Five steps: there is space at a door, the next team is called in one database transaction, it commits, the screens are told that something has changed, and they ask for the new data.",
            "caption": "From a free space to your phone"
          },
          {
            "type": "p",
            "text": "Some requests also go before others. If everyone opens the schedule when the doors open, the check-in and the scanners have priority. And the CVs always go through the API, which checks who's asking every time. If you stop sharing your profile, the companies that scanned you can't open the CV in it anymore, even if they kept the link."
          }
        ]
      },
      {
        "label": "What it has cost",
        "blocks": [
          {
            "type": "p",
            "text": "A Wallet ticket is supposed to change by itself when we change something. Ours didn't. On July 14th I found three reasons at once, fixed the three, and it still didn't work. 24 minutes later there was a fourth fix. The address inside the ticket had a `/v1` too many, so the phones had been asking for `/v1/v1`, and none of them had ever managed to sign up for the updates.^[There's more about how those tickets work in [the pkpassBuilder page](/projects/pkpassbuilder).]"
          },
          {
            "type": "p",
            "text": "On November 10th, an update left our test server down until someone restarted it by hand. The script switched off the version that worked before checking that the new one could start. Now, if the new one doesn't start, it puts the old one back."
          },
          {
            "type": "p",
            "text": "I write hackOS with coding agents, Claude Code and Codex. The repo has an `AGENTS.md` with what they have to read before they change anything, and I write down the mistakes I've had to correct, so they don't make them again.^[The idea is from [a talk by Christian Palou and Xoel López](https://luma.com/olu663lb) at Shipaton A Coruña.]"
          },
          {
            "type": "p",
            "text": "That month I also went to an offsite with some of the GPUL volunteers at Anceu Coliving.^[I wrote about it [on LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7515500225038270464/).] I had an extra Claude Max 20x subscription there, and other people's Android phones to test the app on, because I don't have one. On October 11th alone there were 170 commits."
          },
          {
            "type": "p",
            "text": "As of December 23rd there are 5,870 commits and about 550,000 lines of TypeScript. For every two commits that add something, there are three that fix something."
          },
          {
            "type": "p",
            "text": "My estimate is about 700 hours of work since July 3rd, around four a day.^[I looked at when I wrote to the agents and when there were commits, and left out the breaks of more than half an hour. With only the messages it's about 600 hours. With the commits it's 860, but the agents made some of those on their own.] At €35 an hour, less than [what a freelance developer charges in Spain](https://talentup.io/insights/contractors-benchmark-report/spain/), that's about €24,500."
          },
          {
            "type": "p",
            "text": "The agents have used about 31 billion tokens: around 18.7 in Claude Code, 12.4 in Codex and less than half a billion in OpenCode and Copilot. Claude Code deletes its logs after a month, so half of its part is an estimate.^[For the days in October and November with only a daily summary I took half of it, because it counts the same reply more than once. For the rest I multiplied the messages I wrote each week by the lowest average of the weeks I do have.]"
          },
          {
            "type": "weeks",
            "alt": "Commits and tokens per week, from July to December. The weeks with the most commits are in mid July (311), late August (388), early October (353), mid November (412) and mid December (652). The ones with the most tokens are late August with about 3.8 billion, the week of the offsite at Anceu in October with about 2.9 billion, and mid December with 4 billion."
          }
        ]
      },
      {
        "label": "Who makes it",
        "blocks": [
          {
            "type": "p",
            "text": "We're a small community, but together we do a lot."
          },
          {
            "type": "p",
            "text": "Before October hackOS worked, but it wasn't nice to look at. [Samuel Corsan](https://github.com/samuelcorsan) helped me with the first version of the [design system](https://os.hackudc.com/design-system). It was very basic, but that's when hackOS became a nice app that you can actually use. It has grown a lot since then. It's public, and it has a page for almost every component. Samuel is a beast, and one of the people behind [HackSpain](https://hackspain.com).^[A 36-hour hackathon in Madrid, with 250 people this year.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/design-system.webp",
            "alt": "The Button page of the design system, and a crab holding a laptop with the same page open.",
            "caption": "The page about buttons"
          },
          {
            "type": "p",
            "text": "[siyunesweek](https://github.com/siyunesweek) polished the Android app. [Miguel López](https://github.com/migueldeoleiros) made the graph on the TVs with who has met who during the event. [Pablo Portas](https://www.pablopl.dev) changed the titles to Arvo and made your photo melt into the notch of the iPhone."
          },
          {
            "type": "p",
            "text": "And right now [Nacho Garbayo](https://github.com/igarbayo) is working a lot on the posts for social media. You choose a template, write the text, and hackOS makes the image or the video in the size each network needs. It isn't in the app yet. When it is, we'll be able to schedule the posts and publish them from there too."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/social-lab.webp",
            "alt": "A form with the texts of a notice, and next to it the finished post: The Rust workshop has moved, Room 2.1, 17:30, with Emilia below.",
            "caption": "One of the templates Nacho is making, with a made-up workshop"
          }
        ]
      },
      {
        "label": "What we want from it",
        "blocks": [
          {
            "type": "p",
            "text": "I went to HackUDC 2025 as a participant, and on the Sunday nobody knew when their turn was, so everyone spent hours waiting to be called. In 2026 that got better, but I had to spend the day looking at a dashboard."
          },
          {
            "type": "p",
            "text": "This February I'd like you to be able to go and eat, and for your phone to tell you when it's time. I'd like nobody to have to walk around shouting team names, and the volunteers to open one app and not five. And if you organize an event too, the code is there."
          },
          {
            "type": "p",
            "text": "There's also a [launch film](/projects/hackos/media/film.mp4), in Spanish, with a lot of hexagons."
          }
        ]
      }
    ],
    "tags": [
      "TypeScript",
      "Fastify",
      "Next.js",
      "Expo",
      "Postgres",
      "React Native",
      "Valkey",
      "BullMQ",
      "Tailwind CSS",
      "Docker"
    ],
    "github": "https://github.com/danicallero/hackOS",
    "gallery": [
      {
        "type": "image",
        "src": "/projects/hackos/media/cover.webp",
        "caption": "A team being called, on the TV, on the judges' screen and on the team's phone"
      },
      {
        "type": "image",
        "src": "/projects/hackos/media/app-pocket.webp",
        "caption": "The mobile app"
      },
      {
        "type": "video",
        "src": "/projects/hackos/media/film.mp4",
        "poster": "/projects/hackos/media/film-poster.webp",
        "caption": "Launch film, 76 seconds, in Spanish"
      },
      {
        "type": "image",
        "src": "/projects/hackos/media/pass.webp",
        "caption": "The ticket in Apple Wallet, with a made-up name"
      },
      {
        "type": "image",
        "src": "/projects/hackos/media/emilia-stickers.webp",
        "caption": "Some of the Emilias in hackOS"
      },
      {
        "type": "image",
        "src": "/projects/hackos/media/emilia-night.webp",
        "caption": "One of the TV screens"
      }
    ],
    "year": 2026,
    "featured": true,
    "url": "https://os.hackudc.com",
    "share": "/projects/hackos/media/share.webp"
  },

  {
    slug: 'hackudc-2027',
    title: 'HackUDC 2027 website and identity',
    description: "How HackUDC 2027 looks: an identity made from things you see in A Coruña, the website, and the hackOS design system that came out of it.",
    longDescription: "HackUDC 2027 is the fifth edition of the hackathon we hold in A Coruña, from February 26th to 28th. The drawings are by Nuria García, who leads the design of this edition, and I've worked with her on the identity and with three other people on the website. Then the same colours and the same seagull moved into [hackOS](/projects/hackos), the platform we run the event with.\n\nThis page is about how all of it looks and how we got there.",
    highlights: [
      "Fifth edition of HackUDC, February 26th to 28th, 2027",
      "Every drawing by Nuria García, by hand, with no AI",
      "Website in Spanish, Galician and English, with code from four people since September 22nd, 2026",
      "Public brand guidelines, with 15 versions of the logo to download",
      "The hackOS design system uses the same identity and has 150 pages"
    ],
    tags: [
      "Astro",
      "Tailwind CSS",
      "Brand design",
      "React",
      "TypeScript"
    ],
    github: 'https://github.com/gpul-org/hackudc-2027',
    url: 'https://hackudc.com',
    gallery: [
      {
        "type": "image",
        "src": "/projects/hackudc-2027/media/hero.webp",
        "caption": "The front page since December 11th, with every place taken"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2027/media/phone-hero.webp",
        "caption": "The same page on a phone"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2027/media/not-found.webp",
        "caption": "The page that opens when a page doesn't exist"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2027/media/phone-building.webp",
        "caption": "The sponsors building on a phone, one floor per level"
      }
    ],
    year: 2026,
    featured: true,
    sections: [
      {
        "label": "Things from the city",
        "blocks": [
          {
            "type": "p",
            "text": "Nuria is our amazing designer and the hand behind the original drawings. The two of us built this edition around things you see every day in A Coruña. There's the Torre de Hércules, a red streetlamp, the Rosa dos Ventos, a building with a glass front, and seagulls."
          },
          {
            "type": "p",
            "text": "Absolutely no drawing on the website was generated or modified with AI. Nuria drew every one of them in Procreate and Fresco, with a lot of work, a lot of sweat and a wrecked neck, on a humble 8th generation iPad. The poor thing has been begging to retire for a while."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/drawings.webp",
            "alt": "Four drawings up close on sky blue: Emilia the seagull with the grain of the brush on her feathers, a purple octopus with virtual reality goggles, a smiling scallop and a crab holding a laptop over its head.",
            "caption": "Emilia, the octopus, the scallop and the crab, as Nuria drew them"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/city.webp",
            "alt": "A flat drawing on sky blue: the Torre de Hércules on its rock, a seagull flying, Emilia the seagull standing, a white building full of windows and a red streetlamp with two arms.",
            "caption": "The drawings from the website, put together for this page"
          },
          {
            "type": "p",
            "text": "The colours are flat: navy, sky blue, cream and red. There's also a yellow that we only allow in small details. Headlines are in Arvo and everything else is in Inter. The logo already had the lighthouse, inside the hexagon."
          },
          {
            "type": "p",
            "text": "Each past edition has its own character too, in a wooden frame at the bottom of the home page: a scallop, an octopus with VR goggles, a crab with a laptop and a shrimp with a sun hat.^[They're called Rosalía, Manuel, Arsenio and Castelao.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/editions.webp",
            "alt": "The end of the home page: four wooden frames with a scallop, an octopus, a crab and a shrimp, one for each edition from 2023 to 2026, and Emilia standing on the footer.",
            "caption": "From 2023 to 2026, with Emilia keeping an eye on them"
          }
        ]
      },
      {
        "label": "The website",
        "blocks": [
          {
            "type": "p",
            "text": "The first commit is from September 22nd at 20:20. 38 minutes later Pablo had pushed a first version, just to give the rest of us a base. In eight days there were 87 commits, between Pablo, Raúl Mouzo, Nacho Garbayo and me."
          },
          {
            "type": "p",
            "text": "Raúl made the scene behind the numbers, with the lighthouse, its beam and the sea, and Nacho reworked the page for phones. I added the seagull that flies across the top.^[If you click it, there's confetti.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/streetlamp-lighthouse.webp",
            "alt": "Two sections of the website. Above, What is HackUDC? with a tall red streetlamp. Below, HackUDC by the numbers: the lighthouse with its beam, three cards with 500 participants, 36 hours and 100% open source, and a seagull with one leg in the air.",
            "caption": "The streetlamp and, right below it, the lighthouse"
          },
          {
            "type": "p",
            "text": "The four steps to take part are on a Rosa dos Ventos. It turns an eighth with each step, so there's always a point of the star next to the text. On September 27th I put in Nuria's drawing, but it weighed 2 MB, and an hour and a half later there was a vector in its place. It was very clean, and the grain of the drawing was gone, because it had been traced by an AI. On the 29th we took it out and went back to Nuria's, in a smaller file."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/compass.webp",
            "alt": "A round drawing of a compass rose on blue, with an eight pointed star and a symbol between each two points, among them a scallop, a skull, a thistle and a snake with wings.",
            "caption": "Nuria's Rosa dos Ventos"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/rose.webp",
            "alt": "The same piece of the Rosa dos Ventos twice, with a skull and a scallop. On the left the colours are completely flat. On the right the blue has grain and the scallop is pink.",
            "caption": "The AI vector on the left, Nuria's drawing on the right"
          },
          {
            "type": "p",
            "text": "Pablo turned the sponsors section into a building. Each floor is a level, with root at the top. The admin windows are drawn closed, and when a company takes one it opens, with the logo inside. On December 11th, with every place taken, I hung a SOLD OUT banner from the roof of the one on the front page."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/building.webp",
            "alt": "The sponsors section: a white building drawn on sky blue, with a large window on the root floor, two rows of windows on the admin floor and a shop front on the user floor.",
            "caption": "Root, admin and user, from top to bottom"
          }
        ]
      },
      {
        "label": "Emilia",
        "blocks": [
          {
            "type": "p",
            "text": "Emilia is a seagull, one of the mascots of this edition, and she's named after Emilia Pardo Bazán, the writer from A Coruña. She's next to the numbers with one leg in the air, she stands on the footer, and if you open a page that doesn't exist, she's the one who's there."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackudc-2027/media/phone-404.webp",
                "alt": "The page not found screen on a phone: Emilia in front of a cloud, a big red 404 and a button to go back home.",
                "caption": "The 404 on a phone"
              },
              {
                "type": "figure",
                "src": "/projects/hackudc-2027/media/phone-editions.webp",
                "alt": "The end of the home page on a phone: four wooden frames with a scallop, an octopus, a crab and a shrimp, and Emilia standing on the footer.",
                "caption": "Past editions, and Emilia on the footer"
              }
            ]
          },
          {
            "type": "p",
            "text": "On December 6th Pablo hid something in the footer. Tap her three times and she gets angry."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/dont-bother-emilia.webp",
            "alt": "A black screen with Emilia in the middle, an orange light flashing on her head and the text Don't bother Emilia!",
            "caption": "What you get"
          },
          {
            "type": "p",
            "text": "The light on her head comes from an earlier joke. For the last week of registration, Nacho made a notice called Emilia V16, after the orange emergency light for cars in Spain. It said \"Spots are running out\", and you could choose between \"Register now\" and \"Risk it\"."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/emilia-v16.webp",
            "alt": "A black screen with Emilia and an orange light on her head. Next to her it says Spots are running out, with a red button to register and a small link that says Risk it.",
            "caption": "What you saw when you opened the website that week"
          },
          {
            "type": "p",
            "text": "If you searched for HackUDC in Google Images, some of the drawings turned up on their own, without the page around them. Since November 20th the website asks Google to skip those files."
          }
        ]
      },
      {
        "label": "The brand guidelines",
        "blocks": [
          {
            "type": "p",
            "text": "On October 8th I published [the brand guidelines](https://hackudc.com/en/brand/), so sponsors and volunteers can use the brand without asking us. You can download the logo in 15 versions, and there are examples of what we'd rather not see.^[Since I'm the one who wrote them, here's an abomination. ![The HackUDC 2027 logo in Comic Sans, tilted, in rainbow colours and with three shadows](/projects/hackudc-2027/media/abomination.webp)]"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/brand.webp",
            "alt": "Eight examples of the HackUDC logo in pairs, one right and one wrong: with space around it or against the edge, in proportion or squashed, on navy or barely visible on sky blue, and as downloaded or recoloured with a shadow.",
            "caption": "Four rules for the logo, each one done right and done wrong"
          },
          {
            "type": "p",
            "text": "There's also a table of which colours you can read on top of which. The page works out the contrast from the palette and rounds it down, so a 4.49 never looks like the 4.5 you need."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/brand-colours.webp",
            "alt": "The colours of the brand with their codes: navy, cream, sky blue, red, yellow and black. Below, four samples of text with their contrast, from 5.8 to 17.8.",
            "caption": "The palette, and what you can read on top of what"
          }
        ]
      },
      {
        "label": "The same colours in hackOS",
        "blocks": [
          {
            "type": "p",
            "text": "Until October, the hackOS web app was mostly dark grey. On the 2nd, [Samuel Corsan](https://github.com/samuelcorsan) gave it the colours and the type of the website."
          },
          {
            "type": "p",
            "text": "An app needs more colours than a website: one for borders, one for secondary text, one for whatever you've selected. Many of ours are mixes of the ones we had. A border, for example, is 24% navy and 76% cream. In the web app they're all in one file, and a check fails if someone writes a colour anywhere else."
          },
          {
            "type": "p",
            "text": "In the dark theme you could hardly read our red, so there it's mixed with cream."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/colour.webp",
            "alt": "The Colour page of the design system with a list of colours and their codes. The left half is in the light theme and the right half in the dark one.",
            "caption": "The page about colour, half in each theme"
          },
          {
            "type": "p",
            "text": "The [design system](https://os.hackudc.com/design-system) is public and has 150 pages: 12 for things like colour, type and spacing, 128 for components and 10 for whole screens. They say when to use each thing, with examples of what to do and what not to. If someone adds a shared component without a page, and doesn't write down why, the tests fail."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/principles.webp",
            "alt": "The Principles page of the design system, with short rules and two examples side by side: names separated by thin lines, marked Do, and the same names in boxes inside another box, marked Don't.",
            "caption": "The first page, with the rules for every screen"
          },
          {
            "type": "p",
            "text": "The TVs had their own problem. The digits in Arvo have different widths, so a countdown would change size every second. There, each digit goes in a cell of its own."
          }
        ]
      },
      {
        "label": "Your password",
        "blocks": [
          {
            "type": "p",
            "text": "Emilia, the crab, the scallop and the shrimp came along too, redrawn in line. They turn up in hackOS when a list is empty, when a page doesn't exist and when you sign in."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/illustrations.webp",
            "alt": "A grid of line drawings from the design system, each with its name. Emilia has a clipboard, sleeps next to an alarm clock, carries a letter, shouts through a megaphone and wears a graduation cap.",
            "caption": "Some of the ones for when there's nothing to show yet"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/mascots.webp",
            "alt": "Two rows with the same four characters. Above, in colour on sky blue, the crab with a laptop, the scallop, the shrimp and Emilia. Below, on cream, the same four in thick navy lines.",
            "caption": "On the website, and in hackOS"
          },
          {
            "type": "p",
            "text": "On the sign in page they stand on the footer, and they come closer to look at whatever you're typing. If it's your password, they look away. Emilia and the scallop close their eyes. The crab can't, because its eyes are part of its outline, so it hides under the line, and the shrimp, who wears sunglasses, turns around.^[About two seconds after your last key, Emilia opens one eye to see if you're done.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/login.webp",
            "alt": "The sign in page of hackOS with a password half written. Emilia has her eyes closed, the scallop too, the shrimp has turned around and only the claws of the crab can be seen.",
            "caption": "The two little claws are the crab"
          },
          {
            "type": "p",
            "text": "If you don't upload a photo, one of them is your avatar. There are 31 crops and 6 backgrounds, and it depends on your account, so you always get the same one."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2027/media/avatars.webp",
            "alt": "Three rows of round avatars on pastel backgrounds, with different crops of Emilia, the crab, the shrimp and the scallop. In some of them they're upside down or only half visible.",
            "caption": "21 of the 31"
          },
          {
            "type": "p",
            "text": "The code of the website and of hackOS is open, but the drawings, the mascots and the logos aren't. They belong to GPUL, as part of the HackUDC brand. If you use hackOS for your own event, the colours of the web app are in that one file, and you'll need your own mascots."
          }
        ]
      }
    ],
    share: '/projects/hackudc-2027/media/share.webp',
  },
  {
    slug: 'fasttrack',
    title: 'FastTrack',
    description: "The queue we used to judge more than 120 projects in 12 rooms at HackUDC 2026, and what it got wrong.",
    longDescription: "On the Sunday of a hackathon every team has to show its project to the judges, and some of them have to do it several times, in different rooms. At HackUDC 2026 that was more than 120 projects and 12 rooms. FastTrack was the queue: it told each team which door to go to, and when.\n\nIt works like the number you take at the deli counter. The difference is that you're holding one number for the ham, one for the cheese and one for the fish, and they can all come up at once. I told the story of that weekend in [the 2026 post](/blog/behind-the-scenes-hackudc-2026). Here I want to explain how it worked, and the part it did terribly.",
    highlights: [
      "More than 120 projects and 12 rooms in one Sunday",
      "Started by Jorge Teixeira. I made the queue in about three nights, during the event",
      "Two teams waiting at every door",
      "One line shared by five rooms",
      "Seven versions of the rule against calling a team to two rooms, none of them enough",
      "What the judges told us went into hackOS"
    ],
    tags: ['TypeScript', 'Next.js', 'Supabase', 'Postgres', 'Tailwind CSS', 'shadcn/ui'],
    github: 'https://github.com/gpul-org/fasttrack',
    url: 'https://fasttrack.gpul.org',
    gallery: [
      {
        "type": "image",
        "src": "/projects/fasttrack/media/tv-view.webp",
        "caption": "One of the TVs, on Sunday at 12:32"
      },
      {
        "type": "image",
        "src": "/projects/fasttrack/media/judge-desk.webp",
        "caption": "The judges' page, with made-up teams"
      },
      {
        "type": "image",
        "src": "/projects/fasttrack/media/ticket-called.webp",
        "caption": "A team's tickets"
      }
    ],
    year: 2026,
    featured: true,
    sections: [
      {
        "label": "Who made it",
        "blocks": [
          {
            "type": "p",
            "text": "I didn't start it. [Jorge Teixeira](https://github.com/jorgeteixe) did, on February 7th, almost three weeks before the event.^[He also guided me through my first year in the organization and taught me a ton of things. I wrote about it in [this post](/blog/the-trip-that-changed-my-life).] By the 18th you could log in, upload the projects from Devpost and set up the challenges, the rooms and the judges. There was no queue yet."
          },
          {
            "type": "p",
            "text": "That was my part, and it took me about three nights, during the event itself. My first commit is from Saturday at 14:25, with most of the queue in it. The other ten are from that night, between 03:28 and 07:12. The Discord bot is by [GamuWasTaken](https://github.com/GamuWasTaken), and Jorge was up too, merging what I sent and fixing the import, which was reading \"GRADIANT, DENODO\" as a single challenge.^[At 07:07 I corrected a Discord message that sent teams to floor 3, so that it said floor 2. I missed the one on the web page, which still says 3.]"
          }
        ]
      },
      {
        "label": "Who goes next",
        "blocks": [
          {
            "type": "p",
            "text": "Each project was in one queue for every challenge it had entered, and all of them were in the one for GPUL's prize. That one had five rooms and a single line, like a supermarket where everybody waits together and goes to the first till that's free. Each room kept two teams at the door, and when one went in, FastTrack went down the line looking for another."
          },
          {
            "type": "figure",
            "src": "/projects/fasttrack/media/choosing.webp",
            "alt": "Diagram. A place is free at the door, the next team in the queue is checked, and it's called unless it's presenting in another room, waiting at another door, has a member who is busy, or finished less than five minutes ago. In that case it keeps its place and the next one is checked.",
            "caption": "How a team was chosen"
          },
          {
            "type": "p",
            "text": "If you missed a call, you went behind everyone who hadn't missed one.^[If you'd also entered a small challenge, you started at the back of the long line. Otherwise the small rooms would have had nobody to judge while their teams waited for GPUL.] You typed your email to see your position and a rough time, and Discord told you when you were in the top three and when to go to the door."
          },
          {
            "type": "figure",
            "src": "/projects/fasttrack/media/judge-desk.webp",
            "alt": "The judges' page on a laptop: the team that is presenting with its timer, the scoring form, the pace of the room, two teams on standby and one marked in red as buffered in another room.",
            "caption": "The judges' page. The teams and people in these screenshots are made up"
          }
        ]
      },
      {
        "label": "Two doors at once",
        "blocks": [
          {
            "type": "p",
            "text": "A team can't be in two rooms at the same time, and FastTrack had a rule for it. There are seven versions of that rule in the repo, and none of them was enough."
          },
          {
            "type": "p",
            "text": "Before calling you, the database looked for you at the other doors. But if two rooms asked at the same moment, neither call had been saved yet, so both got a yes. Think of two waiters who look at the same reservations book, see the same free table, and each go to seat a different family before writing it down."
          },
          {
            "type": "figure",
            "src": "/projects/fasttrack/media/two-doors.webp",
            "alt": "Diagram with two cases. One after the other: room 2.1 calls team 21, it's written down, and room 2.7 gets a no and tries the next team. At the same moment: both rooms get a yes and the team is expected at two doors.",
            "caption": "Why both rooms got a yes"
          },
          {
            "type": "p",
            "text": "It didn't help that the calling was done by the judges' browsers. In the shared line, every open page tried to fill the doors of all five rooms, with its own idea of who was where. So a team already on its way to 2.1 could be moved to 2.4, and get another Discord message. The tickets on your phone didn't look at each other either."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/fasttrack/media/ticket-waiting.webp",
                "alt": "The queue page on a phone. The team is sixth in the GPUL queue, with 8 minutes left, and third in the queue of room 2.7, with a message to go to floor 3.",
                "caption": "Two queues, two numbers"
              },
              {
                "type": "figure",
                "src": "/projects/fasttrack/media/ticket-called.webp",
                "alt": "The same page later. The first ticket is red and says to go to room 2.7. The second says they are first in the GPUL queue and should go to floor 3. Both say about 11:26.",
                "caption": "Two places to be at 11:26"
              }
            ]
          },
          {
            "type": "p",
            "text": "When the rule did work, it could leave a room with nothing to do. If you were at one door, the others couldn't have you, even if you were the only team they had left."
          },
          {
            "type": "figure",
            "src": "/projects/fasttrack/media/tv-view.webp",
            "alt": "A TV on a wall with FastTrack open: twelve rooms, with the team presenting in each one and the teams waiting at the door. The clock says 12:32.",
            "caption": "Sunday at 12:32. There's nobody at the doors of 2.11 and 2.12, because the only team left in their queue is presenting in 2.0"
          }
        ]
      },
      {
        "label": "What the judges told us",
        "blocks": [
          {
            "type": "p",
            "text": "It held up, and the projects got judged. Then the judges told us how it had gone. If a team forgot to come up and the room moved on, there was no way to put it back in, and nobody judged it for that challenge. If there were two judges in a room, the first one to score a team kept the form, and the other could only look at it."
          },
          {
            "type": "figure",
            "src": "/projects/fasttrack/media/second-judge.webp",
            "alt": "The scoring form with all the buttons greyed out. At the bottom it says: Read-only review submitted by another judge.",
            "caption": "What the second judge saw"
          },
          {
            "type": "p",
            "text": "\"Present next\" also started the timer, with the team still coming through the door. If you pressed a button twice, the second one could call a different team. And every phone with the tickets open asked for its position every four seconds, from the same database the judges were using, which slowed their page down. The TV had room for 12 rooms, written in the code, and we had exactly 12."
          },
          {
            "type": "p",
            "text": "They also told us what to keep: the shared line, the automatic calls, the timer that changes colour and the button to pause a room."
          }
        ]
      },
      {
        "label": "What came after",
        "blocks": [
          {
            "type": "p",
            "text": "In [hackOS](/projects/hackos) it's the server that calls the teams. Before it does, it puts a lock on each member, so the second room has to wait, and then it gets a no. The judges in a room share the form, and a team that missed its turn can go back in the line. It still starts with two teams at the door, eight minutes each and five to rest."
          },
          {
            "type": "p",
            "text": "FastTrack's repo hasn't changed since that Sunday at 07:29. It's all there if you're curious."
          }
        ]
      }
    ],
    share: '/projects/fasttrack/media/share.webp',
  },
  {
    slug: 'hackudc-app',
    title: 'HackUDC Management App',
    description: "The app the HackUDC 2026 staff had on their phones to check people in, log who came and went, and serve the meals.",
    longDescription: "When you arrived at HackUDC 2026, someone from the staff scanned your ticket with their phone and gave you a badge. This is the app they did it with. They also used it when you went in or out, and when you came for food.\n\nThe server isn't mine. It's [hackackathon](https://github.com/appuchias/hackackathon), a Django project by [appuchias](https://github.com/appuchias) and [delthia](https://github.com/delthia) that already handled the registrations, and the API the app talks to is theirs too.^[It was merged on February 26th. Check-in was the next day at half past five.] I made the part you see on the phone, in React Native, and got it onto the staff's iPhones.^[GPUL had to get into the Apple Developer Program first, and that took weeks of calls. It's in [the 2026 post](/blog/behind-the-scenes-hackudc-2026).]",
    highlights: [
      "Check-in, attendance and meals from a phone",
      "392 dinners served on the Friday",
      "428 people checked in, 414 of them inside at 12:59",
      "81 commits in 26 days",
      "In Spanish and English",
      "Now it's a tab in hackOS"
    ],
    tags: ['TypeScript', 'React Native', 'Expo', 'TanStack Query', 'iOS'],
    github: 'https://github.com/danicallero/hackudc_front',
    gallery: [
      {
        "type": "image",
        "src": "/projects/hackudc-app/media/statistics.webp",
        "caption": "The home screen during HackUDC 2026"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-app/media/people-list-view.webp",
        "caption": "The list of people, with made-up names"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-app/media/presence-view.webp",
        "caption": "When someone came in and went out"
      }
    ],
    year: 2026,
    featured: false,
    sections: [
      {
        "label": "At the door",
        "blocks": [
          {
            "type": "p",
            "text": "You open the check-in tab and the camera is already on. The first version had a menu with two buttons before it, and I took it out on February 7th. You point the phone at the ticket, which has a QR with the person's email address, and their name, ID number, shirt size and dietary restrictions come up. If they've lost the ticket, you search for them by name."
          },
          {
            "type": "p",
            "text": "If that person never confirmed their place, the app warns you and you decide whether to check them in anyway. Then you press \"Assign badge\" and scan the QR on a new badge. It has a short code, like `14c383`, and from then on that code is that person. If the badge already belongs to someone else, it won't let you."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackudc-app/media/scanner.webp",
                "alt": "The check-in tab on an iPhone: the camera with a yellow square in the middle, a torch button and a search button.",
                "caption": "The check-in tab"
              },
              {
                "type": "figure",
                "src": "/projects/hackudc-app/media/link-badge.webp",
                "alt": "The Link Badge panel over a person's page. The camera points at a box of badges and the QR of an orange one is inside the yellow square.",
                "caption": "Linking a badge, two days before the event"
              }
            ]
          }
        ]
      },
      {
        "label": "In, out and lunch",
        "blocks": [
          {
            "type": "p",
            "text": "After that you only scan the badge. The attendance tab says whether the person is inside or outside, and the big button does the opposite. The one next to it is for logging an entry or an exit that has already happened."
          },
          {
            "type": "p",
            "text": "For the food you choose the meal first and then scan badges. The first time, the card is green. If that person has already had that meal, it's orange, it tells you how many times, and you can cancel or press \"+1\".^[It never says no to seconds. That's up to whoever is serving, and in hackOS it still is.] The dietary restrictions are on the same card, in red."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackudc-app/media/attendance-inside.webp",
                "alt": "The attendance page of a made-up person, marked as Inside, with one entry and the buttons Exit (past) and Exit Now.",
                "caption": "Someone who is inside"
              },
              {
                "type": "figure",
                "src": "/projects/hackudc-app/media/mealpass-repeated-redeem.webp",
                "alt": "An orange card with a number 3, a made-up name, a red box with dietary restrictions, and the buttons Cancelar and +1.",
                "caption": "Someone who has already eaten three times. All the people in these screenshots are made up"
              }
            ]
          }
        ]
      },
      {
        "label": "The yellow square",
        "blocks": [
          {
            "type": "p",
            "text": "The repo has 81 commits, from January 29th to February 23rd,^[30 of them are from February 5th. The first is at 02:24 and the last at 08:26.] and 17 of them change the QR scanner. At first the square in the middle was only a drawing. The phone read any QR it could see, and if you have a box full of badges in front of you, that can be the one next to yours."
          },
          {
            "type": "p",
            "text": "On February 7th I made the app check where the code is and that it isn't too small. Android gives the position of the code mirrored and at another scale, so I had to do that part separately, and I finished it four days before the event. The torch took three more commits. It has to go off when someone's page opens and come back on when you close it."
          }
        ]
      },
      {
        "label": "At the event",
        "blocks": [
          {
            "type": "p",
            "text": "The photo at the top is from that weekend, at 12:59, with 428 people checked in and 414 inside.^[The line with my name only appears if you tap the logo seven times. The yellow warning is always there, because I hard-coded it.] For the Friday dinner it counted 392."
          },
          {
            "type": "p",
            "text": "The meal screen was also meant to say how many people were inside and hadn't eaten, and how many had gone out. In the demo video from February 25th both numbers are 0, and they were always going to be 0. The app was looking for the meal in each entry at the door, and those entries don't have one. In the screenshot from the event I'd already taken them out."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackudc-app/media/meal-zeros.webp",
                "alt": "The screen of a test meal with three numbers: 10 served, 0 left inside and 0 left outside.",
                "caption": "February 25th, with two numbers that didn't work"
              },
              {
                "type": "figure",
                "src": "/projects/hackudc-app/media/meal-pass-stats.webp",
                "alt": "The screen of the Friday dinner, called Cena Viernes, with only one number: 392 served.",
                "caption": "The Friday dinner"
              }
            ]
          }
        ]
      },
      {
        "label": "Where it is now",
        "blocks": [
          {
            "type": "p",
            "text": "The app also needed a connection for everything. The first commit had a queue to save scans and send them later, but nothing ever used it and I deleted it a week after.^[If you opened the app without a connection, it also logged you out.]"
          },
          {
            "type": "p",
            "text": "In July I started the mobile app of [hackOS](/projects/hackos), and scanning without a connection was in the second commit, 18 minutes after the first. The scanner isn't a separate app anymore. It's a tab in the one everyone has, and you only see it if you have permission to scan. The badge is now [an NFC wristband](/blog/organizing-an-event-for-600-people), and the statistics do say how many people are inside and haven't eaten."
          },
          {
            "type": "figure",
            "src": "/projects/hackos/media/app-staff.webp",
            "alt": "Three iPhones with the hackOS scanner: the door, with 431 people checked in, a confirmed lunch for someone with gluten and lactose intolerance, and the lunch counter.",
            "caption": "The scanner in hackOS, with made-up data"
          }
        ]
      }
    ],
  },
  {
    slug: 'pkpassbuilder',
    title: 'pkpassBuilder',
    description: "A Python script that turned a list of people into signed Apple Wallet tickets for HackUDC 2026.",
    longDescription: "For HackUDC 2026 I wanted people to have their ticket in Apple Wallet. It wasn't a priority for the backend team, so I did it myself.^[Getting GPUL approved by Apple took longer than the code. That's in [the post about 2026](/blog/behind-the-scenes-hackudc-2026).] This is the script, about 800 lines of Python: you give it a list of people and it gives you a signed ticket for each one.",
    highlights: [
      "Reads a JSON list and writes one signed .pkpass per person",
      "The QR has the person's email or their accreditation code",
      "Shows up on the lock screen near the venue or close to the start time",
      "Saves each QR as a PNG too",
      "Four commits, under the AGPL"
    ],
    tags: ['Python', 'Apple Wallet', 'PassKit'],
    github: 'https://github.com/danicallero/pkpassBuilder',
    gallery: [
      {
        "type": "image",
        "src": "/projects/pkpassbuilder/media/tickets.webp",
        "caption": "The 2026 ticket, made with the script, and the 2027 one, from hackOS. The names are made up"
      }
    ],
    year: 2026,
    featured: false,
    sections: [
      {
        "label": "What's in a pass",
        "blocks": [
          {
            "type": "p",
            "text": "A `.pkpass` file is a zip. Inside there are a few pictures^[The icon isn't optional. Until [July 13th](https://github.com/danicallero/hackOS/commit/c6af4c209) hackOS didn't include one, and Wallet offered to add the ticket and then nothing appeared.] and a file called `pass.json`, with everything the ticket says: the name, the date, the colours and what goes in the QR."
          },
          {
            "type": "p",
            "text": "With only that, anyone could open the zip, change the name and close it again. So there's another file, `manifest.json`, with a fingerprint of each of the others. It's a short code worked out from the whole file, and if you change one letter you get a different one. That list is what gets signed. It's like the seal on an envelope, except that this envelope is see-through: anyone can read what's inside, but you can tell if somebody has touched it."
          },
          {
            "type": "figure",
            "src": "/projects/pkpassbuilder/media/inside.webp",
            "alt": "Diagram of a pass: pass.json and six pictures, a manifest with a fingerprint of each file, and a signature made with our certificate.",
            "caption": "What's inside a ticket. The fingerprints are from one with a made-up name"
          },
          {
            "type": "p",
            "text": "To sign you need a certificate that Apple gives you, and another one from Apple that goes with it. Your phone has no idea who GPUL is, but it knows Apple, and the second one is how Apple says that the first is real."
          }
        ]
      },
      {
        "label": "From a list to a ticket",
        "blocks": [
          {
            "type": "p",
            "text": "The list came from the registration system. [Appuchia](https://github.com/appuchias) added a command that exported everyone who had confirmed their place. The script takes each person, fills in a template, resizes the pictures, makes the QR, which was just your email,^[In hackOS it's a long random code.] and signs the result with OpenSSL. [A library](https://pypi.org/project/wallet-py3k/) does the part with the fingerprints and the zip."
          },
          {
            "type": "p",
            "text": "The pass also has the start time and the coordinates of the faculty, so the iPhone can show it on the lock screen. To test that, on February 4th I made one for an event at 19:30 that same day. At 19:28 it was on my lock screen, and at 19:34 I made the commit."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/pkpassbuilder/media/pass-details.webp",
                "alt": "The details of a test pass in Apple Wallet, dated February 4th at 19:30, with a made-up name.",
                "caption": "The test pass, at 19:12"
              },
              {
                "type": "figure",
                "src": "/projects/pkpassbuilder/media/lockscreen-view.webp",
                "alt": "An iPhone lock screen at 19:28 on February 4th, with a dog in the background and the HackUDC pass at the bottom.",
                "caption": "And at 19:28"
              }
            ]
          }
        ]
      },
      {
        "label": "What it couldn't do",
        "blocks": [
          {
            "type": "p",
            "text": "That commit was a [pull request](https://github.com/appuchias/hackackathon/pull/53) for the registration system, and it was never merged.^[The title says \"Apple & Google Wallet\", but there was no Google in it. That came in July, with hackOS.] On the 9th I took the code out and put it in its own repo."
          },
          {
            "type": "p",
            "text": "These tickets are finished when you send them. On February 15th I changed the start time in the script from 17:30 to 17:00, and any pass made before that would have said 17:30 forever. They don't have an expiry date either.^[The library spells that field `exprirationDate`. With the right spelling, it would have ignored it.]"
          }
        ]
      },
      {
        "label": "Tickets that update",
        "blocks": [
          {
            "type": "p",
            "text": "In [hackOS](/projects/hackos) the pass has our address inside. When you add it, your phone asks our server to let it know if something changes. If we move the start time, the server sends a notice through Apple, and the phone asks what's new and downloads the ticket again."
          },
          {
            "type": "p",
            "text": "I connected that on the night of July 13th, and the tickets didn't change. The next morning, at 10:26, I [fixed three things](https://github.com/danicallero/hackOS/commit/2308e922e). The notice was marked as a background one, and iOS can throw those away. The server saved the time of each change, sometimes in seconds and sometimes in milliseconds, so when it compared them it could say there was nothing new. And it sent the new ticket without saying when it was from."
          },
          {
            "type": "figure",
            "src": "/projects/pkpassbuilder/media/updates.webp",
            "alt": "Diagram of the four messages between the phone and hackOS, with what was wrong in each one and when it was fixed.",
            "caption": "How a ticket updates, and what was wrong at each step on July 14th"
          },
          {
            "type": "p",
            "text": "That wasn't enough, because there was [a fourth one](https://github.com/danicallero/hackOS/commit/e216c6be7), at the very beginning. The address inside the pass ended in `/v1`, and the phone adds `/v1` by itself, so it was calling `/v1/v1`, where there's nothing. No phone had been able to register, so the server had nobody to notify. I fixed it at 10:50, but the passes already on a phone had the wrong address inside and had to be added again."
          },
          {
            "type": "p",
            "text": "Now, if we change the date or the design, the tickets change by themselves, and they expire when the event is over. If yours don't need to change, the script is still on GitHub. You need an Apple Developer account, which is 99 € a year, but nonprofits and schools can ask Apple not to pay."
          }
        ]
      }
    ],
    share: '/projects/pkpassbuilder/media/share.webp',
  },
  {
    slug: 'hackudc-2026',
    title: 'HackUDC 2026 website',
    description: "The website of HackUDC 2026, from the first COMING SOON to the last sponsor logo.",
    longDescription: "This was the website of HackUDC 2026, the hackathon we held at the computer science faculty in A Coruña from February 27th to March 1st. It started in August 2025 as a single screen that said COMING SOON.\n\nWe made it between several people at GPUL. Jorge Teixeira put up that first screen, and I turned up in September to fix the favicon and stayed until the last logo.",
    highlights: [
      "First version in August 2025, last change on March 3rd, 2026",
      "Made by several people at GPUL",
      "Schedule, photo gallery, FAQ, a step by step guide and pages for mentors and sponsors",
      "Registration closed 18 days before the event, with every place taken",
      "Still online at hackudc2026.gpul.org, with the code under the MIT license"
    ],
    tags: ['Astro', 'React', 'Tailwind CSS', 'TypeScript'],
    github: 'https://github.com/gpul-org/hackudc-2026',
    url: 'https://hackudc2026.gpul.org',
    gallery: [
      {
        "type": "image",
        "src": "/projects/hackudc-2026/media/home.webp",
        "caption": "The front page"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2026/media/gallery.webp",
        "caption": "The photo gallery"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2026/media/schedule.webp",
        "caption": "The schedule"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2026/media/collaborators.webp",
        "caption": "The collaborators"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2026/media/phone-numbers.webp",
        "caption": "The introduction on a phone"
      },
      {
        "type": "image",
        "src": "/projects/hackudc-2026/media/phone-steps.webp",
        "caption": "The step by step guide on a phone"
      }
    ],
    year: 2025,
    featured: false,
    sections: [
      {
        "label": "Amber on black",
        "blocks": [
          {
            "type": "p",
            "text": "That first screen had amber letters on black, the lines of an old monitor and a HackUDC video playing behind. The front page kept that look until the end."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2026/media/home.webp",
            "alt": "Front page of HackUDC 2026: the logo in yellow, the dates, an Event info button and, behind them, a very dark video of two hands typing on a laptop.",
            "caption": "The front page, as it stayed"
          },
          {
            "type": "p",
            "text": "Then it grew one page at a time. First the one for sponsors, and later the FAQ,^[When I translated it into English, the first answer still said Friday, February 21st. In 2026 that was a Saturday.] a step by step guide, a page for mentors, the schedule, the photo gallery and the legal pages."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2026/media/gallery.webp",
            "alt": "The Gallery section, with a large group photo in the faculty auditorium and part of two other photos at the sides.",
            "caption": "The gallery. The photos are from the 2025 edition"
          },
          {
            "type": "p",
            "text": "The languages stayed half done. Only the legal pages and general information are also in Spanish. The home and sponsors pages were translated into Galician too, but that branch was never merged."
          },
          {
            "type": "row",
            "figures": [
              {
                "type": "figure",
                "src": "/projects/hackudc-2026/media/phone-numbers.webp",
                "alt": "The site on a phone: over 400 participants, 36 hours, over 8,000 euros in prizes, 100% open source, and the section What is HackUDC?",
                "caption": "The numbers and the introduction"
              },
              {
                "type": "figure",
                "src": "/projects/hackudc-2026/media/phone-steps.webp",
                "alt": "The site on a phone: What you need to know, with the steps The Team, The Idea, Code and Submit.",
                "caption": "The step by step guide"
              }
            ]
          }
        ]
      },
      {
        "label": "The button",
        "blocks": [
          {
            "type": "p",
            "text": "You can follow the edition through the front page button. In August there were three: join the crew, enter the waitlist and become a sponsor. On November 17th the waitlist became REGISTER NOW. In January it got a red LAST CALL! sticker. On February 9th, with every place taken and 18 days to go, I changed it to EVENT INFO.^[On Christmas Eve, at 20:09, I was shrinking the preview image so WhatsApp would show it. It went from over 2 MB to 112 KB.]"
          },
          {
            "type": "p",
            "text": "That took you to a second site we put up in February for the weekend: countdown, wifi, schedule and a version for the TVs. It read everything from a Directus panel, so changing a time didn't need code. In the last three days its schedule got split by day, with a filter, and with whatever was already over marked."
          }
        ]
      },
      {
        "label": "The other schedule",
        "blocks": [
          {
            "type": "p",
            "text": "I had already made one for the main site in October, with a yellow dot where each thing starts and a red square where it ends. For four days in November, our draft of the home page had cards leading to it. Then the guide took their place, and the cards moved to a file that no page ever used."
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2026/media/schedule.webp",
            "alt": "Schedule page with Friday and Saturday on a vertical line. The showers card is open and runs from 11:00 to 18:00.",
            "caption": "The schedule, with the showers open"
          },
          {
            "type": "p",
            "text": "So the page is online, but nothing on the site links to it.^[[This does](https://hackudc2026.gpul.org/schedule/). The opening ceremony and dinner are both at 19:00, so don't plan your evening with it.]"
          }
        ]
      },
      {
        "label": "Logos until the last day",
        "blocks": [
          {
            "type": "p",
            "text": "From late January I did little else but logos: ten pull requests in six weeks. Each one was a file placed by hand, and meant publishing the whole site again. The science museums' logo went up on the Friday of the event, about two hours before check-in.^[The last one was Slimbook. I committed it at 18:56 that Friday, four minutes before the opening ceremony, and it went online on March 3rd, after the hackathon.]"
          },
          {
            "type": "figure",
            "src": "/projects/hackudc-2026/media/collaborators.webp",
            "alt": "The Collaborators section, with sixteen logos on a dark background. Slimbook is the last one.",
            "caption": "The collaborators. Slimbook is the last one, bottom right"
          }
        ]
      },
      {
        "label": "What's different in 2027",
        "blocks": [
          {
            "type": "p",
            "text": "On the [2027 site](/projects/hackudc-2027) the sponsor logos aren't in the code. The page asks [hackOS](/projects/hackos) for them when you open it. The home page's Spanish, English and Galician live in one file, and TypeScript complains if a text is missing. The legal pages were there on the second day, in all three. In 2026 they took over two months."
          },
          {
            "type": "p",
            "text": "The rest of the story is in [the post about organizing it](/blog/behind-the-scenes-hackudc-2026)."
          }
        ]
      }
    ],
    share: '/projects/hackudc-2026/media/share.webp',
  },
];

/** First still image of a project, used as its thumbnail. */
export const coverOf = (p: Project) =>
  p.gallery?.find((g) => g.type === 'image')?.src ??
  p.sections?.flatMap((s) => s.blocks).find((b) => b.type === 'figure')?.src;
