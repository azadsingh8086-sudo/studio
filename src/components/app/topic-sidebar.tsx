"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TOPICS_DATA } from "@/lib/topics";
import { Logo } from "@/components/icons/logo";
import { BrainCircuit } from "lucide-react";

type TopicSidebarProps = {
  onTopicSelect: (concept: string) => void;
};

export function TopicSidebar({ onTopicSelect }: TopicSidebarProps) {
  return (
    <Sidebar className="no-print">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold tracking-tight">
            Topics
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-0">
        <Accordion
          type="multiple"
          className="w-full"
          defaultValue={TOPICS_DATA.map((c) => c.name)}
        >
          {TOPICS_DATA.map((category) => (
            <AccordionItem value={category.name} key={category.name} className="border-b-0 px-4">
              <AccordionTrigger className="py-3 font-headline text-base hover:no-underline">
                {category.name}
              </AccordionTrigger>
              <AccordionContent className="pb-1">
                <SidebarMenu>
                  {category.topics.map((topic) => (
                    <SidebarMenuItem key={topic.slug}>
                      <SidebarMenuButton
                        onClick={() => onTopicSelect(topic.name)}
                        className="font-normal justify-start"
                        size="sm"
                        variant="ghost"
                      >
                        <BrainCircuit className="text-muted-foreground" />
                        <span>{topic.name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SidebarContent>
    </Sidebar>
  );
}
