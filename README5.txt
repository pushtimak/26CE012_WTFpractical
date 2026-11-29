PRACTICAL 5 - HTML FORMS AND CLIENT-SIDE VALIDATION
ITUS102: Web Technology Framework | LifeLine Hospital

WHAT IS INCLUDED
- index.html : complete patient registration HTML form (CSS included)
- practical5.js : all JavaScript form validation and interactive logic
- README.txt : these instructions

HOW TO RUN THE PRACTICAL
1. Keep index.html and practical5.js in the SAME folder.
2. Open index.html directly in Chrome/Firefox.
3. Fill the form; try invalid values and press Submit.
4. No internet or server is needed.

TOPICS COVERED
1. HTML5 controls: text (name, city), email, tel, radio, checkbox, select, date, password, textarea and file.
2. HTML5 attributes: required, placeholder, minlength, maxlength, min, max, pattern, type.
3. Required fields and JavaScript submit event.
4. Regular expressions (RegEx) for name, email, mobile, city and password.
5. Field-level error messages and prevention of invalid form acceptance.
6. Password-strength meter and confirmation checks.
7. Input trimming; validation against unexpected characters; safe textContent output.
8. Valid, invalid, boundary and empty input testing.

CHANGES IN THIS VERSION
- Black and white design (invalid fields use a dashed border).
- Hospital name changed to LifeLine Hospital.
- New required field: City (validated with a RegEx).
- Departments changed: General Medicine, Cardiology, Neurology, ENT, Pediatrics.
- Password length is 8 to 20 characters.
- Document size limit is 1 MB; notes limit is 150 characters.
- Appointment date can be today up to 60 days ahead.

IMPORTANT NOTES
- This is an OFFLINE, CLIENT-SIDE teaching example only.
- Successful demo validation does not submit or save user information.
- The file input is validated but no file is uploaded.
- Never enter real patient details in this demonstration.
- A real hospital portal MUST validate all inputs again on the server, protect accounts,
  and use secure password hashing and proper data handling.
- The simplified ASCII name RegEx is an example, not a production international-name validator.
- Date range: birth 1900 through today; appointment today to 60 days ahead.