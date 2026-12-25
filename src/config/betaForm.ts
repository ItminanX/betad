// Swap provider by changing `endpoint` (1 line):
//   Formspree:    'https://formspree.io/f/<id>'   (then check res.ok only, it returns {ok:true})
//   Apps Script:  'https://script.google.com/macros/s/<id>/exec'  (send as text/plain to avoid CORS preflight)
export const BETA_FORM = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined,
}
