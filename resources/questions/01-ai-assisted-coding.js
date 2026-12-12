questionContent[1] = {
  description: `
<p>You are given an existing full-stack online learning platform called <strong>Courses</strong>, similar to Coursera, built with Python (Flask), React, and MongoDB.</p>
<p>Users can log in, enroll in courses, complete learning modules, track their progress, and earn achievement badges. Each course contains multiple modules and belongs to a category.</p>
<p>The interview is conducted on HackerRank with an integrated terminal, application preview, and built-in AI coding assistant. You may use AI to explore the codebase, implement features, debug issues, and write tests, but you are responsible for reviewing and validating its work.</p>
<h2>Part 1: Fix Badge Awarding (3 Bugs)</h2>
<p>The existing badge-awarding logic is incorrect. Some badges are not awarded when users meet the requirements, while others are awarded prematurely based on enrollments or partially completed courses.</p>
<p>Fix the logic for all three badges:</p>
<table><thead><tr><th>Badge</th><th>Award Criteria</th></tr></thead><tbody>
<tr><td>Self-Starter</td><td>Complete at least one course.</td></tr>
<tr><td>Focused Learner</td><td>Complete at least two distinct courses in the same category.</td></tr>
<tr><td>Diverse Learner</td><td>Complete courses in at least three distinct categories.</td></tr>
</tbody></table>
<p>A course counts as completed only when <strong>both</strong> conditions are met:</p>
<ul><li>All required modules have been completed.</li><li>A valid <code>completion_date</code> exists.</li></ul>
<p>Neither enrollment nor partial completion should count toward badge eligibility.</p>
<h3>Examples</h3>
<table><thead><tr><th>Completed Courses</th><th>Expected Badges</th></tr></thead><tbody>
<tr><td>No completed courses</td><td>None</td></tr>
<tr><td>One Programming course</td><td>Self-Starter</td></tr>
<tr><td>One completed and one incomplete Programming course</td><td>Self-Starter</td></tr>
<tr><td>Two Programming courses</td><td>Self-Starter, Focused Learner</td></tr>
<tr><td>One Programming and one Web Development course</td><td>Self-Starter</td></tr>
<tr><td>One course in each of three categories</td><td>Self-Starter, Diverse Learner</td></tr>
<tr><td>Two Programming courses and one course in each of two other categories</td><td>All three badges</td></tr>
</tbody></table>
<h3>Requirements</h3>
<ul>
<li>Prevent duplicate courses from inflating badge eligibility.</li>
<li>Prevent duplicate badge awards when the awarding logic is triggered repeatedly.</li>
<li>Preserve existing badge names, icons, and descriptions.</li>
<li>Use the existing models, database queries, and badge-awarding interfaces.</li>
<li>Add regression tests covering incomplete courses, missing completion dates, category requirements, and duplicate awards.</li>
</ul>
<h3>Reproducing the Bugs</h3>
<p>Log in using the provided test account:</p>
<ul><li>Email: <code>user@mail.com</code></li><li>Password: <code>user123</code></li></ul>
<ol>
<li>Enroll in a Programming course and complete all modules. Observe that the Self-Starter badge is not awarded on the My Profile page.</li>
<li>Enroll in another Programming course and complete only one module. Observe that the Focused Learner badge is awarded prematurely.</li>
<li>Enroll in a Web Development course and complete only one module. Observe that the Diverse Learner badge is awarded prematurely.</li>
</ol>
<h2>Part 2: Implement a Course Progress API</h2>
<p>The frontend displays progress bars on the <strong>My Courses dashboard</strong> and <strong>individual course pages</strong>, but the backend lacks an API for retrieving course progress.</p>
<p>Implement the following endpoint:</p>
<pre data-lang="HTTP"><code>GET /api/course-progress?user_id=&lt;user_id&gt;&amp;course_id=&lt;course_id&gt;</code></pre>
<p>Find the enrollment associated with the specified user and course and return its progress as JSON.</p>
<h3>Example Enrollment</h3>
<pre data-lang="JSON"><code>{
  "userId": "user123",
  "courseId": "course456",
  "completed_modules": [0, 1],
  "total_modules": 5,
  "completion_date": null
}</code></pre>
<h3>Expected Response</h3>
<pre data-lang="JSON"><code>{
  "userId": "user123",
  "courseId": "course456",
  "completedModules": 2,
  "totalModules": 5,
  "completionPercentage": 40,
  "completionDate": null
}</code></pre>
<h3>Requirements</h3>
<ul>
<li>Retrieve the correct enrollment using both user ID and course ID.</li>
<li>Return the number of completed modules, total modules, completion percentage, and completion date.</li>
<li>Calculate the completion percentage as <code>(completedModules / totalModules) * 100</code>.</li>
<li>Return 0% when the total module count is zero.</li>
<li>Return <code>null</code> when no completion date exists.</li>
<li>Prevent duplicate module identifiers from inflating progress.</li>
<li>A progress value of 100% without a valid completion date does not indicate official course completion.</li>
<li>Ensure both frontend progress displays work correctly using the API.</li>
</ul>
<h3>Error Handling</h3>
<table><thead><tr><th>Condition</th><th>HTTP Status</th></tr></thead><tbody>
<tr><td>Valid enrollment</td><td>200</td></tr>
<tr><td>Missing or invalid query parameters</td><td>400</td></tr>
<tr><td>Course or enrollment not found</td><td>404</td></tr>
<tr><td>Unexpected server error</td><td>500</td></tr>
</tbody></table>
<p>Return informative JSON error messages.</p>
<h3>Testing Requirements</h3>
<p>Use pytest and Flask's test client to cover:</p>
<ul>
<li>Zero, partial, and full module completion.</li>
<li>Full module completion without a completion date.</li>
<li>Courses with zero total modules.</li>
<li>Duplicate module identifiers.</li>
<li>Missing or invalid query parameters.</li>
<li>Nonexistent courses or enrollments.</li>
<li>Progress isolation across different users and courses.</li>
</ul>
<p>Validate both HTTP status codes and response data.</p>
<h2>General Requirements</h2>
<ul>
<li>Follow the existing repository's models, field names, routing conventions, and architecture.</li>
<li>Review and validate any AI-generated code.</li>
<li>Preserve existing functionality and avoid modifying unrelated parts of the application.</li>
<li>Ensure all relevant tests pass.</li>
</ul>
`,

  discuss: `
<section class="comment"><b>devp</b>
<h2>AI-Assisted Interview Instructions</h2>
<p>This is an AI-assisted software engineering interview rather than a traditional algorithm-only coding exercise.</p>
<p>You are working inside an existing repository.</p>
<p>You are allowed to use an AI coding assistant to help with the implementation.</p>
<p>However, you remain responsible for understanding, reviewing, testing, and validating the code.</p>
<h2>Recommended Workflow</h2>
<h3>Step 1: Explore the Repository</h3>
<p>Inspect the project structure to locate:</p>
<ul>
<li>Flask application initialization</li>
<li>Existing API routes</li>
<li>Course model</li>
<li>Enrollment model</li>
<li>Badge model</li>
<li>Badge eligibility and awarding functions</li>
<li>Existing pytest tests</li>
<li>Frontend components that display course progress</li>
</ul>
<p>Review the README and any existing setup instructions.</p>
<h3>Step 2: Understand Existing Behavior</h3>
<p>Before making changes, determine:</p>
<ul>
<li>How course enrollment information is stored</li>
<li>How module completion is represented</li>
<li>How official course completion is recorded</li>
<li>Which backend functions are responsible for badge awards</li>
<li>Whether the application already provides similar API patterns</li>
<li>How tests create database records and interact with Flask endpoints</li>
</ul>
<h3>Step 3: Use AI to Assist With Implementation</h3>
<p>You may prompt an AI coding agent to inspect relevant files, suggest changes, implement a focused fix, or generate tests.</p>
<p>Example prompt for Task 1:</p>
<blockquote>Find the Flask routes and enrollment model. Implement GET /api/course-progress using the existing project conventions. Return module progress and completion date, handle missing enrollments, and add focused tests. Avoid unrelated changes.</blockquote>
<p>Example prompt for Task 2:</p>
<blockquote>Inspect the badge awarding logic and identify why incomplete courses count toward badges. Fix eligibility for Self-Starter, Focused Learner, and Diverse Learner using both module completion and completion_date. Add regression tests and preserve existing behavior elsewhere.</blockquote>
<p><em>These are example AI prompts for the reconstructed exercise, not verbatim instructions from the original interview.</em></p>
<h3>Step 4: Review AI-Generated Changes</h3>
<p>Do not assume generated code is correct.</p>
<p>Check that:</p>
<ul>
<li>The implementation uses the actual model fields.</li>
<li>Database queries return the intended records.</li>
<li>Endpoint response fields match the frontend's needs.</li>
<li>Missing enrollment cases are handled.</li>
<li>Course completion is checked consistently.</li>
<li>No unrelated files were unnecessarily modified.</li>
<li>The implementation does not invent nonexistent models or APIs.</li>
</ul>
<h3>Step 5: Test the Application</h3>
<p>Run relevant unit and integration tests.</p>
<p>For Flask, a typical pytest command is:</p>
<pre data-lang="Shell"><code>python -m pytest -q</code></pre>
<p>Use the actual test commands and dependencies provided by the repository.</p>
<p>Where appropriate, test the API using Flask's <code>app.test_client()</code>.</p>
<p>For example:</p>
<pre data-lang="Python"><code>response = client.get(
    "/api/course-progress",
    query_string={
        "user_id": "test_user",
        "course_id": "course123"
    }
)

assert response.status_code == 200</code></pre>
<p>Validate the response contents rather than checking only whether the request succeeds.</p>
<small>0 votes · Nov 23, 2026, 1:56 PM</small></section>
<section class="comment"><b>sam1122</b>
<p>Thanks for sharing this. I don't have a background in Python or Flask - would that be an issue? Or is the exercise mainly about prompting the AI to write the code?</p>
<small>0 votes · Nov 4, 2026, 10:37 PM</small></section>
`,

  timeline: `
<h2>Interview history</h2>
<p>See when this question was last asked and where.</p>
<section class="event"><b>Early November, 2026</b> · Asked in Onsite Interview
<div class="tags"><span>Software Engineer</span><span>Intern</span><span>NA (North America)</span><span>General hire</span></div></section>
<section class="event"><b>Early November, 2026</b> · Asked in Onsite Interview
<div class="tags"><span>SDE</span><span>Mid Level</span><span>NA (North America)</span><span>General hire</span></div></section>
`,
};
