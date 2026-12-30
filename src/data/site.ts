export const site = {
  name: "TheIAM Autos",
  wordmark: "The IAM",
  founder: "Akintunde",
  rc: "9301384",
  city: "Ibadan",
  state: "Oyo State",
  country: "Nigeria",
  phoneDisplay: "+234 703 076 8813",
  phoneRaw: "+2347030768813",
  whatsappNumber: "2347030768813",
  tiktokHandle: "@Iamakintunde",
  tiktokUrl: "https://www.tiktok.com/@Iamakintunde",
  location: "Ibadan, Oyo State, Nigeria",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsApp = whatsappLink(
  "Hello Akintunde, I'd like to speak with TheIAM Autos about a vehicle.",
);

export const sourcingWhatsApp = whatsappLink(
  "Hello Akintunde, I'd like TheIAM Autos to source a vehicle for me from China. Here is what I'm looking for:",
);

export const inspectionWhatsApp = whatsappLink(
  "Hello Akintunde, I'd like to book a physical inspection in Ibadan. Which cars are available to see?",
);
