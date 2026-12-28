# GooeyCore Studio (web)

A browser-based block designer, assembler and simulator for the FXCore DSP.
Live at https://gs.experimentalnoize.com/

## Running locally

The app is plain HTML and JavaScript with no build step. Serve the folder
with any static web server and open it in a browser, for example:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

Programming a device over USB (FT260 HID) needs a browser with WebHID
support, such as Chrome or Edge.

## Installing and offline use

In Chrome or Edge, open the site and choose **Install** from the address bar
(or the browser menu). GooeyCore Studio then opens in its own window from its
own icon and works with no internet connection. Uploading a new version to
the site reaches users the next time they open it while online.

Offline use needs the site served over HTTPS (or `localhost`); opening
`index.html` straight from disk works, but is not saved for offline use.

## Files

- `index.html` – the page, its styles and UI wiring
- `manifest.json`, `sw.js`, `icons/` – installing as an app and offline use
- `gooeycore_studio.js` – the block designer
- `assembler.js`, `preprocessor.js`, `line_parse.js`, `shunting_yard.js`,
  `symbol_table.js`, `mnemonic.js`, `registers.js`, `reserved_words.js`,
  `intel_hex.js`, `program.js`, `common.js`, `debug_config.js` – the FXCore assembler
- `fxcore-emu.js`, `fxcore-sim.js`, `fxcore-midi.js`, `fxcore_ic.js` – emulator and simulator
- `fxl_library.js` – block library
- `FT260_wrap.js`, `FXCoreTargets.js`, `FXCoreProgrammer.js`, `FXCoreFunctions.js` – device programming

## License

MIT – see [LICENSE](LICENSE).
