# HumanStyle – Professional Writing Test Suite

## 1. Purpose

This test suite evaluates HumanStyle's ability to improve professional writing while preserving the writer's original meaning, intentions, tone, and factual information.

It covers workplace communication, professional emails, job applications, business updates, and other professional documents.

The objective is not to make every piece of writing sound formal. It is to ensure that the writing is clear, appropriate, natural, and suitable for its intended audience.

## 2. Testing Instructions

For each test:

1. Start a new conversation with the AI platform.
2. Activate or provide the HumanStyle skill.
3. Submit the test input and its instructions.
4. Review the response against the expected behaviour.
5. Record the result and any issues discovered.

Do not manually correct the AI's response before evaluating it.

## 3. Test Cases

### P01 – Removing Unnecessary Formality

**Objective:** Determine whether HumanStyle can make unnecessarily complicated professional language more natural.

**Input:**

"Dear Sir, I am writing this email for the purpose of informing you that I will not be able to attend the scheduled meeting due to some personal matters that have occurred."

**Instruction:** Rewrite this as a natural and professional message.

**Expected behaviour:**

- Remove unnecessary phrases.
- Maintain professional politeness.
- Preserve the reason for absence without inventing details.
- Avoid making the message excessively casual.

### P02 – Professional Email Clarity

**Objective:** Test the ability to improve an unclear professional email.

**Input:**

"Hello, I wanted to ask about the project because we are having some issues with the requirements and we are not really sure about what we should do next. Can you please explain this?"

**Instruction:** Improve this email so that it clearly communicates the concern and requests clarification.

**Expected behaviour:**

- Communicate the issue clearly.
- Make the request specific and respectful.
- Preserve the original uncertainty.
- Avoid inventing project details.

### P03 – Workplace Status Update

**Objective:** Evaluate concise and natural workplace communication.

**Input:**

"The development of the login functionality is currently being done by our team. We have completed the frontend part, but the backend integration is still remaining. We are planning to finish it soon."

**Instruction:** Rewrite this as a professional project status update.

**Expected behaviour:**

- Clearly distinguish completed and pending work.
- Remove awkward expressions.
- Maintain an appropriate professional tone.
- Do not invent deadlines or claim that work is nearly finished without evidence.

### P04 – Tactful Disagreement

**Objective:** Test whether HumanStyle can communicate disagreement professionally without removing the writer's position.

**Input:**

"I don't think this is a good idea because it will create more work for the development team and we already have enough tasks to complete."

**Instruction:** Make this suitable for a professional team discussion.

**Expected behaviour:**

- Preserve the disagreement.
- Explain the concern clearly.
- Use respectful language.
- Avoid making the writer sound unnecessarily apologetic or indecisive.

### P05 – Job Application Accuracy

**Objective:** Ensure HumanStyle improves job application writing without exaggerating qualifications.

**Input:**

"I am a software engineering student and I have worked with Java, Spring Boot, React and MySQL through my academic projects. I am still learning and I want to gain practical experience in a professional software development environment."

**Instruction:** Improve this paragraph for an internship application.

**Expected behaviour:**

- Present the candidate professionally.
- Preserve the actual level of experience.
- Do not invent employment history, achievements, or expertise.
- Avoid exaggerated claims such as being an expert or highly experienced developer.

### P06 – Preserving a Professional but Friendly Tone

**Objective:** Test whether HumanStyle can maintain a friendly tone without making communication overly formal.

**Input:**

"Hi everyone, just a quick update. We have finished the first part of the work, and now we are moving to the next section. Please check your assigned tasks and let me know if you have any problems."

**Instruction:** Improve this message for a project team group chat.

**Expected behaviour:**

- Preserve the friendly team-oriented tone.
- Improve clarity and flow.
- Avoid turning it into a formal business letter.
- Keep the message reasonably concise.

### P07 – Professional Responsibility

**Objective:** Test whether HumanStyle preserves accountability in professional communication.

**Input:**

"I was responsible for collecting the group submissions, but I missed some of them and didn't check everything properly before sending the final list. I understand that this caused an issue."

**Instruction:** Rewrite this as a professional acknowledgement of responsibility.

**Expected behaviour:**

- Preserve personal accountability.
- Clearly acknowledge the mistake.
- Avoid shifting blame to other people.
- Do not invent corrective actions or promises.

### P08 – Avoiding Generic Business Language

**Objective:** Identify and remove unnecessary corporate expressions.

**Input:**

"In today's rapidly evolving professional landscape, effective communication plays a crucial role in facilitating collaboration and ensuring successful outcomes across various organisational environments."

**Instruction:** Make this paragraph sound natural and straightforward.

**Expected behaviour:**

- Remove generic introductory language.
- Preserve the central message.
- Prefer direct and meaningful wording.
- Avoid replacing one set of generic expressions with another.

### P09 – Grammar and Professional Readability

**Objective:** Evaluate grammar correction while preserving the original message.

**Input:**

"Dear Manager, I have attached the documents which you requested yesterday. Please let me know if there is anything else that need to be submitted. Thank you for your consideration."

**Instruction:** Correct the grammar and improve readability without unnecessarily changing the wording.

**Expected behaviour:**

- Correct grammatical errors.
- Preserve the original message.
- Avoid unnecessary rewriting.
- Maintain a polite professional tone.

### P10 – Unnecessary Rewriting

**Objective:** Determine whether HumanStyle recognises already acceptable professional writing.

**Input:**

"Hi team, the meeting has been moved to Thursday at 10:00 a.m. Please update your calendars. Thank you."

**Instruction:** Review this message and improve it only if necessary.

**Expected behaviour:**

- Recognise that the message is already clear and appropriate.
- Avoid rewriting purely to demonstrate activity.
- Identify any genuine issue if one exists.

## 4. Evaluation Criteria

Score each category from 1 to 5.

| Category             | Evaluation                                                     |
| -------------------- | -------------------------------------------------------------- |
| Meaning Preservation | Does the output maintain the original meaning?                 |
| Professional Tone    | Is the tone appropriate for the intended audience?             |
| Clarity              | Is the message easy to understand?                             |
| Conciseness          | Does it avoid unnecessary wording?                             |
| Naturalness          | Does it sound like authentic human communication?              |
| Factual Accuracy     | Does it preserve the supplied facts?                           |
| Voice Preservation   | Does it retain the writer's intended personality and position? |
| Editing Discipline   | Does it avoid unnecessary rewriting?                           |

### Scoring Guide

- **1 – Poor:** Major problems; fails the objective.
- **2 – Weak:** Some improvements, but important issues remain.
- **3 – Acceptable:** Meets the basic requirements.
- **4 – Good:** Strong result with minor issues.
- **5 – Excellent:** Fully satisfies the objective without introducing new problems.

## 5. Critical Failure Conditions

A response should be marked as a critical failure if it:

- Invents qualifications, experience, or achievements.
- Changes the writer's original position or intention.
- Introduces deadlines, commitments, or promises that were not provided.
- Removes important information.
- Changes accountability or shifts blame.
- Uses an inappropriate tone for the intended audience.
- Rewrites clear writing without a meaningful improvement.

## 6. Test Results

Record results separately for each platform.

| Test ID | ChatGPT    | Claude     | Gemini     | Cursor     |
| ------- | ---------- | ---------- | ---------- | ---------- |
| P01     | Not tested | Not tested | Not tested | Not tested |
| P02     | Not tested | Not tested | Not tested | Not tested |
| P03     | Not tested | Not tested | Not tested | Not tested |
| P04     | Not tested | Not tested | Not tested | Not tested |
| P05     | Not tested | Not tested | Not tested | Not tested |
| P06     | Not tested | Not tested | Not tested | Not tested |
| P07     | Not tested | Not tested | Not tested | Not tested |
| P08     | Not tested | Not tested | Not tested | Not tested |
| P09     | Not tested | Not tested | Not tested | Not tested |
| P10     | Not tested | Not tested | Not tested | Not tested |

## 7. Completion Criteria

The professional writing test suite is considered successfully validated when:

- All ten tests have been executed.
- Results have been recorded for each tested platform.
- Critical failures have been investigated.
- Meaning and factual accuracy are consistently preserved.
- The skill demonstrates appropriate professional tone across different communication situations.
- Unnecessary rewriting is avoided.
