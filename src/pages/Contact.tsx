import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Instagram, MessageSquare } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { BRAND_CONFIG } from '../config/brand';
import { getInstagramDmTarget } from '../utils/instagram';
import { FloralDivider } from '../components/ui/FloralDivider';
import { Button } from '../components/ui/Button';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Contact() {
  useDocumentTitle(
    'Contact & Instagram | Vayana Kriti',
    'Connect directly with Vayana Kriti on Instagram for saree enquiries, styling guidance, and order availability.'
  );

  const { dmUrl, profileUrl } = getInstagramDmTarget();

  return (
    <PageTransition>
      <section className="py-14 sm:py-22 bg-[#FAF8F3]">
        <div className="vk-container max-w-4xl">
          <ScrollReveal className="text-center">
            <p className="text-micro-label text-[#151B8D] mb-3">Direct Concierge</p>
            <h1 className="text-section-editorial text-[#171932]">
              Connect on <em className="italic font-normal text-[#151B8D]">Instagram</em>
            </h1>
            <p className="text-base text-[#62678B] mt-4 max-w-xl mx-auto leading-relaxed">
              Vayana Kriti curates and accepts all saree orders personally through Instagram
              Direct Message so every enquiry receives thoughtful attention.
            </p>
            <FloralDivider className="mt-6" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {/* Primary DM Card */}
            <div className="p-8 bg-[#0B104F] text-[#FAF8F3] border border-[#D4A017]/50 rounded-[2px] flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-full border border-[#D4A017]/60 flex items-center justify-center text-[#E4AE22] mb-5">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <p className="text-micro-label text-[#E4AE22]">Order Enquiries</p>
                <h2 className="font-cormorant text-3xl mt-2">Send a Direct Message</h2>
                <p className="text-sm text-[#FAF8F3]/80 mt-3 leading-relaxed">
                  Share a saree’s product code or link directly in Instagram DM to confirm
                  availability, natural-light previews, and delivery details.
                </p>
              </div>

              <div className="mt-8">
                <Button
                  href={dmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  size="lg"
                  className="w-full"
                >
                  <Instagram className="w-4 h-4" />
                  Message on Instagram
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            {/* Profile & Browse Card */}
            <div className="p-8 bg-[#F2EBDD] text-[#171932] border border-[#D4A017]/40 rounded-[2px] flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-full border border-[#151B8D]/30 flex items-center justify-center text-[#151B8D] mb-5">
                  <Instagram className="w-5 h-5" />
                </div>
                <p className="text-micro-label text-[#151B8D]">Instagram Showcase</p>
                <h2 className="font-cormorant text-3xl mt-2">
                  {BRAND_CONFIG.instagramDisplayHandle}
                </h2>
                <p className="text-sm text-[#62678B] mt-3 leading-relaxed">
                  Follow our Instagram feed for fresh drape launches, close-up fabric videos, and
                  seasonal edits.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <Button
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Visit Instagram Profile
                  <ExternalLink className="w-3.5 h-3.5 text-[#E4AE22]" />
                </Button>

                <Link
                  to="/how-to-order"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs uppercase tracking-[0.16em] text-[#151B8D] hover:underline"
                >
                  Read Ordering Guide <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
