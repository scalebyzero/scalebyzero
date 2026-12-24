import type { LegalDocument } from "@/types/content";

/**
 * Privacy policy and terms of service.
 * Written to cover the website and frontdesk, the WhatsApp booking assistant we
 * operate for businesses. Have a lawyer review before relying on them commercially,
 * and update `updated` whenever the text changes.
 */

const CONTACT = "scalebyzero@gmail.com";

export const privacyPolicy: LegalDocument = {
  eyebrow: "Privacy policy",
  title: "How we handle personal data.",
  description:
    "What scalebyzero collects on this website and in the products we run, including our WhatsApp booking assistant, why we collect it, and the choices you have.",
  updated: "24 December 2026",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        "scalebyzero is a software studio based in India. We build AI agents, MCP servers, web apps and mobile apps, and we operate frontdesk, a WhatsApp booking assistant that businesses such as salons and clinics use to take bookings from their customers.",
        `This policy covers scalebyzero.com and the products we operate. You can reach us at ${CONTACT}.`,
      ],
    },
    {
      id: "our-role",
      heading: "Our role",
      body: [
        "For this website and our own client relationships, we decide how personal data is used. Under India's Digital Personal Data Protection Act, 2023 (DPDP Act), we are the Data Fiduciary.",
        "For frontdesk, the business you are booking with decides why your data is used, and we process it on their behalf to run their bookings. That business is the Data Fiduciary and we are its Data Processor. You can contact the business or us with questions; we will help either way.",
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      body: [
        "On this website:",
        [
          "What you send us through the contact form or by email: your name, email address, company and project details.",
          "If you book a call: your name, email address and the time you choose, collected by our scheduling provider.",
          "Basic usage statistics, such as pages visited, referring site and device type. We do not use advertising cookies.",
        ],
        "When you message a business that uses frontdesk on WhatsApp:",
        [
          "Your WhatsApp phone number and profile name.",
          "The messages you send, including buttons you tap and voice notes.",
          "Your name, if you share it.",
          "Your bookings: service, staff member, date, time, price and whether you attended.",
          "Whether you have opted out of offers, and the delivery status of messages sent to you.",
        ],
        "When a business uses frontdesk: the owner's or manager's name and phone number, and the business's details, staff, services, prices and opening hours.",
        "Please do not share sensitive information over WhatsApp, such as medical details, bank or card numbers, or government ID numbers. frontdesk does not need them to make a booking.",
      ],
    },
    {
      id: "how-we-use-it",
      heading: "How we use it",
      body: [
        [
          "To reply to you and provide the services you asked for.",
          "For frontdesk: to answer your questions, book, move and cancel appointments, send reminders and booking updates, and tell the business owner when a person needs to step in.",
          "For frontdesk, on the business's behalf: to send review requests and occasional offers, unless you have opted out, and to give the business summaries of its bookings.",
          "To keep our services secure, prevent abuse and fix problems.",
          "To meet our legal, tax and accounting obligations.",
        ],
        "We do not sell personal data, and we do not use your messages to train AI models.",
      ],
    },
    {
      id: "ai",
      heading: "How AI is used",
      body: [
        "frontdesk uses AI models from Anthropic (Claude), through Anthropic's commercial API, to understand messages and write replies. Anthropic processes each conversation to produce a response, may keep it for a limited period for safety and abuse monitoring, and does not use it to train its models.",
        "Whether a time is free and whether a booking goes through are decided by our own software and the business's calendar, not by the AI. If the assistant is unsure, it hands the conversation to the business.",
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      body: [
        "We share personal data only with the parties who need it to provide the service:",
        [
          "The business you are booking with, which sees your bookings and messages.",
          "Meta, which provides the WhatsApp Business Platform that carries the messages.",
          "Anthropic, which provides the AI models described above.",
          "Our cloud hosting and database providers.",
          "The email and scheduling tools we use for website enquiries.",
        ],
        "These providers process data under their own terms and contracts that require them to protect it. We may also disclose personal data when the law requires it.",
      ],
    },
    {
      id: "where",
      heading: "Where your data is stored",
      body: [
        "We store data in India and in other countries. Some providers, including Meta and Anthropic, process data outside India, including in the United States. We transfer personal data outside India only as Indian law permits.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      body: [
        [
          "Website enquiries: up to two years after our last contact, or longer if we work together and the law requires us to keep records.",
          "frontdesk conversations: up to 12 months, so the business can resolve questions about a booking. After that we delete or anonymise them.",
          "frontdesk booking records: for as long as the business uses frontdesk, or as the business instructs us, then deleted or anonymised.",
        ],
        "We keep data longer only where the law requires it.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      body: [
        "Under the DPDP Act you can:",
        [
          "Ask for a summary of the personal data we hold about you and how it is used.",
          "Ask us to correct, complete or update it.",
          "Ask us to erase it, unless the law requires us to keep it.",
          "Withdraw your consent at any time. It is as easy as giving it: reply STOP to stop offers on WhatsApp.",
          "Nominate someone to exercise these rights for you if you die or are unable to.",
          "Raise a grievance with us, and if you are not satisfied with our answer, complain to the Data Protection Board of India.",
        ],
        `To make a request, email ${CONTACT} with "Privacy request" in the subject, from the email address or WhatsApp number your request is about. We will reply within 90 days, and usually much sooner. For frontdesk, you can also ask the business you booked with.`,
      ],
    },
    {
      id: "whatsapp-messages",
      heading: "Messages on WhatsApp",
      body: [
        "Reply STOP at any time to stop offers and win-back messages. You will still get reminders for bookings you have made. Reply START to get offers again. To stop all messages, block the number or ask us to erase your data.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      body: [
        "Our services are not meant for children under 18. We do not knowingly process a child's personal data without verifiable consent from a parent or guardian. If a business uses frontdesk for services for children, such as tuition, a parent or guardian should make the booking.",
      ],
    },
    {
      id: "security",
      heading: "Security",
      body: [
        "We encrypt data in transit, limit who can access it, check that incoming WhatsApp messages genuinely come from Meta, and keep logs of access. No system is completely secure. If a breach affects your personal data, we will tell you and the Data Protection Board of India as the law requires.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: [
        "We will update this page when our practices change and change the date at the top. If a change is significant, we will say so here before it takes effect.",
      ],
    },
    {
      id: "contact",
      heading: "Contact and grievance officer",
      body: [
        `For any question, request or complaint about personal data, write to the Grievance Officer, scalebyzero, at ${CONTACT}. We aim to reply within 7 days.`,
      ],
    },
  ],
};

export const termsOfService: LegalDocument = {
  eyebrow: "Terms of service",
  title: "The terms for using our website and products.",
  description:
    "The rules that apply when you use scalebyzero.com, work with us, or book with a business through frontdesk, our WhatsApp booking assistant.",
  updated: "24 December 2026",
  sections: [
    {
      id: "about",
      heading: "About these terms",
      body: [
        `These terms apply to scalebyzero.com and to the products we operate, including frontdesk. By using them you agree to these terms. If you have questions, write to ${CONTACT}.`,
      ],
    },
    {
      id: "client-work",
      heading: "Client projects",
      body: [
        "Custom work, such as building an AI agent, MCP server, web app or mobile app, is covered by a separate written proposal or agreement. Where that agreement and these terms differ, the agreement applies.",
      ],
    },
    {
      id: "website",
      heading: "Using the website",
      body: [
        "Use the website lawfully. Do not try to break into it, overload it, or copy large parts of it in ways that harm it or us.",
      ],
    },
    {
      id: "booking",
      heading: "Booking through frontdesk",
      body: [
        "When you message a business that uses frontdesk, the business provides the service you book; we provide the assistant that handles the booking for them.",
        [
          "A booking is made only when you receive a confirmation message.",
          "Services, prices, staff and opening hours come from the business. Questions about the service itself, payments or refunds are for the business to answer.",
          "The assistant can make mistakes. Check the details in your confirmation, and reply if anything is wrong.",
          "Do not use the assistant to send spam, abuse or impersonate anyone.",
        ],
      ],
    },
    {
      id: "businesses",
      heading: "Businesses using frontdesk",
      body: [
        "If your business uses frontdesk, your plan, fees and billing are set out in your order or plan details. In addition:",
        [
          "You are responsible for keeping your services, prices, staff and hours accurate.",
          "You must have the right to message your customers, get their consent before sending them offers, and follow WhatsApp's business and commerce policies.",
          "You are the Data Fiduciary for your customers' personal data under the DPDP Act, and we process it on your instructions as described in our privacy policy.",
          "We may suspend the service for misuse, for breaking WhatsApp's policies, or for unpaid fees, after telling you why where we can.",
        ],
      ],
    },
    {
      id: "ai-content",
      heading: "AI-generated replies",
      body: [
        "Replies from our assistants are written by AI. We design them to rely on the business's own information and to hand over to a person when unsure, but they can still be wrong. They are not medical, legal or financial advice.",
      ],
    },
    {
      id: "ip",
      heading: "Ownership",
      body: [
        "The content and design of this website belong to scalebyzero. Who owns work we build for clients is set out in each client agreement. Businesses and their customers keep ownership of their own data.",
      ],
    },
    {
      id: "third-parties",
      heading: "Third-party services",
      body: [
        "Our products rely on other providers, including Meta (WhatsApp), Anthropic and our hosting providers. Their own terms also apply, and we are not responsible for their outages or changes.",
      ],
    },
    {
      id: "liability",
      heading: "Disclaimers and liability",
      body: [
        "We work hard to keep our services available and accurate, but we provide them as they are, without a promise that they will always be uninterrupted or error-free.",
        "As far as the law allows, we are not liable for indirect or consequential losses, such as lost profits or lost business. As far as the law allows, our total liability for any claim is limited to the fees you paid us for the service in the three months before the claim.",
      ],
    },
    {
      id: "changes",
      heading: "Changes and ending",
      body: [
        "We may update these terms and will change the date at the top when we do. You can stop using our services at any time. We may stop providing a service with reasonable notice to paying customers.",
      ],
    },
    {
      id: "law",
      heading: "Governing law",
      body: ["These terms are governed by the laws of India. The courts at New Delhi have jurisdiction over any dispute."],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [`Write to ${CONTACT} with any question about these terms.`],
    },
  ],
};
