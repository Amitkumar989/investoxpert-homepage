import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[80px] py-16 sm:py-20 lg:py-[90px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.15fr_0.85fr_0.8fr] gap-10 lg:gap-12">
          <div className="flex flex-col gap-6">
            <Link href="/" aria-label="InvestoXpert Home" className="w-fit">
              <Image
                src="/images/logo.svg"
                alt="InvestoXpert"
                width={142}
                height={60}
                className="w-[142px] h-auto"
              />
            </Link>
            <p className="text-[14px] sm:text-[15px] font-normal text-white/85 leading-[1.6] max-w-[330px]">
              InvestoXpert is one of the fastest growing companies in real estate
              arena offering comprehensive real estate solutions to fulfill myriad
              requirements of customers.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[18px] font-semibold text-white">Contact Us</h3>
            <p className="text-[14px] sm:text-[15px] text-white/85 leading-[1.6]">
              C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)
            </p>
            <p className="text-[14px] sm:text-[15px] text-white/85">
              CALL US:{" "}
              <a
                href="tel:+919880083870"
                className="hover:text-[#e51a4b] transition-colors"
              >
                9880083870
              </a>
            </p>
            <p className="text-[14px] sm:text-[15px] text-white/85">
              MAIL US:{" "}
              <a
                href="mailto:info@investoxpert.com"
                className="hover:text-[#e51a4b] transition-colors"
              >
                info@investoxpert.com
              </a>
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[18px] font-semibold text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2.5 text-[14px] sm:text-[15px] text-white/85">
              <li>
                <Link href="#hero" className="hover:text-[#e51a4b] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#values" className="hover:text-[#e51a4b] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#why-investoxpert" className="hover:text-[#e51a4b] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-[#e51a4b] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[18px] font-semibold text-white">Resources</h3>
            <ul className="flex flex-col gap-2.5 text-[14px] sm:text-[15px] text-white/85">
              <li>
                <Link href="#faq" className="hover:text-[#e51a4b] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#market-intelligence" className="hover:text-[#e51a4b] transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
