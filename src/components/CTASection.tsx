"use client";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,

} from "lucide-react";
import { usePopup } from "./form/PopupProvider";
import NihtLogo from "@/assets/NIHT-LOGO-black-2.png";
import Nihtyr from "@/assets/20year.png";
import Image from "next/image";

const CTASection = () => {
  const { openPopup } = usePopup();
  return (
    <section id="contact" className="pt-12 pb-6 lg:pt-16 lg:pb-8 bg-gradient-to-b from-blue-600 to-blue-800 relative overflow-hidden">
      {/* Background Elements */}
      <footer className="">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-0 left-0 w-full h-full"></div>

        <div className="relative container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Still Have Questions CTA */}
            <div className="bg-white rounded-2xl p-8 shadow-medium">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-4xl  font-bold text-foreground mb-2 md:mb-6">
                  Still Have Questions?
                </h3>
                <p className="text-m md:text-lg text-muted-foreground">
                  Our admission counselors are here to help you make the best decision for your career
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {/* Live Chat */}
                <div className="text-center bg-gradient-card rounded-lg">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill=""
                    >
                      <path d="M20.52 3.48A11.92 11.92 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.08 1.5 5.79L0 24l6.29-1.49A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52ZM12 22c-1.9 0-3.68-.5-5.21-1.36l-.37-.22-3.73.88.9-3.63-.24-.38A9.946 9.946 0 0 1 2 12c0-5.52 4.48-10 10-10 2.66 0 5.15 1.04 7.03 2.93A9.933 9.933 0 0 1 22 12c0 5.52-4.48 10-10 10Zm5.27-7.32c-.27-.13-1.61-.79-1.86-.88-.25-.09-.43-.13-.62.13s-.71.88-.87 1.06c-.16.18-.31.2-.58.07-.27-.13-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.31.41-.46.14-.15.19-.25.28-.42.09-.16.05-.31-.03-.44-.09-.13-.62-1.49-.85-2.05-.22-.53-.45-.46-.62-.47-.16-.01-.34-.01-.52-.01s-.43.06-.66.31c-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.15 1.69 2.58 4.09 3.61.57.25 1.01.4 1.36.51.57.18 1.09.15 1.5.09.46-.07 1.61-.66 1.84-1.29.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.31Z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Live Chat</h4>
                  <p className="text-sm text-muted-foreground mb-4 ">Chat with <br className="block md:hidden" />our counselors <br className="block md:hidden" />instantly</p>
                  <a
                    href="https://wa.me/+919830269100"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-block"
                  >
                    <Button variant="cta" size="sm" className="w-full">
                      Start Chat
                    </Button>
                  </a>
                </div>

                {/* Call Us */}
                <div className="text-center bg-gradient-card rounded-lg">
                  <div className="w-12 h-12 bg-brand-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-6 h-6 text-brand-secondary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Call Us</h4>
                  <p className="text-sm text-muted-foreground mb-4">Speak with <br className="block md:hidden" />our experts <br className="block md:hidden" />directly</p>
                  <a
                    href="tel:+919830269100"
                    className="w-full inline-block"
                  >
                    <Button variant="cta" size="sm" className="w-full">
                      Callback
                    </Button>
                  </a>
                </div>

                {/* Email Us - Centered on mobile */}
                <div className="text-center bg-gradient-card rounded-lg col-span-2 md:col-span-1 justify-self-center">
                  <div className="w-12 h-12 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-6 h-6 text-brand-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Email Us</h4>
                  <p className="text-sm text-muted-foreground mb-4">Get detailed information via email</p>
                  <a

                    className="w-full inline-block"
                  >
                    <Button variant="cta" onClick={() => openPopup()} size="sm" className="w-full">
                      Send Email
                    </Button>
                  </a>
                </div>
              </div>


              {/* <div className="text-center mt-8">
            <Button variant="cta" size="lg">
              Book Free Counseling Session
            </Button>
          </div> */}
            </div>

            {/* Footer Locations */}
            <div className="bg-transparent text-white pt-8">
              <div className="max-w-6xl mx-auto px-6 grid gap-8 grid-cols-2 md:grid-cols-3">
                {/* Location Item */}
                <a
                  onClick={() => openPopup()}
                  className="text-white/80 text-sm hover:text-white"
                >
                  <div className="flex flex-col md:flex-row lg:flex-row items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                      {/* Map Pin Icon */}
                      <svg width="28px" height="30px" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M3.37892 10.2236L8 16L12.6211 10.2236C13.5137 9.10788 14 7.72154 14 6.29266V6C14 2.68629 11.3137 0 8 0C4.68629 0 2 2.68629 2 6V6.29266C2 7.72154 2.4863 9.10788 3.37892 10.2236ZM8 8C9.10457 8 10 7.10457 10 6C10 4.89543 9.10457 4 8 4C6.89543 4 6 4.89543 6 6C6 7.10457 6.89543 8 8 8Z" fill=""></path> </g></svg>
                    </div>

                    <h4 className="font-semibold">Bhawanipore Campus →</h4>

                  </div>
                </a>

                {/* Location Item */}
                <a
                  onClick={() => openPopup()}
                  className="text-white/80 text-sm hover:text-white"
                >
                  <div className="flex flex-col md:flex-row lg:flex-row items-center gap-4">
                    <div className=" w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                      <svg width="28px" height="30px" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M3.37892 10.2236L8 16L12.6211 10.2236C13.5137 9.10788 14 7.72154 14 6.29266V6C14 2.68629 11.3137 0 8 0C4.68629 0 2 2.68629 2 6V6.29266C2 7.72154 2.4863 9.10788 3.37892 10.2236ZM8 8C9.10457 8 10 7.10457 10 6C10 4.89543 9.10457 4 8 4C6.89543 4 6 4.89543 6 6C6 7.10457 6.89543 8 8 8Z" fill=""></path> </g></svg>

                    </div>

                    <h4 className="font-semibold">Ultadanga Campus →</h4>

                  </div>
                </a>

                {/* Location Item - Centered on mobile */}

                <div className="flex flex-col md:flex-row lg:flex-row items-center gap-4 col-span-2 md:col-span-1 justify-self-center">

                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <svg width="28px" height="30px" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M3.37892 10.2236L8 16L12.6211 10.2236C13.5137 9.10788 14 7.72154 14 6.29266V6C14 2.68629 11.3137 0 8 0C4.68629 0 2 2.68629 2 6V6.29266C2 7.72154 2.4863 9.10788 3.37892 10.2236ZM8 8C9.10457 8 10 7.10457 10 6C10 4.89543 9.10457 4 8 4C6.89543 4 6 4.89543 6 6C6 7.10457 6.89543 8 8 8Z" fill=""></path> </g></svg>

                  </div>
                  <a
                    onClick={() => openPopup()}
                    className="text-white/80 text-sm hover:text-white"
                  >
                    <h4 className="font-semibold">Jayanagar Campus →</h4>
                  </a>
                </div>

              </div>
            </div>




            <div className="mt-8 pt-8 border-t  flex items-center justify-between">
              {/* Left Logo */}
              <Image
                src={NihtLogo}
                alt="Left Logo"
                className="w-auto h-16 hidden md:block"
              />

              {/* Center Text */}
              <div className="text-center flex-1">
                <p className="text-white text-sm mb-2">
                  ⭐⭐⭐⭐⭐ Trusted by 52,234+ Students • Google Partner
                </p>
                <p className="text-white text-xs">
                  100% Secure Payment • EMI Facility Available
                </p>
                <p className="text-white text-[7px]  pt-2 md:pr-4 pl-4">
                  **All trademarks, logos and brand names are the property of their respective owners.
                  The usage is just symbolic and these brands are not associated nor they endorse this program in any manner.
                </p>
              </div>

              {/* Right Logo */}
              <Image
                src={Nihtyr}
                alt="Right Logo"
                className="w-auto h-20 hidden md:block"
              />
            </div>

          </div>
        </div>
      </footer>
    </section>
  );
};

export default CTASection;