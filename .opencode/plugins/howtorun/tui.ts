import { Plugin } from "@opencode/plugin/tui"

export default Plugin.define({
  id: "mantooq.howtorun",
  setup(context) {
    context.keymap.layer(() => ({
      mode: "global",
      commands: [{
        id: "mantooq.howtorun",
        title: "How to run ManTooq",
        slash: { name: "howtorun" },
        run: () => context.ui.dialog.alert({
          title: "How to run ManTooq",
          message: `From the project root (Python 3.13+):

Setup: uv sync
Start the app: uv run python -m streamlit run app/app.py
CLI options: uv run python app/arabic_tts.py --help
Tests: uv run python -m unittest -v

An ElevenLabs API key can be supplied in the app, in .env or via ELEVENLABS_API_KEY. See README.md for voice generation; it makes paid requests.`,
        }),
      }],
    }))
  },
})
