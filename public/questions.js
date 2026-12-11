// The areas and questions. Each area has exactly 3 questions, in order.
// WISE = number of areas that belong to "Wise" (soft skills); the rest are "Skilled" (core tools).
// "c" is the index (0-3) of the correct option.
var WISE=6;
var AREAS=["Effective communication","Emotional intelligence","Organisation, planning and time management","Teamwork and leadership","Adaptability and problem-solving","Integrity, confidentiality and attention to detail","Google Workspace","Microsoft 365","Zoom meetings","PDF and Canva","AI and productivity tools"];
var Q=[
{q:"A member calls to explain a problem, speaking fast and frustrated. What do you do first?",o:["Interrupt with the solution","Listen fully, then repeat back what you understood before responding","Tell them to put it in an email","Change the subject"],c:1},
{q:"Which message about a change of date is clearest?",o:["“Please note the programme has been moved.”","“Check the group, there is a change.”","“The zonal meeting has moved from Saturday 14th to Saturday 21st, 10am, same venue. Please confirm by Thursday.”","“See my earlier message.”"],c:2},
{q:"How do you know an important instruction was understood?",o:["Ask them to confirm receipt and reply with the key action they will take","Assume so if nobody complains","Send the same message three times","Wait until the deadline passes"],c:0},
{q:"A leader criticises your report harshly in a meeting. What do you do?",o:["Defend yourself loudly","Walk out","Reply sharply in the group chat later","Stay calm, thank them, note the points, and follow up privately if needed"],c:3},
{q:"A usually punctual chapter secretary has missed two reports and seems withdrawn. What do you do?",o:["Report them to the executive at once","Reach out privately, ask kindly if all is well and offer help","Ignore it","Announce the missed reports in the group"],c:1},
{q:"Two executives disagree and tension rises in your meeting. What do you do?",o:["Stay neutral, keep to the agenda and suggest they talk calmly after the meeting","Take a side quickly","Leave the meeting","Remove the argument from the minutes and say nothing"],c:0},
{q:"This week you have a report due tomorrow, a flyer due Friday, a routine file cleanup and a non-urgent query. What do you do first?",o:["Clean the old files","Reply to the non-urgent query","Finish the report due tomorrow","Design the flyer"],c:2},
{q:"Which habit best helps you meet deadlines?",o:["Work only when reminded","Wait for inspiration","Do everything the night before","Break the task into steps with dates and start early"],c:3},
{q:"A meeting is set for 4pm. Using time wisely means:",o:["Start only when everyone has arrived","Start on time, follow the agenda and give each item a time limit","Skip the agenda","Let it run as long as people want"],c:1},
{q:"A team member keeps missing their part of a shared task. What do you do?",o:["Talk with them to find the reason, agree a new date and offer support","Do it silently and say nothing","Complain about them to others","Remove them from the team"],c:0},
{q:"After a successful programme, who should receive credit?",o:["The secretary alone","Only the president","Everyone who contributed, named openly","Nobody, to avoid pride"],c:2},
{q:"Which best describes leadership for a secretary?",o:["Giving orders and avoiding questions","Doing all the work yourself","Avoiding responsibility","Inspiring, supporting and motivating others to do their part"],c:3},
{q:"The national office changes the reporting format. What do you do?",o:["Refuse until the old format returns","Learn the new format quickly, ask where unclear and help others adjust","Ignore it","Complain on social media"],c:1},
{q:"Your venue cancels one day before the event. What do you do?",o:["Cancel the event","Blame the venue","List alternatives, compare cost and distance, decide quickly and inform everyone","Wait and hope the venue changes its mind"],c:2},
{q:"Before deciding on a problem, the best step is to:",o:["Gather the facts and weigh the options and their consequences","Pick the fastest option","Ask no one","Copy what someone else did"],c:0},
{q:"A friend asks for the contact list of all chapter secretaries for their business. What do you do?",o:["Send it, it is only phone numbers","Send half the list","Post it in a public group","Decline politely, since it was given for FECA work, and direct them to the right leader"],c:3},
{q:"You find a mistake in a report you already submitted. What do you do?",o:["Hide it","Tell the person you submitted it to and send a corrected version","Wait to see if anyone notices","Blame the typing"],c:1},
{q:"Which shows attention to detail?",o:["Sending quickly without rereading","Using many fonts to look impressive","Checking names, dates and figures before sending","Skipping the title"],c:2},
{q:"You need to collect registration details from 300 people and see the answers in a spreadsheet. Which tool do you use?",o:["Google Forms","Google Slides","Google Keep","Google Calendar"],c:0},
{q:"Several executives must edit the same minutes at the same time. What do you do?",o:["Email attachments back and forth","Print and pass around","Share one Google Doc with edit access","Send WhatsApp screenshots"],c:2},
{q:"You share a Drive file and want people to read it but not change it. Which access do you give?",o:["Editor","Viewer","Owner","Remove access for everyone"],c:1},
{q:"Which app is best for adding up a column of offering figures and sorting the list?",o:["Word","PowerPoint","Outlook","Excel"],c:3},
{q:"You want to send the same invitation letter to many people, each with their own name. What do you do?",o:["Use Mail Merge in Word, with a list of names","Retype each letter","Use PowerPoint","Copy and paste each name by hand"],c:0},
{q:"Which Microsoft 365 app is mainly for team chat and online meetings?",o:["Excel","Outlook","Teams","Word"],c:2},
{q:"How do you keep uninvited people out of your Zoom meeting?",o:["Turn your camera off","Use a waiting room and passcode","Mute everyone","Use a long meeting title"],c:1},
{q:"You need to split 60 participants into small discussion groups on Zoom. Which feature do you use?",o:["Screen share","Chat","Breakout rooms","Polls"],c:2},
{q:"You want people who missed the meeting to catch up. What do you do?",o:["Ask someone to remember everything","Take screenshots of the participants","Tell people to ask each other","Record the meeting, inform participants, and share the recording afterwards"],c:3},
{q:"You want to send a final report that cannot be easily edited and looks the same on every phone. Which format do you use?",o:["PDF","Word document","Photos of each page","Plain text message"],c:0},
{q:"You have a cover letter, a report and receipts as three PDFs. How do you send them as one file?",o:["Print and rescan each one","Merge them into one PDF","Rename all three","Send each on a different day"],c:1},
{q:"Which is best for quickly designing a programme flyer from ready templates?",o:["Excel","Outlook","Canva","Zoom"],c:2},
{q:"You use an AI tool to draft a letter to a church leader. What do you do before sending?",o:["Send it immediately","Add more AI text","Remove your name","Read it, check names, facts and tone, and edit it"],c:3},
{q:"Which tool is built to turn a recorded meeting into text?",o:["Canva","Otter.ai","Adobe Acrobat","Google Calendar"],c:1},
{q:"What should you avoid typing into a public AI tool?",o:["Ideas for an event theme","A request to simplify a paragraph","Members’ private phone numbers and personal details","A request for a sample agenda"],c:2}
];
