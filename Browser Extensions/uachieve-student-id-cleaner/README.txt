uAchieve Student ID Cleaner | Version 1.0.0

PURPOSE
Removes the trailing @miamioh.edu domain from text pasted into the
Student ID field on:
https://uachieve.miamioh.edu/selfservice/student/search.html

INSTALL IN CHROME
1. Extract the ZIP to a permanent folder on your computer.
2. Open chrome://extensions in Chrome.
3. Turn on Developer mode in the upper-right corner.
4. Click Load unpacked and select the extracted
   uachieve-student-id-cleaner folder (the folder containing manifest.json).
5. Reload the uAchieve search page.
6. Paste a Miami email into Student ID. The domain should be removed.

EXAMPLES
example1@miamioh.edu -> example1
EXAMPLE2@MIAMIOH.EDU -> EXAMPLE2
example3 -> unchanged
example4@gmail.com -> unchanged

PRIVACY
No background service, storage, network calls, analytics, external libraries,
clipboard permissions, or access to other websites. The script uses only the
text provided to it by a paste event on the designated page and field. It does
not submit searches or change the system clipboard. No student data is logged.

FIELD IDENTIFICATION
The authenticated site could not be inspected from the development environment.
The extension identifies Student ID using conventional field IDs/names, labels,
ARIA labels, placeholders, or a nearby unambiguous legacy form label. If the
site uses different markup, the field selector may need to be adjusted.

To uninstall or disable, use chrome://extensions.
