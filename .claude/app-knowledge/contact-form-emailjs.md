# Contact form (EmailJS)

The only "backend-like" behavior in the app. Located in
`components/contact/ContactForm.jsx` (the component is defined as `CommonContact` and
default-exported; `pages/index.js` imports it as `ContactForm`).

## How it works

1. The form (`<form id="myForm" ref={form} onSubmit={sendEmail}>`) collects:
   - `from_name` (text, required)
   - `reply_to` (email, required)
   - `message` (text, required)
   - `subject` (hidden, fixed value `"New Email from Portfolio"`)
2. On submit, `sendEmail` calls **`emailjs.sendForm(serviceID, templateID,
   form.current, publicKey)`** from `@emailjs/browser`.
3. While in flight, `isSubmit` shows a spinner button; the submit button is otherwise
   a gradient "Submit".
4. On success → `react-toastify` success toast + `document.getElementById("myForm")
   .reset()`. On error → error toast. `isSubmit` resets either way.

All of this runs **client-side in the browser** — there is no server route involved.
EmailJS delivers the email using the configured service/template.

## Configuration (currently hardcoded)

```js
const serviceID  = 'service_l780ebr';
const templateID = 'template_orq65se';
const publicKey  = 'user_0mZQDcLrpuQu9fXghKf2k';
```

- The **public key** is designed to be exposed in client code — this is normal for
  EmailJS and not a leaked secret.
- Still, hardcoding the service/template ids in source is a smell. **Preferred
  approach if you touch this:** move them to `NEXT_PUBLIC_EMAILJS_*` env vars in
  `.env.local` and read via `process.env.NEXT_PUBLIC_...`. Document the vars if you do.
- The EmailJS **template** must define the matching fields (`from_name`, `reply_to`,
  `message`, `subject`) for delivery to work — that config lives in the EmailJS
  dashboard, not in this repo.

## Gotchas

- Leftover `console.log(isSubmit)` (in a `useEffect`) and `console.log(result)` — debug
  noise; don't add more.
- The success path resets the form via `getElementById`, not React state; keep
  `id="myForm"` if you refactor.
- There is **no client-side validation beyond `required`** and no rate limiting; the
  form trusts EmailJS. Don't add anything that assumes a server.

## Testing a change here

You can't fully verify email delivery without valid EmailJS config and a real send.
For QC: confirm the form renders, required fields block empty submits, the spinner
toggles, and toasts appear. Note in the handoff that live delivery needs a manual
end-to-end test against the real EmailJS account.
