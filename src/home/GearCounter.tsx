import { useId } from 'react';
import type { FormEvent } from 'react';
import counterPhoto from '../../assets/home/gear-counter.jpg';
import { cn } from '../lib/cn';
import { ActionButton, InventoryLink, TextInput } from './Shared';
import type { HeroProps } from './Shared';
import { chandler } from './dealers';

export function QuestionComposer({ dealer = chandler, initialQuestion = '', onAsk }: HeroProps & { initialQuestion?: string }) {
  const id = useId();

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = new FormData(event.currentTarget).get('question');
    if (typeof question === 'string') onAsk(question.trim());
  }

  return (
    <form className="relative flex max-w-[35rem] items-stretch gap-2 font-sans max-[22rem]:flex-wrap" aria-label={`Ask ${dealer.shortName}`} onSubmit={submitQuestion}>
      <label htmlFor={id} className="sr-only">Your question for {dealer.shortName}</label>
      <TextInput className="min-h-12 min-w-0 flex-[1_1_12ch] border-base-content/50 bg-transparent px-4 placeholder:text-base-content/75 max-[22rem]:basis-full" id={id} name="question" type="text" defaultValue={initialQuestion}
        placeholder="Room for two?"/>
      <ActionButton className="h-auto flex-none text-base whitespace-nowrap" type="submit">Ask {dealer.shortName}</ActionButton>
    </form>
  );
}

export function GearCounterHero({ dealer = chandler, onAsk }: HeroProps) {
  return (
    <section className="bg-base-100 font-sans text-base-content" aria-label="What’s the plan for Saturday?">
      <div className={cn(
        'mx-auto grid w-full',
        'md:w-[calc(100%-clamp(3rem,8vw,7.5rem))] md:max-w-[77.5rem]',
        'md:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] md:items-center',
        'md:gap-[clamp(1.75rem,5vw,5.5rem)] md:py-[clamp(2.75rem,4.5vw,4.4rem)]',
      )}>
        <div className="min-w-0 px-[clamp(1rem,4.8vw,2.75rem)] pt-[clamp(2.05rem,8.4vw,3.7rem)] pb-5.5 md:p-0">
          <h1 className={cn(
            'mb-[clamp(1.7rem,6.9vw,2.6rem)] text-[clamp(2.65rem,11.2vw,4.9rem)] leading-none font-extrabold tracking-tighter',
            'md:mb-[clamp(1.8rem,3.3vw,3.5rem)] md:text-[clamp(3rem,6.2vw,5.8rem)]',
          )}>What’s the plan<br/> for Saturday?</h1>
          <QuestionComposer dealer={dealer} onAsk={onAsk}/>
          <InventoryLink className="mt-4 md:mt-5.5" variant="link" href={dealer.inventory.all}>Browse inventory</InventoryLink>
        </div>
        <img
          className="block aspect-[1.02] h-auto max-h-[600px] w-full min-w-0 object-cover object-[48%_58%] md:aspect-[1.03] md:max-h-none"
          src={counterPhoto} alt="Two people lean over a trail map at a workbench beside a side-by-side."
          width="1536" height="1024" fetchPriority="high"
        />
      </div>
    </section>
  );
}
