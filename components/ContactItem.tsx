import { Contact } from "@/types";
import Image from "next/image";
import React from "react";

function ContactItem({ contact, type, icon, description }: Contact) {
  const url = type === "email" ? `mailto:${contact}` : contact;

  return (
    <a
      href={url}
      target={type === "link" ? "_blank" : undefined}
      rel={type === "link" ? "noopener noreferrer" : undefined}
      className="w-[280px] flex flex-row items-center gap-x-2 justify-center rounded-md border-2 border-white p-3 text-sm text-white font-bold">
      <Image src={icon} alt="Platform icon" width={25} height={25} />
      <div className="ml-2">{description}</div>
    </a>
  );
}

export default ContactItem;
