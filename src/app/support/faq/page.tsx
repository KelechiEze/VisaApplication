import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './Support.css';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';

const FAQ = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="support-page">
        <section className="support-hero">
          <div className="support-hero-content">
            <h1>Frequently Asked Questions</h1>
            <p>Find answers to common visa application questions</p>
          </div>
        </section>

        <section className="support-content">
          <div className="support-container">
            <Accordion type="single" collapsible className="faq-accordion">
              <AccordionItem value="item-1">
                <AccordionTrigger>How long does the visa application process take?</AccordionTrigger>
                <AccordionContent>
                  Processing times vary depending on the visa type. Tourist visas typically take 5-15 business days, 
                  student visas 15-30 days, work visas 30-60 days, and transit visas 3-7 days. Express and rush 
                  processing options are available for an additional fee.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>What documents do I need for a tourist visa?</AccordionTrigger>
                <AccordionContent>
                  You&apos;ll need a valid passport (minimum 6 months validity), completed application form, passport-sized 
                  photographs, proof of travel arrangements, hotel reservations, bank statements from the last 6 months, 
                  employment letter, and travel insurance coverage.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>Can I track my visa application status online?</AccordionTrigger>
                <AccordionContent>
                  Yes! Once you submit your application, you&apos;ll receive a unique application ID. You can use this ID 
                  to track your application status online at any time through our tracking system.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>Are visa application fees refundable?</AccordionTrigger>
                <AccordionContent>
                  No, visa application fees are non-refundable regardless of the outcome of your application. 
                  This includes both the application fee and processing fee.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
                <AccordionContent>
                  We accept credit/debit cards (Visa, Mastercard, American Express), digital wallets (PayPal, Apple Pay, 
                  Google Pay), and bank transfers. Card and digital wallet payments are processed instantly, while bank 
                  transfers may take 1-3 business days.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger>What if my visa application is denied?</AccordionTrigger>
                <AccordionContent>
                  If your application is denied, you&apos;ll receive a detailed explanation of the reasons. You may reapply 
                  after addressing the issues mentioned in the denial letter. Each new application requires payment of 
                  the full application fee.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger>Can I apply for multiple visas at the same time?</AccordionTrigger>
                <AccordionContent>
                  Yes, you can submit multiple visa applications simultaneously. However, each application must be 
                  completed separately with all required documents and fees.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8">
                <AccordionTrigger>Do I need travel insurance for my visa application?</AccordionTrigger>
                <AccordionContent>
                  Travel insurance is required for tourist visa applications and highly recommended for all other visa 
                  types. The insurance must cover the entire duration of your stay and include medical coverage of at 
                  least $50,000.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-9">
                <AccordionTrigger>Can I extend my visa after arrival?</AccordionTrigger>
                <AccordionContent>
                  Visa extensions are possible for certain visa types, but must be applied for before your current visa 
                  expires. Extension availability and requirements vary by visa type and country regulations.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-10">
                <AccordionTrigger>What happens if I make a mistake on my application?</AccordionTrigger>
                <AccordionContent>
                  Minor errors can usually be corrected before submission. Once submitted, you may need to contact support 
                  to make corrections. Significant errors may require a new application. Always review your application 
                  carefully before submitting.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="support-cta">
              <h2>Still have questions?</h2>
              <p>Our support team is here to help</p>
              <a href="/support/contact" className="contact-button">Contact Us</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
