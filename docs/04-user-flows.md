# User flows

Version 1.1, 2027-01-01. For the board, marketing, designers, testers and developers.

A user flow shows the steps a person takes to finish a task. **Dark blue** is the start, **pale blue** is a step, **yellow** is a decision, **green** is a good result, and **orange** needs attention.

## 1. Make a donation

**Who:** A supporter who wants to give.  
**Good result:** A recorded gift and a receipt.

![Flow: Make a donation](images/diagrams/flow-1-donor.png)

- The Donate button must be visible on every screen size.
- If the form does not load, the visitor needs another way to reach the team. The site shows the email address in the footer.
- Payment problems happen inside Donorbox, so support starts in the Donorbox account.

## 2. Contact the foundation or propose a partnership

**Who:** Anyone with a question or an offer.  
**Good result:** A message in the info@bountifulstem.org inbox and a reply.

![Flow: Contact the foundation or propose a partnership](images/diagrams/flow-2-contact-partner.png)

- The first message after setup triggers an activation email from FormSubmit. Until someone presses its link, messages are not delivered.
- FormSubmit may show a robot check before returning the visitor to the site.
- The thank-you message only shows that the form was submitted. It does not prove that the email arrived.

## 3. Learn about programs, news and events

**Who:** Families, teachers, students and supporters.  
**Good result:** The visitor finds the right page and takes a next step.

![Flow: Learn about programs, news and events](images/diagrams/flow-3-explore.png)

- Program pages carry a support box with Donate and Partner with us.
- Every page ends with Contact us and Donate.

## 4. Publish a story

**Who:** The blogger, with a reviewer.  
**Good result:** A correct story on the live site.

![Flow: Publish a story](images/diagrams/flow-4-publish-story.png)

- Nothing is public until the reviewer merges. The draft can still be seen on GitHub, because the repository is public.
- If the build fails, visitors keep seeing the previous version.

## 5. Handle a problem

**Who:** The webmaster.  
**Good result:** Service restored and the cause recorded.

![Flow: Handle a problem](images/diagrams/flow-5-incident.png)

- Donations and full outages come first.
- Undo a recent change before looking for a deeper fix.

## 6. Browse the photo gallery

**Who:** Supporters, families, partners and the press.  
**Good result:** The visitor sees the work and moves on to a program or story.

![Flow: Browse the photo gallery](images/diagrams/flow-6-gallery.png)

- Each group links to the program, story list or competition page behind the photos.
- Anyone shown in a photo can ask for its removal. Treat this as a same-day request.

## 7. Add a partner or its logo

**Who:** The webmaster, with the marketing team.  
**Good result:** The partner is shown correctly and has agreed to it.

![Flow: Add a partner or its logo](images/diagrams/flow-7-partner-logo.png)

- Never copy a logo from a web search. Ask the partner for its official file.
- Until a logo arrives, the partner's name is shown in its place.

## 8. Register interest in an expedition

**Who:** Possible travelers, schools, health professionals and partners.  
**Good result:** The person understands that trips are still in planning, and the team knows who is interested.

![Flow: Register interest in an expedition](images/diagrams/flow-8-expedition.png)

- The form is not an application or a booking. Never ask for medical details through it.
- If a message suggests someone is at risk, tell the executive director the same day.

## 9. Find curriculum or research

**Who:** Teachers, students, families, schools and researchers.  
**Good result:** The person opens RoboPath, or finds work they can read and cite.

![Flow: Find curriculum or research](images/diagrams/flow-9-find-research.png)

- RoboPath needs an account. The page says so before the visitor leaves the site.
- An empty group says that nothing is published yet, so nobody searches for work that does not exist.

## 10. Publish curriculum or research

**Who:** The author, a reviewer and the webmaster.  
**Good result:** The work is public, easy to cite and safe for students.

![Flow: Publish curriculum or research](images/diagrams/flow-10-publish-research.png)

- Nothing that could identify a student may be published, in the PDF or on the page.
- If a journal has published the work, check its rules before sharing a copy. Link to the journal when in doubt.

## How the flows connect to testing

| Flow | Requirements | Test sheet |
|-------------------------|-----------------------------|------------------------------------|
| 1. Donate | FR-01, FR-09 | Forms and donations |
| 2. Contact or partner | FR-10 | Forms and donations |
| 3. Explore | FR-02, FR-06, FR-07, FR-08 | Functional |
| 4. Publish a story | FR-16, FR-17, CR-01, CR-02 | Functional, Content review |
| 5. Handle a problem | NFR-08 | Cloudflare move, Repeat checks |
| 6. Browse the gallery | FR-20, CR-02 | Functional, Accessibility, Content review |
| 7. Add a partner | FR-21, CR-04 | Functional, Content review |
| 8. Register interest | FR-22, CR-01 | Functional, Content review |
| 9. Find research | FR-23 | Functional |
| 10. Publish research | FR-23, FR-17, CR-01 | Functional, Content review |
