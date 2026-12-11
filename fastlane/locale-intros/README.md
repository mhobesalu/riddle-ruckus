# Extra App Store localisations (Decoded)
en-GB, en-AU and es-MX are indexed in the US App Store, so each gives a second/third/fourth keyword set.
`uk` is the Ukrainian listing. The app itself is English only.

Each locale folder in fastlane/metadata keeps only its own name, subtitle, keywords and URLs.
The "App Store listing upload" workflow fills description, promotional text and release notes
for every extra locale from en-US at upload time (with the optional intro line from this folder
put in front of the description), so the weekly batch only has to edit en-US.
