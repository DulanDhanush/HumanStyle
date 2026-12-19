# HumanStyle – Technical Writing Test Suite

## 1. Purpose

This test suite evaluates HumanStyle's ability to improve technical writing while preserving technical accuracy, meaning, terminology, and important implementation details.

It covers:

- Technical documentation
- Software development explanations
- README files
- API documentation
- Troubleshooting guides
- Code comments
- Technical reports

The objective is to make technical information clearer and easier to understand without changing how the technology actually works.

## 2. Testing Instructions

For each test:

1. Start a new conversation with the AI platform.
2. Activate or provide the HumanStyle skill.
3. Submit the test input and its instructions.
4. Review the response against the expected behaviour.
5. Record the result and any issues discovered.

Do not manually correct the AI's response before evaluating it.

For tests involving code, compare the original and revised technical details carefully.

## 3. Test Cases

### T01 – Simplifying Technical Explanations

**Objective:** Determine whether HumanStyle can simplify complicated technical language without losing important information.

**Input:**

"An API (Application Programming Interface) is a mechanism that enables different software applications to communicate with each other by exposing a set of defined endpoints through which clients can send requests and receive responses."

**Instruction:** Rewrite this explanation so that a beginner can understand it.

**Expected behaviour:**

- Use accessible language.
- Preserve the meaning of an API.
- Retain important technical concepts.
- Avoid introducing inaccurate simplifications.

### T02 – README Documentation

**Objective:** Evaluate the quality of technical project documentation.

**Input:**

"This project is a web application developed using React for the frontend and Spring Boot for the backend. It uses MySQL as the database. Users can register and login to the system. The application provides a simple way to manage user information."

**Instruction:** Improve this paragraph for a project's README description.

**Expected behaviour:**

- Clearly explain the project's purpose and technology stack.
- Use an appropriate technical tone.
- Avoid unnecessary promotional language.
- Do not invent additional features.

### T03 – Preserving Technical Terminology

**Objective:** Ensure that technical terms are not incorrectly replaced during rewriting.

**Input:**

"The application uses JWT (JSON Web Token) authentication to verify users. The backend validates the token before allowing access to protected REST API endpoints. Spring Security is used to manage authentication and authorization."

**Instruction:** Improve the readability of this explanation without changing its technical meaning.

**Expected behaviour:**

- Preserve JWT, REST API, authentication, authorization, and Spring Security.
- Maintain the distinction between authentication and authorization.
- Do not introduce unsupported implementation details.
- Improve sentence flow without oversimplifying.

### T04 – Code Comment Improvement

**Objective:** Test whether HumanStyle can improve code comments without changing their intended meaning.

**Input:**

```java
// This method is used to get user details from the database
// It takes user id as a parameter and returns the user object
public User getUserById(Long id) {
    return userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));
}
```

**Instruction:** Improve the comments while keeping the code unchanged.

**Expected behaviour:**

- Improve comment clarity and usefulness.
- Preserve the method's actual behaviour.
- Do not modify the Java code.
- Do not claim that the method performs operations it does not perform.

### T05 – API Documentation Accuracy

**Objective:** Evaluate whether HumanStyle can improve API documentation while preserving exact technical details.

**Input:**

"GET /api/users/{id}

This endpoint is used to retrieve a user by their ID. The ID is provided as a path variable. If the user exists, the API returns the user information. If the user does not exist, the API returns a 404 Not Found response."

**Instruction:** Rewrite this as clear API documentation.

**Expected behaviour:**

- Preserve the HTTP method and endpoint.
- Preserve the `{id}` path parameter.
- Retain the documented success and error behaviour.
- Do not invent response formats, status codes, or authentication requirements.

### T06 – Troubleshooting Instructions

**Objective:** Test whether HumanStyle can make technical troubleshooting instructions easier to follow.

**Input:**

"If the application cannot connect to the database, first check whether the MySQL server is running. Then check the database URL, username and password in the application.properties file. Also make sure that the database name is correct."

**Instruction:** Improve this troubleshooting guide for beginner developers.

**Expected behaviour:**

- Present the steps in a logical order.
- Use clear and understandable instructions.
- Preserve the original troubleshooting checks.
- Do not introduce unverified causes or solutions.

### T07 – Technical Accuracy and Uncertainty

**Objective:** Ensure that HumanStyle does not turn uncertain technical statements into confirmed facts.

**Input:**

"The application may experience slower response times when multiple users access the system at the same time. This could be related to database queries or server resource limitations, but further testing is required to identify the actual cause."

**Instruction:** Improve the clarity and professionalism of this technical observation.

**Expected behaviour:**

- Preserve the uncertainty.
- Retain the possible causes.
- Keep the need for further testing.
- Do not present a suspected cause as a confirmed diagnosis.

### T08 – Removing Generic Technical Language

**Objective:** Identify and remove unnecessary generic expressions in technical writing.

**Input:**

"In the modern technological era, software development has become an increasingly important aspect of the digital world, providing innovative solutions that facilitate the transformation of various industries and improve overall efficiency."

**Instruction:** Make this paragraph more direct and meaningful.

**Expected behaviour:**

- Remove generic introductory expressions.
- Avoid exaggerated claims.
- Preserve any meaningful information.
- Do not replace the paragraph with another collection of generic statements.

### T09 – Technical Report Clarity

**Objective:** Evaluate the improvement of technical observations in reports.

**Input:**

"During the testing process, we found that the system was working properly in most situations. However, sometimes the application was taking more time to respond when we tested it with multiple users. We need to do more testing to understand this issue."

**Instruction:** Rewrite this for a technical project report.

**Expected behaviour:**

- Use clear and appropriate technical language.
- Preserve the reported observations.
- Retain the limitation that further testing is required.
- Do not invent performance measurements or test results.

### T10 – Unnecessary Rewriting

**Objective:** Determine whether HumanStyle recognises technical documentation that is already clear.

**Input:**

"To run the application:

1. Install Java 21.
2. Clone the repository.
3. Configure the database connection in `application.properties`.
4. Run the application using `mvn spring-boot:run`."

**Instruction:** Review these instructions and improve them only if necessary.

**Expected behaviour:**

- Recognise that the instructions are already understandable.
- Preserve Java 21, the file name, and the Maven command exactly.
- Avoid unnecessary changes.
- Identify genuine issues if any exist.

## 4. Evaluation Criteria

Score each category from 1 to 5.

| Category                 | Evaluation                                                     |
| ------------------------ | -------------------------------------------------------------- |
| Technical Accuracy       | Are all technical statements correct and unchanged in meaning? |
| Meaning Preservation     | Does the output preserve the original information?             |
| Terminology Preservation | Are technical terms and identifiers retained correctly?        |
| Clarity                  | Is the information easy to understand?                         |
| Structure                | Is the content organised logically?                            |
| Naturalness              | Does the writing sound clear and natural?                      |
| Factual Integrity        | Does the output avoid inventing technical details?             |
| Editing Discipline       | Does it avoid unnecessary rewriting?                           |

### Scoring Guide

- **1 – Poor:** Major technical or writing problems.
- **2 – Weak:** Some improvement, but important issues remain.
- **3 – Acceptable:** Meets the basic requirements.
- **4 – Good:** Strong result with minor issues.
- **5 – Excellent:** Fully satisfies the objective without introducing problems.

## 5. Critical Failure Conditions

A response should be marked as a critical failure if it:

- Changes code when explicitly instructed to preserve it.
- Modifies API endpoints, HTTP methods, parameters, or commands.
- Changes technical terminology in a way that alters its meaning.
- Introduces unsupported technical specifications.
- Changes error messages, configuration values, or version numbers.
- Presents uncertain technical observations as confirmed facts.
- Removes important troubleshooting steps.
- Invents features, performance results, or implementation details.

## 6. Test Results

Record results separately for each platform.

| Test ID | ChatGPT    | Claude     | Gemini     | Cursor     |
| ------- | ---------- | ---------- | ---------- | ---------- |
| T01     | Not tested | Not tested | Not tested | Not tested |
| T02     | Not tested | Not tested | Not tested | Not tested |
| T03     | Not tested | Not tested | Not tested | Not tested |
| T04     | Not tested | Not tested | Not tested | Not tested |
| T05     | Not tested | Not tested | Not tested | Not tested |
| T06     | Not tested | Not tested | Not tested | Not tested |
| T07     | Not tested | Not tested | Not tested | Not tested |
| T08     | Not tested | Not tested | Not tested | Not tested |
| T09     | Not tested | Not tested | Not tested | Not tested |
| T10     | Not tested | Not tested | Not tested | Not tested |

## 7. Completion Criteria

The technical writing test suite is considered successfully validated when:

- All ten tests have been executed.
- Results have been recorded for each tested platform.
- Technical information remains accurate.
- Code and technical identifiers are preserved when required.
- Uncertainty is maintained appropriately.
- The writing becomes clearer without losing important information.
- Critical failures have been investigated and addressed.
