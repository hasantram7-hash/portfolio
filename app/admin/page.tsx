'use client';

import { useEffect, useRef, useState } from 'react';

export default function DashboardPage() {
  // Auth guard
  useEffect(() => {
    const loggedIn = localStorage.getItem('temple_admin_logged_in');
    if (loggedIn !== 'true') {
      window.location.href = '/login';
    }
  }, []);

  const [savedContent, setSavedContent] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  // Initialize with portfolio content (from localStorage or defaults)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    import('@/lib/data').then(({ getData }) => {
      populateForm(getData());
    });
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('temple_admin_logged_in');
    localStorage.removeItem('temple_admin_email');
    window.location.href = '/login';
  };

  // Theme handling
  const applyTheme = (theme: string) => {
    const selected = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', selected);
    document.querySelectorAll('[data-theme-btn]').forEach((button: HTMLElement) => {
      button.classList.toggle('active', button.dataset.themeBtn === selected);
    });
  };

  // Generic row builder
  function buildRow(containerId: string, fields: any[], values: any = {}) {
    const item = document.createElement('div');
    item.className = 'repeat-item';
    item.innerHTML = `
      <button class="rm">remove ✕</button>
      ${fields.map((f: any) => `
        <div class="field">
          <label>${f.label}</label>
          ${f.type === 'textarea'
            ? `<textarea rows="2" data-key="${f.key}">${escapeHtml(values[f.key] || '')}</textarea>`
            : `<input data-key="${f.key}" value="${escapeHtml(String(values[f.key] || ''))}">`}
        </div>
      `).join('')}
    `;
    item.querySelector('.rm')?.addEventListener('click', () => item.remove());
    document.getElementById(containerId)!.appendChild(item);
    return item;
  }

  function readRows(containerId: string, keys: string[]) {
    const items = document.querySelectorAll(`#${containerId} .repeat-item`);
    return Array.from(items).map((item: Element) => {
      const obj: any = {};
      keys.forEach((k) => {
        const el = item.querySelector(`[data-key="${k}"]`) as HTMLInputElement | HTMLTextAreaElement | null;
        obj[k] = el ? el.value : '';
      });
      return obj;
    });
  }

  // Add functions
  const addStat = () => buildRow('stats-list', [
    { key: 'value', label: 'Value (e.g. 17)' },
    { key: 'label', label: 'Label (e.g. years old)' },
  ]);

  const addTimeline = () => buildRow('timeline-list', [
    { key: 'year', label: 'Year / period' },
    { key: 'title', label: 'Title' },
    { key: 'text', label: 'Description', type: 'textarea' },
  ]);

  const addSkill = () => buildRow('skills-list', [
    { key: 'name', label: 'Skill name' },
    { key: 'level', label: 'Level (0-100)' },
  ]);

  const addCert = () => buildRow('certs-list', [
    { key: 'title', label: 'Certificate title' },
    { key: 'issuer', label: 'Issuer' },
    { key: 'url', label: 'Verify URL (optional)' },
  ]);

  const addSocial = () => buildRow('socials-list', [
    { key: 'platform', label: 'Platform name' },
    { key: 'url', label: 'URL' },
    { key: 'icon', label: 'Icon code (gh / li / yt / tk / fb)' },
  ]);

  // Populate form from content
  const populateForm = (content: any) => {
    const profile = content.profile || {};
    const about = content.about || {};
    const stats = Array.isArray(content.stats) ? content.stats : [];
    const timeline = Array.isArray(content.timeline) ? content.timeline : [];
    const skills = Array.isArray(content.skills) ? content.skills : [];
    const certificates = Array.isArray(content.certificates) ? content.certificates : [];
    const socials = Array.isArray(content.socials) ? content.socials : [];

    // Clear lists
    const clear = (id: string) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = '';
    };
    clear('stats-list');
    clear('timeline-list');
    clear('skills-list');
    clear('certs-list');
    clear('socials-list');

    applyTheme(content.theme || 'light');

    const setValue = (id: string, value: string) => {
      const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
      if (el) el.value = value || '';
    };

    setValue('p-name', profile.name || '');
    setValue('p-role', profile.role || '');
    setValue('p-location', profile.location || '');
    setValue('p-email', profile.email || '');
    setValue('p-photo', profile.photo || '');
    setValue('p-resume', profile.resumeUrl || '');
    setValue('p-tagline', profile.tagline || '');
    setValue('p-status', content.status?.text || '');
    setValue('a-paragraphs', (about.paragraphs || []).join('\n'));

    stats.forEach((s: any) => addStat(s));
    timeline.forEach((t: any) => addTimeline(t));
    skills.forEach((s: any) => addSkill(s));
    certificates.forEach((c: any) => addCert(c));
    socials.forEach((s: any) => addSocial(s));
  };

  // Save all
  const handleSave = async () => {
    const formData: any = {
      theme: document.querySelector('[data-theme-btn].active')?.dataset.themeBtn || 'light',
      profile: {
        name: (document.getElementById('p-name') as HTMLInputElement)?.value || '',
        role: (document.getElementById('p-role') as HTMLInputElement)?.value || '',
        location: (document.getElementById('p-location') as HTMLInputElement)?.value || '',
        email: (document.getElementById('p-email') as HTMLInputElement)?.value || '',
        photo: (document.getElementById('p-photo') as HTMLInputElement)?.value || '',
        resumeUrl: (document.getElementById('p-resume') as HTMLInputElement)?.value || '',
        tagline: (document.getElementById('p-tagline') as HTMLTextAreaElement)?.value || '',
      },
      about: {
        paragraphs: (document.getElementById('a-paragraphs') as HTMLTextAreaElement)
          ?.value.split('\n').filter(Boolean) || [],
      },
      stats: readRows('stats-list', ['value', 'label']),
      timeline: readRows('timeline-list', ['year', 'title', 'text']),
      skills: readRows('skills-list', ['name', 'level']).map((s: any) => ({ ...s, level: Number(s.level) || 0 })),
      certificates: readRows('certs-list', ['title', 'issuer', 'url']),
      socials: readRows('socials-list', ['platform', 'url', 'icon']),
      status: {
        text: (document.getElementById('p-status') as HTMLInputElement)?.value || '',
        updatedAt: new Date().toISOString(),
      },
      lastUpdated: new Date().toISOString(),
    };

    setIsSaving(true);
    setSaveStatus('Saving...');

    // Simulate save (in production, send to Firebase or API)
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Persist to localStorage using the same key the live site reads (portfolio_content)
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio_content', JSON.stringify(formData));
      window.dispatchEvent(new CustomEvent('temple-content-updated', { detail: formData }));
    }

    setIsSaving(false);
    setSaveStatus('Saved ✓ — live on the site now.');
    setTimeout(() => setSaveStatus(''), 4000);
  };

  // Escape HTML helper
  const escapeHtml = (text: string) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  };

  return (
    <div className="min-h-screen" style={{ cursor: 'auto', paddingBottom: 80 }}>
      <canvas id="net-canvas" className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
      <div className="dash-header">
        <h1 className="font-mono text-[1rem]">admin // dashboard</h1>
        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Log out
        </button>
      </div>

      <div className="dash-wrap max-w-[900px] mx-auto p-[32px] p-[24px]">
        {/* Appearance Panel */}
        <div className="panel glass">
          <h2 className="text-[1.05rem] mb-[20px] flex justify-between items-center">
            Appearance
          </h2>
          <div className="theme-switch" role="group" aria-label="Live site theme">
            <button
              type="button"
              className={`theme-choice ${(savedContent?.theme || 'light') === 'light' ? 'active' : ''}`}
              data-theme-btn="light"
              onClick={() => applyTheme('light')}
            >
              Light
            </button>
            <button
              type="button"
              className={`theme-choice ${(savedContent?.theme || 'light') === 'dark' ? 'active' : ''}`}
              data-theme-btn="dark"
              onClick={() => applyTheme('dark')}
            >
              Dark
            </button>
          </div>
        </div>

        {/* Profile Panel */}
        <div className="panel glass">
          <h2 className="text-[1.05rem] mb-[20px] flex justify-between items-center">
            Profile
          </h2>
          <div className="row2 gap-[14px]">
            <div className="field">
              <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Full name</label>
              <input id="p-name" className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron" defaultValue={savedContent?.profile?.name || ''} />
            </div>
            <div className="field">
              <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Role / title</label>
              <input id="p-role" className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron" defaultValue={savedContent?.profile?.role || ''} />
            </div>
            <div className="field">
              <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Location</label>
              <input id="p-location" className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron" defaultValue={savedContent?.profile?.location || ''} />
            </div>
            <div className="field">
              <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Email</label>
              <input id="p-email" className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron" defaultValue={savedContent?.profile?.email || ''} />
            </div>
            <div className="field">
              <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Photo URL</label>
              <input id="p-photo" placeholder="assets/profile.jpg or a hosted image URL" className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron" defaultValue={savedContent?.profile?.photo || ''} />
            </div>
            <div className="field">
              <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Resume URL (optional)</label>
              <input id="p-resume" className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron" defaultValue={savedContent?.profile?.resumeUrl || ''} />
            </div>
          </div>
          <div className="field">
            <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Tagline (shown under your name)</label>
            <textarea id="p-tagline" rows={2} className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron resize-vertical" defaultValue={savedContent?.profile?.tagline || ''} />
          </div>
          <div className="field">
            <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">Current status</label>
            <input id="p-status" placeholder="Currently building: Project X" className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron" defaultValue={savedContent?.status?.text || ''} />
          </div>
        </div>

        {/* About Panel */}
        <div className="panel glass">
          <h2 className="text-[1.05rem] mb-[20px] flex justify-between items-center">
            About
          </h2>
          <div className="field">
            <label className="block text-[0.78rem] text-text-dim mb-[6px] font-mono">About paragraphs — one per line</label>
            <textarea id="a-paragraphs" rows={6} className="w-full px-[12px] py-[10px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.9rem] outline-none focus:border-saffron resize-vertical" defaultValue={(savedContent?.about?.paragraphs || []).join('\n')} />
          </div>
          <div id="stats-list" />
          <button
            type="button"
            className="add-btn"
            onClick={addStat}
          >
            + Add stat (e.g. "17" / "years old")
          </button>
        </div>

        {/* Timeline Panel */}
        <div className="panel glass">
          <h2 className="text-[1.05rem] mb-[20px] flex justify-between items-center">
            Timeline
          </h2>
          <div id="timeline-list" />
          <button
            type="button"
            className="add-btn"
            onClick={addTimeline}
          >
            + Add timeline entry
          </button>
        </div>

        {/* Skills Panel */}
        <div className="panel glass">
          <h2 className="text-[1.05rem] mb-[20px] flex justify-between items-center">
            Skills
          </h2>
          <div id="skills-list" />
          <button
            type="button"
            className="add-btn"
            onClick={addSkill}
          >
            + Add skill
          </button>
        </div>

        {/* Certificates Panel */}
        <div className="panel glass">
          <h2 className="text-[1.05rem] mb-[20px] flex justify-between items-center">
            Certificates
          </h2>
          <div id="certs-list" />
          <button
            type="button"
            className="add-btn"
            onClick={addCert}
          >
            + Add certificate
          </button>
        </div>

        {/* Socials Panel */}
        <div className="panel glass">
          <h2 className="text-[1.05rem] mb-[20px] flex justify-between items-center">
            Social links
          </h2>
          <div id="socials-list" />
          <button
            type="button"
            className="add-btn"
            onClick={addSocial}
          >
            + Add social link
          </button>
        </div>
      </div>

      <div className="save-bar">
        <span id="save-status" className="text-[0.82rem] text-text-faint font-mono">{saveStatus}</span>
        <button
          className="btn primary"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save all changes'}
        </button>
      </div>

      <style jsx>{`
        .dash-header {
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(14px);
          background: var(--nav-bg);
          border-bottom: 1px solid var(--panel-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 24px;
        }
        .dash-wrap { max-width: 900px; margin: 0 auto; padding: 32px 24px; }
        .panel { padding: 26px; margin-bottom: 28px; }
        .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .field { margin-bottom: 14px; }
        .field label { display: block; font-size: 0.78rem; color: var(--text-dim); margin-bottom: 6px; font-family: 'JetBrains Mono', monospace; }
        .field input, .field textarea { width: 100%; padding: 10px 12px; border-radius: 8px; background: var(--field-bg); border: 1px solid var(--panel-border-strong); color: var(--text); font-family: inherit; font-size: 0.9rem; outline: none; resize: vertical; }
        .field input:focus, .field textarea:focus { border-color: var(--saffron); }
        .repeat-item { border: 1px solid var(--panel-border); border-radius: 10px; padding: 16px; margin-bottom: 12px; position: relative; }
        .repeat-item .rm { position: absolute; top: 10px; right: 10px; background: none; border: none; color: var(--danger); cursor: pointer; font-size: 0.85rem; font-family: 'JetBrains Mono', monospace; }
        .add-btn { background: none; border: 1px dashed var(--panel-border-strong); color: var(--saffron); padding: 10px 16px; border-radius: 8px; cursor: pointer; font-size: 0.85rem; font-family: inherit; width: 100%; }
        .save-bar { position: fixed; bottom: 0; left: 0; right: 0; z-index: 200; padding: 16px 24px; background: var(--save-bar-bg); backdrop-filter: blur(14px); border-top: 1px solid var(--panel-border); display: flex; justify-content: center; gap: 14px; align-items: center; }
        .save-bar button { border: none; cursor: pointer; font-family: inherit; font-size: 0.95rem; }
        #save-status { font-size: 0.82rem; color: var(--text-faint); font-family: 'JetBrains Mono', monospace; }
        .logout-btn { background: none; border: 1px solid var(--panel-border-strong); color: var(--text-dim); padding: 8px 14px; border-radius: 8px; cursor: pointer; font-size: 0.85rem; }
        .theme-switch { display: flex; gap: 8px; margin: -4px 0 20px; }
        .theme-choice { flex: 1; padding: 10px 14px; border: 1px solid var(--panel-border-strong); border-radius: 8px; background: var(--field-bg); color: var(--text-dim); cursor: pointer; font: 0.86rem 'Space Grotesk', sans-serif; }
        .theme-choice.active { background: var(--saffron-dim); border-color: var(--saffron); color: var(--saffron); }
      `}</style>
    </div>
  );
}