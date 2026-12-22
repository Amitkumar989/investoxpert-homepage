"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/homepage";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="flex-1 flex flex-col">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={
              idx < FAQ_ITEMS.length - 1 ? "border-b border-[#dddddd]" : ""
            }
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-3.5 flex items-center justify-between gap-4 text-left text-[14px] sm:text-[15.5px] font-light text-black hover:text-[#e51a4b] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <span className="shrink-0 text-black/70">
                {isOpen ? (
                  <Minus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Plus className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="pb-4 pr-8 text-[13px] font-light text-black/70 leading-[1.65]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
