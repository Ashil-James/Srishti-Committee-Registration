import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function FAQAccordion({ items = [], heading: Heading = 'h2' }) {
  const prefix = useId();
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#303136] border-y border-[#303136]">
      {items.map(({ id, question, answer }) => {
        const isOpen = openId === id;
        const panelId = `${prefix}-panel-${id}`;
        const buttonId = `${prefix}-button-${id}`;

        return (
          <div key={id}>
            <Heading>
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenId(isOpen ? null : id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full items-center justify-between gap-5 py-5 text-left text-[15px] font-semibold leading-6 transition-colors hover:text-[#FF804B] sm:text-base"
              >
                {question}
                <span aria-hidden="true" className="relative grid h-5 w-5 shrink-0 place-items-center text-[#B9BAC1] transition-colors group-hover:text-[#FF804B] group-aria-expanded:text-[#FF804B]">
                  <span className="absolute h-0.5 w-4 rounded-full bg-current" />
                  <span className="absolute h-0.5 w-4 rotate-90 rounded-full bg-current transition-transform duration-200 group-aria-expanded:rotate-0" />
                </span>
              </button>
            </Heading>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
              className="overflow-hidden"
            >
              <p className="max-w-[68ch] pb-5 pr-5 text-sm leading-6 text-[#B9BAC1] sm:pr-10 sm:text-[15px]">
                {answer}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
