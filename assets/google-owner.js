async function setupGoogle() {
  const { clientId } = await fetch('/api/tenant/google/config').then(r => r.json());
  if (!clientId) return;

  const dialog = document.createElement('dialog');
  dialog.id = 'google-owner';
  dialog.setAttribute('aria-labelledby', 'google-heading');
  dialog.innerHTML = `
    <form>
      <h2 id="google-heading">Continue with Google</h2>
      <p class="identity"></p>
      <fieldset hidden>
        <label>Restaurant name<input name="restaurantName" required maxlength="100"></label>
        <label>Owner name<input name="ownerName" required maxlength="100"></label>
        <label>City<input name="city" required maxlength="50"></label>
        <label>Plan<select name="plan">
          <option>Starter POS</option><option>Pro Multi-Outlet</option><option>Enterprise Cloud</option>
        </select></label>
      </fieldset>
      <fieldset hidden>
        <label>Confirm your SpicyHub password to link this account
          <input name="password" type="password" autocomplete="current-password" required>
        </label>
      </fieldset>
      <p role="status"></p>
      <button type="submit" hidden></button>
      <button type="button">Cancel</button>
    </form>`;
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  const submit = dialog.querySelector('[type=submit]');
  const status = dialog.querySelector('[role=status]');
  let credential;
  let request;
  dialog.querySelector('[type=button]').onclick = () => dialog.close();
  dialog.onclose = () => {
    request?.abort();
    credential = null;
    form.reset();
  };

  async function exchange(fields) {
    request = new AbortController();
    const { signal } = request;
    submit.disabled = true;
    status.textContent = 'Verifying your account…';
    try {
      const response = await fetch('/api/tenant/google', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential, ...fields }), signal
      });
      const data = await response.json();
      if (signal.aborted) return;
      if (!response.ok) {
        status.textContent = data.error || 'Sign-in failed. Please try again.';
        return;
      }
      if (data.next) {
        const link = data.next === 'link';
        dialog.querySelector('.identity').textContent = data.email;
        const section = form.querySelectorAll('fieldset')[link ? 1 : 0];
        section.disabled = section.hidden = false;
        if (!link) form.elements.ownerName.value = data.name;
        submit.textContent = link ? 'Link Google and sign in' : 'Create restaurant account';
        submit.hidden = false;
        status.textContent = '';
        section.querySelector('input').focus();
        return;
      }
      if (!data.success || !data.token) throw new Error();
      localStorage.removeItem('spicyhub_staff_session');
      localStorage.setItem('spicyhub_tenant_token', data.token);
      localStorage.setItem('spicyhub_tenant', JSON.stringify(data.tenant));
      location.assign('/os');
    } catch {
      if (!signal.aborted) status.textContent = 'Unable to sign in. Please try again.';
    } finally {
      if (!signal.aborted) submit.disabled = false;
    }
  }
  form.onsubmit = event => {
    event.preventDefault();
    if (!submit.disabled) exchange(Object.fromEntries(new FormData(form)));
  };
  const sdk = document.createElement('script');
  sdk.src = 'https://accounts.google.com/gsi/client';
  sdk.onload = () => {
    google.accounts.id.initialize({
      client_id: clientId,
      callback(result) {
        credential = result.credential;
        submit.hidden = true;
        dialog.querySelector('.identity').textContent = '';
        for (const section of form.querySelectorAll('fieldset')) section.hidden = section.disabled = true;
        dialog.showModal();
        exchange({});
      }
    });
    document.querySelectorAll('[data-google-owner]').forEach(container => {
      google.accounts.id.renderButton(container, {
        theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill'
      });
    });
  };
  document.head.append(sdk);
}
setupGoogle().catch(() => console.warn('Google sign-in unavailable. Use email sign-in.'));
