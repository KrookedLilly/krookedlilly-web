import { Fish, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { linkClass } from "./LegalDoc";
import { PageMeta } from "./PageMeta";

/**
 * /fish-tank and /fish-tank/privacy: the homepage and privacy policy Google asks for before the Community Fish Tank's
 * YouTube reply app can be published. Reached by link only (noindex, not in the menu). The policy says what the tank
 * really stores: when that changes in the vtuber repo, change it here too.
 */

const TWITCH = "https://www.twitch.tv/communityfishtank";
const YOUTUBE = "https://www.youtube.com/@communityfishtanklive";

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={linkClass}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground mb-4">{children}</p>;
}

function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 mb-4 space-y-1.5 text-muted-foreground">{children}</ul>;
}

function Command({ children }: { children: ReactNode }) {
  return <code className="text-foreground/80 bg-white/5 px-1 rounded">{children}</code>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10 last:mb-0">
      <h2
        className="text-xl text-teal-light mb-3 pb-2 border-b-2 border-teal-light/40"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Shell({
  title,
  icon,
  subtitle,
  children,
}: {
  title: string;
  icon: ReactNode;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <section className="pt-16 pb-12 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-1/3 w-72 h-72 bg-[radial-gradient(circle,_rgb(var(--primary-rgb)/0.15)_0%,_transparent_70%)]" />
          <div className="absolute top-12 left-1/3 w-56 h-56 bg-[radial-gradient(circle,_rgb(var(--teal-rgb)/0.10)_0%,_transparent_70%)]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary-light/40 rounded-sm text-primary-light text-sm mb-4">
            {icon}
            <span
              className="uppercase tracking-wider text-xs"
              style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
            >
              Krookedlilly LLC
            </span>
          </div>
          <h1
            className="text-4xl sm:text-6xl text-foreground mb-4 break-words"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h1>
          {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
        </div>
      </section>
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 bg-white/[0.04] backdrop-blur-xl border-2 border-white/[0.12] rounded-sm break-words">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}

export function FishTankPage() {
  return (
    <>
      <PageMeta
        title="Community Fish Tank"
        description="A pixel art fish tank that streams all day on Twitch and YouTube, run by the people watching."
        path="/fish-tank"
        noIndex
      />
      <Shell title="Community Fish Tank" icon={<Fish className="w-4 h-4" />}>
        <Section title="The stream">
          <P>
            A pixel art fish tank that streams all day, every day, on <A href={TWITCH}>Twitch</A> and{" "}
            <A href={YOUTUBE}>YouTube</A>. People watching run it from chat.
          </P>
        </Section>
        <Section title="What you can do in chat">
          <List>
            <li>
              <Command>!add</Command> puts a fish or a decoration in the tank
            </li>
            <li>
              <Command>!feed</Command>, <Command>!clean</Command> and <Command>!trim</Command> look after it
            </li>
            <li>
              <Command>!bait</Command> tries to catch a wild fish when one visits
            </li>
            <li>
              <Command>!dex</Command> shows which fish you still have to catch
            </li>
          </List>
          <P>
            On YouTube, chatting earns tank points, which pay for bait. They can't be bought and have no cash value.
          </P>
        </Section>
        <Section title="The chat replies on YouTube">
          <P>
            Our own small app, Community Fish Tank, posts the tank's answers in the stream's YouTube chat, as the stream's
            channel. It uses YouTube API Services. Only we sign in to it. Viewers never need to sign in or connect an
            account.
          </P>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/fish-tank/privacy" className={linkClass}>
              Privacy policy
            </Link>
            <Link to="/contact" className={linkClass}>
              Contact
            </Link>
          </p>
        </Section>
      </Shell>
    </>
  );
}

export function FishTankPrivacyPage() {
  return (
    <>
      <PageMeta
        title="Community Fish Tank Privacy Policy"
        description="What the Community Fish Tank streams and their YouTube reply app store about viewers."
        path="/fish-tank/privacy"
        noIndex
      />
      <Shell
        title="Community Fish Tank Privacy Policy"
        icon={<Shield className="w-4 h-4" />}
        subtitle="Effective Date: December 25, 2026"
      >
        <P>
          This covers the <Link to="/fish-tank" className={linkClass}>Community Fish Tank</Link> streams on Twitch and
          YouTube, and the app that posts replies in the YouTube chat.
        </P>
        <Section title="What we keep">
          <P>When you chat on YouTube, or use a command on either site, the tank keeps:</P>
          <List>
            <li>your public chat name, and which site you were on</li>
            <li>your fish and decorations, their levels, and how well fed they are</li>
            <li>on YouTube, your tank points and when you last earned some</li>
          </List>
          <P>
            Our server's logs also record commands, with the name of who used them and what came of it. For cheers and
            moderators' submarine messages, the logs include the start of the message.
          </P>
          <P>
            Other chat messages are read to look for commands and to count points. The tank does not save their text. The
            chat reader we use, Social Stream Ninja, runs on our own server and may keep recent messages there.
          </P>
          <P>We don't collect email addresses, passwords, locations or payment details.</P>
        </Section>
        <Section title="What others can see">
          <P>Your chat name can appear on the stream next to your fish, and in the replies in chat.</P>
        </Section>
        <Section title="YouTube and Google">
          <P>
            The reply app uses YouTube API Services. It signs in only to our own channel, to find our live chat and post in
            it. It does not ask viewers to sign in and has no access to their accounts.
          </P>
          <P>
            By using YouTube you agree to the{" "}
            <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A>. Google's own handling of data is in the{" "}
            <A href="https://policies.google.com/privacy">Google Privacy Policy</A>. Access given to any app through a Google
            account can be removed in{" "}
            <A href="https://myaccount.google.com/permissions">Google's security settings</A>.
          </P>
        </Section>
        <Section title="Sharing">
          <P>
            We don't sell this information, use it for ads, or give it to anyone else. It is stored on a server we rent.
          </P>
        </Section>
        <Section title="How long we keep it, and deleting it">
          <P>
            We keep your fish and points so they're there when you come back. To have them deleted, write to{" "}
            <A href="mailto:support@krookedlilly.com">support@krookedlilly.com</A> with your chat name and which site you use.
            We may ask you to say something in chat, to be sure the name is yours. Older logs are removed as they fill up,
            and copies in backups can last longer.
          </P>
        </Section>
        <Section title="Changes">
          <P>If this policy changes, the new version goes on this page with a new date.</P>
        </Section>
      </Shell>
    </>
  );
}
