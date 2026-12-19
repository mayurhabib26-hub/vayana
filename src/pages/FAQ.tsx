import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { FAQS } from '../data/faqs';
import { Accordion } from '../components/ui/Accordion';
import { FloralDivider } from '../components/ui/FloralDivider';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { BRAND_CONFIG } from '../config/brand';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function FAQ() {
  useDocumentTitle(
    'Frequently Asked Questions | Vayana Kriti',
    'Answers about Instagram ordering, fabric care, shipping details, and returns at Vayana Kriti.'
  );

  const items = FAQS.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
  }));

  return (
    <PageTransition>
      <section className="py-14 sm:py-22 bg-[#FAF8F3]">
        <div className="vk-container max-w-3xl">
          <ScrollReveal className="text-center">
            <p className="text-micro-label text-[#151B8D] mb-3">Customer Care</p>
            <h1 className="text-section-editorial text-[#171932]">
              Frequently Asked <em className="italic font-normal text-[#151B8D]">Questions</em>
            </h1>
            <p className="text-base text-[#62678B] mt-3">
              Everything you need to know before placing an enquiry on Instagram.
            </p>
            <FloralDivider className="mt-6" />
          </ScrollReveal>

          <div className="mt-12">
            <Accordion items={items} defaultOpenId="faq-1" />
          </div>

          {/* Dedicated anchor blocks for footer links */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div id="shipping" className="p-6 bg-[#F7F5F0] border border-[#D4A017]/30 rounded-[2px]">
              <p className="text-micro-label text-[#151B8D]">Shipping Information</p>
              <p className="text-sm text-[#62678B] mt-2 leading-relaxed">
                {BRAND_CONFIG.policies.shippingNote}
              </p>
            </div>

            <div id="returns" className="p-6 bg-[#F7F5F0] border border-[#D4A017]/30 rounded-[2px]">
              <p className="text-micro-label text-[#151B8D]">Returns & Exchanges</p>
              <p className="text-sm text-[#62678B] mt-2 leading-relaxed">
                {BRAND_CONFIG.policies.returnsNote}
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#151B8D] font-medium hover:underline"
            >
              Still have a question? Message us on Instagram
              <ArrowRight className="w-3.5 h-3.5 text-[#D4A017]" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
