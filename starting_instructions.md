# Instructions

Make a plan to build an app to the specifictions listed below. First review all instructions, then build in the specified phases. Do not proceed to the next phase when building until all tests pass and a review of the phase has been approved by me. Keep in mind to:

- Always write complete test coverage for every possible expected state (success variations, failures, invalid inputs, edge cases).
- Always document functions, classes, and components clearly.
- Keep README up-to-date through each phase with clear instructions on installation and running the app and tests.

## Phase 1
We are going to make a simple function with React, Vite, and Typescript called "sort" that takes some props about a package. Add basic eslint recommended rules and prettier specifications.

The props are:
- width
- height
- length
- mass

Width, height, and length should be a number in centimeters (cm). The mass should be in kilograms (kg).

First we will calculate the volume of the package (width x height x length). If the volume is greater than or equal to 1,000,000 cm³, OR if one the dimensions is greater or equal to 150cm, set a const variable isBulky to true. If the mass is greater or equal to 20kg, set const variable isHeavy to true.

Our function will then return a string matching one of the following categories:
- STANDARD (isBulky and isHeavy is false)
- SPECIAL (isBulky or isHeavy is true)
- REJECTED (both isBulky and isHeavy is true)

If there are invalid props, we should throw an error. For example, these numbers cannot be negative or zero (though a float is OK). Add some test coverage around this with vitest.

## Phase 2

We will add Google Material for components and add a simple single page app view. This page will have a form in a card that has our 4 inputs with a submit button and clear button:
- width
- height
- length
- mass

There is an option to toggle between imperical (inches and pounds) and metric (kilograms and centimeters), but they will always be converted to metric before calling the sort function. Be sure to test coverage around this logic to ensure conversions are correct and errors are thrown if something is wrong or unexpected.

- These inputs should only accepts numbers
- Numbers cannot be negative
- On submit, show an error on an input if it is zero
- On clear, remove data from all fields
- They should be accessible
- Disable submit and show spinning loader while processing
- Show errors thrown during functions as toast messages if not a specific input error

When the result is received from the sort function, clear the form fields and add an entry to a table in a card below the form card. This table will only appear after processing at least one item. It will show the results from recent processing, with the latest on top. The table should show the 4 values entered and the resulting category. Show the categories as a colored tag with red for REJECTED, green for STANDARD, and blue for SPECIAL. Include an icon for each to add clarity of colorblindness (X for rejected, check for standard, and a star for special). The table shows the values in the toggled unit (metric or imperial). When this view is changed, the table values update to display the value in the same unit, converting if necessary.

These table rows do not need to be stored beyond a session; they can clear on refresh for now. Include pagination if the rows go beyond 20. Also add a button to clear the table rows.

Add test coverage for all expected behavior.

## Phase 3

Review all code for any refactor opportunities, accessibility issues, or edge case improvements, and make changes to keep code simple, straightforward, and DRY. Run all linters and tests one last time to verify.