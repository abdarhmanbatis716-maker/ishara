<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Dictionary sign imagery uses cropped pixels from the two user-supplied reference boards via CDN asset pointers, preserving exact source signs and keeping binaries out of the repository.
- The supplied ISHARA logo is the canonical brand asset and is served through its CDN pointer; only its compact derived browser icon remains in public assets.
- The assistant chat calls the user's Google Gemini API stored in the GEMINI_API_KEY secret via src/lib/assistant.functions.ts; the user explicitly supplied this key, so it replaces the Lovable AI Gateway default for the assistant feature. Never inline the key in client code.
