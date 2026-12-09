/* eslint react/jsx-props-no-spreading: ["error", { "html": "ignore" }] -- Native wrappers forward the caller's DOM props and ref. */
/* eslint jsx-a11y/label-has-associated-control: ["error", { "assert": "both", "controlComponents": ["TextInput"] }] */
import { useId, useRef, useState } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Icon } from '../components/Icons';
import { Dialog } from '../components/Dialog';
import { cn } from '../lib/cn';
import { chandler } from './dealers';
import type { Dealer } from './dealers';

export interface DealerProps {
  dealer?: Dealer;
}

export interface HeroProps extends DealerProps {
  onAsk: (question: string) => void;
}

interface NavigationProps extends DealerProps {
  onContact: () => void;
}

interface HeaderProps extends NavigationProps {
  onSearch: () => void;
}

export type ActionButtonProps = ComponentPropsWithRef<'button'>;
export type TextInputProps = ComponentPropsWithRef<'input'>;

export interface InventoryLinkProps extends ComponentPropsWithRef<'a'> {
  href: string;
  variant?: 'primary' | 'link';
}

export interface AskLinkProps extends ComponentPropsWithRef<'button'> {
  variant?: 'plain' | 'link';
}

interface HomeShellProps extends DealerProps {
  children: (context: { dealer: Dealer; onAsk: HeroProps['onAsk'] }) => ReactNode;
}

type HomePanel = { kind: 'search' } | { kind: 'question'; question: string };

const primaryAction = 'btn btn-primary min-h-12 gap-2.5 px-5 text-base font-semibold';
const textAction = 'link inline-flex min-h-11 items-center gap-2.5 text-base font-semibold underline-offset-4';
const navAction = 'btn btn-ghost min-h-11 border-0 px-0 text-sm font-semibold hover:bg-transparent hover:underline underline-offset-4';
const fieldLabel = 'grid gap-2 font-semibold';
const formLayout = 'mt-4 grid gap-4.5 text-base-content';

export function DealerBrand({ dealer = chandler }: DealerProps) {
  return <span className="inline-flex shrink-0 items-center gap-2.5 text-base-content md:gap-3.5">
    <img className="w-[clamp(100px,29vw,140px)] md:w-[clamp(112px,11vw,162px)]" src={dealer.logo} alt={dealer.brandName} width="342" height="72" />
    <span className="border-s border-base-300 ps-2.5 text-sm md:ps-3.5 md:text-base">{dealer.shortName}</span>
  </span>;
}

export function ActionButton({ children, className, type = 'button', ...props }: ActionButtonProps) {
  // eslint-disable-next-line react/button-has-type -- Narrowed to the native button type, with a safe default.
  return <button type={type} className={cn(primaryAction, className)} {...props}>{children}</button>;
}

export function InventoryLink({ href, children, className, variant = 'primary', ...props }: InventoryLinkProps) {
  return <a href={href} className={cn(variant === 'link' ? textAction : primaryAction, className)} {...props}>
    {children}<Icon name="arrow" size={19}/>
  </a>;
}

export function AskLink({ children, onClick, className, variant = 'link', ...props }: AskLinkProps) {
  return <button type="button" className={cn(variant === 'plain' ? 'inline-flex min-h-11 items-center gap-2.5 text-start' : textAction, className)} onClick={onClick} {...props}>
    <Icon name="chat" size={21}/><span>{children}</span>
  </button>;
}

export function TextInput({ className, type = 'text', ...props }: TextInputProps) {
  return <input type={type} className={cn('input h-12 w-full bg-white text-base font-normal', className)} {...props}/>;
}

export function InventorySearch({ dealer = chandler }: DealerProps) {
  const fieldId = useId();
  return <form className={formLayout} role="search" aria-label="Search dealer inventory" action={dealer.searchUrl} method="get">
    <input name="page" type="hidden" value="inventory" />
    <input name="location" type="hidden" value={dealer.location} />
    <label className={fieldLabel} htmlFor={fieldId}>Search inventory<TextInput id={fieldId} data-initial-focus type="search" name="customSearch" placeholder="Make or model" autoComplete="off" required pattern=".*\S.*" /></label>
    <ActionButton type="submit" className="justify-self-start">Search vehicles <Icon name="arrow" size={16}/></ActionButton>
  </form>;
}

export function DealerNavigation({ dealer = chandler, onContact }: NavigationProps) {
  return <nav aria-label="Dealership" className="col-span-2 row-start-2 flex w-full items-center justify-between gap-2 border-t border-base-200 md:ms-auto md:w-auto md:gap-[clamp(.85rem,2.5vw,2.5rem)] md:border-0">
    <a className={navAction} href={dealer.inventory.all}>Vehicles</a>
    <a className={navAction} href={dealer.gear}>Gear</a>
    <a className={navAction} href={dealer.service}>Parts &amp; service</a>
    <button type="button" className={navAction} onClick={onContact}>Contact</button>
  </nav>;
}

export function DealershipHeader({ dealer = chandler, onSearch, onContact }: HeaderProps) {
  return <header className="border-b border-base-300 bg-[#fffefa] text-base-content">
    <div className="navbar mx-auto grid min-h-0 max-w-360 grid-cols-[1fr_auto] grid-rows-[3.5rem_auto] gap-x-3 px-[clamp(1rem,4vw,4.5rem)] py-0 md:flex md:min-h-20 md:gap-x-[clamp(1.5rem,4vw,4.5rem)]">
      <DealerBrand dealer={dealer}/>
      <DealerNavigation dealer={dealer} onContact={onContact}/>
      <button type="button" className={cn(navAction, 'col-start-2 row-start-1 justify-self-end gap-2')} onClick={onSearch}><Icon name="search" size={19}/>Search</button>
    </div>
  </header>;
}

export function QuestionDraft({ question = '', dealer = chandler }: DealerProps & { question?: string }) {
  const [draft, setDraft] = useState(question);
  const [status, setStatus] = useState('');
  const fieldId = useId();
  const field = useRef<HTMLTextAreaElement>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft.trim());
      setStatus('Draft copied.');
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus('Your draft is selected. Use Copy on your device.');
    }
  };
  return <div className={formLayout}>
    <p>Preview your text to the {dealer.shortName} team.</p>
    <label className={fieldLabel} htmlFor={fieldId}>Your question<textarea id={fieldId} className="textarea w-full resize-y bg-white text-base font-normal" data-initial-focus ref={field} value={draft} rows={4} onChange={event => { setDraft(event.target.value); setStatus(''); }} /></label>
    <ActionButton className="justify-self-start" onClick={copy} disabled={!draft.trim()}>Copy draft</ActionButton>
    <p className="text-sm text-base-content/75" role="status">{status || 'Demo only. Your message stays in this browser.'}</p>
  </div>;
}

export function HomeShell({ dealer = chandler, children }: HomeShellProps) {
  const [panel, setPanel] = useState<HomePanel | null>(null);
  const content = useRef<HTMLElement>(null);
  function ask(question = '') { setPanel({kind:'question', question}); }
  return <div className="min-h-screen bg-base-100 text-base-content">
    <a className="sr-only focus:not-sr-only focus:fixed focus:inset-s-2 focus:top-2 focus:z-10 focus:bg-white focus:p-3" href="#home-content" onClick={event => {
      event.preventDefault();
      content.current?.focus({ preventScroll: true });
      content.current?.scrollIntoView();
    }}>Skip to content</a>
    <DealershipHeader dealer={dealer} onSearch={() => setPanel({kind:'search'})} onContact={() => ask()}/>
    <main id="home-content" ref={content} tabIndex={-1} className="focus:outline-none">{children({dealer, onAsk:ask})}</main>
    {panel && <Dialog title={panel.kind === 'search' ? 'Find a vehicle' : `Ask ${dealer.shortName}`} close={() => setPanel(null)}>
      {panel.kind === 'search' ? <InventorySearch dealer={dealer}/> : <QuestionDraft dealer={dealer} question={panel.question}/>}
    </Dialog>}
  </div>;
}
