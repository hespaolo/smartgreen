# Test end to end

Playwright e axe-core, contro la build statica vera (`out/`) servita da
`scripts/serve-out.mjs`, in due viewport: desktop 1440x900 e telefono (Pixel 7).

| File | Cosa controlla |
| --- | --- |
| `navigation.spec.ts` | ogni pagina si apre (lingua, titolo, un solo h1, nessun errore), menu e navbar portano dove dicono, cambio lingua, indietro e avanti, nessun link interno rotto, 404 |
| `interactions.spec.ts` | ogni pulsante e link visibile è cliccabile e non coperto, menu mobile, logo, pagina serra 3D (zoom, etichette, ritorno), trascinamento e rotella sul modello |
| `scroll.spec.ts` | le pagine scorrono con rotella e tastiera fino al footer, header fisso su desktop, ancore, la pagina 3D non scorre |
| `a11y.spec.ts` | axe WCAG 2.1 AA su ogni pagina (serious e critical bloccano), landmark, ordine dei titoli, alt e nomi accessibili, skip link, etichette della pagina 3D |
| `forms.spec.ts` | modulo di /unisciti: errori annunciati e focus, email sbagliata, campi che cambiano con la scelta, invio completo, uso da sola tastiera |

Le pagine arrivano da `src/i18n/routes.ts`: una pagina nuova viene testata senza toccare i test.

```sh
npm test            # build + test
npm run test:e2e    # solo i test, su una build già fatta
```

Il hook `.githooks/pre-commit` (attivato da `npm install`, script `prepare`)
fa build e test prima di ogni commit e lo blocca se qualcosa fallisce.
In emergenza: `git commit --no-verify`.
