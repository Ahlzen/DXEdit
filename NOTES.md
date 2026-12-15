# DX Edit

## Bugs / Cleanup

- [x] Horizontal alignment on Performance and Voice Edit tabs
- [x] Add black background (rounded, centered) for algorithm diagram


## TODO

- [x] Ensure WebMIDI works with FF linux (snap or deb)
- [x] List and select midi ports, send and receive midi
- [x] Edit performance parameters
- [x] Save MIDI settings
- [x] Port midi.js to TS
- [x] Remove minValue support (not needed)
- [x] Env Editor: Show envelope shape (canvas)
- [x] Add INIT patch (default to that)
- [x] Try mantine (mantine.dev)
- [x] Move Patch Name to Voice Editor.
- [x] Add All-notes-off to Config tab.
- [x] Voice Editor: Add "Send/Sync" feature to send all voice params to DX7
- [x] Factor DX7 logic out of App.tsx
- [x] Send sysex only on release (sliders)
- [x] Add proper readme, changelog, license, screenshots etc.
- [x] Check: voiceParamData.constructor: validate data length
- [x] Add Algorithm structure depictions
- [x] Add algorithm picker chart
- [x] Color code carriers/modulators (similar to OpSix)?
- [x] Fix Portamento Mode label (depends on voice mode mono or poly)
- [ ] Algorithm structure chart: levels, freq, feedback, EGs. Select/solo/mute.
- [ ] Responsive UI (Group)
- [x] Implement history/undo/redo.
- [x] Doc: Add instructions for setting up DX7 (and other devices)
- [x] Doc: Add interactive help/documentation for editor and settings
- [ ] UI: Create own icons for tabs etc.
- [ ] UI: Fix color scheme
- [ ] UI: Fix spacing, ensure works on various devices
- [ ] UI: Add help/descriptions to controls (tooltips?)
- [x] UI: Icons for Algorithms
- [x] UI: Icons for LFO Waveforms
- [ ] UI: Icons for Keyboard level scaling
- [ ] Pick Kbd Break Point by MIDI controller
- [ ] Visualize LFO, Keyboard Level Scaling
- [ ] Env Editor: Show values in actual units (dB, seconds)
- [x] Env Editor: Support Rate/Level envelopes (prefs)
- [ ] Env Editor: Also support ASDR (where possible)
- [ ] Env Editor: Presets (with icon, should count as single undo step)
- [x] Librarian: List banks and voices (local storage / indexedDB)
- [x] Librarian: Drag-and-drop files
- [x] Librarian: Edit selected
- [x] Librarian: Download voice sysex file
- [x] Librarian: Star voices
- [x] Librarian: Upload full bank to DX7
- [x] Librarian: Download bank as sysex file
- [x] Librarian: Receive voice/bank sysex from DX7
- [ ] Librarian: Find duplicate voices/banks
- [x] Librarian: Group by bank on/off
- [ ] Librarian: Copy/remix/rename voices/banks
- [ ] Librarian: Share voices/banks (cloud)
- [ ] Librarian: More metadata, e.g. comments, image, etc
