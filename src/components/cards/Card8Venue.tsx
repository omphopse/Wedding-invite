import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { WEDDING_DETAILS } from '../../data/wedding';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';
import { MandapVenueIllustration } from '../artwork/CelebrationMotifs';

export const Card8Venue: React.FC = () => {
  return (
    <InvitationCardShell
      id="card-venue"
      showPaithaniBorder
      ariaLabel="The Wedding Venue"
      innerClassName="py-9 sm:py-12"
    >
      <div className="text-center">
        <p className="font-devanagari text-sm font-medium tracking-wider text-[#8A641E]">
          ॥ विवाह स्थळ ॥
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-[#53111E] sm:text-3xl">
          The Wedding Venue
        </h2>

        {/* Traditional Mandap Venue Illustration */}
        <div className="mt-5 flex justify-center">
          <MandapVenueIllustration className="h-36 w-64 sm:h-44 sm:w-72" />
        </div>

        {/* Location Badge */}
        <div className="mx-auto mt-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B68A35]/60 bg-[#F8EEDB] text-[#53111E] shadow-xs">
          <MapPin className="h-5 w-5 text-[#C96518]" aria-hidden="true" />
        </div>

        {/* Exact Venue Address */}
        <div className="mt-3 space-y-1">
          <h3 className="font-display text-xl font-semibold tracking-[0.14em] text-[#53111E] sm:text-2xl">
            {WEDDING_DETAILS.venue.name}
          </h3>
          <address className="not-italic text-sm leading-relaxed font-medium tracking-[0.1em] text-[#3B0913]/90 sm:text-base">
            {WEDDING_DETAILS.venue.addressLines.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index < WEDDING_DETAILS.venue.addressLines.length - 1 ? ' ' : ''}
              </span>
            ))}
          </address>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#B68A35]/55 bg-[#F8EEDB] shadow-sm">
          <iframe
            title="Shri Siddhivinayak Lawns Location Map"
            src={WEDDING_DETAILS.venue.googleMapsEmbedUrl}
            className="h-64 w-full border-0 sm:h-72"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        {/* Prominent Open in Google Maps Button */}
        <div className="mt-5">
          <a
            href={WEDDING_DETAILS.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#53111E] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#FDF9F0] uppercase shadow-md transition-all hover:bg-[#3B0913] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68A35]"
          >
            <MapPin className="h-4 w-4 text-[#D4B26A]" />
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#D4B26A]" />
          </a>
        </div>

        <SectionDivider className="my-7" />

        {/* Closing Marathi & English Blessing */}
        <div className="space-y-2.5">
          <p className="font-devanagari text-lg font-semibold text-[#53111E] sm:text-xl">
            {WEDDING_DETAILS.closingMarathi}
          </p>
          <p className="text-base text-[#53111E]/85 italic sm:text-lg">
            &ldquo;{WEDDING_DETAILS.closingEnglish}&rdquo;
          </p>
        </div>

        <div className="mt-6 space-y-1 text-sm text-[#3B0913]/85 sm:text-base">
          <p className="italic text-[#8A641E]">With love,</p>
          <p className="font-display text-lg font-semibold tracking-wide text-[#53111E]">
            {WEDDING_DETAILS.families.combined}
          </p>
        </div>
      </div>
    </InvitationCardShell>
  );
};
