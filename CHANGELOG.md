# Changelog

The version lives in `package.json` and shows in the site footer. Work is merged into `dev` first.
A release is a pull request from `dev` into `main`: bump the version in that PR and move the
"Unreleased" notes under the new number. When `main` moves, the Tag release workflow tags
`vX.Y.Z` and makes a GitHub release for it.

Numbers: the middle number goes up for new features, the last one for fixes only.

## 1.1.0 (Unreleased, on dev)

- Learn pages become book-style chapters: a hook, the build-up with graphs, the exact exam
  statement, where it fails, worked examples, common mistakes, a MAKAUT tip and three checks.
  Maths-I differential calculus is the first chapter in the new style.
- Five 70-mark papers per subject for Maths-I, Chemistry, Electrical and English (20 for
  Semester 1), modelled on past MAKAUT papers. She writes on paper, keeps time with a 3-hour
  clock and sends photos of the answer sheets as one submission. The admin marks it out of 70.
- Practice, daily, chapter and mock tests keep text boxes and get an optional photo of her
  working.
- Site version in the footer, this changelog, code owners and release tagging.

## 1.0.0

The site as it stood before versioning (pull requests 1 to 17): Semester 1 lessons, practice
sets, revision cards, exam sets, daily, chapter and mock tests, sign-in with answers and
progress hidden until the admin allows them, redo tracking, photo answers on exam sets, admin
progress, marking and reset, and super admin and view-only admin roles.
