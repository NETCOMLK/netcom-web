import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQ_DATA = [
  {
    question: "Do you provide CCTV installation in Colombo and other districts?",
    answer: "Yes, NETCOM IT Solutions provides CCTV installation, maintenance, and networking services across Colombo, Malabe, and all 25 districts of Sri Lanka."
  },
  {
    question: "What is the price of a CCTV camera system in Sri Lanka?",
    answer: "The price depends on the resolution (2MP, 5MP, 4K), whether it is IP or Analog, and the number of cameras required. Contact us for a free site assessment and custom quote."
  },
  {
    question: "Do you do network cabling and Wi-Fi setup for offices?",
    answer: "Absolutely. We provide structured network cabling, router/switch configuration, and enterprise Wi-Fi deployment for offices, hotels, and commercial buildings."
  },
  {
    question: "Are your products genuine and covered by warranty?",
    answer: "Yes. As an authorized dealer for Dahua, Hikvision, TP-Link, and ZKTeco, we supply 100% genuine products with full manufacturer warranties."
  },
  {
    question: "How long does a standard CCTV installation take?",
    answer: "A standard 4 to 8 camera installation for a small office or home usually takes 1 to 2 days, depending on the complexity of the cabling and site layout."
  }
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <div className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-px max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">Support</p>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Got questions? We've got answers. Find out more about our services and how we work.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div 
                key={index} 
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${isOpen ? 'border-blue/30 bg-blue/5' : 'border-navy/10 bg-white hover:border-navy/20'}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className={`text-base font-bold sm:text-lg ${isOpen ? 'text-blue' : 'text-navy'}`}>
                    {faq.question}
                  </span>
                  <span className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${isOpen ? 'rotate-180 bg-blue text-white' : 'bg-light text-navy'}`}>
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </div>
  )
}