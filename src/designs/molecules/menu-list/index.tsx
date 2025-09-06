"use client";

import React, { JSX, useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";

import {
  Sheet,
  //   SheetClose,
  SheetContent,
  //   SheetDescription,
  //   SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/designs/atoms/sheet";

import { Button } from "@/designs/atoms/button";
import { menuItems } from "@/lib/utils";
import { Separator } from "@radix-ui/react-menubar";

const MenuList: React.FC<{ item?: JSX.Element }> = ({ item }) => {
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);

  return (
    <>
      <div className="w-full items-center justify-center gap-3 lg:flex hidden">
        {/* {menuItems.map((item) => {
          if (item.items) {
            return (
              <Menubar key={item.text}>
                <MenubarMenu>
                  <MenubarTrigger className="text-[16px] font-medium">
                    {item.text} <ChevronDown size={16} />
                  </MenubarTrigger>
                  <MenubarContent>
                    {item.items.map((subItem) => {
                      return (
                        <MenubarItem className="group" key={subItem.text}>
                          <Link
                            className="group-hover:text-transparent bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-[14px] font-medium"
                            href={subItem.href}
                          >
                            {subItem.text}
                          </Link>
                        </MenubarItem>
                      );
                    })}
                  </MenubarContent>
                </MenubarMenu>
              </Menubar>
            );
          } else {
            return (
              <Link
                className="text-[16px] font-medium"
                key={item.text}
                href={item.href}
              >
                {item.text}
              </Link>
            );
          }
        })} */}

        {menuItems.map((item) => {
          return (
            <Link
              className="text-[16px] font-medium"
              key={item.text}
              href={item.href}
            >
              {item.text}
            </Link>
          );
        })}
      </div>

      <div className="block lg:hidden">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button variant={"icon"} className="size-10">
              <MenuIcon size={32} />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              {/* <VisuallyHidden> */}
              <SheetTitle className="text-2xl">Menu</SheetTitle>
              {/* </VisuallyHidden> */}
            </SheetHeader>
            <div className="grid gap-4 py-4 px-4 overflow-y-auto">
              {/* {menuItems.map((item, index) => {
                return (
                  <React.Fragment key={index}>
                    {item.items ? (
                      <Collapsible
                        key={item.text}
                        className="flex flex-col gap-2"
                      >
                        <CollapsibleTrigger className="text-[16px] font-medium flex items-center gap-2">
                          {item.text} <ChevronDown size={16} />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="flex flex-col gap-2 group ps-4">
                          {item.items.map((subItem) => {
                            return (
                              <Link
                                className="group-hover:text-transparent bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-[14px] font-medium"
                                key={subItem?.text}
                                href={subItem.href}
                              >
                                {subItem.text}
                              </Link>
                            );
                          })}
                        </CollapsibleContent>
                      </Collapsible>
                    ) : (
                      <Link
                        className="text-[16px] font-medium"
                        key={item.text}
                        href={item.href}
                      >
                        {item.text}
                      </Link>
                    )}
                    {index !== menuItems.length - 1 && <Separator />}
                  </React.Fragment>
                );
              })} */}

              {menuItems.map((item, index) => {
                return (
                  <React.Fragment key={index}>
                    <Link
                      className="text-[16px] font-medium cursor-pointer"
                      key={item.text}
                      href={item.href}
                      onClick={() => setSheetOpen(false)}
                    >
                      {item.text}
                    </Link>

                    {index !== menuItems.length - 1 && <Separator />}
                  </React.Fragment>
                );
              })}

              {item ? (
                <div className="flex flex-row-reverse gap-2 justify-center">
                  {item}
                </div>
              ) : (
                ""
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default MenuList;
