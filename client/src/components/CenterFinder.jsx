import { useState } from 'react';
import { states } from '../data/contact.js';
import { links } from '../data/links.js';
import Button from './Button.jsx';
import Icon from './Icon.jsx';
import SmartLink from './SmartLink.jsx';

const cell = 'md:table-cell md:px-lg md:py-md font-body text-body-md';
const textLink = 'text-secondary underline underline-offset-4 hover:text-primary focus-ring rounded-sm';

function CenterTable({ centers }) {
  return (
    <table className="block md:table w-full text-left border border-border rounded-lg overflow-hidden">
      <thead className="hidden md:table-header-group bg-primary text-on-primary font-label text-label-md">
        <tr>
          {['Center Name', 'Center Code', 'City', 'State'].map((title) => <th key={title} scope="col" className="px-lg py-md">{title}</th>)}
        </tr>
      </thead>
      <tbody className="block md:table-row-group divide-y divide-border">
        {centers.map(({ code, name, city, state }) => (
          <tr key={`${code}-${name}`} className="flex flex-wrap gap-x-lg gap-y-xs p-md md:p-0 md:table-row bg-surface hover:bg-neutral ease-colors">
            <th scope="row" className={`${cell} w-full md:w-auto font-semibold`}>{name}</th>
            <td className={`${cell} tabular-nums`}><span className="md:hidden text-on-surface-muted">Code: </span>{code}</td>
            <td className={cell}>{city}</td>
            <td className={cell}>{state}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function CenterFinder() {
  const [result, setResult] = useState({ status: 'idle' });

  async function search(event) {
    event.preventDefault();
    const query = new URLSearchParams(new FormData(event.currentTarget));
    if (!query.get('state') && !query.get('q').trim()) {
      setResult({ status: 'message', text: 'Select a state, or type a city, center name or center code.' });
      return;
    }
    setResult({ status: 'loading' });
    try {
      const response = await fetch(`/api/study-centers?${query}`);
      if (!response.ok) throw new Error(response.status);
      setResult({ status: 'done', ...(await response.json()) });
    } catch {
      setResult({ status: 'message', text: 'The search did not work. Please try again, or call 0744-2392007.' });
    }
  }

  const { status, text, total, centers } = result;
  return (
    <div className="flex flex-col gap-lg">
      <form role="search" onSubmit={search} className="bg-surface border border-border rounded-lg p-lg grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-md items-end">
        <div className="flex flex-col gap-xs">
          <label htmlFor="center-state" className="font-label text-label-md">State</label>
          <select id="center-state" name="state" defaultValue="" className="field">
            <option value="">All states</option>
            {states.map((state) => <option key={state}>{state}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-xs">
          <label htmlFor="center-text" className="font-label text-label-md">City, center name or code</label>
          <input id="center-text" name="q" type="search" maxLength={100} placeholder="For example, Kota" className="field" />
        </div>
        <Button type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Searching...' : 'Find Study Center'}</Button>
      </form>

      <div role="status" className="font-body text-body-md">
        {status === 'message' && <p className="text-error flex items-center gap-sm"><Icon name="error" />{text}</p>}
        {status === 'done' && (
          <p className="font-label text-label-lg">
            {total === 0 && 'No center found in this list.'}
            {total > 0 && `${total} ${total === 1 ? 'center' : 'centers'} found${total > centers.length ? `. Showing the first ${centers.length}, so type a city to see fewer` : ''}`}
          </p>
        )}
      </div>
      {status === 'done' && total > 0 && <CenterTable centers={centers} />}

      <p className="rounded-md bg-notice text-on-notice p-md font-body text-body-md">
        We are still adding centers to this list. If you do not see your city,{' '}
        <SmartLink to={links.oldCenterSearch} className={textLink}>search the full list</SmartLink> or call{' '}
        <a href="tel:07442392007" className={textLink}>0744-2392007</a>.
      </p>
    </div>
  );
}
